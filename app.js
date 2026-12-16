const CODE_SNIPPETS = {
  bubble: {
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
  },
  selection: {
    pseudo: [
      'procedure selectionSort(A):',
      '  n = length(A)',
      '  for i = 0 to n - 2:',
      '    minIdx = i',
      '    for j = i + 1 to n - 1:',
      '      if A[j] < A[minIdx]:',
      '        minIdx = j',
      '    if minIdx != i:',
      '      swap(A[i], A[minIdx])',
      '  return A'
    ],
    python: [
      'def selection_sort(arr):',
      '    n = len(arr)',
      '    for i in range(n - 1):',
      '        min_idx = i',
      '        for j in range(i + 1, n):',
      '            if arr[j] < arr[min_idx]:',
      '                min_idx = j',
      '        if min_idx != i:',
      '            arr[i], arr[min_idx] = arr[min_idx], arr[i]',
      '    return arr'
    ],
    cpp: [
      'void selectionSort(vector<int>& arr) {',
      '  int n = arr.size();',
      '  for (int i = 0; i < n - 1; i++) {',
      '    int minIdx = i;',
      '    for (int j = i + 1; j < n; j++) {',
      '      if (arr[j] < arr[minIdx]) {',
      '        minIdx = j;',
      '      }',
      '    }',
      '    if (minIdx != i) {',
      '      swap(arr[i], arr[minIdx]);',
      '    }',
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
      '    int minIdx = i;',
      '    for (int j = i + 1; j < n; j++) {',
      '      if (arr[j] < arr[minIdx]) {',
      '        minIdx = j;',
      '      }',
      '    }',
      '    if (minIdx != i) {',
      '      int temp = arr[i];',
      '      arr[i] = arr[minIdx];',
      '      arr[minIdx] = temp;',
      '    }',
      '  }',
      '  printf("Terurut: ");',
      '  for (int i = 0; i < n; i++) {',
      '    printf("%d ", arr[i]);',
      '  }',
      '  printf("\\n");',
      '  return 0;',
      '}'
    ]
  },
  insertion: {
    pseudo: [
      'procedure insertionSort(A):',
      '  n = length(A)',
      '  for i = 1 to n - 1:',
      '    key = A[i]',
      '    j = i - 1',
      '    while j >= 0 and A[j] > key:',
      '      A[j + 1] = A[j]',
      '      j = j - 1',
      '    A[j + 1] = key',
      '  return A'
    ],
    python: [
      'def insertion_sort(arr):',
      '    n = len(arr)',
      '    for i in range(1, n):',
      '        key = arr[i]',
      '        j = i - 1',
      '        while j >= 0 and arr[j] > key:',
      '            arr[j + 1] = arr[j]',
      '            j -= 1',
      '        arr[j + 1] = key',
      '    return arr'
    ],
    cpp: [
      'void insertionSort(vector<int>& arr) {',
      '  int n = arr.size();',
      '  for (int i = 1; i < n; i++) {',
      '    int key = arr[i];',
      '    int j = i - 1;',
      '    while (j >= 0 && arr[j] > key) {',
      '      arr[j + 1] = arr[j];',
      '      j--;',
      '    }',
      '    arr[j + 1] = key;',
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
      '  for (int i = 1; i < n; i++) {',
      '    int key = arr[i];',
      '    int j = i - 1;',
      '    while (j >= 0 && arr[j] > key) {',
      '      arr[j + 1] = arr[j];',
      '      j--;',
      '    }',
      '    arr[j + 1] = key;',
      '  }',
      '  printf("Terurut: ");',
      '  for (int i = 0; i < n; i++) {',
      '    printf("%d ", arr[i]);',
      '  }',
      '  printf("\\n");',
      '  return 0;',
      '}'
    ]
  },
  merge: {
    pseudo: [
      'procedure mergeSort(A):',
      '  n = length(A)',
      '  width = 1',
      '  while width < n:',
      '    for left = 0 to n - 1 step 2 * width:',
      '      mid = min(left + width, n)',
      '      right = min(left + 2 * width, n)',
      '      merge(A, left, mid, right)',
      '    width = width * 2',
      '  return A',
      'procedure merge(A, left, mid, right):',
      '  B = copy of A[left:right]',
      '  i = left; j = mid; k = left',
      '  while i < mid and j < right:',
      '    if B[i] <= B[j]:',
      '      A[k] = B[i]; i = i + 1',
      '    else:',
      '      A[k] = B[j]; j = j + 1',
      '    k = k + 1',
      '  copy remaining elements from B to A'
    ],
    python: [
      'def merge_sort(arr):',
      '    n = len(arr)',
      '    width = 1',
      '    while width < n:',
      '        for left in range(0, n, 2 * width):',
      '            mid = min(left + width, n)',
      '            right = min(left + 2 * width, n)',
      '            merge(arr, left, mid, right)',
      '        width *= 2',
      '    return arr',
      '',
      'def merge(arr, left, mid, right):',
      '    temp = arr[:]',
      '    i, j, k = left, mid, left',
      '    while i < mid and j < right:',
      '        if temp[i] <= temp[j]:',
      '            arr[k] = temp[i]; i += 1',
      '        else:',
      '            arr[k] = temp[j]; j += 1',
      '        k += 1',
      '    while i < mid:',
      '        arr[k] = temp[i]; i += 1; k += 1',
      '    while j < right:',
      '        arr[k] = temp[j]; j += 1; k += 1'
    ],
    cpp: [
      'void merge(vector<int>& arr, int left, int mid, int right);',
      'void mergeSort(vector<int>& arr) {',
      '  int n = arr.size();',
      '  int width = 1;',
      '  while (width < n) {',
      '    for (int left = 0; left < n; left += 2 * width) {',
      '      int mid = min(left + width, n);',
      '      int right = min(left + 2 * width, n);',
      '      merge(arr, left, mid, right);',
      '    }',
      '    width *= 2;',
      '  }',
      '}',
      'void merge(vector<int>& arr, int left, int mid, int right) {',
      '  vector<int> temp = arr;',
      '  int i = left, j = mid, k = left;',
      '  while (i < mid && j < right) {',
      '    if (temp[i] <= temp[j]) {',
      '      arr[k] = temp[i++];',
      '    } else {',
      '      arr[k] = temp[j++];',
      '    }',
      '    k++;',
      '  }',
      '  while (i < mid) arr[k++] = temp[i++];',
      '  while (j < right) arr[k++] = temp[j++];',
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
      '  int width = 1;',
      '  while (width < n) {',
      '    for (int left = 0; left < n; left += 2 * width) {',
      '      int mid = left + width;',
      '      if (mid > n) mid = n;',
      '      int right = left + 2 * width;',
      '      if (right > n) right = n;',
      '      if (mid >= right) continue;',
      '      int temp[100];',
      '      for (int t = left; t < right; t++) {',
      '        temp[t] = arr[t];',
      '      }',
      '      int i = left;',
      '      int j = mid;',
      '      int k = left;',
      '      while (i < mid && j < right) {',
      '        if (temp[i] <= temp[j]) {',
      '          arr[k] = temp[i];',
      '          i++;',
      '        } else {',
      '          arr[k] = temp[j];',
      '          j++;',
      '        }',
      '        k++;',
      '      }',
      '      while (i < mid) {',
      '        arr[k] = temp[i];',
      '        i++; k++;',
      '      }',
      '      while (j < right) {',
      '        arr[k] = temp[j];',
      '        j++; k++;',
      '      }',
      '    }',
      '    width *= 2;',
      '  }',
      '  printf("Terurut: ");',
      '  for (int i = 0; i < n; i++) {',
      '    printf("%d ", arr[i]);',
      '  }',
      '  printf("\\n");',
      '  return 0;',
      '}'
    ]
  }
};

