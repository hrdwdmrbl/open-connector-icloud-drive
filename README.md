# iCloud Drive for OpenConnector

Browse, search and download files from the current macOS user’s iCloud Drive.

This [OpenConnector custom provider](https://github.com/oomol-lab/open-connector/blob/v1.12.0/docs/headless.md#custom-providers) registers as `icloud_drive_local`. It loads the executor on first use. The host keeps its built-in providers and action catalog.

## Install

Use Node.js 24.22.1 or later, npm and Git. In your Node application, install the provider directly from GitHub. The package builds during installation.

```sh
npm install @oomol-lab/open-connector@1.12.0 github:hrdwdmrbl/open-connector-icloud-drive
```

In an existing host, import `icloudDrive` and add it to the `customProviders` array passed to `createConnectorRuntime`. Register each service ID once. If you previously copied this provider into the host's source, start with a clean upstream host to avoid a duplicate ID.

## Check registration

Save this as [example.mjs](example.mjs) and run `node example.mjs` in your application directory. It lists the actions in process, without opening a port or reading personal records.

```js
import { createConnectorRuntime } from "@oomol-lab/open-connector";
import icloudDrive from "open-connector-icloud-drive";

const publicOrigin = "http://127.0.0.1:3000";
const host = await createConnectorRuntime({
  dataDir: process.env.OOMOL_CONNECT_DATA_DIR ?? "./data",
  publicOrigin,
  customProviders: [icloudDrive],
});

try {
  const response = await host.fetch(new Request(publicOrigin + "/v1/actions?service=icloud_drive_local"));
  if (!response.ok) throw new Error("Catalog request failed");
  const { data } = await response.json();
  console.log(data.map((action) => action.id));
} finally {
  await host.close();
}
```

## Set up iCloud Drive

Enable iCloud Drive on the Mac running OpenConnector. Run the server as the user who owns `~/Library/Mobile Documents/com~apple~CloudDocs`. The provider uses macOS file access and the system `brctl` utility. It needs no Apple password in the host.

Only grant access to clients you trust with the contents of this drive. Downloading a cloud-only file can use network bandwidth and local disk space.

## Make a first request

After setup, replace the body of the example's `try` block with the following read. The response may contain private data. Inspect `result.data` only in a trusted environment.

```js
const response = await host.fetch(new Request(publicOrigin + "/v1/actions/icloud_drive_local.get_status", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ input: {} }),
}));
const result = await response.json();
console.log(response.status, result.success);
```

Check `ready` and `hydrationAvailable`, then call `list_directory` with `{}` for the root. Pass root-relative paths to `get_file_info` and `download_file`. Use `search_files` to locate names. Downloads request a local copy of a placeholder when necessary and return a temporary host file. The provider rejects symbolic links for downloads and exposes no file edits.

The [action definitions](src/actions.ts) describe the inputs and outputs. For a long-running server, follow the [Node host guide](https://github.com/oomol-lab/open-connector/blob/v1.12.0/docs/headless.md). Restrict both management and runtime access. The provider uses the host user's local permissions.

## Development

From a clone of this repository, run the following commands. Tests use fixtures.

```sh
npm ci
npm run check
npm test
node example.mjs
```

## License

This provider carries the [Apache 2.0 license](LICENSE.txt) and [notices](NOTICE.md) of its original source tree. OpenConnector and third-party dependencies are distributed separately under their own terms.
