import fs from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';

const rootDir = process.cwd();
const outDir = path.join(rootDir, 'out');
const distDir = path.join(rootDir, 'dist');
const replacements = [
  {
    type: 'replace',
    target: path.join(rootDir, 'app', 'news', 'digest', 'page.js'),
    source: path.join(rootDir, 'scripts', 'netlify', 'digest-page.js'),
  },
  {
    type: 'replace',
    target: path.join(rootDir, 'app', 'news', 'live', 'page.js'),
    source: path.join(rootDir, 'scripts', 'netlify', 'live-page.js'),
  },
  {
    type: 'remove',
    target: path.join(rootDir, 'app', '@modal', '(.)news', '[id]', 'page.js'),
  },
];

function run(command, args, env = process.env) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: rootDir,
      stdio: 'inherit',
      shell: process.platform === 'win32',
      env,
    });

    child.on('exit', (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      reject(new Error(`Command failed: ${command} ${args.join(' ')}`));
    });

    child.on('error', reject);
  });
}

async function recreateDir(target) {
  await fs.rm(target, { recursive: true, force: true });
  await fs.mkdir(target, { recursive: true });
}

async function copyDir(source, target) {
  await recreateDir(target);
  await fs.cp(source, target, { recursive: true });
}

async function main() {
  await fs.rm(outDir, { recursive: true, force: true });
  await fs.rm(distDir, { recursive: true, force: true });

  const backups = await Promise.all(
    replacements.map(async (file) => ({
      type: file.type,
      target: file.target,
      original: await fs.readFile(file.target, 'utf8'),
      replacement: file.type === 'replace' ? await fs.readFile(file.source, 'utf8') : null,
    })),
  );

  try {
    await Promise.all(
      backups.map((file) => {
        if (file.type === 'remove') {
          return fs.rm(file.target, { force: true });
        }

        return fs.writeFile(file.target, file.replacement, 'utf8');
      }),
    );

    await run('node', ['node_modules/next/dist/bin/next', 'build'], {
      ...process.env,
      STATIC_EXPORT: '1',
    });

    await copyDir(outDir, distDir);
    console.log(`Static export copied to ${distDir}`);
  } finally {
    await Promise.all(
      backups.map((file) => fs.writeFile(file.target, file.original, 'utf8')),
    );
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