const KEYWORDS = {
  pseudo: new Set(['procedure', 'if', 'then', 'for', 'to', 'downto', 'swap', 'return', 'not', 'false', 'true', 'and', 'or', 'while', 'step', 'min', 'copy']),
  python: new Set(['def', 'for', 'in', 'range', 'if', 'else', 'elif', 'return', 'True', 'False', 'None', 'not', 'and', 'or', 'len', 'break', 'while', 'min', 'continue']),
  cpp: new Set(['void', 'int', 'bool', 'char', 'float', 'double', 'for', 'if', 'else', 'switch', 'case', 'return', 'break', 'continue', 'swap', 'const', 'vector', 'string', 'true', 'false', 'while', 'min']),
  c: new Set(['auto', 'break', 'case', 'char', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum', 'extern', 'float', 'for', 'goto', 'if', 'inline', 'int', 'long', 'register', 'restrict', 'return', 'short', 'signed', 'sizeof', 'static', 'struct', 'switch', 'typedef', 'union', 'unsigned', 'void', 'volatile', 'while', '_Bool', '_Complex', '_Imaginary', '_Alignas', '_Alignof', '_Atomic', '_Generic', '_Noreturn', '_Static_assert', '_Thread_local', 'NULL', 'true', 'false', 'size_t', 'printf', 'scanf'])
};

// Indeks baris 0-based per algoritma dan bahasa.
// Nilai berupa array berarti sekelompok baris menyala bersamaan.
const LINE = {
  bubble: {
    pseudo: { start: 0, passStart: 2, comp: 5, swap: [6, 7], passEnd: 8, done: 9 },
    python: { start: 0, passStart: 2, comp: 5, swap: [6, 7], passEnd: 8, done: 9 },
    cpp: { start: 0, passStart: 2, comp: 5, swap: [6, 7], passEnd: 10, done: 12 },
    c: { start: 1, passStart: 10, comp: 13, swap: [14, 15, 16, 17], passEnd: 20, done: 27 }
  },
  selection: {
    pseudo: { start: 0, passStart: 2, comp: 5, min: 6, swap: 8, passEnd: 7, done: 9 },
    python: { start: 0, passStart: 2, comp: 5, min: 6, swap: 8, passEnd: 7, done: 9 },
    cpp: { start: 0, passStart: 2, comp: 5, min: 6, swap: 10, passEnd: 9, done: 13 },
    c: { start: 1, passStart: 10, comp: 13, min: 14, swap: [18, 19, 20], passEnd: 17, done: 28 }
  },
  insertion: {
    pseudo: { start: 0, passStart: [2, 3], comp: 5, shift: [6, 7], insert: 8, done: 9 },
    python: { start: 0, passStart: [2, 3], comp: 5, shift: [6, 7], insert: 8, done: 9 },
    cpp: { start: 0, passStart: [2, 3], comp: 5, shift: [6, 7], insert: 9, done: 11 },
    c: { start: 1, passStart: [10, 11], comp: 13, shift: [14, 15], insert: 17, done: 24 }
  },
  merge: {
    pseudo: { start: 0, passStart: 3, segment: 7, comp: 14, swap: [14, 15, 16, 17, 18, 19], done: 9 },
    python: { start: 0, passStart: 3, segment: 7, comp: 15, swap: [15, 16, 17, 18, 19, 20, 21, 22, 23], done: 9 },
    cpp: { start: 1, passStart: 4, segment: 8, comp: 17, swap: [17, 18, 19, 20, 21, 22, 23, 24, 25], done: 12 },
    c: { start: 1, passStart: 11, segment: 12, comp: 26, swap: [26, 27, 28, 29, 30, 31, 32, 33, 35, 36, 37, 39, 40, 41], done: 51 }
  }
};

const MODULES = {
  bubble: {
    num: '01', title: 'Bubble Sort',
    lead: 'Algoritma pengurutan sederhana yang berulang kali membandingkan dua elemen bersebelahan dan menukarnya jika urutannya salah.',
    worst: 'O(n²)', best: 'O(n)', space: 'O(1)', passLabel: 'Pass', swapLabel: 'Pertukaran'
  },
  selection: {
    num: '02', title: 'Selection Sort',
    lead: 'Setiap pass mencari elemen terkecil dari sisa array yang belum terurut, lalu menukarnya sekali ke posisi awalnya.',
    worst: 'O(n²)', best: 'O(n²)', space: 'O(1)', passLabel: 'Pass', swapLabel: 'Pertukaran'
  },
  insertion: {
    num: '03', title: 'Insertion Sort',
    lead: 'Elemen diambil satu per satu, lalu disisipkan ke posisi yang benar di bagian kiri yang sudah terurut.',
    worst: 'O(n²)', best: 'O(n)', space: 'O(1)', passLabel: 'Pass', swapLabel: 'Penggeseran'
  },
  merge: {
    num: '04', title: 'Merge Sort',
    lead: 'Array digabungkan dari potongan-potongan kecil yang terurut — mulai lebar 1, lalu 2, 4, dan seterusnya sampai tersusun penuh.',
    worst: 'O(n log n)', best: 'O(n log n)', space: 'O(n)', passLabel: 'Lebar', swapLabel: 'Penyalinan'
  }
};

const DEFAULT_ARRAY = [64, 34, 25, 12, 22, 11, 90];

const state = {
  frames: [],
  currentFrame: 0,
  isPlaying: false,
  timerId: null,
  speedMs: 700,
  lang: 'pseudo',
  algo: 'bubble',
  codeLang: null,
  codeAlgo: null,
  maxValue: 1
};

let barEls = [];

const els = {
  bars: document.getElementById('bars-container'),
  caption: document.getElementById('caption-box'),
  scrubber: document.getElementById('scrubber'),
  timeCurrent: document.getElementById('time-current'),
  statPass: document.getElementById('stat-pass'),
  statPassLabel: document.getElementById('stat-pass-label'),
  statComp: document.getElementById('stat-comp'),
  statSwap: document.getElementById('stat-swap'),
  statSwapLabel: document.getElementById('stat-swap-label'),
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
  langBadge: document.getElementById('lang-badge'),
  moduleTag: document.getElementById('module-tag'),
  moduleTitle: document.getElementById('module-title'),
  moduleLead: document.getElementById('module-lead'),
  metricWorst: document.getElementById('metric-worst'),
  metricBest: document.getElementById('metric-best'),
  metricSpace: document.getElementById('metric-space'),
  navPills: document.querySelectorAll('.nav-pill[data-algo]')
};

function makeFrameFactory(initialArray) {
  const arr = [...initialArray];
  const frames = [];
  const sorted = new Set();
  let comp = 0;
  let swaps = 0;
  const push = (kind, pass, caption, compare = [], swap = []) => {
    frames.push({ array: [...arr], compare, swap, sorted: [...sorted], pass, comp, swaps, kind, caption });
  };
  const bumpComp = () => { comp++; };
  const bumpSwap = () => { swaps++; };
  const markSorted = (idx) => sorted.add(idx);
  const markAllSorted = () => { for (let k = 0; k < arr.length; k++) sorted.add(k); };
  const finish = (pass) => {
    markAllSorted();
    frames.push({
      array: [...arr], compare: [], swap: [], sorted: [...sorted],
      pass, comp, swaps, kind: 'done',
      caption: `Selesai! Seluruh ${arr.length} elemen telah terurut secara menaik.`
    });
    return frames;
  };
  return { arr, frames, sorted, push, bumpComp, bumpSwap, markSorted, markAllSorted, finish };
}

function generateBubbleSortFrames(initialArray) {
  const f = makeFrameFactory(initialArray);
  const { arr } = f;
  const n = arr.length;

  f.push('start', 0, `Array awal dengan ${n} elemen siap diurutkan menggunakan Bubble Sort.`);

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    f.push('passStart', i + 1, `Memulai Pass ${i + 1}: mencari elemen terbesar berikutnya ke posisi akhir.`);

    for (let j = 0; j < n - i - 1; j++) {
      f.bumpComp();
      f.push('comp', i + 1, `Bandingkan indeks ${j} (${arr[j]}) dan indeks ${j + 1} (${arr[j + 1]}).`, [j, j + 1]);

      if (arr[j] > arr[j + 1]) {
        const left = arr[j];
        const right = arr[j + 1];
        [arr[j], arr[j + 1]] = [right, left];
        f.bumpSwap();
        swapped = true;
        f.push('swap', i + 1, `Karena ${left} > ${right}, tukar posisi indeks ${j} dan ${j + 1}.`, [], [j, j + 1]);
      }
    }

    f.markSorted(n - 1 - i);
    f.push('passEnd', i + 1, swapped
      ? `Pass ${i + 1} selesai. Elemen ${arr[n - 1 - i]} sudah berada di posisi akhir yang benar.`
      : `Tidak ada pertukaran pada Pass ${i + 1}. Array sudah terurut lebih awal!`);

    if (!swapped) break;
  }

  return f.finish(Math.max(1, n - 1));
}

function generateSelectionSortFrames(initialArray) {
  const f = makeFrameFactory(initialArray);
  const { arr } = f;
  const n = arr.length;

  f.push('start', 0, `Array awal dengan ${n} elemen siap diurutkan menggunakan Selection Sort.`);

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    f.push('passStart', i + 1, `Pass ${i + 1}: cari elemen terkecil dari indeks ${i} sampai akhir.`, [i]);

    for (let j = i + 1; j < n; j++) {
      f.bumpComp();
      const isNewMin = arr[j] < arr[minIdx];
      f.push('comp', i + 1,
        `Bandingkan ${arr[j]} di indeks ${j} dengan minimum sementara ${arr[minIdx]} di indeks ${minIdx}.` +
        (isNewMin ? ` ${arr[j]} lebih kecil — minimum berpindah ke indeks ${j}.` : ''),
        [minIdx, j]);
      if (isNewMin) {
        minIdx = j;
        f.push('min', i + 1, `Indeks ${j} (nilai ${arr[j]}) sekarang menjadi minimum sementara.`, [minIdx]);
      }
    }

    if (minIdx !== i) {
      const a = arr[i];
      const b = arr[minIdx];
      [arr[i], arr[minIdx]] = [b, a];
      f.bumpSwap();
      f.markSorted(i);
      f.push('swap', i + 1, `Tukar ${a} di indeks ${i} dengan ${b} di indeks ${minIdx}. Indeks ${i} kini terurut.`, [], [i, minIdx]);
    } else {
      f.markSorted(i);
      f.push('passEnd', i + 1, `Elemen terkecil sudah berada di indeks ${i}, tidak perlu ditukar.`, [i]);
    }
  }

  return f.finish(Math.max(1, n - 1));
}

