#! /usr/bin/env node
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '../skills/chip-payment-gateway-integration');

fs.cpSync(src, 'chip-skill', { recursive: true });
console.log('Added CHIP Collect skill to chip-skill/SKILL.md');
