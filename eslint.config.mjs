import astro from "eslint-plugin-astro";
import ts from "typescript-eslint";
export default [...ts.configs.recommended, ...astro.configs.recommended];