function generateInsertionSortFrames(initialArray) {
  const f = makeFrameFactory(initialArray);
  const { arr } = f;
  const n = arr.length;

  f.push('start', 0, `Array awal dengan ${n} elemen siap diurutkan menggunakan Insertion Sort.`);

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    f.push('passStart', i, `Ambil elemen di indeks ${i} sebagai key (${key}), lalu sisipkan ke bagian kiri yang sudah terurut.`, [i]);

    while (j >= 0) {
      f.bumpComp();
      const greater = arr[j] > key;
      f.push('comp', i, `Bandingkan key ${key} dengan ${arr[j]} di indeks ${j}.`, [j, j + 1]);
      if (!greater) break;
      const shifted = arr[j];
      arr[j + 1] = shifted;
      f.bumpSwap();
      f.push('shift', i, `${shifted} lebih besar dari key, geser ke kanan ke indeks ${j + 1}.`, [], [j, j + 1]);
      j--;
    }

    arr[j + 1] = key;
    for (let k = 0; k <= i; k++) f.markSorted(k);
    f.push('insert', i, `Letakkan key ${key} di indeks ${j + 1}. Bagian kiri sampai indeks ${i} kini terurut.`, [], [j + 1]);
  }

  return f.finish(Math.max(1, n - 1));
}

