#! /usr/bin/env node
const fs = require('fs');
const path = require('path');

const srcRoot = path.join(__dirname, '..', 'skills', 'chip-payment-gateway-integration');
const destRoot = path.join(process.cwd(), 'chip-skill');
const O_NOFOLLOW = fs.constants.O_NOFOLLOW || 0;

function relative(p) {
  return path.relative(process.cwd(), p) || '.';
}

function assertRealDirectory(p, label) {
  let stat;
  try {
    stat = fs.lstatSync(p);
  } catch (err) {
    if (err.code === 'ENOENT') return false;
    throw err;
  }
  if (stat.isSymbolicLink() || !stat.isDirectory()) {
    throw new Error(`Refusing to install: ${label} is not a real directory`);
  }
  return true;
}

function ensureRealDirectory(p) {
  if (assertRealDirectory(p, `"${relative(p)}"`)) return;
  try {
    fs.mkdirSync(p);
  } catch (err) {
    if (err.code !== 'EEXIST') throw err;
  }
  if (!assertRealDirectory(p, `"${relative(p)}"`)) {
    throw new Error(`Refusing to install: "${relative(p)}" could not be created`);
  }
}

function copyFile(src, dest) {
  let destStat;
  try {
    destStat = fs.lstatSync(dest);
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }
  if (destStat && (destStat.isSymbolicLink() || !destStat.isFile())) {
    throw new Error(`Refusing to overwrite ${relative(dest)}: existing path is not a regular file`);
  }

  const fd = fs.openSync(
    dest,
    fs.constants.O_WRONLY | fs.constants.O_CREAT | fs.constants.O_TRUNC | O_NOFOLLOW,
    0o644
  );
  try {
    if (!fs.fstatSync(fd).isFile()) {
      throw new Error(`Refusing to write ${relative(dest)}: target is not a regular file`);
    }
    fs.writeFileSync(fd, fs.readFileSync(src));
  } finally {
    fs.closeSync(fd);
  }
}

function copyDir(src, dest) {
  ensureRealDirectory(dest);

  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isSymbolicLink()) {
      throw new Error(`Refusing to install: source entry "${relative(srcPath)}" is a symlink`);
    }
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      copyFile(srcPath, destPath);
    } else {
      throw new Error(`Refusing to install: source entry "${relative(srcPath)}" is not a file or directory`);
    }
  }
}

function install() {
  if (!assertRealDirectory(srcRoot, `"${relative(srcRoot)}"`)) {
    throw new Error(`Refusing to install: source directory "${relative(srcRoot)}" is missing`);
  }
  copyDir(srcRoot, destRoot);
  console.log('Added CHIP Collect skill to chip-skill/SKILL.md');
}

try {
  install();
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
