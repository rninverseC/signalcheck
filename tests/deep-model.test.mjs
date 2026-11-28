import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkDeep, createTokenizer, loadDeepModel } from '../dist/deep-model.mjs';

const read = path => readFileSync(new URL(path, import.meta.url));
const config = JSON.parse(read('../dist/models/email-transformer.json'));
const fixtures = JSON.parse(read('./fixtures/email-transformer-parity.json'));
const html = read('../dist/index.html').toString();

test('the page connects only to its own origin, so emails cannot leave the device', () => {
  const policy = html.match(/Content-Security-Policy" content="([^"]+)"/)[1];
  assert.match(policy, /connect-src 'self';/);
  assert.match(policy, /script-src 'self' 'wasm-unsafe-eval';/);
});

test('the JavaScript tokenizer matches the Python tokenizer used in training', () => {
  const tokenize = createTokenizer(config.vocab, config.max_seq_length);
  for (const fixture of fixtures) {
    const { ids, truncated } = tokenize(fixture.message);
    assert.deepEqual(ids, fixture.input_ids, fixture.message.slice(0, 60));
    assert.equal(truncated, fixture.truncated);
  }
});

// int8 kernels differ slightly between native and WebAssembly ONNX Runtime; margins span about ±8.
test('in-browser runtime scores match the Python ONNX scores', async () => {
  const fetcher = async url => {
    const body = read(new URL(url).pathname);
    return { ok: true, json: async () => JSON.parse(body), arrayBuffer: async () => body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength) };
  };
  await loadDeepModel({ fetcher });
  for (const fixture of fixtures) {
    const result = await checkDeep({ message: fixture.message });
    assert.ok(Math.abs(result.margin - fixture.margin) < 0.15, `${result.margin} vs ${fixture.margin}`);
    assert.equal(result.matched, fixture.margin >= config.threshold);
    assert.equal(result.threshold, config.threshold);
  }
});