function generateMergeSortFrames(initialArray) {
  const f = makeFrameFactory(initialArray);
  const { arr } = f;
  const n = arr.length;
  let lastWidth = 1;

  f.push('start', 1, `Array awal dengan ${n} elemen siap diurutkan menggunakan Merge Sort.`);

  for (let width = 1; width < n; width *= 2) {
    lastWidth = width;
    for (let left = 0; left < n; left += 2 * width) {
      const mid = Math.min(left + width, n);
      const right = Math.min(left + 2 * width, n);
      if (mid >= right) continue;

      f.push('segment', width,
        `Lebar ${width}: gabungkan potongan [${left}..${mid - 1}] dengan [${mid}..${right - 1}].`,
        [left, mid]);

      const temp = arr.slice(left, right);
      let i = left;
      let j = mid;
      let k = left;

      while (i < mid && j < right) {
        f.bumpComp();
        const takeLeft = temp[i - left] <= temp[j - left];
        f.push('comp', width, `Bandingkan ${temp[i - left]} (kiri) dan ${temp[j - left]} (kanan).`, [i, j]);
        if (takeLeft) {
          arr[k] = temp[i - left];
          i++;
        } else {
          arr[k] = temp[j - left];
          j++;
        }
        f.bumpSwap();
        f.push('swap', width, `Salin ${arr[k]} ke indeks ${k}.`, [], [k]);
        k++;
      }
      while (i < mid) {
        arr[k] = temp[i - left];
        f.bumpSwap();
        f.push('swap', width, `Salin sisa elemen kiri ${arr[k]} ke indeks ${k}.`, [], [k]);
        i++;
        k++;
      }
      while (j < right) {
        arr[k] = temp[j - left];
        f.bumpSwap();
        f.push('swap', width, `Salin sisa elemen kanan ${arr[k]} ke indeks ${k}.`, [], [k]);
        j++;
        k++;
      }
    }
  }

  return f.finish(lastWidth);
}

