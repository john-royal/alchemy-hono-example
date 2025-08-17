/// <reference types="@types/node" />

import alchemy from "alchemy";
import { Worker, KVNamespace } from "alchemy/cloudflare";

const app = await alchemy("hono-example");

const kv = await KVNamespace("kv", {
	title: `${app.name}-${app.stage}-kv`,
});

export const worker = await Worker("worker", {
	name: `${app.name}-${app.stage}-website`,
	entrypoint: "src/worker.ts",
	bindings: {
		KV: kv,
	},
});

console.log(worker.url);

await app.finalize();
