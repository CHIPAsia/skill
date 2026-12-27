#! /usr/bin/env node
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'SKILL.md');
const skillDir = path.join(process.cwd(), 'chip-skill');
const dest = path.join(skillDir, 'SKILL.md');
const relativeDest = path.relative(process.cwd(), dest);

function install() {
  let dirStat;
  try {
    dirStat = fs.lstatSync(skillDir);
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
    fs.mkdirSync(skillDir);
    dirStat = fs.lstatSync(skillDir);
  }
  if (dirStat.isSymbolicLink() || !dirStat.isDirectory()) {
    throw new Error('Refusing to install: existing "chip-skill" is not a real directory');
  }

  try {
    const destStat = fs.lstatSync(dest);
    if (destStat.isSymbolicLink() || !destStat.isFile()) {
      throw new Error(`Refusing to overwrite ${relativeDest}: existing path is not a regular file`);
    }
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
  }

  const O_NOFOLLOW = fs.constants.O_NOFOLLOW || 0;
  const fd = fs.openSync(
    dest,
    fs.constants.O_WRONLY | fs.constants.O_CREAT | fs.constants.O_TRUNC | O_NOFOLLOW,
    0o644
  );
  try {
    if (!fs.fstatSync(fd).isFile()) {
      throw new Error(`Refusing to write ${relativeDest}: target is not a regular file`);
    }
    fs.writeFileSync(fd, fs.readFileSync(src));
  } finally {
    fs.closeSync(fd);
  }
  console.log(`Added CHIP Payment Gateway skill to ${relativeDest}`);
}

try {
  install();
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
