// Optional deeper email check: a fine-tuned MiniLM transformer (int8 ONNX) run on
// this device with ONNX Runtime Web. Nothing is sent anywhere. The model (~23 MB)
// and runtime (~15 MB) download from this site only when the visitor opts in.
export const DEEP_MINIMUM_WORDS = 20;
const MODEL_URL = new URL('./models/email-transformer.onnx', import.meta.url);
const CONFIG_URL = new URL('./models/email-transformer.json?v=1', import.meta.url);
const RUNTIME_URL = new URL('./vendor/onnxruntime-web/ort.wasm.min.mjs', import.meta.url);
const CJK = [[0x4e00, 0x9fff], [0x3400, 0x4dbf], [0x20000, 0x2a6df], [0x2a700, 0x2b73f], [0x2b740, 0x2b81f], [0x2b820, 0x2ceaf], [0xf900, 0xfaff], [0x2f800, 0x2fa1f]];

const isCjk = code => CJK.some(([low, high]) => code >= low && code <= high);
const isWhitespace = char => /^[ \t\n\r\p{Zs}]$/u.test(char);
const isControl = char => !/^[\t\n\r]$/.test(char) && /^\p{C}$/u.test(char);
const isPunctuation = char => /^[!-/:-@[-`{-~]$/.test(char) || /^\p{P}$/u.test(char);

// Same steps as the Hugging Face BERT uncased tokenizer used in training:
// clean text, space out CJK characters, strip accents, lowercase, split on
// whitespace and punctuation, then greedy longest-match WordPiece.
export function createTokenizer(vocab, maxLength = 256) {
  const ids = new Map(vocab.map((token, index) => [token, index]));
  const [cls, sep, unk] = ['[CLS]', '[SEP]', '[UNK]'].map(token => ids.get(token));
  const wordPiece = word => {
    const chars = [...word];
    if (chars.length > 100) return [unk];
    const pieces = [];
    for (let start = 0; start < chars.length;) {
      let end = chars.length, found;
      for (; end > start; end -= 1) {
        const piece = (start ? '##' : '') + chars.slice(start, end).join('');
        if (ids.has(piece)) { found = ids.get(piece); break; }
      }
      if (found === undefined) return [unk];
      pieces.push(found); start = end;
    }
    return pieces;
  };
  return text => {
    let cleaned = '';
    for (const char of text) {
      const code = char.codePointAt(0);
      if (code === 0 || code === 0xfffd || isControl(char)) continue;
      cleaned += isWhitespace(char) ? ' ' : isCjk(code) ? ` ${char} ` : char;
    }
    cleaned = cleaned.normalize('NFD').replace(/\p{Mn}/gu, '').toLowerCase();
    const words = [];
    for (const chunk of cleaned.split(' ')) {
      let word = '';
      for (const char of chunk) {
        if (isPunctuation(char)) { if (word) words.push(word); words.push(char); word = ''; } else word += char;
      }
      if (word) words.push(word);
    }
    const pieces = words.flatMap(wordPiece);
    return { ids: [cls, ...pieces.slice(0, maxLength - 2), sep], truncated: pieces.length > maxLength - 2 };
  };
}

let loading = null;
export function loadDeepModel({ fetcher = globalThis.fetch, runtime = () => import(RUNTIME_URL.href) } = {}) {
  loading ??= (async () => {
    const [ort, config, model] = await Promise.all([
      runtime(),
      fetcher(CONFIG_URL).then(response => { if (!response.ok) throw new Error(`Could not load the deeper model (HTTP ${response.status}).`); return response.json(); }),
      fetcher(MODEL_URL).then(response => { if (!response.ok) throw new Error(`Could not load the deeper model (HTTP ${response.status}).`); return response.arrayBuffer(); }),
    ]);
    Object.assign(ort.env.wasm, { wasmPaths: new URL('./', RUNTIME_URL).href, numThreads: 1, proxy: false });
    const session = await ort.InferenceSession.create(new Uint8Array(model), { executionProviders: ['wasm'] });
    return { ort, config, session, tokenize: createTokenizer(config.vocab, config.max_seq_length) };
  })().catch(error => { loading = null; throw error; });
  return loading;
}

export async function checkDeep({ message }, options) {
  const { ort, config, session, tokenize } = await loadDeepModel(options);
  const { ids, truncated } = tokenize(message);
  const tensor = values => new ort.Tensor('int64', BigInt64Array.from(values, BigInt), [1, ids.length]);
  const { logits } = await session.run({ input_ids: tensor(ids), attention_mask: tensor(ids.map(() => 1)), token_type_ids: tensor(ids.map(() => 0)) });
  const margin = logits.data[1] - logits.data[0];
  return { kind: 'email', version: config.version, margin, threshold: config.threshold, matched: margin >= config.threshold, truncated };
}
