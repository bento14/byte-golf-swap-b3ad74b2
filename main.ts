import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input').shift();
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
