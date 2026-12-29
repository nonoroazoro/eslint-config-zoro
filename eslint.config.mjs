import globals from "globals";

import { defineConfig } from "./dist/index.js";

export default defineConfig({
    typescript: true,

    ignores: ["dist/**"],
    languageOptions: {
        globals: {
            ...globals.bunBuiltin
        },
        parserOptions: {
            project: "./tsconfig.eslint.json"
        }
    }
});
