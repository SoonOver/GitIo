const CODE_SNIPPETS = {
  pseudo: [
    'procedure bubbleSort(A):',
    '  n = length(A)',
    '  for i = 0 to n - 2:',
    '    swapped = false',
    '    for j = 0 to n - i - 2:',
    '      if A[j] > A[j + 1]:',
    '        swap(A[j], A[j + 1])',
    '        swapped = true',
    '    if not swapped: break',
    '  return A'
  ],
  python: [
    'def bubble_sort(arr):',
    '    n = len(arr)',
    '    for i in range(n - 1):',
    '        swapped = False',
    '        for j in range(n - i - 1):',
    '            if arr[j] > arr[j + 1]:',
    '                arr[j], arr[j + 1] = arr[j + 1], arr[j]',
    '                swapped = True',
    '        if not swapped: break',
    '    return arr'
  ],
  cpp: [
    'void bubbleSort(vector<int>& arr) {',
    '  int n = arr.size();',
    '  for (int i = 0; i < n - 1; i++) {',
    '    bool swapped = false;',
    '    for (int j = 0; j < n - i - 1; j++) {',
    '      if (arr[j] > arr[j + 1]) {',
    '        swap(arr[j], arr[j + 1]);',
    '        swapped = true;',
    '      }',
    '    }',
    '    if (!swapped) break;',
    '  }',
    '}'
  ],
  c: [
    '#include <stdio.h>',
    'int main() {',
    '  int n;',
    '  printf("Jumlah data: ");',
    '  scanf("%d", &n);',
    '  int arr[100];',
    '  printf("Data:\\n");',
    '  for (int i = 0; i < n; i++) {',
    '    scanf("%d", &arr[i]);',
    '  }',
    '  for (int i = 0; i < n - 1; i++) {',
    '    int swapped = 0;',
    '    for (int j = 0; j < n - i - 1; j++) {',
    '      if (arr[j] > arr[j + 1]) {',
    '        int temp = arr[j];',
    '        arr[j] = arr[j + 1];',
    '        arr[j + 1] = temp;',
    '        swapped = 1;',
    '      }',
    '    }',
    '    if (!swapped) break;',
    '  }',
    '  printf("Terurut: ");',
    '  for (int i = 0; i < n; i++) {',
    '    printf("%d ", arr[i]);',
    '  }',
    '  printf("\\n");',
    '  return 0;',
    '}'
  ]
};

const KEYWORDS = {
  pseudo: new Set(['procedure', 'if', 'then', 'for', 'to', 'downto', 'swap', 'return', 'not', 'false', 'true', 'and', 'or']),
  python: new Set(['def', 'for', 'in', 'range', 'if', 'else', 'elif', 'return', 'True', 'False', 'None', 'not', 'and', 'or', 'len', 'break', 'while']),
  cpp: new Set(['void', 'int', 'bool', 'char', 'float', 'double', 'for', 'if', 'else', 'switch', 'case', 'return', 'break', 'continue', 'swap', 'const', 'vector', 'string', 'true', 'false']),
  c: new Set(['auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum', 'extern', 'float', 'for', 'goto', 'if', 'inline', 'int', 'long', 'register', 'restrict', 'return', 'short', 'signed', 'sizeof', 'static', 'struct', 'switch', 'typedef', 'union', 'unsigned', 'void', 'volatile', 'while', '_Bool', '_Complex', '_Imaginary', '_Alignas', '_Alignof', '_Atomic', '_Generic', '_Noreturn', '_Static_assert', '_Thread_local', 'NULL', 'true', 'false', 'size_t', 'printf', 'scanf'])
};

// Indeks baris 0-based (baris pertama = 0), sesuai posisi child di panel kode.
// Nilai berupa array berarti sekelompok baris menyala bersamaan (langkah swap di C).
const LINE = {
  pseudo: { start: 0, passStart: 2, comp: 5, swap: [6, 7], passEnd: 8, done: 9 },
  python: { start: 0, passStart: 2, comp: 5, swap: [6, 7], passEnd: 8, done: 9 },
  cpp: { start: 0, passStart: 2, comp: 5, swap: [6, 7], passEnd: 10, done: 12 },
  c: { start: 1, passStart: 10, comp: 13, swap: [14, 15, 16, 17], passEnd: 20, done: 27 }
};

function activeLinesFor(kind, lang) {
  const mapped = (LINE[lang] || LINE.pseudo)[kind];
  if (mapped === undefined) return [];
  return Array.isArray(mapped) ? mapped : [mapped];
}

const state = {
  frames: [],
  currentFrame: 0,
  isPlaying: false,
  timerId: null,
  speedMs: 700,
  lang: 'pseudo',
  codeLang: null,
  maxValue: 1
};

let barEls = [];

