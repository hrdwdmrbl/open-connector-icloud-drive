import type { ProviderExecutors } from "./types.ts";

import { defineProviderExecutors } from "@oomol-lab/open-connector/provider";
import { createICloudDriveActionContext, icloudDriveLocalActionHandlers } from "./runtime.ts";

export const executors: ProviderExecutors = defineProviderExecutors({
  service: "icloud_drive_local",
  handlers: icloudDriveLocalActionHandlers,
  createContext(context) {
    return createICloudDriveActionContext(context.transitFiles, context.signal);
  },
  fallbackMessage: "Local iCloud Drive read failed",
});