const GENERATORS = {
  bubble: generateBubbleSortFrames,
  selection: generateSelectionSortFrames,
  insertion: generateInsertionSortFrames,
  merge: generateMergeSortFrames
};

function activeLinesFor(kind, lang = state.lang, algo = state.algo) {
  const mapped = (((LINE[algo] || LINE.bubble)[lang]) || LINE.bubble.pseudo)[kind];
  if (mapped === undefined) return [];
  return Array.isArray(mapped) ? mapped : [mapped];
}

function renderCode(activeLines = [], kind = '') {
  if (state.codeLang !== state.lang || state.codeAlgo !== state.algo) {
    buildCode(state.lang);
    state.codeLang = state.lang;
    state.codeAlgo = state.algo;
  }
  setLangBadge(state.lang);
  const active = new Set(Array.isArray(activeLines) ? activeLines : [activeLines]);
  const isSwapKind = ['swap', 'shift', 'insert'].includes(kind);
  Array.from(els.codeBlock.children).forEach((el, i) => {
    const on = active.has(i);
    el.classList.toggle('active', on);
    el.classList.toggle('active-compare', on && kind === 'comp');
    el.classList.toggle('active-swap', on && isSwapKind);
  });
}

function setLangBadge(lang) {
  const map = { pseudo: 'Pseudocode', python: 'Python', cpp: 'C++', c: 'C' };
  els.langBadge.textContent = map[lang] || map.pseudo;
  els.langBadge.className = 'lang-badge' + (lang === 'c' ? ' c' : '');
}

