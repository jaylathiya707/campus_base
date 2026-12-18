import type { AddressInfo } from "node:net";
import { afterEach, describe, expect, it } from "vitest";
import { createApp, type AppRuntime } from "../src/app.js";

describe("@campusbase/api", () => {
  let runtime: AppRuntime | undefined;

  afterEach(async () => {
    if (runtime) {
      await new Promise<void>((resolve) => {
        runtime?.io.close(() => resolve());
      });
      runtime = undefined;
    }
  });

  it("responds with service health status on GET /health", async () => {
    runtime = createApp();

    await new Promise<void>((resolve) => {
      runtime?.httpServer.listen(0, "127.0.0.1", () => resolve());
    });

    const address = runtime.httpServer.address() as AddressInfo;
    const response = await fetch(`http://127.0.0.1:${address.port}/health`);
    const body = (await response.json()) as { status: string; service: string };

    expect(response.status).toBe(200);
    expect(body).toEqual({
      status: "ok",
      service: "@campusbase/api"
    });
  });
});
