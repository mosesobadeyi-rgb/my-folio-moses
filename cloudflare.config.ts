import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "my-folio-moses",
    compatibilityDate: "2026-12-29",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
} satisfies CloudflareConfig;
