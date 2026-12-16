import { readFileSync, existsSync, statSync, readdirSync, appendFileSync } from "node:fs";
import { join, extname } from "node:path";

const root = process.cwd();
const changedFiles = readFileSync(process.argv[2], "utf8").split("\n").map((line) => line.trim()).filter(Boolean);
const errors = [];
const riskNotes = [];
const NAME_PATTERN = /^[a-z0-9][a-z0-9-]*$/;
const RESERVED_PREFIXES = ["claude-", "anthropic-", "anthropics-", "cc-plugin-"];
const MARKETPLACE_FILE = ".claude-plugin/marketplace.json";
const SCRIPT_EXTENSIONS = new Set([".sh", ".bash", ".zsh", ".js", ".mjs", ".cjs", ".ts", ".py", ".rb", ".ps1", ".go", ".exe", ".bin"]);

const readJson = (path) => {
  try {
    return JSON.parse(readFileSync(join(root, path), "utf8"));
  } catch (error) {
    errors.push(`${path} is not valid JSON: ${error.message}`);
    return null;
  }
};

const walk = (dir) =>
  readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });

const pluginFiles = changedFiles.filter((file) => file.startsWith("plugins/"));
const otherFiles = changedFiles.filter((file) => !file.startsWith("plugins/") && file !== MARKETPLACE_FILE);
const touchedPlugins = [...new Set(pluginFiles.map((file) => file.split("/")[1]))];

if (pluginFiles.length > 0 && otherFiles.length > 0) {
  errors.push(`A plugin pull request may change only plugins/<name>/ and ${MARKETPLACE_FILE}. Move these changes to a separate pull request: ${otherFiles.join(", ")}`);
}

if (touchedPlugins.length > 1) {
  errors.push(`A pull request may change one plugin at a time. This one changes: ${touchedPlugins.join(", ")}`);
}

const marketplace = readJson(MARKETPLACE_FILE);
const entries = marketplace?.plugins ?? [];
const entryNames = entries.map((entry) => entry.name);

entryNames
  .filter((name, index) => entryNames.indexOf(name) !== index)
  .forEach((name) => errors.push(`Duplicate marketplace entry: ${name}`));

entries.forEach((entry) => {
  if (typeof entry.source !== "string" || entry.source !== `./plugins/${entry.name}`) {
    errors.push(`Marketplace entry "${entry.name}" must use the source "./plugins/${entry.name}"`);
  } else if (!existsSync(join(root, entry.source))) {
    errors.push(`Marketplace entry "${entry.name}" points to a missing folder: ${entry.source}`);
  }
});

const sorted = [...entryNames].sort((a, b) => a.localeCompare(b));
if (sorted.join() !== entryNames.join()) {
  errors.push(`Keep the plugins array in ${MARKETPLACE_FILE} sorted by name`);
}

touchedPlugins.forEach((name) => {
  const dir = join("plugins", name);
  if (!existsSync(join(root, dir))) {
    if (entryNames.includes(name)) {
      errors.push(`Plugin folder ${dir} was removed but its marketplace entry is still there`);
    }
    return;
  }

  if (!NAME_PATTERN.test(name)) {
    errors.push(`Plugin name "${name}" must be kebab-case: lowercase letters, digits and hyphens`);
  }
  if (RESERVED_PREFIXES.some((prefix) => name.toLowerCase().startsWith(prefix))) {
    errors.push(`Plugin name "${name}" uses a reserved prefix: ${RESERVED_PREFIXES.join(", ")}`);
  }
  if (!entryNames.includes(name)) {
    errors.push(`Add an entry for "${name}" to ${MARKETPLACE_FILE}`);
  }
  if (!existsSync(join(root, dir, "README.md"))) {
    errors.push(`${dir}/README.md is missing`);
  }

  const manifestPath = join(dir, ".claude-plugin", "plugin.json");
  if (!existsSync(join(root, manifestPath))) {
    errors.push(`${manifestPath} is missing`);
    return;
  }

  const manifest = readJson(manifestPath);
  if (!manifest) {
    return;
  }
  if (manifest.name !== name) {
    errors.push(`${manifestPath} name must be "${name}", the same as its folder`);
  }
  if (!/^\d+\.\d+\.\d+/.test(manifest.version ?? "")) {
    errors.push(`${manifestPath} needs a version such as 1.0.0`);
  }
  if (!manifest.description) {
    errors.push(`${manifestPath} needs a description`);
  }
  if (!manifest.author?.name) {
    errors.push(`${manifestPath} needs author.name`);
  }
  if (!manifest.license) {
    errors.push(`${manifestPath} needs a license, for example MIT`);
  }

  const files = walk(dir);
  const has = (relative) => existsSync(join(root, dir, relative));

  if (has("hooks/hooks.json") || manifest.hooks) {
    riskNotes.push("Hooks: commands that run automatically on Claude Code events");
  }
  if (has(".mcp.json") || manifest.mcpServers) {
    riskNotes.push("MCP servers: processes or remote endpoints Claude can call");
  }
  if (has(".lsp.json") || manifest.lspServers) {
    riskNotes.push("LSP servers: language server processes");
  }
  if (has("monitors/monitors.json") || manifest.experimental?.monitors) {
    riskNotes.push("Monitors: background processes");
  }
  if (has("bin") && statSync(join(root, dir, "bin")).isDirectory()) {
    riskNotes.push("bin/: executables added to the Bash PATH");
  }
  if (manifest.userConfig) {
    riskNotes.push("userConfig: values the user is asked for, check for secrets handling");
  }

  const scripts = files.filter((file) => SCRIPT_EXTENSIONS.has(extname(file).toLowerCase()));
  if (scripts.length > 0) {
    riskNotes.push(`Executable or script files: ${scripts.join(", ")}`);
  }
});

const summary = [
  "## Plugin checks",
  "",
  errors.length === 0 ? "All structure checks passed." : "Fix these before review:",
  ...errors.map((error) => `- ${error}`),
  "",
  "## Elevated review",
  "",
  riskNotes.length === 0 ? "Instructions only: skills, agents or commands with no executable parts." : "This plugin runs code. It needs a careful review of:",
  ...riskNotes.map((note) => `- ${note}`),
  "",
].join("\n");

console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) {
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
}

process.exit(errors.length === 0 ? 0 : 1);
