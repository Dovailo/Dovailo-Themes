import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const THEMES_DIR = path.join(ROOT_DIR, 'themes');

const THEME_ID_REGEX = /^[a-z0-9][a-z0-9-]{1,47}$/;
const RESERVED_IDS = new Set(['default', 'builtin', 'system', 'safe', 'none']);
const ALLOWED_EXTS = new Set([
	'.js', '.mjs', '.css', '.json',
	'.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.ico',
	'.woff', '.woff2', '.ttf', '.otf'
]);
const ALLOWED_SLOTS = new Set([
	'layout', 'aside', 'header', 'mobile-subnav', 'mobile-tabbar',
	'login', 'email', 'content', 'star', 'trash', 'send', 'draft', '404'
]);
const ALLOWED_WIDGETS = new Set(['app-root', 'header-extra', 'login-extra']);
const CSS_VAR_KEY_REGEX = /^--[a-zA-Z0-9_-]{1,64}$/;

const MAX_FILES = 80;
const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2MB
const MAX_TOTAL_BYTES = 15 * 1024 * 1024; // 15MB (OSS limit; KV warns above 5MB)
const KV_WARN_BYTES = 5 * 1024 * 1024;

function walkFiles(dir, baseDir = dir) {
	const results = [];
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		if (entry.name.startsWith('.') || entry.name === '__MACOSX' || entry.name === 'Thumbs.db') {
			continue;
		}
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			results.push(...walkFiles(fullPath, baseDir));
		} else if (entry.isFile()) {
			const relPath = path.relative(baseDir, fullPath).replace(/\\/g, '/');
			const stat = fs.statSync(fullPath);
			results.push({ relPath, fullPath, size: stat.size });
		}
	}
	return results;
}

