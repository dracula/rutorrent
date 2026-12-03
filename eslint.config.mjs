// Dev-time only. Nothing here reaches the shipped theme.
import js from "@eslint/js";
import globals from "globals";

export default [
	{
		// tmp/ is the unpacked upstream source, kept for reading. It does not parse here:
		// two plugin files use `public` as an identifier and delete a local.
		ignores: ["node_modules/**", "tmp/**", "screenshots/**"],
	},
	{
		// The shipped behavior file: vanilla ES5 in the shared global scope of another
		// application, the environment no-undef and no-unused-vars were written for.
		files: ["Dracula/init.js"],
		languageOptions: {
			// Describes the file, not a limit: its executable code is pure ES5. Upstream's
			// own theme init.js uses newer syntax, so this is house style.
			ecmaVersion: 5,
			sourceType: "script",
			// Empty: init.js declares every global it touches in its /* global */ block.
			// globals.browser here would duplicate that list and stop flagging unlisted names.
			globals: {},
		},
		rules: {
			...js.configs.recommended.rules,
			// Upstream's callback signatures dictate the args, and ES5 has no optional catch
			// binding, so `catch(e)` needs its unused `e`.
			"no-unused-vars": ["error", { args: "none", caughtErrors: "none" }],
			"no-implicit-globals": "off",
			// Warning only: `torrent.chkstate == 4` is correct, since chkstate is a string
			// and rutracker_check compares it loosely too. Do not "fix" it.
			eqeqeq: ["warn", "always"],
		},
	},
	{
		files: ["tests/**/*.mjs", "tools/**/*.mjs", "*.mjs"],
		languageOptions: {
			ecmaVersion: 2023,
			sourceType: "module",
			globals: globals.node,
		},
		rules: js.configs.recommended.rules,
	},
];
