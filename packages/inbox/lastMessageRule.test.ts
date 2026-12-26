import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

test('no style rule finds the last message by its position', () => {
  // WebKit restyles every message in the thread on each insert for one such rule: 100 ms on a 458-message chat.
  const css = readFileSync(join(import.meta.dir, 'inbox.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  expect(css.match(/\.ib-message[^\s,{>+~]*:(?:last|only|nth-last)-(?:of-type|child)[^{]*/g)).toBeNull();
});