const els = {
  bars: document.getElementById('bars-container'),
  caption: document.getElementById('caption-box'),
  scrubber: document.getElementById('scrubber'),
  timeCurrent: document.getElementById('time-current'),
  statPass: document.getElementById('stat-pass'),
  statComp: document.getElementById('stat-comp'),
  statSwap: document.getElementById('stat-swap'),
  btnPlay: document.getElementById('btn-play'),
  btnPrev: document.getElementById('btn-prev'),
  btnNext: document.getElementById('btn-next'),
  btnRestart: document.getElementById('btn-restart'),
  btnApply: document.getElementById('btn-apply'),
  btnRandom: document.getElementById('btn-random'),
  customArray: document.getElementById('custom-array'),
  speedSelect: document.getElementById('speed-select'),
  codeBlock: document.getElementById('code-block'),
  codeTabs: document.querySelectorAll('.code-tab'),
  langBadge: document.getElementById('lang-badge')
};

function generateBubbleSortFrames(initialArray) {
  const arr = [...initialArray];
  const n = arr.length;
  const frames = [];
  const sorted = new Set();
  let comp = 0;
  let swaps = 0;

  const pushFrame = (kind, pass, caption, compare = [], swap = []) => {
    frames.push({ array: [...arr], compare, swap, sorted: [...sorted], pass, comp, swaps, kind, caption });
  };

  pushFrame('start', 0, `Array awal dengan ${n} elemen siap diurutkan menggunakan Bubble Sort.`);

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    pushFrame('passStart', i + 1, `Memulai Pass ${i + 1}: mencari elemen terbesar berikutnya ke posisi akhir.`);

    for (let j = 0; j < n - i - 1; j++) {
      comp++;
      pushFrame('comp', i + 1, `Bandingkan indeks ${j} (${arr[j]}) dan indeks ${j + 1} (${arr[j + 1]}).`, [j, j + 1]);

      if (arr[j] > arr[j + 1]) {
        const left = arr[j];
        const right = arr[j + 1];
        [arr[j], arr[j + 1]] = [right, left];
        swaps++;
        swapped = true;
        pushFrame('swap', i + 1, `Karena ${left} > ${right}, tukar posisi indeks ${j} dan ${j + 1}.`, [], [j, j + 1]);
      }
    }

    sorted.add(n - 1 - i);
    pushFrame('passEnd', i + 1, swapped
      ? `Pass ${i + 1} selesai. Elemen ${arr[n - 1 - i]} sudah berada di posisi akhir yang benar.`
      : `Tidak ada pertukaran pada Pass ${i + 1}. Array sudah terurut lebih awal!`);

    if (!swapped) {
      for (let k = 0; k < n; k++) sorted.add(k);
      break;
    }
  }

  for (let k = 0; k < n; k++) sorted.add(k);
  frames.push({
    array: [...arr],
    compare: [],
    swap: [],
    sorted: [...sorted],
    pass: Math.max(1, n - 1),
    comp,
    swaps,
    kind: 'done',
    caption: `Selesai! Seluruh ${n} elemen telah terurut secara menaik.`
  });

  return frames;
}

function renderCode(activeLines = [], kind = '') {
  if (state.codeLang !== state.lang) {
    buildCode(state.lang);
    state.codeLang = state.lang;
  }
  setLangBadge(state.lang);
  const active = new Set(Array.isArray(activeLines) ? activeLines : [activeLines]);
  Array.from(els.codeBlock.children).forEach((el, i) => {
    const on = active.has(i);
    el.classList.toggle('active', on);
    el.classList.toggle('active-compare', on && kind === 'comp');
    el.classList.toggle('active-swap', on && kind === 'swap');
  });
}

function setLangBadge(lang) {
  const map = { pseudo: 'Pseudocode', python: 'Python', cpp: 'C++', c: 'C' };
  els.langBadge.textContent = map[lang] || map.pseudo;
  els.langBadge.className = 'lang-badge' + (lang === 'c' ? ' c' : '');
}

function buildCode(lang) {
  const lines = CODE_SNIPPETS[lang] || CODE_SNIPPETS.pseudo;
  els.codeBlock.innerHTML = lines
    .map((text, idx) => {
      return `<div class="code-line" data-line="${idx}"><span class="line-num">${idx + 1}</span><span class="line-text">${highlightLine(text, lang)}</span></div>`;
    })
    .join('');
}

