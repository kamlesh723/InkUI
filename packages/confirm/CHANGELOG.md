# @inkui-cli/confirm

## 0.1.2

### Patch Changes

- 66288a0: Package all CLI runtime code and preserve existing component source when running `inkui add`. Pass `--overwrite` to replace component files. Failed installs now return a nonzero exit status. The theme builder uses the copied theme types when available, and the playground passes clipboard text directly to the platform clipboard utility.

  Confirm accepts a `focus` prop so inactive prompts, including the playground preview, leave keyboard input to the active UI.
