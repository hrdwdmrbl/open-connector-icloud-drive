import type { ProviderExecutors } from "../../core/types.ts";

import { defineProviderExecutors } from "../provider-executors.ts";
import { createICloudDriveActionContext, icloudDriveLocalActionHandlers } from "./runtime.ts";

export const executors: ProviderExecutors = defineProviderExecutors({
  service: "icloud_drive_local",
  handlers: icloudDriveLocalActionHandlers,
  createContext(context) {
    return createICloudDriveActionContext(context.transitFiles, context.signal);
  },
  fallbackMessage: "Local iCloud Drive read failed",
});
