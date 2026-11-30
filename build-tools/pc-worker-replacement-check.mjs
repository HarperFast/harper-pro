#!/usr/bin/env node
/**
 * Worker-replacement check for pointer-compression Node builds (harper-pro#1347).
 *
 * Node 24's pointer-compression build (V8 13.6) can crash the whole process when a worker exits
 * while a newer worker whose WebAssembly calls a JS import is running: the newer worker calls
 * through a freed or unmapped V8 dispatch-table entry (SIGSEGV or SIGTRAP). Harper can hit it on
 * an http worker restart once an application's .ts files are stripped by amaro, which is
 * WebAssembly. Plain JavaScript on purpose, so the only WebAssembly loaded is the probe below.
 *
 * Usage: node pc-worker-replacement-check.mjs [replacements=40]
 */
import { Worker, isMainThread, parentPort } from 'node:worker_threads';

// (module
//   (import "env" "cb" (func $cb (param i32) (result i32)))
//   (func (export "run") (param $n i32) (result i32) (local $i i32) (local $acc i32)
//     (block (loop
//       (br_if 1 (i32.ge_s (local.get $i) (local.get $n)))
//       (local.set $acc (i32.add (local.get $acc) (call $cb (local.get $i))))
//       (local.set $i (i32.add (local.get $i) (i32.const 1)))
//       (br 0)))
//     (local.get $acc)))
const WASM = new Uint8Array([
	0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00, 0x01, 0x06, 0x01, 0x60, 0x01, 0x7f, 0x01, 0x7f, 0x02, 0x0a, 0x01,
	0x03, 0x65, 0x6e, 0x76, 0x02, 0x63, 0x62, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03, 0x72, 0x75,
	0x6e, 0x00, 0x01, 0x0a, 0x27, 0x01, 0x25, 0x01, 0x02, 0x7f, 0x02, 0x40, 0x03, 0x40, 0x20, 0x01, 0x20, 0x00, 0x4e,
	0x0d, 0x01, 0x20, 0x02, 0x20, 0x01, 0x10, 0x00, 0x6a, 0x21, 0x02, 0x20, 0x01, 0x41, 0x01, 0x6a, 0x21, 0x01, 0x0c,
	0x00, 0x0b, 0x0b, 0x20, 0x02, 0x0b,
]);

function callImportInLoop() {
	const { exports } = new WebAssembly.Instance(new WebAssembly.Module(WASM), { env: { cb: (i) => i & 7 } });
	let total = exports.run(200_000);
	for (let i = 0; i < 5_000; i++) total += exports.run(10);
	return total;
}

function fail(message) {
	console.error(message);
	process.exit(1);
}

async function startWorker() {
	const worker = new Worker(new URL(import.meta.url));
	const id = worker.threadId;
	let acknowledgedExit = false;
	let ready;
	let ran;
	worker.on('message', (message) => {
		if (message === 'exiting') acknowledgedExit = true;
		else if (message === 'ran') ran?.();
		else ready?.();
	});
	const exited = new Promise((resolve) => {
		worker.on('exit', (code) => {
			if (!acknowledgedExit) fail(`worker ${id} exited with code ${code} before it was retired`);
			if (code !== 0) fail(`worker ${id} exited with code ${code}`);
			resolve();
		});
	});
	worker.on('error', (error) => fail(`worker ${id} failed: ${error?.stack ?? error}`));
	await new Promise((resolve) => (ready = resolve));
	ready = undefined;
	return {
		/** Resolves once the worker has called into wasm after this request. */
		run() {
			const done = new Promise((resolve) => (ran = resolve));
			worker.postMessage('run');
			return done;
		},
		retire() {
			worker.postMessage('exit');
			return exited;
		},
	};
}

if (isMainThread) {
	const arg = process.argv[2] ?? '40';
	const replacements = Number(arg);
	if (!/^[1-9]\d*$/.test(arg) || !Number.isSafeInteger(replacements))
		fail(`replacements must be a positive integer, got ${arg}`);
	let older = await startWorker();
	for (let i = 0; i < replacements; i++) {
		// The newer worker has already called into wasm while the older one is alive; the defect shows
		// on its next call after the older one is gone.
		const newer = await startWorker();
		await older.retire();
		await newer.run();
		older = newer;
	}
	await older.retire();
	console.log(`${replacements} worker replacements survived on Node ${process.version}`);
} else {
	const run = () => parentPort.postMessage(callImportInLoop());
	run();
	setInterval(run, 5);
	parentPort.on('message', (message) => {
		if (message === 'run') {
			callImportInLoop();
			parentPort.postMessage('ran');
			return;
		}
		parentPort.postMessage('exiting');
		process.exit(0);
	});
}