function buildCode(lang) {
  const byLang = CODE_SNIPPETS[state.algo] || CODE_SNIPPETS.bubble;
  const lines = byLang[lang] || byLang.pseudo;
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

  renderCode(activeLinesFor(frame.kind), frame.kind);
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
  state.frames = (GENERATORS[state.algo] || generateBubbleSortFrames)(arr);
  state.currentFrame = 0;
  renderFrame(0);
}

function setModule(algo) {
  state.algo = algo;
  const m = MODULES[algo] || MODULES.bubble;
  els.moduleTag.textContent = `Modul ${m.num} • Sorting`;
  els.moduleTitle.textContent = m.title;
  els.moduleLead.textContent = m.lead;
  els.metricWorst.textContent = m.worst;
  els.metricBest.textContent = m.best;
  els.metricSpace.textContent = m.space;
  els.statPassLabel.textContent = `${m.passLabel}:`;
  els.statSwapLabel.textContent = `${m.swapLabel}:`;
  els.navPills.forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.algo === algo);
  });
  state.codeLang = null;
  state.codeAlgo = null;
  document.title = `Perancangan Algoritma & Pemrograman — ${m.title}`;
}

function switchModule(algo) {
  if (!MODULES[algo]) return;
  const arr = state.frames.length ? [...state.frames[0].array] : [...DEFAULT_ARRAY];
  els.customArray.value = arr.join(', ');
  setModule(algo);
  loadArray(arr);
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

els.navPills.forEach((pill) => {
  pill.addEventListener('click', () => switchModule(pill.dataset.algo));
});

els.codeTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    els.codeTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    state.lang = tab.dataset.lang;
    const frame = state.frames[state.currentFrame];
    renderCode(frame ? activeLinesFor(frame.kind) : [], frame ? frame.kind : '');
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
setModule('bubble');
loadArray(DEFAULT_ARRAY);
