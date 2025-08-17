import { Hono } from "hono";

const app = new Hono<{ Bindings: Env }>();

app.get("/", async (c) => {
	const list = await c.env.KV.list();
	return c.json(list);
});

app.get("/:key", async (c) => {
	const key = c.req.param("key");
	const value = await c.env.KV.get(key);
	if (!value) {
		return c.json({ error: "Not found" }, 404);
	}
	return c.json(value);
});

app.put("/:key", async (c) => {
	const key = c.req.param("key");
	const body = await c.req.json();
	await c.env.KV.put(key, body);
	return c.json({ message: "OK" });
});

app.delete("/:key", async (c) => {
	const key = c.req.param("key");
	await c.env.KV.delete(key);
	return c.json({ message: "OK" });
});

export default app;
