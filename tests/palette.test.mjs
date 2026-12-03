// palette.css is the only place a color may be written.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
	FILES,
	css,
	paletteHex,
	paletteText,
	read,
	withoutComments,
} from "./theme-files.mjs";
import { SPEC, SPEC_COMMIT } from "./dracula-spec.mjs";

// --- Decimal copies of palette colors ---
// Bootstrap's utilities take a bare `r, g, b`, so each triple copies a palette
// color, and only this test keeps the two in step.

const asTriple = (hex) =>
	[0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");

// Paired by name: `--alucard-rgb-red` answers to `--alucard-red`.
test("every --*-rgb-* triple still spells out the palette color it stands for", () => {
	const wrong = [];
	for (const m of paletteText.matchAll(
		/--([a-z]+)-rgb-([a-z]+)\s*:\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*;/g,
	)) {
		const [, space, color, r, g, b] = m;
		const name = `--${space}-${color}`;
		const written = [r, g, b].map(Number).join(", ");
		const hex = paletteHex.get(name);
		if (!hex) wrong.push(`palette.css: --${space}-rgb-${color} has no ${name}`);
		else if (asTriple(hex) !== written)
			wrong.push(
				`palette.css: --${space}-rgb-${color} is ${written}, but ${name} is #${hex}`,
			);
	}
	assert.deepEqual(wrong, [], `\n${wrong.join("\n")}`);
});

test("no sheet writes a triple of its own", () => {
	const stray = [];
	for (const { name, text } of css) {
		if (name === "palette.css") continue;
		for (const m of withoutComments(text).matchAll(
			/(--[a-zA-Z0-9-]+)\s*:\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*;/g,
		))
			stray.push(`${name}: ${m[1]}`);
	}
	assert.deepEqual(
		stray,
		[],
		`written by hand outside the palette, so nothing keeps it in step: ${stray.join(", ")}`,
	);
});

// --- The palette is the specification, at a named point ---------------------

test("every palette color is the value the specification publishes", () => {
	const wrong = [];
	for (const [name, hex] of Object.entries(SPEC)) {
		const got = paletteHex.get(name);
		if (got === undefined) wrong.push(`${name} is not in palette.css`);
		else if (`#${got}` !== hex)
			wrong.push(`${name} is #${got}, the spec says ${hex}`);
	}
	assert.deepEqual(wrong, [], `\n${wrong.join("\n")}`);
});

test("the palette publishes nothing the specification does not", () => {
	const extra = [...paletteHex.keys()].filter((n) => !(n in SPEC));
	assert.deepEqual(
		extra,
		[],
		`not in the specification at the pinned commit: ${extra.join(", ")}`,
	);
});

test("the pinned commit is stated in the palette as well as here", () => {
	assert.match(
		paletteText,
		new RegExp(SPEC_COMMIT),
		"palette.css no longer names the commit this table was copied from",
	);
});

// --- Colors live in palette.css and nowhere else ---
// Comments and selectors are stripped first.

const COLOR_HEX =
	/#(?:[0-9A-Fa-f]{8}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{3})\b/g;
// Only a literal: `rgba(var(--x-rgb), .5)` reads the palette.
const COLOR_FN = /\b(?:rgba?|hsla?)\(\s*[\d.]/g;

function colorLiterals(name) {
	let text = withoutComments(read(name));
	if (name.endsWith(".js")) {
		// `:` before the slashes is a URL, not a comment.
		text = text.replace(/(^|[^:])\/\/.*$/gm, "$1");
	} else {
		text = text.replace(/[^{};]*\{/g, "");
	}
	return [
		...(text.match(COLOR_HEX) || []),
		...(text.match(COLOR_FN) || []),
	].map((s) => s.trim());
}

// Inside a data URI `#` is `%23`, which `COLOR_HEX` does not see, so each
// encoded color must be a spec value.
const ENCODED_HEX =
	/%23(?:[0-9A-Fa-f]{8}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{3})\b/g;

const encodedColors = (name) =>
	withoutComments(read(name)).match(ENCODED_HEX) || [];

// One literal per entry, with the reason it cannot be a name.
const COLOR_EXEMPT = {
	"init.js": [
		// draculaSetFavicon draws before any stylesheet exists.
		["#282A36", "favicon: drawn before a stylesheet exists"],
		["#BD93F9", "favicon: drawn before a stylesheet exists"],
	],
	"mobile.css": [
		// A mask reads alpha, so this is opacity.
		["#000", "mask stop: a mask reads alpha, so this is opacity"],
		["#000", "mask stop: a mask reads alpha, so this is opacity"],
	],
};

const ENCODED_EXEMPT = {
	"style.css": [
		["%23000", "mask stop: a mask reads alpha, so this is opacity"],
	],
};

// One allowance per literal, so a second copy is still reported.
function unexplained(found, allowed) {
	const left = [...allowed];
	const stray = [];
	for (const literal of found) {
		const at = left.indexOf(literal);
		if (at === -1) stray.push(literal);
		else left.splice(at, 1);
	}
	return stray;
}

function staleExemptions(table, lookup) {
	const dead = [];
	for (const [name, entries] of Object.entries(table)) {
		const found = lookup(name);
		for (const [literal, reason] of entries) {
			const at = found.indexOf(literal);
			if (at === -1) dead.push(`${name}: ${literal} (${reason})`);
			else found.splice(at, 1);
		}
	}
	return dead;
}

test("no color is written outside palette.css", () => {
	const stray = [];
	for (const name of FILES) {
		if (name === "palette.css") continue;
		const allowed = (COLOR_EXEMPT[name] || []).map(([literal]) => literal);
		for (const literal of unexplained(colorLiterals(name), allowed))
			stray.push(`${name}: ${literal}`);
	}
	assert.deepEqual(
		stray,
		[],
		`written outside palette.css: ${stray.join(", ")}. Define it in ` +
			`palette.css and read the name, or exempt it here with a reason.`,
	);
});

test("every color inside a data URI is a palette value", () => {
	const published = new Set(
		Object.values(SPEC).map((hex) => hex.toLowerCase()),
	);
	const stray = [];
	for (const name of FILES) {
		const allowed = (ENCODED_EXEMPT[name] || []).map(([literal]) => literal);
		for (const literal of unexplained(encodedColors(name), allowed))
			if (!published.has("#" + literal.slice(3).toLowerCase()))
				stray.push(`${name}: ${literal}`);
	}
	assert.deepEqual(
		stray,
		[],
		`not in the palette: ${stray.join(", ")}. A glyph takes its color from ` +
			`the spec like everything else, or is exempted here with a reason.`,
	);
});

test("no encoded-color exemption outlives its literal", () => {
	const dead = staleExemptions(ENCODED_EXEMPT, encodedColors);
	assert.deepEqual(
		dead,
		[],
		`exempted but no longer written: ${dead.join(", ")} - drop the entry`,
	);
});

test("no color exemption outlives its literal", () => {
	const dead = staleExemptions(COLOR_EXEMPT, colorLiterals);
	assert.deepEqual(
		dead,
		[],
		`exempted but no longer written: ${dead.join(", ")} - drop the entry`,
	);
});
