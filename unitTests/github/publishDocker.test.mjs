import assert from 'node:assert';
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

// Runs certify-openshift's shipped `run:` steps with `preflight` stubbed. `preflight --submit` sends
// docker-config.json to Red Hat, so these pin that it is built from the pull-only credential alone.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const certify = parse(readFileSync(join(root, '.github/workflows/publish-docker.yaml'), 'utf8')).jobs[
	'certify-openshift'
];
const step = (name) => certify.steps.find((candidate) => candidate.name === name);
const guard = step('Require the pull-only opt-in and Docker Hub credentials');
const submit = step('Submit image to Red Hat Connect');
const pull = {
	REDHAT_CERTIFY_ENABLED: 'pull-only',
	DOCKERHUB_OPENSHIFT_PULL_USERNAME: 'harperfast',
	DOCKERHUB_OPENSHIFT_PULL_TOKEN: 'pull-token',
};
const push = { DOCKERHUB_USERNAME: 'push-bot', DOCKERHUB_TOKEN: 'push-token' };

describe('publish-docker.yaml certify-openshift', function () {
	let dir;

	beforeEach(function () {
		dir = mkdtempSync(join(tmpdir(), 'certify-openshift-'));
	});

	afterEach(function () {
		rmSync(dir, { recursive: true, force: true });
	});

	function stub(name, body) {
		const bin = join(dir, 'bin');
		mkdirSync(bin, { recursive: true });
		writeFileSync(join(bin, name), body);
		chmodSync(join(bin, name), 0o755);
	}

	function runStep(target, env) {
		return spawnSync('bash', ['-e', '-c', target.run], {
			cwd: dir,
			env: {
				PATH: `${join(dir, 'bin')}${delimiter}${process.env.PATH}`,
				GITHUB_STEP_SUMMARY: join(dir, 'summary'),
				PYXIS_API_TOKEN: 'pyxis',
				CERTIFICATION_COMPONENT_ID: 'component',
				container_registry: 'registry.example.invalid',
				container_image: 'harperfast/harper-pro-openshift',
				container_tag: '1.0.0',
				...env,
			},
			encoding: 'utf8',
			timeout: 60_000,
		});
	}

	it('holds only the pull-only Docker Hub credential, never the push token', function () {
		const references = JSON.stringify(certify).match(/\b(?:secrets|vars)\.DOCKERHUB_\w+/g);
		assert.deepStrictEqual(
			[...new Set(references)].sort(),
			['secrets.DOCKERHUB_OPENSHIFT_PULL_TOKEN', 'vars.DOCKERHUB_OPENSHIFT_PULL_USERNAME'].sort()
		);
		assert.strictEqual(guard.env.REDHAT_CERTIFY_ENABLED, '${{ vars.REDHAT_CERTIFY_ENABLED }}');
		for (const target of [guard, submit]) {
			assert.strictEqual(target.env.DOCKERHUB_OPENSHIFT_PULL_USERNAME, '${{ vars.DOCKERHUB_OPENSHIFT_PULL_USERNAME }}');
			assert.strictEqual(target.env.DOCKERHUB_OPENSHIFT_PULL_TOKEN, '${{ secrets.DOCKERHUB_OPENSHIFT_PULL_TOKEN }}');
		}
	});

	it('fails before installing preflight, naming each missing value, with no fallback to the push token', function () {
		assert.match(
			certify.if,
			/\(vars\.REDHAT_CERTIFY_ENABLED == 'pull-only' \|\| vars\.REDHAT_CERTIFY_ENABLED == 'true'\)/
		);
		// A failing guard skips every later step only while none of them overrides the default success condition.
		assert.strictEqual(certify.steps[0], guard);
		for (const later of certify.steps) {
			assert.strictEqual(later['continue-on-error'], undefined, later.name);
			assert.strictEqual(later.if, undefined, later.name);
		}
		const passed = runStep(guard, { ...pull, ...push });
		assert.strictEqual(passed.status, 0, passed.stdout + passed.stderr);
		assert.strictEqual(passed.stdout, '');
		const cases = [
			[{ REDHAT_CERTIFY_ENABLED: 'true' }, ['REDHAT_CERTIFY_ENABLED']],
			[{ REDHAT_CERTIFY_ENABLED: '' }, ['REDHAT_CERTIFY_ENABLED']],
			[{ DOCKERHUB_OPENSHIFT_PULL_USERNAME: '' }, ['DOCKERHUB_OPENSHIFT_PULL_USERNAME']],
			[{ DOCKERHUB_OPENSHIFT_PULL_TOKEN: '' }, ['DOCKERHUB_OPENSHIFT_PULL_TOKEN']],
			[
				{ REDHAT_CERTIFY_ENABLED: 'true', DOCKERHUB_OPENSHIFT_PULL_USERNAME: '', DOCKERHUB_OPENSHIFT_PULL_TOKEN: '' },
				['REDHAT_CERTIFY_ENABLED', 'DOCKERHUB_OPENSHIFT_PULL_USERNAME', 'DOCKERHUB_OPENSHIFT_PULL_TOKEN'],
			],
		];
		for (const [missing, names] of cases) {
			const result = runStep(guard, { ...pull, ...push, ...missing });
			assert.strictEqual(result.status, 1, JSON.stringify(missing));
			const errors = result.stdout.split('\n').filter((line) => line.startsWith('::error::'));
			assert.deepStrictEqual(
				errors.map((line) => line.match(/^::error::(\w+)/)[1]),
				names
			);
			assert.doesNotMatch(result.stdout, /push-token|push-bot/);
		}
	});

	it('builds the docker config Red Hat receives from the pull credential alone', function () {
		// The runner's GNU base64 takes -w0; drop it so the BSD one on macOS gives the same unwrapped output.
		stub('base64', `#!/bin/bash\nshift\n/usr/bin/base64 | tr -d '\\n'\n`);
		stub('preflight', `#!/bin/sh\nprintf '%s\\n' "$@" > "${join(dir, 'preflight-args')}"\n`);
		const result = runStep(submit, { ...pull, ...push });
		assert.strictEqual(result.status, 0, result.stderr);
		const auth = Buffer.from('harperfast:pull-token').toString('base64');
		assert.strictEqual(
			readFileSync(join(dir, 'docker-config.json'), 'utf8'),
			`{"auths":{"https://index.docker.io/v1/":{"auth":"${auth}"},"registry.hub.docker.com":{"auth":"${auth}"}}}\n`
		);
		assert.deepStrictEqual(readFileSync(join(dir, 'preflight-args'), 'utf8').split('\n'), [
			'check',
			'container',
			'registry.example.invalid/harperfast/harper-pro-openshift:1.0.0',
			'--pyxis-api-token=pyxis',
			'--certification-component-id=component',
			'--docker-config',
			'./docker-config.json',
			'--submit',
			'',
		]);
		assert.ok(existsSync(join(dir, 'summary')));
	});
});
