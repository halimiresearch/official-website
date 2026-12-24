import type { Instrumentation } from "next";

export const onRequestError: Instrumentation.onRequestError = (error, _request, context) => {
  console.error(JSON.stringify({
    event: "website.request_error",
    route: context.routePath,
    type: context.routeType,
    digest: error instanceof Error && "digest" in error && typeof error.digest === "string"
      ? error.digest : undefined,
  }));
};
