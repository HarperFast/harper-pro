#!/usr/bin/env node
/**
 * Worker-replacement check for pointer-compression Node builds (harper-pro#1347).
 *
 * Node 24's pointer-compression build (V8 13.6) can crash the whole process when a worker whose
 * WebAssembly calls a JS import is running while the worker it replaced exits: the new worker
 * calls through a freed or unmapped V8 dispatch-table entry (SIGSEGV or SIGTRAP). Harper hits it
 * on every http worker restart once an application's .ts files are stripped by amaro, which is
 * WebAssembly. Plain JavaScript on purpose, so the only WebAssembly loaded is the probe below.
 *
 * Exits 0 only when every replacement survives.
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

if (isMainThread) {
	const replacements = Number(process.argv[2] ?? 40);
	let previous;
	for (let i = 0; i < replacements; i++) {
		const worker = new Worker(new URL(import.meta.url));
		await new Promise((resolve, reject) => {
			worker.once('message', resolve);
			worker.once('error', reject);
		});
		// The outgoing worker exits on its own while its replacement keeps calling into wasm, as an http worker does on restart.
		previous?.postMessage('exit');
		previous = worker;
	}
	previous?.postMessage('exit');
	console.log(`${replacements} worker replacements survived on Node ${process.version}`);
} else {
	parentPort.postMessage(callImportInLoop());
	setInterval(callImportInLoop, 50);
	parentPort.on('message', () => process.exit(0));
}
