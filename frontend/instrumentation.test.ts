import { expect, spyOn, test } from "bun:test";
import { onRequestError } from "./instrumentation";

test("request errors use the route template and omit private request data", async () => {
  const log = spyOn(console, "error").mockImplementation(() => {});
  try {
    await onRequestError(
      Object.assign(new Error("private message"), { digest: "123" }),
      { method: "GET", path: "/notes/private?key=secret", headers: { cookie: "private" } },
      { routerKind: "App Router", routePath: "/notes/[slug]", routeType: "render", revalidateReason: undefined },
    );
    expect(JSON.parse(log.mock.calls[0][0])).toEqual({
      event: "website.request_error", route: "/notes/[slug]", type: "render", digest: "123",
    });
  } finally {
    log.mockRestore();
  }
});