function highlightLine(text, lang) {
  const kw = KEYWORDS[lang];
  let out = '';
  let last = 0;
  const re = /[A-Za-z_]\w*|\d+/g;
  let m;
  while ((m = re.exec(text))) {
    out += escapeHtml(text.slice(last, m.index));
    const tok = m[0];
    if (kw && kw.has(tok)) {
      out += `<span class="tok-keyword">${escapeHtml(tok)}</span>`;
    } else if (/^\d+$/.test(tok)) {
      out += `<span class="tok-number">${escapeHtml(tok)}</span>`;
    } else {
      out += escapeHtml(tok);
    }
    last = m.index + tok.length;
  }
  out += escapeHtml(text.slice(last));
  return out;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderFrame(index) {
  const frame = state.frames[index];
  if (!frame) return;

  const maxVal = Math.max(...frame.array, 1);
  if (barEls.length !== frame.array.length || state.maxValue !== maxVal) {
    buildBars(frame.array.length);
    state.maxValue = maxVal;
  }

  const compareSet = new Set(frame.compare);
  const swapSet = new Set(frame.swap);
  const sortedSet = new Set(frame.sorted);

  frame.array.forEach((val, idx) => {
    const el = barEls[idx];
    let cls = 'bar-wrap';
    if (swapSet.has(idx)) cls += ' swap';
    else if (compareSet.has(idx)) cls += ' compare';
    else if (sortedSet.has(idx)) cls += ' sorted';
    el.wrap.className = cls;
    el.bar.style.height = `${Math.max(14, Math.round((val / maxVal) * 100))}%`;
    el.bar.textContent = val;
  });

  els.caption.textContent = frame.caption;
  els.statPass.textContent = frame.pass;
  els.statComp.textContent = frame.comp;
  els.statSwap.textContent = frame.swaps;

  const total = state.frames.length - 1;
  const pct = total ? Math.round((index / total) * 100) : 0;
  els.scrubber.style.setProperty('--progress', `${pct}%`);
  els.scrubber.max = total;
  els.scrubber.value = index;
  els.timeCurrent.textContent = `${String(index).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  renderCode(activeLinesFor(frame.kind, state.lang), frame.kind);
}

function buildBars(length) {
  els.bars.innerHTML = '';
  barEls = [];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < length; i++) {
    const wrap = document.createElement('div');
    wrap.className = 'bar-wrap';
    const bar = document.createElement('div');
    bar.className = 'bar';
    const idx = document.createElement('span');
    idx.className = 'bar-index';
    idx.textContent = `[${i}]`;
    wrap.appendChild(bar);
    wrap.appendChild(idx);
    frag.appendChild(wrap);
    barEls.push({ wrap, bar, idx });
  }
  els.bars.appendChild(frag);
}

function pause() {
  state.isPlaying = false;
  if (state.timerId) {
    clearTimeout(state.timerId);
    state.timerId = null;
  }
  els.btnPlay.textContent = '▶ Play';
}

function stepForward() {
  if (state.currentFrame < state.frames.length - 1) {
    state.currentFrame++;
    renderFrame(state.currentFrame);
    return true;
  }
  pause();
  return false;
}

function playLoop() {
  if (!state.isPlaying) return;
  if (stepForward()) {
    state.timerId = setTimeout(playLoop, state.speedMs);
  }
}

function togglePlay() {
  if (state.isPlaying) {
    pause();
  } else {
    if (state.currentFrame >= state.frames.length - 1) {
      state.currentFrame = 0;
      renderFrame(0);
    }
    state.isPlaying = true;
    els.btnPlay.textContent = '⏸ Pause';
    state.timerId = setTimeout(playLoop, state.speedMs);
  }
}

function loadArray(arr) {
  pause();
  state.frames = generateBubbleSortFrames(arr);
  state.currentFrame = 0;
  renderFrame(0);
}

function parseCustomArray() {
  const parsed = els.customArray.value
    .split(',')
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n) && n > 0 && n <= 999);

  if (parsed.length < 2 || parsed.length > 14) {
    els.caption.textContent = 'Masukkan 2 sampai 14 angka positif (1–999) dipisahkan koma.';
    return;
  }
  loadArray(parsed);
}

function randomizeArray() {
  const len = 7;
  const arr = Array.from({ length: len }, () => Math.floor(Math.random() * 85) + 10);
  els.customArray.value = arr.join(', ');
  loadArray(arr);
}

// Event Listeners
els.btnPlay.addEventListener('click', togglePlay);
els.btnNext.addEventListener('click', () => {
  pause();
  stepForward();
});
els.btnPrev.addEventListener('click', () => {
  pause();
  if (state.currentFrame > 0) {
    state.currentFrame--;
    renderFrame(state.currentFrame);
  }
});
els.btnRestart.addEventListener('click', () => {
  pause();
  state.currentFrame = 0;
  renderFrame(0);
});
els.scrubber.addEventListener('input', (e) => {
  pause();
  state.currentFrame = Number(e.target.value);
  renderFrame(state.currentFrame);
});
els.speedSelect.addEventListener('change', (e) => {
  state.speedMs = Number(e.target.value);
});
els.btnApply.addEventListener('click', parseCustomArray);
els.customArray.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') parseCustomArray();
});
els.btnRandom.addEventListener('click', randomizeArray);

els.codeTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    els.codeTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    state.lang = tab.dataset.lang;
    const frame = state.frames[state.currentFrame];
    renderCode(frame ? activeLinesFor(frame.kind, state.lang) : [], frame ? frame.kind : '');
  });
});

document.addEventListener('keydown', (e) => {
  if (document.activeElement === els.customArray) return;
  if (e.code === 'Space') {
    e.preventDefault();
    togglePlay();
  } else if (e.code === 'ArrowRight') {
    pause();
    stepForward();
  } else if (e.code === 'ArrowLeft') {
    pause();
    if (state.currentFrame > 0) {
      state.currentFrame--;
      renderFrame(state.currentFrame);
    }
  } else if (e.key.toLowerCase() === 'r') {
    pause();
    state.currentFrame = 0;
    renderFrame(0);
  }
});

// Initialize
loadArray([64, 34, 25, 12, 22, 11, 90]);
