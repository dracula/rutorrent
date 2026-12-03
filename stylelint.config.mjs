// Dev-time only. The base is -recommended, the correctness rules; -standard adds
// formatting rules that fight the hand formatting and upstream's class names.
export default {
	extends: "stylelint-config-recommended",
	rules: {
		// Upstream's source order often puts a low-specificity selector after a high
		// one, and this theme has to follow it.
		"no-descending-specificity": null,

		// Upstream writes inline styles and only !important outranks them, so a warning
		// per use is noise. IMPORTANT_BUDGET in tests/stylesheets.test.mjs caps the count.
		"declaration-no-important": null,

		"declaration-block-no-duplicate-properties": [
			true,
			{ ignore: ["consecutive-duplicates-with-different-values"] },
		],
		"function-url-quotes": ["always", { except: ["empty"] }],

		// Every color outside the palette is a var(). Custom property
		// declarations are skipped, so the palette itself stays legal.
		"value-type-custom-property-required-list": [
			["color"],
			{
				ignoreValues: [
					"transparent",
					"inherit",
					"currentColor",
					"none",
					"initial",
					"unset",
					"revert",
				],
				// A mask reads alpha, so its stops are opacity.
				ignoreProperties: { color: ["/^(-webkit-)?mask/"] },
				severity: "warning",
			},
		],
	},
};
