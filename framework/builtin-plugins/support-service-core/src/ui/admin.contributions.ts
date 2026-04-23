import {
  defineAdminNav,
  defineCommand,
  definePage,
  defineWorkspace,
  type AdminContributionRegistry
} from "@platform/admin-contracts";

import { BusinessAdminPage } from "./admin/main.page";

export const adminContributions: Pick<AdminContributionRegistry, "workspaces" | "nav" | "pages" | "commands"> = {
  workspaces: [
    defineWorkspace({
      id: "support",
      label: "Support",
      icon: "lifebuoy",
      description: "Service desk, SLA posture, and downstream service execution tracking.",
      permission: "support.tickets.read",
      homePath: "/admin/business/support",
      quickActions: ["support-service-core.open.control-room"]
    })
  ],
  nav: [
    defineAdminNav({
      workspace: "support",
      group: "control-room",
      items: [
        {
          id: "support-service-core.overview",
          label: "Control Room",
          icon: "lifebuoy",
          to: "/admin/business/support",
          permission: "support.tickets.read"
        }
      ]
    })
  ],
  pages: [
    definePage({
      id: "support-service-core.page",
      kind: "dashboard",
      route: "/admin/business/support",
      label: "Support Control Room",
      workspace: "support",
      group: "control-room",
      permission: "support.tickets.read",
      component: BusinessAdminPage
    })
  ],
  commands: [
    defineCommand({
      id: "support-service-core.open.control-room",
      label: "Open Support & Service Core",
      permission: "support.tickets.read",
      href: "/admin/business/support",
      keywords: ["support & service core","support","business"]
    })
  ]
};
