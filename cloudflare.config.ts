import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "my-folio-moses",
    compatibilityDate: "2026-12-29",
    domains: ["mosesobadeyi.site", "www.mosesobadeyi.site"],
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
