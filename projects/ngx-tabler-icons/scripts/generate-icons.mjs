import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const REPO_OWNER = process.env.TABLER_ICONS_OWNER ?? 'tabler';
const REPO_NAME = process.env.TABLER_ICONS_REPO ?? 'tabler-icons';
const REPO_REF = process.env.TABLER_ICONS_REF ?? 'main';

const PROJECT_ROOT = resolve(__dirname, '..');
const LIB_ROOT = resolve(__dirname, '../src/lib');
const ICONS_ENTRYPOINT_ROOT = resolve(PROJECT_ROOT, 'icons');
const ICONS_DEST_DIR = resolve(ICONS_ENTRYPOINT_ROOT, 'svg');
const ICONS_INDEX_FILE = resolve(ICONS_ENTRYPOINT_ROOT, 'index.ts');
const ICON_NAMES_FILE = resolve(LIB_ROOT, 'icon-names.generated.ts');

const OUTLINE_SVG_ATTRS = [
  'xmlns="http://www.w3.org/2000/svg"',
  'viewBox="0 0 24 24"',
  'fill="none"',
  'stroke="currentColor"',
  'stroke-width="2"',
  'stroke-linecap="round"',
  'stroke-linejoin="round"',
].join(' ');

const FILLED_SVG_ATTRS = [
  'xmlns="http://www.w3.org/2000/svg"',
  'viewBox="0 0 24 24"',
  'fill="currentColor"',
  'stroke="currentColor"',
].join(' ');

const ICON_VARIANTS = [
  { dir: 'outline', suffix: '', svgAttrs: OUTLINE_SVG_ATTRS },
  { dir: 'filled', suffix: '-filled', svgAttrs: FILLED_SVG_ATTRS },
];

function toUpperCamelCase(value) {
  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join('');
}

function stripComments(svg) {
  return svg.replace(/<!--[\s\S]*?-->/g, '');
}

function normalizeSvg(svg, svgAttrs) {
  return stripComments(svg)
    .replace(/<svg[^>]*>/, `<svg ${svgAttrs}>`)
    .replace(/\r?\n/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/>\s+</g, '><')
    .trim();
}

function getTarballUrl(owner, repo, ref) {
  return `https://codeload.github.com/${owner}/${repo}/tar.gz/refs/heads/${ref}`;
}

function downloadRepoSnapshot(tempDir) {
  const tarballPath = join(tempDir, 'repo.tar.gz');
  const branchUrl = getTarballUrl(REPO_OWNER, REPO_NAME, REPO_REF);
  const tagUrl = `https://codeload.github.com/${REPO_OWNER}/${REPO_NAME}/tar.gz/refs/tags/${REPO_REF}`;

  try {
    execSync(`curl -fLsS \"${branchUrl}\" -o \"${tarballPath}\"`, {
      stdio: 'inherit',
    });
  } catch {
    execSync(`curl -fLsS \"${tagUrl}\" -o \"${tarballPath}\"`, {
      stdio: 'inherit',
    });
  }

  execSync(`tar -xzf \"${tarballPath}\" -C \"${tempDir}\"`, { stdio: 'inherit' });

  const extractedDir = readdirSync(tempDir, { withFileTypes: true }).find(
    (entry) => entry.isDirectory() && entry.name.startsWith(`${REPO_NAME}-`)
  );

  if (!extractedDir) {
    throw new Error('Unable to find extracted tabler-icons directory.');
  }

  return join(tempDir, extractedDir.name);
}

function ensureDir(path) {
  mkdirSync(path, { recursive: true });
}

function main() {
  const tempDir = mkdtempSync(join(tmpdir(), 'ngx-tabler-icons-'));

  try {
    console.log(`Downloading ${REPO_OWNER}/${REPO_NAME}@${REPO_REF} from GitHub...`);
    const repoDir = downloadRepoSnapshot(tempDir);

    const exports = [];
    const iconNames = [];

    rmSync(resolve(LIB_ROOT, 'icons'), { recursive: true, force: true });
    rmSync(ICONS_DEST_DIR, { recursive: true, force: true });
    ensureDir(ICONS_DEST_DIR);
    ensureDir(ICONS_ENTRYPOINT_ROOT);

    for (const variant of ICON_VARIANTS) {
      const sourceDir = join(repoDir, 'icons', variant.dir);
      const sourceFiles = readdirSync(sourceDir)
        .filter((filename) => filename.endsWith('.svg'))
        .sort();

      for (const filename of sourceFiles) {
        const baseName = filename.slice(0, -4);
        const iconName = `${baseName}${variant.suffix}`;
        const iconExportName = `Icon${toUpperCamelCase(iconName)}`;

        const rawSvg = readFileSync(join(sourceDir, filename), 'utf-8');
        const normalizedSvg = normalizeSvg(rawSvg, variant.svgAttrs);

        const targetFile = join(ICONS_DEST_DIR, `${iconName}.ts`);
        const tsContent = `export const ${iconExportName} = \`${normalizedSvg}\`;\n`;

        writeFileSync(targetFile, tsContent, 'utf-8');

        exports.push({ iconName, iconExportName });
        iconNames.push(iconName);
      }
    }

    const indexContent = exports
      .map((icon) => `export { ${icon.iconExportName} } from './svg/${icon.iconName}';`)
      .join('\n');

    writeFileSync(ICONS_INDEX_FILE, `${indexContent}\n`, 'utf-8');

    const iconNameTypes = iconNames.map((name) => `  '${name}',`).join('\n');
    const iconExportTypes = exports
      .map((icon) => `  '${icon.iconExportName}'`)
      .join(' |\n');

    const namesContent = `export const iconNames = [\n${iconNameTypes}\n] as const;\n\nexport type IconName = (typeof iconNames)[number];\n\nexport type IconExportName =\n${iconExportTypes};\n`;

    writeFileSync(ICON_NAMES_FILE, namesContent, 'utf-8');

    console.log(`Generated ${exports.length} icons.`);
    console.log(`- ${ICONS_INDEX_FILE}`);
    console.log(`- ${ICON_NAMES_FILE}`);
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }
}

main();
