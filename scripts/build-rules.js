#!/usr/bin/env node

const fs = require("node:fs");
const path = require("node:path");

const repoRoot = path.resolve(__dirname, "..");
const rulesDir = path.join(repoRoot, "rules");
const surgeDir = path.join(repoRoot, "generated", "surge");
const clashDir = path.join(repoRoot, "generated", "clash");

const allowedPrefixes = new Set([
  "DOMAIN",
  "DOMAIN-SUFFIX",
  "DOMAIN-KEYWORD",
  "IP-CIDR",
  "IP-CIDR6",
  "IP-ASN",
]);

function readRuleLines(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");

  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => {
      const prefix = line.split(",", 1)[0];
      if (!allowedPrefixes.has(prefix)) {
        throw new Error(`Unsupported rule type "${prefix}" in ${path.basename(filePath)}`);
      }
      return line;
    });
}

function buildSurge(name, rules) {
  const header = [
    `# NAME: ${name}`,
    "# GENERATED: true",
    "# SOURCE: rules/" + name + ".txt",
    "# DO NOT EDIT: edit the source rule file and rerun scripts/build-rules.js",
    "",
  ];
  return header.concat(rules).join("\n") + "\n";
}

function buildClash(name, rules) {
  const lines = [
    `# NAME: ${name}`,
    "# GENERATED: true",
    "# SOURCE: rules/" + name + ".txt",
    "# DO NOT EDIT: edit the source rule file and rerun scripts/build-rules.js",
    "payload:",
    ...rules.map((rule) => `  - ${rule}`),
    "",
  ];
  return lines.join("\n");
}

function main() {
  const files = fs
    .readdirSync(rulesDir)
    .filter((name) => name.endsWith(".txt"))
    .sort();

  for (const file of files) {
    const name = path.basename(file, ".txt");
    const sourcePath = path.join(rulesDir, file);
    const rules = readRuleLines(sourcePath);

    fs.writeFileSync(path.join(surgeDir, `${name}.list`), buildSurge(name, rules));
    fs.writeFileSync(path.join(clashDir, `${name}.yaml`), buildClash(name, rules));
    console.log(`built ${name} (${rules.length} rules)`);
  }
}

main();
