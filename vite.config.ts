import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

const VIRTUAL_SNAPSHOT_ID = 'virtual:exorift-project-snapshot';
const RESOLVED_VIRTUAL_SNAPSHOT_ID = `\0${VIRTUAL_SNAPSHOT_ID}`;

const ROOT_SNAPSHOT_FILES: Array<{relPath: string; language: string}> = [
  {relPath: 'index.html', language: 'html'},
  {relPath: 'metadata.json', language: 'json'},
  {relPath: 'package.json', language: 'json'},
  {relPath: 'tsconfig.json', language: 'json'},
  {relPath: 'vite.config.ts', language: 'ts'},
  {relPath: '.env.example', language: 'env'},
];

const SRC_ALLOWED_EXTS = new Set(['.ts', '.tsx', '.css']);

function detectLanguage(relPath: string): string {
  const lower = relPath.toLowerCase();
  if (lower.endsWith('.tsx')) return 'tsx';
  if (lower.endsWith('.ts')) return 'ts';
  if (lower.endsWith('.css')) return 'css';
  if (lower.endsWith('.json')) return 'json';
  if (lower.endsWith('.html')) return 'html';
  if (lower.endsWith('.md')) return 'markdown';
  if (lower.endsWith('.env.example')) return 'env';
  return 'text';
}

function detectCategory(relPath: string): 'config' | 'core' | 'components' | 'data' | 'utils' {
  if (!relPath.startsWith('src/')) return 'config';
  if (relPath.startsWith('src/components/')) return 'components';
  if (relPath.startsWith('src/data/')) return 'data';
  if (relPath.startsWith('src/utils/')) return 'utils';
  return 'core';
}

function describeAssetRole(relPath: string): string {
  const lower = relPath.toLowerCase();
  if (lower.includes('brand_logo_hd')) return 'Remastered HD ExOrifT logo (header, hero, footer, downloadable)';
  if (lower.includes('cinema_studio_cyan_violet')) return 'Primary Overview hero studio visual (cyan-violet suite)';
  if (lower.includes('cinema_studio_banner')) return 'Legacy studio banner retained from initial iteration';
  if (lower.includes('c8b4573c')) return 'Original user-uploaded source logo reference';
  if (lower.endsWith('.md')) return 'Historical reference technical specification attachment';
  return 'Static application asset';
}

function walkDirFiles(absDir: string, rootDir: string, filterFn: (relPath: string) => boolean): string[] {
  if (!fs.existsSync(absDir)) return [];
  const results: string[] = [];
  const entries = fs.readdirSync(absDir, {withFileTypes: true});
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(absDir, entry.name);
    const relPath = path.relative(rootDir, fullPath).replace(/\\/g, '/');
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;
      results.push(...walkDirFiles(fullPath, rootDir, filterFn));
    } else if (entry.isFile() && filterFn(relPath)) {
      results.push(relPath);
    }
  }
  return results;
}

function exoriftProjectSnapshotPlugin(): Plugin {
  const rootDir = path.resolve(__dirname);

  return {
    name: 'exorift-project-snapshot',
    resolveId(id) {
      if (id === VIRTUAL_SNAPSHOT_ID) {
        return RESOLVED_VIRTUAL_SNAPSHOT_ID;
      }
      return null;
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_SNAPSHOT_ID) {
        return null;
      }

      const files: Array<{
        path: string;
        category: 'config' | 'core' | 'components' | 'data' | 'utils';
        language: string;
        lines: number;
        bytes: number;
        content: string;
      }> = [];

      // Explicit safe root config allowlist (never reads .env or private credentials)
      for (const item of ROOT_SNAPSHOT_FILES) {
        const abs = path.join(rootDir, item.relPath);
        if (!fs.existsSync(abs)) continue;
        const content = fs.readFileSync(abs, 'utf8');
        files.push({
          path: item.relPath,
          category: 'config',
          language: item.language,
          lines: content.split('\n').length,
          bytes: Buffer.byteLength(content, 'utf8'),
          content,
        });
      }

      // Text source files strictly inside src/ (excluding binary assets)
      const srcFiles = walkDirFiles(path.join(rootDir, 'src'), rootDir, (relPath) => {
        if (relPath.startsWith('src/assets/')) return false;
        return SRC_ALLOWED_EXTS.has(path.extname(relPath).toLowerCase());
      }).sort();

      for (const relPath of srcFiles) {
        const abs = path.join(rootDir, relPath);
        const content = fs.readFileSync(abs, 'utf8');
        files.push({
          path: relPath,
          category: detectCategory(relPath),
          language: detectLanguage(relPath),
          lines: content.split('\n').length,
          bytes: Buffer.byteLength(content, 'utf8'),
          content,
        });
      }

      // Static & binary assets metadata only (no binary payloads inlined)
      const assetRelPaths = [
        ...walkDirFiles(path.join(rootDir, 'src/assets'), rootDir, () => true),
        ...walkDirFiles(path.join(rootDir, 'public'), rootDir, () => true),
      ].sort();

      const assets = assetRelPaths.map((relPath) => {
        const abs = path.join(rootDir, relPath);
        const stat = fs.statSync(abs);
        return {
          path: relPath,
          ext: path.extname(relPath).toLowerCase().replace('.', '') || 'bin',
          sizeBytes: stat.size,
          role: describeAssetRole(relPath),
        };
      });

      const snapshot = {
        generatedAt: new Date().toISOString(),
        projectName: 'ExOrifT',
        files,
        assets,
      };

      return `export const PROJECT_SNAPSHOT = ${JSON.stringify(snapshot)};\nexport default PROJECT_SNAPSHOT;\n`;
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      exoriftProjectSnapshotPlugin(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
