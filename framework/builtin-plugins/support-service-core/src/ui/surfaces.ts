import { defineUiSurface } from "@platform/ui-shell";

import { BusinessAdminPage } from "./admin/main.page";

export const uiSurface = defineUiSurface({
  embeddedPages: [
    {
      shell: "admin",
      route: "/admin/business/support",
      component: BusinessAdminPage,
      permission: "support.tickets.read"
    }
  ],
  widgets: []
});
