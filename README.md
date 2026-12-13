# iCloud Drive for OpenConnector

Browse, search and download files from the current macOS user’s iCloud Drive.

This community provider runs inside [OpenConnector](https://github.com/oomol-lab/open-connector) under the service ID `icloud_drive_local`. The host supplies the server, shared modules and action catalog.

## Install and test

Use Node.js 24.22.1 and npm. Run these commands from the root of this repository in a POSIX shell. They create a new sibling checkout of the [tested host revision](https://github.com/oomol-lab/open-connector/commit/f7a2eb3eb691d8be87ca50d34407946ce394f058). Choose an unused directory for the host.

```sh
host="../open-connector-icloud-drive-host"
git clone --no-checkout --filter=blob:none https://github.com/oomol-lab/open-connector.git "$host"
git -C "$host" checkout --detach f7a2eb3eb691d8be87ca50d34407946ce394f058
cp -R src/providers/icloud_drive_local "$host/src/providers/"
cd "$host"
npm ci
npm run generate:catalog
npx vitest run src/providers/icloud_drive_local
```

## Set up iCloud Drive

Enable iCloud Drive on the Mac running OpenConnector. Run the server as the user who owns `~/Library/Mobile Documents/com~apple~CloudDocs`. The provider uses macOS file access and the system `brctl` utility. It needs no Apple password in the host.

Only grant access to clients you trust with the contents of this drive. Downloading a cloud-only file can use network bandwidth and local disk space.

## Try it

Start the host from the same checkout. Keep the server on loopback and restrict access to trusted clients. See the [host settings](https://github.com/oomol-lab/open-connector/blob/f7a2eb3eb691d8be87ca50d34407946ce394f058/docs/quickstart.md#runtime-settings) for access tokens and storage.

```sh
HOST=127.0.0.1 npm start
```

In another terminal, try this read on a default local installation. If you configured runtime authentication, include your bearer token.

```sh
curl -sS -X POST http://127.0.0.1:3000/v1/actions/icloud_drive_local.get_status \
  -H 'content-type: application/json' \
  -d '{"input":{}}'
```

Check `ready` and `hydrationAvailable`, then call `list_directory` with `{}` for the root. Pass root-relative paths to `get_file_info` and `download_file`. Use `search_files` to locate names. Downloads request a local copy of a placeholder when necessary and return a temporary host file. The provider rejects symbolic links for downloads and exposes no file edits.

See the [provider source](src/providers/icloud_drive_local) and the [local API reference](http://127.0.0.1:3000/docs) for the full input and output schemas.

## License

This provider carries the [Apache 2.0 license](LICENSE.txt) and [notices](NOTICE.md) of its original source tree. OpenConnector and third-party dependencies are distributed separately under their own terms.
