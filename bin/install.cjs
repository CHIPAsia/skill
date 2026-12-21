#! /usr/bin/env node
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '../skills/chip-payment-gateway-integration');

fs.rmSync('chip-skill', { recursive: true, force: true });
fs.cpSync(src, 'chip-skill', { recursive: true });
console.log('Added CHIP Collect skill to chip-skill/SKILL.md');
