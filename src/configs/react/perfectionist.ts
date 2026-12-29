import { GLOB_JSX, GLOB_TSX } from "../../globs";

import type { Config } from "../../types";

/**
 * See https://perfectionist.dev/rules
 */
export const PERFECTIONIST: Config = {
    files: [GLOB_JSX, GLOB_TSX],
    name: "zoro/react/perfectionist",
    rules: {
        "perfectionist/sort-jsx-props": "error"
    }
};