export function validateThemeDir(themeDirName) {
	const dirPath = path.join(THEMES_DIR, themeDirName);
	if (!fs.existsSync(dirPath) || !fs.statSync(dirPath).isDirectory()) {
		throw new Error(`Theme directory not found: ${themeDirName}`);
	}

	const files = walkFiles(dirPath);
	if (files.length === 0) {
		throw new Error(`[${themeDirName}] Theme directory is empty`);
	}
	if (files.length > MAX_FILES) {
		throw new Error(`[${themeDirName}] Too many files (${files.length} > ${MAX_FILES})`);
	}

	const fileMap = new Map();
	let totalSize = 0;

	for (const f of files) {
		const ext = path.extname(f.relPath).toLowerCase();
		if (!ALLOWED_EXTS.has(ext)) {
			throw new Error(`[${themeDirName}] Disallowed file extension: ${f.relPath}`);
		}
		for (const seg of f.relPath.split('/')) {
			if (!/^[a-zA-Z0-9._-]+$/.test(seg)) {
				throw new Error(`[${themeDirName}] Illegal characters in path: ${f.relPath}`);
			}
		}
		if (f.size > MAX_FILE_BYTES) {
			throw new Error(`[${themeDirName}] File exceeds 2MB limit: ${f.relPath} (${f.size} bytes)`);
		}
		totalSize += f.size;
		fileMap.set(f.relPath, f);
	}

	if (totalSize > MAX_TOTAL_BYTES) {
		throw new Error(`[${themeDirName}] Total size exceeds 15MB limit (${totalSize} bytes)`);
	}

	const manifestFile = fileMap.get('theme.json');
	if (!manifestFile) {
		throw new Error(`[${themeDirName}] Missing required theme.json`);
	}

	let manifest;
	try {
		manifest = JSON.parse(fs.readFileSync(manifestFile.fullPath, 'utf-8'));
	} catch (err) {
		throw new Error(`[${themeDirName}] Invalid theme.json: ${err.message}`);
	}

	const id = String(manifest.id || '').trim().toLowerCase();
	if (!THEME_ID_REGEX.test(id) || RESERVED_IDS.has(id)) {
		throw new Error(`[${themeDirName}] Invalid theme id "${manifest.id}"`);
	}
	if (id !== themeDirName) {
		throw new Error(`[${themeDirName}] Directory name must match theme.json id ("${id}")`);
	}
	if (!String(manifest.name || '').trim()) {
		throw new Error(`[${themeDirName}] Missing required field: name`);
	}
	if (Number(manifest.specVersion ?? 1) !== 1) {
		throw new Error(`[${themeDirName}] Unsupported specVersion: ${manifest.specVersion}`);
	}

	if (manifest.entry) {
		const ext = path.extname(manifest.entry).toLowerCase();
		if (ext !== '.js' && ext !== '.mjs') {
			throw new Error(`[${themeDirName}] entry must be .js or .mjs: ${manifest.entry}`);
		}
		if (!fileMap.has(manifest.entry)) {
			throw new Error(`[${themeDirName}] Referenced entry file missing: ${manifest.entry}`);
		}
	}

	if (manifest.preview) {
		if (!fileMap.has(manifest.preview)) {
			throw new Error(`[${themeDirName}] Referenced preview file missing: ${manifest.preview}`);
		}
	}

	if (Array.isArray(manifest.styles)) {
		for (const stylePath of manifest.styles) {
			if (path.extname(stylePath).toLowerCase() !== '.css') {
				throw new Error(`[${themeDirName}] styles entry must be .css: ${stylePath}`);
			}
			if (!fileMap.has(stylePath)) {
				throw new Error(`[${themeDirName}] Referenced stylesheet missing: ${stylePath}`);
			}
		}
	}

	if (Array.isArray(manifest.slots)) {
		for (const slot of manifest.slots) {
			if (!ALLOWED_SLOTS.has(slot)) {
				throw new Error(`[${themeDirName}] Disallowed slot in theme.json: ${slot}`);
			}
		}
	}

	if (Array.isArray(manifest.widgets)) {
		for (const widget of manifest.widgets) {
			if (!ALLOWED_WIDGETS.has(widget)) {
				throw new Error(`[${themeDirName}] Disallowed widget in theme.json: ${widget}`);
			}
		}
	}

	for (const mode of ['light', 'dark']) {
		const vars = manifest.variables?.[mode];
		if (vars && typeof vars === 'object') {
			for (const [k, v] of Object.entries(vars)) {
				if (!CSS_VAR_KEY_REGEX.test(k)) {
					throw new Error(`[${themeDirName}] Invalid CSS variable name in variables.${mode}: ${k}`);
				}
				const lower = String(v ?? '').toLowerCase();
				if (lower.includes('</style') || lower.includes('@import') || lower.includes('javascript:')) {
					throw new Error(`[${themeDirName}] Unsafe CSS variable value for ${k}`);
				}
			}
		}
	}

	const warnings = [];
	if (totalSize > KV_WARN_BYTES) {
		warnings.push(`Total size ${(totalSize / 1024 / 1024).toFixed(2)}MB exceeds KV 5MB limit (requires R2/S3)`);
	}

	return {
		id,
		manifest,
		files,
		totalSize,
		warnings
	};
}

export function listThemeDirNames() {
	if (!fs.existsSync(THEMES_DIR)) return [];
	return fs.readdirSync(THEMES_DIR, { withFileTypes: true })
		.filter(d => d.isDirectory() && !d.name.startsWith('.'))
		.map(d => d.name)
		.sort();
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
	const targets = process.argv.slice(2);
	const names = targets.length > 0 ? targets : listThemeDirNames();
	if (names.length === 0) {
		console.log('No themes found in themes/');
		process.exit(0);
	}
	let failed = false;
	for (const name of names) {
		try {
			const res = validateThemeDir(name);
			console.log(`✓ ${res.id} v${res.manifest.version} (${res.files.length} files, ${(res.totalSize / 1024).toFixed(1)} KB)`);
			for (const warn of res.warnings) {
				console.warn(`  ⚠ ${warn}`);
			}
		} catch (err) {
			console.error(`✗ ${err.message}`);
			failed = true;
		}
	}
	if (failed) process.exit(1);
}
