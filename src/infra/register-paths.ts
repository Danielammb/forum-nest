import { resolve } from "node:path";
import { register } from "tsconfig-paths";

// Resolve @/* imports at runtime from compiled dist/src output.
register({
  baseUrl: resolve(__dirname, ".."),
  paths: {
    "@/*": ["./*"],
  },
});
