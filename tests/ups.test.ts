import { afterAll, describe, expect, test } from "bun:test";
import { db } from "../src/server/db/client";
import { ups } from "../src/server/db/schema";
import { upsMonitor } from "../src/server/monitor/ups-monitor";
import { upsRoutes } from "../src/server/routes/ups";

const send = (method: string, path: string, body: unknown) =>
  upsRoutes.request(path, { method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

const base = { name: "Rack", host: "192.0.2.1", upsName: "ups", enabled: false };

afterAll(() => {
  upsMonitor.stop();
  db.delete(ups).run();
});

describe("ups icons", () => {
  test("stores, changes and clears the icon", async () => {
    const res = await send("POST", "/", { ...base, icon: "computer" });
    const created = (await res.json()) as { id: string; icon: string };
    expect(created.icon).toBe("computer");
    const changed = (await (await send("PATCH", `/${created.id}`, { icon: "network" })).json()) as { icon: string };
    expect(changed.icon).toBe("network");
    const cleared = (await (await send("PATCH", `/${created.id}`, { icon: null })).json()) as { icon: null };
    expect(cleared.icon).toBeNull();
  });

  test("defaults to no icon and rejects unknown ones", async () => {
    const created = (await (await send("POST", "/", base)).json()) as { icon: null };
    expect(created.icon).toBeNull();
    expect((await send("POST", "/", { ...base, icon: "rocket" })).status).toBe(400);
  });
});
