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
      '  int arr[] = {64, 34, 25, 12, 22, 11, 90};',
      '  int n = 7;',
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
      '  for (int i = 0; i < n; i++) printf("%d ", arr[i]);',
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
      '  int arr[] = {64, 34, 25, 12, 22, 11, 90};',
      '  int n = 7;',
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
      '  for (int i = 0; i < n; i++) printf("%d ", arr[i]);',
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
      '  int arr[] = {64, 34, 25, 12, 22, 11, 90};',
      '  int n = 7;',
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
      '  for (int i = 0; i < n; i++) printf("%d ", arr[i]);',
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
      '  int arr[] = {64, 34, 25, 12, 22, 11, 90};',
      '  int n = 7;',
      '  int width = 1;',
      '  while (width < n) {',
      '    for (int left = 0; left < n; left += 2 * width) {',
      '      int mid = left + width < n ? left + width : n;',
      '      int right = left + 2 * width < n ? left + 2 * width : n;',
      '      if (mid >= right) continue;',
      '      int temp[100];',
      '      for (int t = left; t < right; t++) temp[t] = arr[t];',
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
      '      while (i < mid) arr[k++] = temp[i++];',
      '      while (j < right) arr[k++] = temp[j++];',
      '    }',
      '    width *= 2;',
      '  }',
      '  printf("Terurut: ");',
      '  for (int i = 0; i < n; i++) printf("%d ", arr[i]);',
      '  printf("\\n");',
      '  return 0;',
      '}'
    ]
  },
  binary: {
    pseudo: [
      'procedure binarySearch(A, target):',
      '  n = length(A)',
      '  low = 0',
      '  high = n - 1',
      '  while low <= high:',
      '    mid = (low + high) / 2',
      '    if A[mid] == target:',
      '      return mid',
      '    else if A[mid] < target:',
      '      low = mid + 1',
      '    else:',
      '      high = mid - 1',
      '  return -1'
    ],
    python: [
      'def binary_search(arr, target):',
      '    n = len(arr)',
      '    low = 0',
      '    high = n - 1',
      '    while low <= high:',
      '        mid = (low + high) // 2',
      '        if arr[mid] == target:',
      '            return mid',
      '        elif arr[mid] < target:',
      '            low = mid + 1',
      '        else:',
      '            high = mid - 1',
      '    return -1'
    ],
    cpp: [
      'int binarySearch(vector<int>& arr, int target) {',
      '  int n = arr.size();',
      '  int low = 0;',
      '  int high = n - 1;',
      '  while (low <= high) {',
      '    int mid = (low + high) / 2;',
      '    if (arr[mid] == target) {',
      '      return mid;',
      '    } else if (arr[mid] < target) {',
      '      low = mid + 1;',
      '    } else {',
      '      high = mid - 1;',
      '    }',
      '  }',
      '  return -1;',
      '}'
    ],
    c: [
      '#include <stdio.h>',
      'int main() {',
      '  int arr[] = {11, 12, 22, 25, 34, 64, 90};',
      '  int n = 7;',
      '  int target = 25;',
      '  int low = 0;',
      '  int high = n - 1;',
      '  while (low <= high) {',
      '    int mid = (low + high) / 2;',
      '    if (arr[mid] == target) {',
      '      printf("%d ketemu di indeks %d\\n", target, mid);',
      '      return 0;',
      '    } else if (arr[mid] < target) {',
      '      low = mid + 1;',
      '    } else {',
      '      high = mid - 1;',
      '    }',
      '  }',
      '  printf("%d tidak ditemukan\\n", target);',
      '  return 0;',
      '}'
    ]
  },
  linear: {
    pseudo: [
      'procedure linearSearch(A, target):',
      '  n = length(A)',
      '  for i = 0 to n - 1:',
      '    if A[i] == target:',
      '      return i',
      '  return -1'
    ],
    python: [
      'def linear_search(arr, target):',
      '    n = len(arr)',
      '    for i in range(n):',
      '        if arr[i] == target:',
      '            return i',
      '    return -1'
    ],
    cpp: [
      'int linearSearch(vector<int>& arr, int target) {',
      '  int n = arr.size();',
      '  for (int i = 0; i < n; i++) {',
      '    if (arr[i] == target) {',
      '      return i;',
      '    }',
      '  }',
      '  return -1;',
      '}'
    ],
    c: [
      '#include <stdio.h>',
      'int main() {',
      '  int arr[] = {64, 34, 25, 12, 22, 11, 90};',
      '  int n = 7;',
      '  int target = 12;',
      '  for (int i = 0; i < n; i++) {',
      '    if (arr[i] == target) {',
      '      printf("%d ketemu di indeks %d\\n", target, i);',
      '      return 0;',
      '    }',
      '  }',
      '  printf("%d tidak ditemukan\\n", target);',
      '  return 0;',
      '}'
    ]
  },
  quick: {
    pseudo: [
      'procedure quickSort(A, low, high):',
      '  if low >= high: return',
      '  pivotIndex = partition(A, low, high)',
      '  quickSort(A, low, pivotIndex - 1)',
      '  quickSort(A, pivotIndex + 1, high)',
      'procedure partition(A, low, high):',
      '  pivot = A[high]',
      '  i = low - 1',
      '  for j = low to high - 1:',
      '    if A[j] <= pivot:',
      '      i = i + 1',
      '      swap(A[i], A[j])',
      '  swap(A[i + 1], A[high])',
      '  return i + 1'
    ],
    python: [
      'def quick_sort(arr, low, high):',
      '    if low >= high:',
      '        return',
      '    pivot_index = partition(arr, low, high)',
      '    quick_sort(arr, low, pivot_index - 1)',
      '    quick_sort(arr, pivot_index + 1, high)',
      '',
      'def partition(arr, low, high):',
      '    pivot = arr[high]',
      '    i = low - 1',
      '    for j in range(low, high):',
      '        if arr[j] <= pivot:',
      '            i += 1',
      '            arr[i], arr[j] = arr[j], arr[i]',
      '    arr[i + 1], arr[high] = arr[high], arr[i + 1]',
      '    return i + 1'
    ],
    cpp: [
      'int partition(vector<int>& arr, int low, int high);',
      'void quickSort(vector<int>& arr, int low, int high) {',
      '  if (low >= high) return;',
      '  int pivotIndex = partition(arr, low, high);',
      '  quickSort(arr, low, pivotIndex - 1);',
      '  quickSort(arr, pivotIndex + 1, high);',
      '}',
      'int partition(vector<int>& arr, int low, int high) {',
      '  int pivot = arr[high];',
      '  int i = low - 1;',
      '  for (int j = low; j < high; j++) {',
      '    if (arr[j] <= pivot) {',
      '      i++;',
      '      swap(arr[i], arr[j]);',
      '    }',
      '  }',
      '  swap(arr[i + 1], arr[high]);',
      '  return i + 1;',
      '}'
    ],
    c: [
      '#include <stdio.h>',
      'int partition(int arr[], int low, int high) {',
      '  int pivot = arr[high];',
      '  int i = low - 1;',
      '  for (int j = low; j < high; j++) {',
      '    if (arr[j] <= pivot) {',
      '      i++;',
      '      int temp = arr[i];',
      '      arr[i] = arr[j];',
      '      arr[j] = temp;',
      '    }',
      '  }',
      '  int temp = arr[i + 1];',
      '  arr[i + 1] = arr[high];',
      '  arr[high] = temp;',
      '  return i + 1;',
      '}',
      'void quickSort(int arr[], int low, int high) {',
      '  if (low >= high) return;',
      '  int pivotIndex = partition(arr, low, high);',
      '  quickSort(arr, low, pivotIndex - 1);',
      '  quickSort(arr, pivotIndex + 1, high);',
      '}',
      'int main() {',
      '  int arr[] = {64, 34, 25, 12, 22, 11, 90};',
      '  int n = 7;',
      '  quickSort(arr, 0, n - 1);',
      '  printf("Terurut: ");',
      '  for (int i = 0; i < n; i++) printf("%d ", arr[i]);',
      '  printf("\\n");',
      '  return 0;',
      '}'
    ]
  },
  heap: {
    pseudo: [
      'procedure heapSort(A):',
      '  n = length(A)',
      '  for i = n / 2 - 1 downto 0:',
      '    heapify(A, n, i)',
      '  for end = n - 1 downto 1:',
      '    swap(A[0], A[end])',
      '    heapify(A, end, 0)',
      'procedure heapify(A, n, i):',
      '  largest = i',
      '  left = 2 * i + 1',
      '  right = 2 * i + 2',
      '  if left < n and A[left] > A[largest]:',
      '    largest = left',
      '  if right < n and A[right] > A[largest]:',
      '    largest = right',
      '  if largest != i:',
      '    swap(A[i], A[largest])',
      '    heapify(A, n, largest)'
    ],
    python: [
      'def heap_sort(arr):',
      '    n = len(arr)',
      '    for i in range(n // 2 - 1, -1, -1):',
      '        heapify(arr, n, i)',
      '    for end in range(n - 1, 0, -1):',
      '        arr[0], arr[end] = arr[end], arr[0]',
      '        heapify(arr, end, 0)',
      '    return arr',
      '',
      'def heapify(arr, n, i):',
      '    largest = i',
      '    left = 2 * i + 1',
      '    right = 2 * i + 2',
      '    if left < n and arr[left] > arr[largest]:',
      '        largest = left',
      '    if right < n and arr[right] > arr[largest]:',
      '        largest = right',
      '    if largest != i:',
      '        arr[i], arr[largest] = arr[largest], arr[i]',
      '        heapify(arr, n, largest)'
    ],
    cpp: [
      'void heapify(vector<int>& arr, int n, int i);',
      'void heapSort(vector<int>& arr) {',
      '  int n = arr.size();',
      '  for (int i = n / 2 - 1; i >= 0; i--) {',
      '    heapify(arr, n, i);',
      '  }',
      '  for (int end = n - 1; end > 0; end--) {',
      '    swap(arr[0], arr[end]);',
      '    heapify(arr, end, 0);',
      '  }',
      '}',
      'void heapify(vector<int>& arr, int n, int i) {',
      '  int largest = i;',
      '  int left = 2 * i + 1;',
      '  int right = 2 * i + 2;',
      '  if (left < n && arr[left] > arr[largest]) {',
      '    largest = left;',
      '  }',
      '  if (right < n && arr[right] > arr[largest]) {',
      '    largest = right;',
      '  }',
      '  if (largest != i) {',
      '    swap(arr[i], arr[largest]);',
      '    heapify(arr, n, largest);',
      '  }',
      '}'
    ],
    c: [
      '#include <stdio.h>',
      'void heapify(int arr[], int n, int i) {',
      '  int largest = i;',
      '  if (2 * i + 1 < n && arr[2 * i + 1] > arr[largest]) {',
      '    largest = 2 * i + 1;',
      '  }',
      '  if (2 * i + 2 < n && arr[2 * i + 2] > arr[largest]) {',
      '    largest = 2 * i + 2;',
      '  }',
      '  if (largest != i) {',
      '    int temp = arr[i];',
      '    arr[i] = arr[largest];',
      '    arr[largest] = temp;',
      '    heapify(arr, n, largest);',
      '  }',
      '}',
      'void heapSort(int arr[], int n) {',
      '  for (int i = n / 2 - 1; i >= 0; i--) {',
      '    heapify(arr, n, i);',
      '  }',
      '  for (int end = n - 1; end > 0; end--) {',
      '    int temp = arr[0];',
      '    arr[0] = arr[end];',
      '    arr[end] = temp;',
      '    heapify(arr, end, 0);',
      '  }',
      '}',
      'int main() {',
      '  int arr[] = {64, 34, 25, 12, 22, 11, 90};',
      '  int n = 7;',
      '  heapSort(arr, n);',
      '  printf("Terurut: ");',
      '  for (int i = 0; i < n; i++) printf("%d ", arr[i]);',
      '  printf("\\n");',
      '  return 0;',
      '}'
    ]
  },
  shell: {
    pseudo: [
      'procedure shellSort(A):',
      '  n = length(A)',
      '  gap = n / 2',
      '  while gap > 0:',
      '    for i = gap to n - 1:',
      '      key = A[i]',
      '      j = i',
      '      while j >= gap and A[j - gap] > key:',
      '        A[j] = A[j - gap]',
      '        j = j - gap',
      '      A[j] = key',
      '    gap = gap / 2',
      '  return A'
    ],
    python: [
      'def shell_sort(arr):',
      '    n = len(arr)',
      '    gap = n // 2',
      '    while gap > 0:',
      '        for i in range(gap, n):',
      '            key = arr[i]',
      '            j = i',
      '            while j >= gap and arr[j - gap] > key:',
      '                arr[j] = arr[j - gap]',
      '                j -= gap',
      '            arr[j] = key',
      '        gap //= 2',
      '    return arr'
    ],
    cpp: [
      'void shellSort(vector<int>& arr) {',
      '  int n = arr.size();',
      '  int gap = n / 2;',
      '  while (gap > 0) {',
      '    for (int i = gap; i < n; i++) {',
      '      int key = arr[i];',
      '      int j = i;',
      '      while (j >= gap && arr[j - gap] > key) {',
      '        arr[j] = arr[j - gap];',
      '        j -= gap;',
      '      }',
      '      arr[j] = key;',
      '    }',
      '    gap /= 2;',
      '  }',
      '}'
    ],
    c: [
      '#include <stdio.h>',
      'int main() {',
      '  int arr[] = {64, 34, 25, 12, 22, 11, 90};',
      '  int n = 7;',
      '  int gap = n / 2;',
      '  while (gap > 0) {',
      '    for (int i = gap; i < n; i++) {',
      '      int key = arr[i];',
      '      int j = i;',
      '      while (j >= gap && arr[j - gap] > key) {',
      '        arr[j] = arr[j - gap];',
      '        j -= gap;',
      '      }',
      '      arr[j] = key;',
      '    }',
      '    gap /= 2;',
      '  }',
      '  printf("Terurut: ");',
      '  for (int i = 0; i < n; i++) printf("%d ", arr[i]);',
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
    c: { start: 1, passStart: 4, comp: 7, swap: [8, 9, 10, 11], passEnd: 14, done: 19 }
  },
  selection: {
    pseudo: { start: 0, passStart: 2, comp: 5, min: 6, swap: 8, passEnd: 7, done: 9 },
    python: { start: 0, passStart: 2, comp: 5, min: 6, swap: 8, passEnd: 7, done: 9 },
    cpp: { start: 0, passStart: 2, comp: 5, min: 6, swap: 10, passEnd: 9, done: 13 },
    c: { start: 1, passStart: 4, comp: 7, min: 8, swap: [12, 13, 14], passEnd: 11, done: 20 }
  },
  insertion: {
    pseudo: { start: 0, passStart: [2, 3], comp: 5, shift: [6, 7], insert: 8, done: 9 },
    python: { start: 0, passStart: [2, 3], comp: 5, shift: [6, 7], insert: 8, done: 9 },
    cpp: { start: 0, passStart: [2, 3], comp: 5, shift: [6, 7], insert: 9, done: 11 },
    c: { start: 1, passStart: [4, 5], comp: 7, shift: [8, 9], insert: 11, done: 16 }
  },
  merge: {
    pseudo: { start: 0, passStart: 3, segment: 7, comp: 14, swap: [14, 15, 16, 17, 18, 19], done: 9 },
    python: { start: 0, passStart: 3, segment: 7, comp: 15, swap: [15, 16, 17, 18, 19, 20, 21, 22, 23], done: 9 },
    cpp: { start: 1, passStart: 4, segment: 8, comp: 17, swap: [17, 18, 19, 20, 21, 22, 23, 24, 25], done: 12 },
    c: { start: 1, passStart: 5, segment: 6, comp: 16, swap: [16, 17, 18, 19, 20, 21, 22, 23, 25, 26], done: 33 }
  },
  binary: {
    pseudo: { start: 0, passStart: [2, 3], comp: 6, swap: 7, done: 12 },
    python: { start: 0, passStart: [2, 3], comp: 6, swap: 7, done: 12 },
    cpp: { start: 0, passStart: [2, 3], comp: 6, swap: 7, done: 15 },
    c: { start: 1, passStart: [5, 6], comp: 9, swap: 10, done: 19 }
  },
  linear: {
    pseudo: { start: 0, passStart: 2, comp: 3, swap: 4, done: 5 },
    python: { start: 0, passStart: 2, comp: 3, swap: 4, done: 5 },
    cpp: { start: 0, passStart: 2, comp: 3, swap: 4, done: 7 },
    c: { start: 1, passStart: 5, comp: 6, swap: 7, done: 12 }
  },
  quick: {
    pseudo: { start: 0, segment: 2, comp: 9, swap: [11, 12], done: 13 },
    python: { start: 0, segment: 3, comp: 11, swap: [13, 14], done: 15 },
    cpp: { start: 1, segment: 3, comp: 11, swap: [13, 15], done: 17 },
    c: { start: 23, segment: 19, comp: 5, swap: [7, 8, 9, 12, 13, 14], done: 30 }
  },
  heap: {
    pseudo: { start: 0, segment: 2, comp: [11, 12, 13, 14], swap: [5, 16], done: 17 },
    python: { start: 0, segment: 2, comp: [13, 14, 15, 16], swap: [5, 18], done: 19 },
    cpp: { start: 1, segment: 3, comp: [15, 16, 18, 19], swap: [7, 22], done: 25 },
    c: { start: 27, segment: 17, comp: [3, 4, 6, 7], swap: [10, 11, 12, 21, 22, 23], done: 34 }
  },
  shell: {
    pseudo: { start: 0, segment: 3, comp: 7, shift: [8, 9], insert: 10, done: 12 },
    python: { start: 0, segment: 3, comp: 7, shift: [8, 9], insert: 10, done: 12 },
    cpp: { start: 0, segment: 3, comp: 7, shift: [8, 9], insert: 11, done: 15 },
    c: { start: 1, segment: 5, comp: 9, shift: [10, 11], insert: 13, done: 20 }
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
  },
  linear: {
    num: '06', title: 'Linear Search',
    lead: 'Pencarian berurutan dari kiri ke kanan: setiap elemen diperiksa satu per satu sampai data yang dicari ditemukan.',
    worst: 'O(n)', best: 'O(1)', space: 'O(1)', passLabel: 'Langkah', swapLabel: 'Ketemu',
    legend: { def: 'Belum diperiksa', comp: 'Diperiksa', swap: 'Ketemu', sorted: 'Sudah diperiksa' }
  },
  quick: {
    num: '07', title: 'Quick Sort',
    lead: 'Pilih satu elemen sebagai pivot, kelompokkan elemen yang lebih kecil di kirinya dan yang lebih besar di kanannya, lalu ulangi secara rekursif di kedua sisi.',
    worst: 'O(n²)', best: 'O(n log n)', space: 'O(log n)', passLabel: 'Pass', swapLabel: 'Pertukaran'
  },
  heap: {
    num: '08', title: 'Heap Sort',
    lead: 'Susun array menjadi max-heap, lalu berulang kali pindahkan elemen terbesar ke ujung yang sudah terurut dan perbaiki heap-nya.',
    worst: 'O(n log n)', best: 'O(n log n)', space: 'O(1)', passLabel: 'Pass', swapLabel: 'Pertukaran'
  },
  shell: {
    num: '09', title: 'Shell Sort',
    lead: 'Varian insertion sort dengan gap: bandingkan dan geser elemen yang berjarak gap, lalu kecilkan gap sampai 1.',
    worst: 'O(n²)', best: 'O(n log n)', space: 'O(1)', passLabel: 'Gap', swapLabel: 'Penggeseran'
  },
  binary: {
    num: '10', title: 'Binary Search',
    lead: 'Pencarian pada array yang sudah terurut: wilayah pencarian dibagi dua setiap langkah sampai data ditemukan atau wilayahnya habis.',
    worst: 'O(log n)', best: 'O(1)', space: 'O(1)', passLabel: 'Langkah', swapLabel: 'Ketemu',
    legend: { def: 'Di luar wilayah', comp: 'Titik tengah (mid)', swap: 'Ketemu', sorted: 'Terurut' }
  }
};

// Semua halaman materi KALISA (selain quiz) sebagai modul belajar.
// Player items memakai state.algo; lesson items menampilkan halaman bacaan.
const MENU = [
  { group: 'Pengantar', items: [
    { id: 'syntax', label: 'Syntax & Output' },
    { id: 'variables', label: 'Variables' },
    { id: 'changing', label: 'Mengubah Nilai & Banyak Variabel' }
  ] },
  { group: 'Tipe Data & Operator', items: [
    { id: 'datatype', label: 'Data Types' },
    { id: 'conversion', label: 'Type Conversion' },
    { id: 'boolean', label: 'Boolean' },
    { id: 'arithmetic', label: 'Arithmetic' },
    { id: 'assignment', label: 'Assignment' },
    { id: 'comparison', label: 'Comparison' },
    { id: 'logical', label: 'Logical' }
  ] },
  { group: 'Input & Percabangan', items: [
    { id: 'input', label: 'User Input' },
    { id: 'ifelse', label: 'If ... Else' },
    { id: 'elseif', label: 'Else If' },
    { id: 'switch', label: 'Switch' },
    { id: 'nestedif', label: 'Nested If ... Else' }
  ] },
  { group: 'Perulangan & Array', items: [
    { id: 'for', label: 'For' },
    { id: 'while', label: 'While' },
    { id: 'dowhile', label: 'Do-While' },
    { id: 'nestedloops', label: 'Nested Loops' },
    { id: 'array', label: 'Pengenalan Array' },
    { id: 'arrayops', label: 'Operasi Array' },
    { id: 'string', label: 'String & Karakter Spesial' },
    { id: 'stringinput', label: 'Input String & Library' },
    { id: 'arraystings', label: 'Array of Strings & Studi Kasus' }
  ] },
  { group: 'Algoritma', items: [
    { id: 'algointro', label: 'Introduction to Algorithm' },
    { id: 'bubble', label: 'Bubble Sort', algo: 'bubble' },
    { id: 'selection', label: 'Selection Sort', algo: 'selection' },
    { id: 'insertion', label: 'Insertion Sort', algo: 'insertion' },
    { id: 'merge', label: 'Merge Sort', algo: 'merge' },
    { id: 'linear', label: 'Linear Search', algo: 'linear' },
    { id: 'quick', label: 'Quick Sort', algo: 'quick' },
    { id: 'heap', label: 'Heap Sort', algo: 'heap' },
    { id: 'shell', label: 'Shell Sort', algo: 'shell' },
    { id: 'binary', label: 'Binary Search', algo: 'binary' }
  ] },
  { group: 'Memori & Pointer', items: [
    { id: 'memory', label: 'Memory Address' },
    { id: 'pointers', label: 'Pointers' },
    { id: 'ptrarrays', label: 'Pointers & Arrays' },
    { id: 'ptrarithmetic', label: 'Pointer Arithmetic' },
    { id: 'ptrptr', label: 'Pointer to Pointer' }
  ] },
  { group: 'Functions', items: [
    { id: 'functions', label: 'Functions' },
    { id: 'parameters', label: 'Parameters & Arguments' },
    { id: 'scope', label: 'Scope' },
    { id: 'decldef', label: 'Function Declaration & Definition' },
    { id: 'math', label: 'Math Functions' },
    { id: 'inline', label: 'Inline Functions' },
    { id: 'recursion', label: 'Recursion' },
    { id: 'funcptr', label: 'Function Pointer' },
    { id: 'callback', label: 'Callback Function' }
  ] }
];

const LESSONS = {
  syntax: {
    title: 'Syntax & Output',
    lead: 'Template dasar setiap program C: memuat library, menuliskan kode di dalam main(), mencetak teks dengan printf, dan mengakhiri program dengan return 0.',
    points: [
      '#include <stdio.h> memuat toolkit agar program bisa menampilkan teks ke layar.',
      'int main() { ... } adalah titik start program; hanya kode di dalam kurung kurawal yang dijalankan.',
      'printf("..."); menampilkan teks. Setiap perintah diakhiri titik koma (;).',
      'Karakter \\n di dalam teks membuat kursor pindah ke baris baru.',
      'return 0; menandakan program selesai tanpa error.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  printf("Hello World!\\n");',
      '  printf("Welcome to PAP C class.\\n");',
      '  return 0;',
      '}'
    ]
  },
  variables: {
    title: 'Variables',
    lead: 'Variabel adalah kotak berlabel di memori untuk menyimpan data. Di C, isi kotak harus dinyatakan dulu tipenya sebelum dipakai.',
    points: [
      'int menyimpan bilangan bulat (misalnya 15 atau -50), float bilangan desimal (19.99), char satu karakter (\'A\').',
      'Deklarasi variabel: tulis tipe, nama variabel, lalu nilai awal dengan =.',
      'Karakter char ditulis dengan tanda petik tunggal: \'A\'.',
      'Untuk mencetak variabel, sertakan format specifier di dalam printf: %d untuk int, %f untuk float, %c untuk char.',
      'Nama variabel adalah label untuk lokasi memori yang dicadangkan komputer.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int myAge = 25;',
      '  float myWeight = 60.5;',
      "  char myGrade = 'A';",
      '',
      '  printf("I am %d years old.\\n", myAge);',
      '  printf("Weight: %.1f\\n", myWeight);',
      '  printf("My test grade is %c.\\n", myGrade);',
      '  return 0;',
      '}'
    ]
  },
  changing: {
    title: 'Mengubah Nilai & Banyak Variabel',
    lead: 'Nilai variabel tidak terkunci: nilai lama ditimpa nilai baru, nilai antarvariabel bisa disalin, dan banyak variabel bertipe sama bisa dideklarasikan dalam satu baris.',
    points: [
      'Assign nilai baru ke variabel yang sudah ada akan meng-overwrite (menimpa) nilai sebelumnya.',
      'Nilai satu variabel bisa disalin ke variabel lain: myNum = myOtherNum;',
      'Deklarasi satu baris: int x = 5, y = 6, z = 50; dipisahkan koma.',
      'Beberapa variabel bisa langsung diberi nilai yang sama: a = b = c = 50;',
      'Ekspresi langsung bisa dipakai di dalam printf, misalnya printf("%d", x + y + z);'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int myNum = 15;',
      '  myNum = 10;',
      '  printf("myNum sekarang: %d\\n", myNum);',
      '',
      '  int x = 5, y = 6, z = 50;',
      '  printf("Jumlah: %d\\n", x + y + z);',
      '  return 0;',
      '}'
    ]
  },
  datatype: {
    title: 'Data Types',
    lead: 'Setiap tipe data menempati ukuran memori berbeda dan mendukung operasi yang berbeda. Pilih tipe berdasarkan jenis nilai yang akan disimpan.',
    points: [
      'int untuk bilangan bulat tanpa desimal, misalnya menghitung jumlah item.',
      'float menyimpan desimal dengan ketepatan sekitar 6-7 digit; double lebih teliti (sekitar 15 digit) sehingga lebih aman untuk perhitungan.',
      'Format specifier: %d untuk int, %f untuk float, %lf untuk double, %c untuk char.',
      'char hanya menyimpan satu karakter, diawali dan diakhiri tanda petik tunggal.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int myNum = 1000;',
      '  float myFloatNum = 5.75;',
      '  double myDoubleNum = 19.999999;',
      "  char myGrade = 'B';",
      '',
      '  printf("%d\\n", myNum);',
      '  printf("%f\\n", myFloatNum);',
      '  printf("%lf\\n", myDoubleNum);',
      '  printf("%c\\n", myGrade);',
      '  return 0;',
      '}'
    ]
  },
  conversion: {
    title: 'Type Conversion',
    lead: 'Konversi tipe mengubah nilai dari satu tipe ke tipe lain — otomatis oleh compiler (implicit) atau manual oleh programmer (explicit cast).',
    points: [
      'Masalah klasik: 5 / 2 dengan int menghasilkan 2, bukan 2.5, karena desimal dibuang.',
      'Implicit int ke float aman: 9 menjadi 9.000000 tanpa kehilangan data.',
      'Implicit float ke int berbahaya: 9.99 menjadi 9, desimal dipotong, tidak dibulatkan.',
      'Explicit cast menulis tipe di dalam kurung sebelum nilai: (float)5 / 2 menghasilkan 2.5.',
      'Kasus nyata: menghitung rata-rata nilai mahasiswa dengan cast agar hasil desimalnya benar.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int x = 5, y = 2;',
      '',
      '  printf("Tanpa cast: %d\\n", x / y);',
      '  printf("Dengan cast: %.1f\\n", (float)x / y);',
      '',
      '  int myInt = 9.99;',
      '  printf("9.99 menjadi int: %d\\n", myInt);',
      '  return 0;',
      '}'
    ]
  },
  boolean: {
    title: 'Boolean',
    lead: 'Boolean hanya bernilai true atau false. C murni tidak punya tipe boolean bawaan, jadi header stdbool.h harus dimuat dulu.',
    points: [
      'Tambahkan #include <stdbool.h> sebelum memakai tipe bool.',
      'Nilai hanya boleh true atau false.',
      'Bool dicetak dengan %d karena C memperlakukan bool sebagai integer: true menjadi 1, false menjadi 0.'
    ],
    code: [
      '#include <stdio.h>',
      '#include <stdbool.h>',
      '',
      'int main() {',
      '  bool isCodingFun = true;',
      '  bool isFishAVegetable = false;',
      '',
      '  printf("%d\\n", isCodingFun);',
      '  printf("%d\\n", isFishAVegetable);',
      '  return 0;',
      '}'
    ]
  },
  arithmetic: {
    title: 'Arithmetic',
    lead: 'Operator aritmatika adalah fondasi perhitungan di C: +, -, *, /, %, serta ++ dan -- untuk menaikkan/menurunkan nilai sebesar 1.',
    points: [
      'Pembagian int dengan int selalu menghasilkan int: 5 / 2 = 2. Hasil desimal dibuang, bukan dibulatkan.',
      'Agar hasil desimal muncul, minimal satu operand harus float atau double.',
      'Modulus % hanya untuk int dan memberi sisa pembagian: 10 % 3 = 1, 10 % 2 = 0.',
      'Increment (++) dan decrement (--) menaikkan/menurunkan nilai variabel sebesar 1.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int a = 10, b = 3;',
      '',
      '  printf("a + b = %d\\n", a + b);',
      '  printf("a - b = %d\\n", a - b);',
      '  printf("a * b = %d\\n", a * b);',
      '  printf("a / b = %d\\n", a / b);',
      '  printf("a %% b = %d\\n", a % b);',
      '  a++;',
      '  printf("a setelah a++ = %d\\n", a);',
      '  return 0;',
      '}'
    ]
  },
  assignment: {
    title: 'Assignment',
    lead: 'Operator assignment menyimpan nilai ke dalam variabel. Kuncinya: = berarti "taruh nilai ini di kotak", bukan "sama dengan" seperti di matematika.',
    points: [
      'Assignment dievaluasi dari kanan ke kiri: komputer menghitung sisi kanan dulu, lalu menyimpannya.',
      'x = 10 benar; 10 = x salah, karena tidak bisa menaruh nilai ke dalam angka literal.',
      'Bentuk panjang score = score + 50 bisa ditulis singkat score += 50; hasil sama.',
      'Varian ringkas: +=, -=, *=, /=, %=.',
      'Banyak variabel bisa diisi sekaligus: a = b = c = 50;'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int x = 10;',
      '  printf("Awal x: %d\\n", x);',
      '',
      '  x += 5;',
      '  printf("Setelah x += 5: %d\\n", x);',
      '',
      '  x -= 2;',
      '  printf("Setelah x -= 2: %d\\n", x);',
      '',
      '  x *= 2;',
      '  printf("Setelah x *= 2: %d\\n", x);',
      '  return 0;',
      '}'
    ]
  },
  comparison: {
    title: 'Comparison',
    lead: 'Operator perbandingan mengajukan pertanyaan "apakah lebih besar?" dan menjawab 1 untuk benar (true) atau 0 untuk salah (false).',
    points: [
      'Enam operator: == (sama dengan), != (tidak sama), > , < , >= , <=.',
      'Khusus untuk angka, hasil perbandingan adalah integer 1 (true) atau 0 (false).',
      'Jebakan terbesar pemula: = untuk menaruh nilai, == untuk membandingkan.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int x = 10, y = 5;',
      '',
      '  printf("x == y : %d\\n", x == y);',
      '  printf("x != y : %d\\n", x != y);',
      '  printf("x > y  : %d\\n", x > y);',
      '  printf("x < y  : %d\\n", x < y);',
      '  printf("x >= y : %d\\n", x >= y);',
      '  printf("x <= y : %d\\n", x <= y);',
      '  return 0;',
      '}'
    ]
  },
  logical: {
    title: 'Logical',
    lead: 'Operator logika menggabungkan beberapa kondisi menjadi satu keputusan: && (dan), || (atau), dan ! (tidak).',
    points: [
      '&& menghasilkan true hanya jika kedua sisi true, seperti syarat tiket DAN kartu identitas.',
      '|| menghasilkan true jika salah satu sisi true, seperti membayar tunai ATAU kartu.',
      '! membalik nilai: !true menjadi false.',
      'Short-circuit: pada &&, jika sisi kiri false, sisi kanan tidak dievaluasi; pada ||, jika sisi kiri true, sisi kanan dilewati.'
    ],
    code: [
      '#include <stdio.h>',
      '#include <stdbool.h>',
      '',
      'int main() {',
      '  int age = 20;',
      '  bool hasLicense = true;',
      '',
      '  printf("Boleh SIM?  : %d\\n", age >= 17 && hasLicense);',
      '  printf("Cukup umur? : %d\\n", age >= 17 || hasLicense);',
      '  printf("Belum SIM?  : %d\\n", !hasLicense);',
      '  return 0;',
      '}'
    ]
  },
  input: {
    title: 'User Input',
    lead: 'printf menampilkan data, sedangkan scanf membaca data dari keyboard. Keduanya adalah pasangan dasar komunikasi program dengan pengguna.',
    points: [
      'scanf butuh format specifier (misalnya "%d") dan alamat variabel tujuan: &myNum.',
      'Tanda & adalah reference operator: alamat memori variabel diberikan ke scanf agar data tersimpan di tempat yang benar.',
      'Beberapa input sekaligus: scanf("%d %c", &myNum, &myChar); dipisahkan spasi.',
      'Untuk string satu kata: scanf("%s", nama); tanpa tanda & karena nama array sudah merupakan alamat.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int myNum;',
      '  char myChar;',
      '',
      '  printf("Ketik angka dan karakter: ");',
      '  scanf("%d %c", &myNum, &myChar);',
      '',
      '  printf("Angka: %d\\n", myNum);',
      '  printf("Karakter: %c\\n", myChar);',
      '  return 0;',
      '}'
    ]
  },
  ifelse: {
    title: 'If ... Else',
    lead: 'Percabangan if menjalankan blok hanya jika kondisi benar, sedangkan else dijalankan jika kondisi if salah. Kondisi selalu bernilai 1 (true) atau 0 (false).',
    points: [
      'if (condition) { ... } — blok dieksekusi hanya bila condition true.',
      'else { ... } — blok cadangan bila condition false.',
      'Perbandingan memakai ==, bukan =.',
      'Kurung kurawal { } membatasi blok yang tergabung dalam satu keputusan.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int time = 10;',
      '',
      '  if (time < 12) {',
      '    printf("Good morning!\\n");',
      '  } else {',
      '    printf("Good afternoon!\\n");',
      '  }',
      '  return 0;',
      '}'
    ]
  },
  elseif: {
    title: 'Else If',
    lead: 'else if menguji kondisi baru bila kondisi pertama gagal, dan bisa dirantai sebanyak kebutuhan — dicek dari atas ke bawah.',
    points: [
      'Begitu satu kondisi benar, bloknya dijalankan dan seluruh rantai if-else langsung selesai.',
      'Urutan penting: kondisi yang lebih ketat/tinggi diuji lebih dulu.',
      'else terakhir menangkap semua kasus yang tidak cocok.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int score = 75;',
      '',
      '  if (score >= 90) {',
      '    printf("You got an A.\\n");',
      '  } else if (score >= 80) {',
      '    printf("You got a B.\\n");',
      '  } else if (score >= 70) {',
      '    printf("You got a C.\\n");',
      '  } else {',
      '    printf("You need to retake the exam.\\n");',
      '  }',
      '  return 0;',
      '}'
    ]
  },
  switch: {
    title: 'Switch',
    lead: 'switch memilih satu dari banyak blok berdasarkan nilai sebuah ekspresi — alternatif ringkas dari rantai if-else panjang untuk banyak nilai tetap.',
    points: [
      'Nilai ekspresi dibandingkan dengan setiap case; blok yang cocok dijalankan.',
      'break wajib ada untuk keluar dari switch setelah blok selesai.',
      'default opsional, dijalankan bila tidak ada case yang cocok.',
      'Tanpa break terjadi fall-through: eksekusi lanjut ke case berikutnya. Ini bisa disengaja untuk menggabungkan beberapa case ke satu aksi.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int day = 4;',
      '',
      '  switch (day) {',
      '    case 1:',
      '      printf("Monday\\n");',
      '      break;',
      '    case 4:',
      '      printf("Thursday\\n");',
      '      break;',
      '    default:',
      '      printf("Unknown day\\n");',
      '  }',
      '  return 0;',
      '}'
    ]
  },
  nestedif: {
    title: 'Nested If ... Else',
    lead: 'If bersarang menempatkan keputusan di dalam keputusan lain, berguna untuk syarat bertingkat seperti nilai minimum DAN kehadiran minimum.',
    points: [
      'Blok dalam hanya diuji bila blok luar terpenuhi.',
      'Indentasi yang jelas membantu membaca tingkatan keputusan.',
      'Kombinasi kondisi sederhana kadang lebih bersih ditulis dengan &&.',
      'else selalu berpasangan dengan if terdekat di tingkat yang sama.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int score = 80;',
      '  int attendance = 90;',
      '',
      '  if (score >= 70) {',
      '    if (attendance >= 75) {',
      '      printf("Lulus\\n");',
      '    } else {',
      '      printf("Kehadiran kurang\\n");',
      '    }',
      '  } else {',
      '    printf("Nilai kurang\\n");',
      '  }',
      '  return 0;',
      '}'
    ]
  },
  for: {
    title: 'For',
    lead: 'Loop for adalah entry-controlled loop untuk jumlah putaran yang sudah diketahui: inisialisasi, kondisi, dan pembaruan ditulis dalam satu baris.',
    points: [
      'Inisialisasi hanya dieksekusi sekali di awal, misalnya int i = 1.',
      'Kondisi dievaluasi di setiap putaran; loop berhenti saat kondisi false.',
      'Pembaruan (i++) berjalan setiap putaran selesai.',
      'Pola umum: akumulasi — variabel total ditambah di dalam loop.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int total = 0;',
      '',
      '  for (int i = 1; i <= 5; i++) {',
      '    printf("Perulangan ke-%d\\n", i);',
      '    total += i;',
      '  }',
      '',
      '  printf("Total: %d\\n", total);',
      '  return 0;',
      '}'
    ],
    note: 'Catatan: variabel i yang dideklarasikan di for hanya hidup di dalam loop tersebut (block scope).'
  },
  while: {
    title: 'While',
    lead: 'Loop while berjalan selama kondisi benar, dengan inisialisasi di luar dan pembaruan di dalam blok. Cocok untuk kasus "ulangi sampai syarat terpenuhi", seperti memasukkan PIN sampai benar.',
    points: [
      'Kondisi dicek sebelum blok dijalankan; jika langsung false, blok tidak pernah jalan.',
      'Lupa menulis pembaruan di dalam blok menyebabkan infinite loop.',
      'Dipakai saat jumlah putaran belum diketahui pasti, misalnya validasi input.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int pin = 0;',
      '',
      '  while (pin != 1234) {',
      '    printf("Masukkan PIN: ");',
      '    scanf("%d", &pin);',
      '  }',
      '',
      '  printf("PIN benar, akses diberikan.\\n");',
      '  return 0;',
      '}'
    ]
  },
  dowhile: {
    title: 'Do-While',
    lead: 'Do-while adalah kebalikan while: blok dijalankan dulu minimal satu kali, kondisi dicek di akhir. Cocok untuk menu dan validasi input.',
    points: [
      'Blok dijamin berjalan minimal satu kali meskipun kondisi awal false.',
      'Struktur ditutup dengan while (kondisi); — titik koma wajib.',
      'Kasus ideal: menampilkan menu, atau meminta input sampai valid.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int n;',
      '',
      '  do {',
      '    printf("Masukkan angka positif: ");',
      '    scanf("%d", &n);',
      '  } while (n <= 0);',
      '',
      '  printf("Anda memasukkan: %d\\n", n);',
      '  return 0;',
      '}'
    ]
  },
  nestedloops: {
    title: 'Nested Loops',
    lead: 'Nested loop adalah loop di dalam loop: loop dalam berjalan sampai selesai untuk setiap putaran loop luar — pola dasar untuk baris-kolom, matriks, dan tabel perkalian.',
    points: [
      'Loop luar menggerakkan baris, loop dalam menggerakkan kolom.',
      'printf("\\n") diletakkan setelah loop dalam selesai untuk pindah baris.',
      'Gunakan nama counter berbeda untuk luar dan dalam (i dan j).',
      'Pada nested while, jangan lupa me-reset inisialisasi loop dalam setiap putaran luar.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int baris = 3, kolom = 4;',
      '',
      '  for (int i = 1; i <= baris; i++) {',
      '    for (int j = 1; j <= kolom; j++) {',
      '      printf("* ");',
      '    }',
      '    printf("\\n");',
      '  }',
      '  return 0;',
      '}'
    ]
  },
  array: {
    title: 'Pengenalan Array',
    lead: 'Array menyimpan banyak nilai bertipe sama dalam satu variabel, diakses lewat indeks yang dimulai dari 0 — jauh lebih ringkas daripada membuat banyak variabel.',
    points: [
      'Deklarasi sekaligus inisialisasi: int nilai[5] = {80, 85, 90, 75, 95};',
      'Ukuran otomatis menyesuaikan jumlah elemen pada inisialisasi: int x[] = {1, 2, 3};',
      'Elemen yang tidak diisi pada inisialisasi parsial otomatis berisi 0.',
      'Indeks selalu mulai 0: elemen pertama adalah nilai[0], elemen ke-5 adalah nilai[4].',
      'Array 2 dimensi untuk matriks: int m[2][3], diakses dengan m[baris][kolom].'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int nilai[5] = {80, 85, 90, 75, 95};',
      '  int matriks[2][3] = {{1, 2, 3}, {4, 5, 6}};',
      '',
      '  printf("nilai[0] = %d\\n", nilai[0]);',
      '  printf("nilai[4] = %d\\n", nilai[4]);',
      '  printf("matriks[1][2] = %d\\n", matriks[1][2]);',
      '  return 0;',
      '}'
    ]
  },
  arrayops: {
    title: 'Operasi Array',
    lead: 'Array hampir selalu dimanfaatkan bersama loop: indeks loop menelusuri elemen satu per satu untuk ditampilkan, dijumlahkan, atau diisi dari input pengguna.',
    points: [
      'Loop penelusuran memakai batas i < ukuran agar indeks tidak keluar array.',
      'Pola akumulasi: setiap elemen ditambahkan ke variabel total.',
      'Mengisi dari input: loop pertama membaca scanf ke setiap indeks, loop berikutnya menampilkan hasilnya.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int angka[5] = {10, 20, 30, 40, 50};',
      '  int total = 0;',
      '',
      '  for (int i = 0; i < 5; i++) {',
      '    printf("%d ", angka[i]);',
      '    total += angka[i];',
      '  }',
      '',
      '  printf("\\nTotal: %d\\n", total);',
      '  return 0;',
      '}'
    ],
    note: 'Hati-hati: indeks di luar 0 sampai ukuran-1 membaca/menulis memori di luar array (out of bounds).'
  },
  string: {
    title: 'String & Karakter Spesial',
    lead: 'Di C, string bukanlah tipe bawaan: string adalah array char yang diakhiri karakter khusus null terminator (\\0) sebagai penanda akhir.',
    points: [
      'String "Geeks" menempati 6 elemen: 5 huruf + satu \\0. Lupa \\0 membuat program membaca terus melewati akhir string.',
      'String literal "..." otomatis ditambahi \\0 oleh compiler; menulis manual dengan \'H\', \'a\', ... wajib menambahkan \\0 sendiri.',
      'Karakter diakses per indeks seperti array: sapaan[0] adalah \'H\'.',
      'Escape sequence: \\n baris baru, \\t tab, \\\\ backslash, \\" tanda petik di dalam string.'
    ],
    code: [
      '#include <stdio.h>',
      '#include <string.h>',
      '',
      'int main() {',
      '  char sapaan[] = "Halo";',
      '',
      '  printf("Panjang sapaan: %d\\n", (int)strlen(sapaan));',
      '  for (int i = 0; sapaan[i] != \'\\0\'; i++) {',
      '    printf("Karakter ke-%d: %c\\n", i, sapaan[i]);',
      '  }',
      '  return 0;',
      '}'
    ]
  },
  stringinput: {
    title: 'Input String & Library',
    lead: 'Membaca string butuh penanganan khusus karena bisa berisi spasi. Dua cara utama: scanf("%s", ...) untuk satu kata, dan fgets() untuk satu baris kalimat.',
    points: [
      'scanf("%s", nama) berhenti pada spasi/tab/enter: input "Andi Pratama" hanya menyimpan "Andi".',
      'fgets(nama, ukuran, stdin) membaca satu baris utuh termasuk spasi, sekaligus aman dari buffer overflow karena ukurannya dibatasi.',
      'fgets ikut menyimpan karakter Enter (\\n) di akhir; hapus dengan strcspn bila tidak diinginkan.',
      'Library <string.h> menyediakan strlen, strcpy, strncpy, strcmp, strcat; strlen mengukur isi string, sizeof mengukur kapasitas array.'
    ],
    code: [
      '#include <stdio.h>',
      '#include <string.h>',
      '',
      'int main() {',
      '  char nama[30];',
      '',
      '  printf("Masukkan nama lengkap: ");',
      '  fgets(nama, sizeof(nama), stdin);',
      '',
      '  printf("Halo, %s", nama);',
      '  printf("Kapasitas array: %d\\n", (int)sizeof(nama));',
      '  printf("Panjang isi: %d\\n", (int)strlen(nama));',
      '  return 0;',
      '}'
    ]
  },
  arraystings: {
    title: 'Array of Strings & Studi Kasus',
    lead: 'Array 2 dimensi char menyimpan banyak string dalam satu variabel — misalnya daftar nama mahasiswa — lalu diolah dengan loop dan indeks ganda.',
    points: [
      'Deklarasi: char siswa[jumlah_string][panjang_maksimal]; dimensi kedua harus menyediakan ruang untuk \\0.',
      'siswa[i] mengakses string ke-i secara utuh; siswa[i][j] mengakses satu karakter.',
      'Studi kasus 1: menghitung huruf vokal (a, i, u, e, o, kapital dan kecil) dengan loop per karakter.',
      'Studi kasus 2: membalik string manual dengan menukar elemen dari dua ujung menuju tengah.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  char siswa[3][20] = {',
      '    "Andi",',
      '    "Budi Pratama",',
      '    "Cici"',
      '  };',
      '',
      '  for (int i = 0; i < 3; i++) {',
      '    printf("Siswa ke-%d: %s\\n", i + 1, siswa[i]);',
      '  }',
      '  return 0;',
      '}',
    ],
    note: 'Jebakan umum: sisa karakter Enter saat menggabung scanf dan fgets; memakai = untuk menyalin string (seharusnya strcpy) dan == untuk membandingkan (seharusnya strcmp); ukuran array kurang satu untuk \\0 (off-by-one); lupa menutup string manual dengan \\0.'
  },
  algointro: {
    title: 'Introduction to Algorithm',
    lead: 'Algoritma adalah urutan langkah logis, terstruktur, dan sistematis untuk menyelesaikan masalah — rancangan sebelum kode ditulis.',
    points: [
      'Karakteristik algoritma yang baik: punya input, punya output, definiteness (langkah jelas dan pasti), finiteness (berhenti dalam langkah terbatas), dan effectiveness (efektif menyelesaikan masalah).',
      'Cara menyajikan algoritma: bahasa natural, pseudocode (kode semu), atau flowchart (diagram alir).',
      'Dua operasi dasar pada array: comparison (membandingkan elemen) dan swapping (menukar posisi elemen).',
      'Swapping selalu butuh variabel temp penampung: temp = a; a = b; b = temp; tanpa temp, satu nilai akan tertimpa dan hilang.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int a = 10, b = 25;',
      '  int temp;',
      '',
      '  temp = a;',
      '  a = b;',
      '  b = temp;',
      '',
      '  printf("a = %d, b = %d\\n", a, b);',
      '  return 0;',
      '}'
    ]
  },
  memory: {
    title: 'Memory Address',
    lead: 'Setiap variabel disimpan di satu lokasi memori. Alamat lokasi itu disebut memory address, ditandai operator & dan dicetak dengan format %p.',
    points: [
      'myAge mengambil isi kotaknya; &myAge mengambil alamat kotaknya.',
      'Alamat memori ditulis heksadesimal (0x...) dan bisa berbeda-beda setiap program dijalankan.',
      'Operator & yang sama sudah dipakai pada scanf("%d", &myNum): scanf diberi alamat agar bisa menyimpan input ke variabel yang benar.',
      'Variabel yang menyimpan alamat memori disebut pointer — jembatan ke materi berikutnya.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int myAge = 43;',
      '',
      '  printf("Nilai myAge : %d\\n", myAge);',
      '  printf("Alamat myAge: %p\\n", &myAge);',
      '  return 0;',
      '}'
    ]
  },
  pointers: {
    title: 'Pointers',
    lead: 'Pointer adalah variabel yang nilainya alamat memori variabel lain. Dibuat dengan operator *, diisi dengan operator &, dan dibaca isinya dengan dereference *.',
    points: [
      'Deklarasi: int* ptr; — tipe pointer harus sama dengan tipe data yang ditunjuk.',
      'Isi dengan alamat: int* ptr = &myAge;',
      'Dereference *ptr mengambil nilai di alamat tersebut — sama dengan nilai variabel aslinya.',
      'Menulis *ptr = 44 mengubah nilai variabel asal secara langsung.',
      'Dua cara menulis deklarasi yang setara: int* ptr dan int *ptr.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int myAge = 43;',
      '  int* ptr = &myAge;',
      '',
      '  printf("myAge  = %d\\n", myAge);',
      '  printf("*ptr   = %d\\n", *ptr);',
      '  printf("ptr    = %p\\n", ptr);',
      '',
      '  *ptr = 44;',
      '  printf("myAge sekarang = %d\\n", myAge);',
      '  return 0;',
      '}'
    ]
  },
  ptrarrays: {
    title: 'Pointers & Arrays',
    lead: 'Nama array menyimpan alamat elemen pertama, jadi pointer bisa menelusuri array. Karena elemen int berjarak 4 byte, alamat eleman bersebelahan berbeda 4.',
    points: [
      'int *p = myNumbers; membuat p menunjuk ke myNumbers[0].',
      '*(p + i) setara dengan myNumbers[i] — indeks berpindah sejauh i elemen.',
      'Selisih alamat antar-elemen int umumnya 4 byte (ukuran tipe int), total array 4 elemen = 16 byte.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int myNumbers[4] = {25, 50, 75, 100};',
      '  int *p = myNumbers;',
      '',
      '  for (int i = 0; i < 4; i++) {',
      '    printf("*(p + %d) = %d\\n", i, *(p + i));',
      '  }',
      '  return 0;',
      '}'
    ]
  },
  ptrarithmetic: {
    title: 'Pointer Arithmetic',
    lead: 'Pointer bisa digeser dengan aritmatika: p + 1 berpindah satu elemen, bukan satu byte. Ini membuat pointer berfungsi seperti pencacah (counter) penelusuran array.',
    points: [
      'p++ berpindah ke elemen berikutnya; p-- kembali; p += 2 melompat dua elemen.',
      'Pengurangan dua pointer dalam array yang sama menghasilkan jarak dalam satuan elemen: end - start.',
      'Besarnya lompatan alamat bergantung pada tipe data yang ditunjuk (int = 4 byte).',
      'Kesalahan umum: menggeser pointer sampai keluar array, atau mengurangi pointer dari dua array berbeda.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int myNumbers[4] = {25, 50, 75, 100};',
      '  int *p = myNumbers;',
      '  int *end = p + 3;',
      '',
      '  printf("%d\\n", *p);',
      '  p++;',
      '  printf("%d\\n", *p);',
      '  p += 2;',
      '  printf("%d\\n", *p);',
      '  printf("Jarak dari awal: %d elemen\\n", (int)(end - myNumbers));',
      '  return 0;',
      '}'
    ]
  },
  ptrptr: {
    title: 'Pointer to Pointer',
    lead: 'Pointer to pointer (double pointer) menyimpan alamat dari pointer lain — satu tingkat indireksi tambahan dari pointer biasa.',
    points: [
      'int **pptr = &ptr; — pptr menunjuk ke ptr, yang menunjuk ke myNum.',
      '**pptr menelusuri dua tingkat dan menghasilkan nilai myNum.',
      'Analogi: pointer biasa adalah catatan berisi alamat rumah; pointer to pointer adalah catatan yang memberi tahu di mana catatan pertama berada.',
      'Jarang dibutuhkan pemula, tetapi sering muncul di program tingkat lanjut (misalnya mengganti nilai pointer di dalam function).'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '  int myNum = 10;',
      '  int *ptr = &myNum;',
      '  int **pptr = &ptr;',
      '',
      '  printf("myNum  = %d\\n", myNum);',
      '  printf("*ptr   = %d\\n", *ptr);',
      '  printf("**pptr = %d\\n", **pptr);',
      '',
      '  **pptr = 20;',
      '  printf("myNum setelah diubah lewat **pptr = %d\\n", myNum);',
      '  return 0;',
      '}'
    ]
  },
  functions: {
    title: 'Functions',
    lead: 'Function adalah blok kode yang hanya berjalan saat dipanggil. Definisi satu kali, dipakai berkali-kali — inti dari pemakaian ulang kode (reusability).',
    points: [
      'main() dan printf() yang sudah dipakai sejak awal adalah function bawaan (predefined).',
      'Function buatan sendiri: tulis nama, tanda kurung (), lalu isi di dalam kurung kurawal { }.',
      'void berarti function tidak mengembalikan nilai.',
      'Kode hanya berjalan setelah function dipanggil dari main().'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'void myFunction() {',
      '  printf("I just got executed!\\n");',
      '}',
      '',
      'int main() {',
      '  myFunction();',
      '  myFunction();',
      '  return 0;',
      '}'
    ]
  },
  parameters: {
    title: 'Parameters & Arguments',
    lead: 'Data dikirim ke function sebagai parameter; nilai yang dikirim saat pemanggilan disebut argument. Jumlah, urutan, dan tipe harus cocok.',
    points: [
      'Parameter ditulis di dalam kurung setelah nama function, dipisahkan koma bila lebih dari satu.',
      'name adalah parameter; "Liam" dan "Jenny" adalah argument.',
      'Array bisa dikirim sebagai parameter function, misalnya void tampil(char nama[]).',
      'Return value memungkinkan function mengirim hasil balik ke pemanggil: int tambah(int a, int b) { return a + b; }'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'void sapa(char nama[], int umur) {',
      '  printf("Halo %s, umur %d\\n", nama, umur);',
      '}',
      '',
      'int main() {',
      '  sapa("Liam", 20);',
      '  sapa("Jenny", 22);',
      '  sapa("Anja", 19);',
      '  return 0;',
      '}'
    ]
  },
  scope: {
    title: 'Scope',
    lead: 'Scope adalah wilayah tempat sebuah variabel dapat diakses. Variabel hanya hidup di wilayah tempat ia dibuat: lokal, blok, atau global.',
    points: [
      'Local scope: variabel di dalam function hanya bisa dipakai di function itu.',
      'Block scope: variabel di dalam { } (if, loop) hanya hidup di blok tersebut, termasuk i pada for (int i = 0; ...).',
      'Global scope: variabel yang dibuat di luar semua function dapat diakses di mana saja dalam file.',
      'Mengakses variabel lokal dari luar function menyebabkan error.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int x = 5;',
      '',
      'void myFunction() {',
      '  int y = 10;',
      '  printf("Di dalam function: x = %d, y = %d\\n", x, y);',
      '}',
      '',
      'int main() {',
      '  myFunction();',
      '  printf("Di main: x = %d\\n", x);',
      '  return 0;',
      '}'
    ]
  },
  decldef: {
    title: 'Function Declaration & Definition',
    lead: 'Function terdiri dari declaration (nama, tipe kembalian, parameter) dan definition (isi badan function). Deklarasi harus ada sebelum function dipanggil.',
    points: [
      'Pola terorganisasi: declaration di atas main(), definition di bawah main().',
      'Tanpa declaration sebelum definisi pakai, compiler akan error.',
      'Function bisa memanggil function lain selama deklarasinya sudah terlihat.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'void myFunction();',
      '',
      'int main() {',
      '  myFunction();',
      '  return 0;',
      '}',
      '',
      'void myFunction() {',
      '  printf("I just got executed!\\n");',
      '}'
    ]
  },
  math: {
    title: 'Math Functions',
    lead: 'Library <math.h> menyediakan fungsi matematika: sqrt untuk akar kuadrat, ceil/floor untuk pembulatan, dan pow untuk perpangkatan.',
    points: [
      'Wajib menyertakan #include <math.h>.',
      'Math functions mengembalikan double, jadi dicetak dengan %f: sqrt(16) tampil 4.000000.',
      'ceil() membulatkan ke atas, floor() membulatkan ke bawah.',
      'pow(x, y) menghitung x pangkat y.'
    ],
    code: [
      '#include <stdio.h>',
      '#include <math.h>',
      '',
      'int main() {',
      '  printf("sqrt(16) = %f\\n", sqrt(16));',
      '  printf("ceil(4.2) = %.0f\\n", ceil(4.2));',
      '  printf("floor(4.8) = %.0f\\n", floor(4.8));',
      '  printf("pow(2, 3) = %.0f\\n", pow(2, 3));',
      '  return 0;',
      '}'
    ]
  },
  inline: {
    title: 'Inline Functions',
    lead: 'Function inline adalah function kecil yang disarankan ke compiler untuk disalin langsung di tempat pemanggilan, menghilangkan biaya lompatan function.',
    points: [
      'Perilaku hasil sama persis dengan function biasa; bedanya hanya saran optimasi ke compiler.',
      'Cocok hanya untuk function yang sangat singkat dan sering dipanggil.',
      'Di C, inline biasanya ditulis static inline agar function hanya tersedia di file yang sama.',
      'Bukan kebutuhan pemula, tetapi baik dikenali saat membaca kode orang lain.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'static inline int square(int x) {',
      '  return x * x;',
      '}',
      '',
      'int main() {',
      '  printf("square(5) = %d\\n", square(5));',
      '  return 0;',
      '}'
    ]
  },
  recursion: {
    title: 'Recursion',
    lead: 'Rekursi adalah teknik function memanggil dirinya sendiri untuk memecah masalah besar menjadi sub-masalah yang lebih kecil.',
    points: [
      'Wajib ada halting condition (kondisi berhenti); tanpa itu terjadi infinite recursion.',
      'Contoh pola: sum(k) = k + sum(k - 1) sampai k mencapai 0.',
      'Setiap panggilan memanggil dirinya dengan nilai yang makin dekat ke kondisi berhenti.',
      'Deklarasi function di atas main() dan definisi di bawah, seperti pola declaration-definition.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int sum(int k);',
      '',
      'int main() {',
      '  printf("sum(10) = %d\\n", sum(10));',
      '  return 0;',
      '}',
      '',
      'int sum(int k) {',
      '  if (k > 0) {',
      '    return k + sum(k - 1);',
      '  } else {',
      '    return 0;',
      '  }',
      '}'
    ]
  },
  funcptr: {
    title: 'Function Pointer',
    lead: 'Function pointer menyimpan alamat sebuah function, sehingga function bisa dipanggil lewat pointer dan dipilih saat program berjalan (runtime).',
    points: [
      'Deklarasi: returnType (*pointerName)(parameterTypes);',
      'Isi dengan nama function (tanpa tanda kurung): int (*ptr)(int, int) = add;',
      'Panggil seperti function biasa: ptr(5, 3);',
      'Berguna untuk mengirim function sebagai argument dan membuat array of function pointers.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'int add(int a, int b) {',
      '  return a + b;',
      '}',
      '',
      'int main() {',
      '  int (*ptr)(int, int) = add;',
      '  int result = ptr(5, 3);',
      '',
      '  printf("Result: %d\\n", result);',
      '  return 0;',
      '}'
    ]
  },
  callback: {
    title: 'Callback Function',
    lead: 'Callback function adalah function yang dikirim sebagai argument ke function lain, lalu dipanggil balik oleh function penerima kapan pun diperlukan.',
    points: [
      'Di C, callback diimplementasikan dengan function pointer.',
      'Function penerima menerima parameter function pointer, misalnya void (*callback)().',
      'Membuat kode fleksibel: perilaku bisa diganti tanpa mengubah logika function penerima.',
      'Contoh nyata di library C: qsort() menerima fungsi pembanding sebagai callback.'
    ],
    code: [
      '#include <stdio.h>',
      '',
      'void sayHello() {',
      '  printf("Hello from the callback!\\n");',
      '}',
      '',
      'void runCallback(void (*callback)()) {',
      '  printf("Before calling the callback...\\n");',
      '  callback();',
      '  printf("After calling the callback.\\n");',
      '}',
      '',
      'int main() {',
      '  runCallback(sayHello);',
      '  return 0;',
      '}'
    ]
  },
  'an-pengantar': {
    title: 'Pengantar Analisis Algoritma',
    lead: 'Analisis algoritma membandingkan efisiensi algoritma secara sistematis: berapa banyak langkah dan memori yang dibutuhkan seiring bertambahnya ukuran input.',
    points: [
      'Dasar analisis: hitung kebutuhan waktu (time complexity) dan ruang (space complexity) sebagai fungsi ukuran input n.',
      'Notasi asimtotik seperti Big-O menggambarkan pertumbuhan pada input besar, bukan waktu persis satu mesin.',
      'Dua pendekatan: analisis teoritis (hitung operasi dasar) dan empiris (ukur program berjalan).',
      'Algoritma yang sama untuk masalah yang sama bisa jauh berbeda efisiensinya — pemilihan algoritma adalah keputusan desain.'
    ],
    drive: { id: '1QxXDLrzt9P0qk6cK2o7lfOTSIUpQdzzh', name: 'Analisis pertemuan ke 1 (1).pdf' }
  },
  'an-computing': {
    title: 'Computing Algorithms Introduction',
    lead: 'Pengantar berpikir komputasional: masalah direduksi menjadi langkah-langkah yang dapat dieksekusi, lalu dianalisis dan dibandingkan.',
    points: [
      'Langkah awal: pahami masalah, tentukan input dan output, susun rencana langkah.',
      'Abstraksi memisahkan inti masalah dari detail implementasi.',
      'Pola pikir algoritmik dipakai lintas bidang, bukan hanya di pemrograman.',
      'Kriteria algoritma yang baik: benar (correct), berhenti (terminating), dan efisien.'
    ],
    drive: { id: '1hqoial8P4-TWp7FoDhQc3E91-H1BqoIR', name: 'Computing Algorithms Introduction Presentation.pdf' }
  },
  'an-bruteforce': {
    title: 'Brute Force',
    lead: 'Brute force menyelesaikan masalah dengan memeriksa semua kemungkinan sampai ditemukan jawaban yang memenuhi syarat.',
    points: [
      'Sederhana dan selalu menemukan solusi bila ada, tetapi biayanya tumbuh sangat cepat terhadap ukuran input.',
      'Cocok untuk input kecil atau sebagai tolok ukur kebenaran algoritma yang lebih cepat.',
      'Contoh klasik: pencarian linear, menemukan semua subset, dan pemeriksaan semua rute.',
      'Optimasi awal yang umum: berhenti lebih awal (early exit) begitu kandidat valid ditemukan.'
    ],
    drive: { id: '1o_OwTkV5JrIbQkUZQlRt2zN5SVKAmcxt', name: 'Kelompok 5_Brute Force_Analisis Algoritma.pdf' }
  },
  'an-rekursi': {
    title: 'Rekursi & Relasi Rekurensi',
    lead: 'Rekursi memecah masalah menjadi sub-masalah sejenis yang lebih kecil, dan relasi rekurensi menuliskan biaya totalnya sebagai persamaan.',
    points: [
      'Setiap fungsi rekursif wajib punya basis (base case) agar panggilan berhenti.',
      'Relasi rekurens T(n) menyatakan waktu untuk n dalam bentuk waktu sub-masalah yang lebih kecil.',
      'Metode penyelesaian: substitusi (substitution), pohon rekursi (recursion tree), dan substitusi-balik (master theorem untuk pola baku).',
      'Rekursi dan loop bisa saling dikonversi; pilihan rekursi sering lebih jelas, loop lebih hemat stack.'
    ],
    drive: { id: '1pCV5qwgBPKAYNeXo5o8ABuf6Cn-NkIzS', name: 'KELOMPOK_7 (REKURSI & RELASI REKURENSI).pptx' }
  },
  'an-dp': {
    title: 'Dynamic Programming',
    lead: 'Dynamic programming menyelesaikan masalah dengan memecah menjadi sub-masalah yang saling tumpang tindih, menyimpan jawaban sub-masalah, dan menggunakannya kembali.',
    points: [
      'Dua syarat utama: optimal substructure dan overlapping subproblems.',
      'Memoization: versi top-down, simpan hasil sub-masalah yang sudah dihitung.',
      'Tabulation: versi bottom-up, isi tabel dari sub-masalah terkecil ke terbesar.',
      'Cocok untuk masalah seperti knapsack, edit distance, dan jalur terpendek pada graf.'
    ],
    drive: { id: '1-E0-XS_g9WHZnMyMjImSkU9diqOr1NdG', name: 'Dynamic Programming (Kelompok 3).pptx' }
  },
  'an-backtracking': {
    title: 'Backtracking',
    lead: 'Backtracking membangun solusi kandidat langkah demi langkah dan mundur (backtrack) begitu kandidat dinyatakan tidak valid.',
    points: [
      'Inti metode: pilih langkah, periksa validitas parsial, lanjutkan atau mundur.',
      'Pruning: hentikan cabang sedini mungkin dengan batasan (constraint) untuk menghemat pencarian.',
      'Contoh klasik: n-queens, Sudoku, dan pencarian rute pada labirin.',
      'Berbeda dari brute force karena cabang yang sudah pasti gagal tidak dijelajahi lebih dalam.'
    ],
    drive: { id: '1P0mMZgeHNcEEqkfsf5mrr73csiQFHgp2', name: 'Algoritma Backtracking_kelompok1.pdf' }
  },
  'an-branchbound': {
    title: 'Branch and Bound',
    lead: 'Branch and bound adalah pengembangan backtracking untuk masalah optimasi: cabang pencarian dibatasi bawah/atas (bound) dan cabang yang tidak mungkin lebih baik dipangkas.',
    points: [
      'Bound mengestimasi nilai terbaik yang masih mungkin dicapai sebuah cabang.',
      'Jika bound tidak lebih baik dari solusi terbaik saat ini, cabang dibuang.',
      'Dua strategi eksplorasi: depth-first (cepat menemukan solusi) dan best-first (menjamin optimal lebih awal).',
      'Contoh: 0/1 knapsack dan travelling salesman problem.'
    ],
    drive: { id: '1fz6_KFT_KMVf1hR76Z3tsJLXRskTFDV3', name: 'branch and bound.pptx' }
  },
  'an-hashing': {
    title: 'Algoritma Hashing',
    lead: 'Hashing memetakan kunci ke indeks tabel dengan fungsi hash, sehingga pencarian, penyisipan, dan penghapusan rata-rata berjalan dalam waktu konstan.',
    points: [
      'Fungsi hash yang baik menyebar kunci secara merata ke seluruh tabel.',
      'Tabrakan (collision) terjadi bila dua kunci jatuh pada indeks yang sama.',
      'Strategi tabrakan: chaining (rantai pada tiap bucket) dan open addressing (probing ke slot kosong berikutnya).',
      'Faktor beban (load factor) meja terhadap ukuran tabel menentukan performa hashing.'
    ],
    drive: { id: '1mKdACnoWNzFSj_3Y4fftOsFZToRZGeaB', name: 'Algoritma Hash dengan Bahasa Sederhana.pdf' }
  },
  'bi-hakikat': {
    title: 'Hakikat Karya Tulis Ilmiah',
    lead: 'Karya tulis ilmiah adalah tulisan sistematis berbasis data dan penalaran yang dapat dipertanggungjawabkan, ditulis dengan bahasa baku dan struktur baku.',
    points: [
      'Ciri karya ilmiah: objektif, sistematis, berbasis bukti, dan dapat diverifikasi pembaca.',
      'Struktur umum: pendahuluan, isi/pembahasan, simpulan, dan daftar pustaka.',
      'Sikap ilmiah menuntut kejujuran data, kerendahan hati akademik, dan keterbukaan terhadap kritik.',
      'Bedakan karya ilmiah dari opini, berita, dan tulisan populer dari segi dasar dan bahasanya.'
    ],
    drive: { id: '1WzDmblY0PIIZl-cXDvEWi3ijU8QbaDZa', name: 'P1 - Hakikat Karya Tulis Ilmiah 2026.pdf' }
  },
  'bi-ragam': {
    title: 'Ragam Bahasa Indonesia',
    lead: 'Bahasa Indonesia memiliki ragam baku dan tidak baku; ragam baku dipakai dalam situasi resmi dan karya ilmiah.',
    points: [
      'Ragam baku mengikuti kaidah ejaan (EYD/PUEBI), tata bahasa, dan kosakata baku.',
      'Ragam nonbaku lazim dalam percakapan sehari-hari dan media informal.',
      'Pilihan ragam menyesuaikan lawan tutur, topik, dan tingkat formalitas situasi.',
      'Dalam penulisan akademik gunakan ragam baku secara konsisten.'
    ],
    drive: { id: '1ugHClpXPScAwVwLHJNaaje9WB6MsPIHm', name: 'P2 - Ragam bahasa Indonesia 2025.pdf' }
  },
  'bi-teks': {
    title: 'Jenis Teks Akademik & Plagiat',
    lead: 'Teks akademik meliputi makalah, artikel, laporan, dan proposal; plagiat adalah pengambilan karya orang lain tanpa atribusi yang layak.',
    points: [
      'Jenis teks akademik berbeda tujuan dan strukturnya: makalah, artikel ilmiah, laporan penelitian, proposal tugas akhir.',
      'Plagiat mencakup menyalin teks, gagasan, data, atau struktur tanpa sitasi yang benar.',
      'Cara aman: parafrase dengan kata sendiri dan tetap mencantumkan sumber; kutipan langsung diberi tanda dan rujukan jelas.',
      'Sitasi dan daftar pustaka yang konsisten melindungi integritas penulis.'
    ],
    drive: { id: '1HxAsQOh2Lr6V2BCfr44510JH3fb9WUlD', name: 'p3 - Jenis teks akademik dan Plagiat 2025.pdf' }
  },
  'bi-referensi': {
    title: 'Manajemen Pencarian Referensi',
    lead: 'Pencarian referensi yang terencana membuat penulisan ilmiah lebih cepat, terarah, dan mudah dilacak kembali sumbernya.',
    points: [
      'Mulai dari kata kunci dan sinonim topik, lalu persempit dengan operator pencarian bila tersedia.',
      'Prioritaskan sumber primer dan jurnal bereputasi; cek kredibilitas penulis dan penerbit.',
      'Catat metadata setiap sumber (penulis, tahun, judul, penerbit) sejak awal agar sitasi rapi.',
      'Kelola referensi dengan folder atau pengelola sitasi agar tidak tercecer saat penulisan.'
    ],
    drive: { id: '1TZmWMV4aX1wFMUwh9Hnnn04hBg6Q-liZ', name: '8. Manajemen pencarian referensi - 2026.pdf' }
  },
  'bi-makalah': {
    title: 'Teknik Penulisan Makalah',
    lead: 'Makalah adalah karya tulis ilmiah singkat tentang satu topik dengan struktur baku dan argumentasi berbasis sumber.',
    points: [
      'Struktur makalah: judul, pendahuluan (latar belakang dan rumusan masalah), pembahasan, simpulan, daftar pustaka.',
      'Setiap gagasan utama didukung data atau rujukan, bukan opini pribadi.',
      'Bahasa baku, kalimat efektif, dan paragraf yang runtut antarparagraf.',
      'Judul singkat, jelas, dan mencerminkan isi.'
    ],
    drive: { id: '1T4Ramis1Ggr7KMOKgY6FxKP1ZUdHURSk', name: 'Materi_7a Teknik Penulisan Makalah.pdf' }
  },
  'bi-artikel': {
    title: 'Teknik Penulisan Artikel Ilmiah',
    lead: 'Artikel ilmiah melaporkan hasil penelitian secara ringkas dengan struktur IMRAD agar mudah ditelaah sejawat.',
    points: [
      'IMRAD: Introduction, Methods, Results, and Discussion, ditambah abstrak dan kata kunci.',
      'Abstrak merangkum tujuan, metode, hasil utama, dan simpulan dalam satu paragraf padat.',
      'Hasil disajikan apa adanya dengan tabel/grafik seperlunya, pembahasan menafsirkannya terhadap kajian pustaka.',
      'Perhatikan pedoman jurnal tujuan: gaya selingkung sitasi, panjang naskah, dan format.'
    ],
    drive: { id: '1CoA3qayWmuP0SjU2oenkQ9Xe98RZCzUu', name: 'Materi_7b Teknik Penulisan Artikel Ilmiah.pdf' }
  },
  'bi-proposal': {
    title: 'Teknik Penulisan Proposal Tugas Akhir',
    lead: 'Proposal tugas akhir mengusulkan rencana penelitian: masalah, tujuan, kajian pustaka, dan metodologi yang akan dikerjakan.',
    points: [
      'Isi proposal: latar belakang, rumusan masalah, tujuan dan manfaat, batasan masalah, kajian pustaka, metodologi, jadwal, dan daftar pustaka.',
      'Rumusan masalah harus jelas, terbatas, dan dapat dijawab melalui penelitian.',
      'Metodologi menyebut desain, subjek/data, instrumen, dan teknik analisis.',
      'Proposal yang baik meyakinkan pembaca bahwa penelitian layak, jelas, dan dapat dilaksanakan.'
    ],
    drive: { id: '1PInE1BEkcGmrE6R8NHCpSSIi594DM5PV', name: 'Materi_7c Teknik Penulisan Proposal Tugas Akhir.pdf' }
  },
  'bi-laporan': {
    title: 'Teknik Penulisan Laporan Tugas Akhir',
    lead: 'Laporan tugas akhir melaporkan penelitian yang sudah dilaksanakan secara lengkap, runtut, dan sesuai format institusi.',
    points: [
      'Struktur: sampul dan pengesahan, abstrak, bab pendahuluan, tinjauan pustaka, metodologi, hasil dan pembahasan, simpulan dan saran, pustaka, lampiran.',
      'Hasil harus menjawab rumusan masalah pada proposal.',
      'Format dokumen mengikuti pedoman kampus: margin, jenis huruf, penomoran bab, dan gaya sitasi.',
      'Lampiran memuat instrumen, data pendukung, dan dokumen yang relevan.'
    ],
    drive: { id: '1OXFg8Kd1E_DV3IYpTNA2TfbojIt0Ujlr', name: 'Materi_7d Teknik Penulisan Laporan Tugas Akhir.pdf' }
  },
  'imk-pendahuluan': {
    title: 'Pendahuluan IMK',
    lead: 'Interaksi Manusia dan Komputer (IMK/HCI) mempelajari perancangan dan penggunaan teknologi interaktif yang mudah dipakai manusia.',
    points: [
      'IMK berada di persimpangan ilmu komputer, psikologi kognitif, dan desain.',
      'Fokusnya bukan hanya sistem bekerja, tetapi manusia dapat memakainya dengan efektif, efisien, dan puas.',
      'Istilah kunci: usability, user experience (UX), dan antarmuka (interface).',
      'Evaluasi pengguna dilakukan sepanjang proses perancangan, bukan hanya di akhir.'
    ],
    drive: { id: '1q5XWdnumvlq4V5cLNDq1tOgQe9sgmvrq', name: 'P1. PENDAHULUAN.pptx' }
  },
  'imk-konsep': {
    title: 'Konsep Dasar IMK',
    lead: 'Bab ini membangun kerangka IMK: model interaksi, karakteristik pengguna, dan prinsip dasar perancangan antarmuka.',
    points: [
      'Model interaksi menjelaskan siklus pengguna: tujuan, aksi, persepsi hasil, dan evaluasi.',
      'Karakteristik manusia (penglihatan, perhatian, memori) menjadi batas dan peluang desain.',
      'Prinsip desain: konsistensi, umpan balik (feedback), pencegahan error, dan pengakuan atas pengetahuan pengguna.',
      'Kegunaan diukur dengan efektivitas, efisiensi, dan kepuasan (ISO usability).'
    ],
    drive: { id: '1rrOAIcsDrsTdUeVok-hgbweS3E0oyA4b', name: 'P2. IMK.pdf' }
  },
  'imk-fundamental': {
    title: 'Fundamental Desain',
    lead: 'Fundamental desain: prinsip visual dan interaksi dasar (proximity, hierarki, keterbacaan) yang membuat antarmuka dapat dipahami dengan cepat.',
    points: [
      'Elemen visual dasar: teks, warna, ikon, ruang kosong, dan kontras yang terarah.',
      'Hierarki visual menuntun mata ke informasi paling penting lebih dulu.',
      'Konsistensi penempatan dan istilah mengurangi beban belajar pengguna.',
      'Aksesibilitas menjadi bagian desain sejak awal, bukan tambahan.'
    ],
    drive: { id: '1UpBRrqW0Non6vMP3p0oKaD5MGsIrDPDY', name: 'Pertemuan_3_Fundamental_Desain.pdf' }
  },
  'imk-interaksi': {
    title: 'Interaksi Sosial',
    lead: 'Komputer juga medium interaksi antarmanusia: kolaborasi, komunikasi, dan kehadiran sosial membentuk pengalaman pengguna.',
    points: [
      'Sistem kolaboratif mendukung kerja bersama secara sinkron maupun asinkron.',
      'Kehadiran sosial (social presence) memengaruhi kepercayaan dan cara berkomunikasi daring.',
      'Norma sosial dan konteks budaya memengaruhi penerimaan teknologi.',
      'Media sosial dan platform kolaborasi adalah contoh nyata IMK sosial.'
    ],
    drive: { id: '1I3-LUADWuvaxHEQfM6OSLnnnxw2cy5mj', name: 'P5. Interaksi Sosial.pdf' }
  },
  'imk-designthinking': {
    title: 'Design Thinking',
    lead: 'Design thinking adalah pendekatan menyelesaikan masalah berpusat pada manusia: empathize, define, ideate, prototype, lalu test.',
    points: [
      'Empathize: pahami pengguna dan konteksnya melalui observasi dan wawancara.',
      'Define: rumuskan masalah yang tajam dari temuan pengguna.',
      'Ideate: hasilkan banyak gagasan tanpa menghakimi dulu.',
      'Prototype dan test: buat versi sederhana, uji ke pengguna, iterasikan berdasarkan umpan balik.'
    ],
    drive: { id: '1UNzZbPJo4ICaLEwCy8VCndG4fvoRNHhi', name: 'Design_Thinking_2026.pdf' }
  },
  'kw-meeting1': {
    title: 'Citizenship in Higher Education',
    lead: 'Kewarganegaraan di perguruan tinggi membentuk warga negara yang berpengetahuan, kritis, dan bertanggung jawab.',
    points: [
      'Pendidikan kewarganegaraan menumbuhkan kecerdasan kewargaan (civic intelligence), bukan sekadar hafalan konsep.',
      'Tujuan: memahami hak dan kewajiban, nilai demokrasi, dan peran aktif dalam kehidupan bermasyarakat.',
      'Mahasiswa dipersiapkan menjadi intelektual yang peduli persoalan publik.',
      'Pembelajaran menekankan diskusi, kajian kasus, dan refleksi nilai.'
    ],
    drive: { id: '1S7iG1tX38hotiYLTqW0zyJt3ptIIVX9R', name: 'Meeting 1 - Citizenship in HE.pdf' }
  },
  'kw-meeting2': {
    title: 'Introduction to Citizenship Education',
    lead: 'Pengantar pendidikan kewarganegaraan: pengertian warga negara, kewargaan, dan tujuan pembelajarannya.',
    points: [
      'Warga negara adalah anggota suatu negara yang terikat hak dan kewajiban konstitusional.',
      'Pendidikan kewarganegaraan (PKn) membina sikap dan perilaku sebagai warga negara yang baik.',
      'Tiga dimensi: pengetahuan kewargaan, keterampilan kewargaan, dan watak kewargaan (dispositions).',
      'Di Indonesia PKn berlandaskan Pancasila dan UUD 1945.'
    ],
    drive: { id: '1D6ccrpR3gBqnB_Qms59S4sXbu-0Se8nS', name: 'Meeting 2 - Introduction to Citizenship Education.pdf' }
  },
  'kw-meeting3': {
    title: 'National Identity, Pluralism & Globalization',
    lead: 'Identitas nasional terbentuk dari sejarah, budaya, dan nilai bersama; globalisasi mengujinya dengan arus budaya dan informasi lintas negara.',
    points: [
      'Identitas nasional Indonesia berakar pada Pancasila, Bhinneka Tunggal Ika, dan pengalaman sejarah bersama.',
      'Pluralisme menuntut penghargaan terhadap keragaman suku, agama, bahasa, dan budaya.',
      'Globalisasi membawa peluang pengetahuan sekaligus risiko homogenisasi budaya.',
      'Sikap kritis dan selektif terhadap pengaruh luar menjaga jati diri bangsa.'
    ],
    drive: { id: '1GO9JHslj03m0c_bqio-287lctySSzDvF', name: 'Meeting 3 - National Identity, Pluralism, and Globalization.pdf' }
  },
  'kw-meeting4': {
    title: "Citizens' Rights & Responsibilities",
    lead: 'Hak dan kewajiban warga negara berjalan berpasangan: hak dilindungi negara, kewajiban dijalankan untuk ketertiban bersama.',
    points: [
      'Hak warga negara meliputi hak sipil, politik, ekonomi, sosial, dan budaya yang dijamin konstitusi.',
      'Kewajiban meliputi menaati hukum, membayar pajak, membela negara, dan menghormati hak orang lain.',
      'Keseimbangan hak dan kewajiban adalah ciri negara hukum yang demokratis.',
      'Pelanggaran hak orang lain karena menuntut hak tanpa kewajiban adalah bentuk ketidakwargaan.'
    ],
    drive: { id: '1Q0SxL_QSNjeTnVgF9KfEKpE3p3tsL7-P', name: "Meeting 4 - Citizens' Rights and Responsibilities.pdf" }
  },
  'kw-meeting5': {
    title: 'Rule of Law',
    lead: 'Negara hukum menegakkan supremasi hukum: semua warga dan penyelenggara negara sama-sama tunduk pada hukum.',
    points: [
      'Ciri negara hukum: konstitusi sebagai hukum tertinggi, pemisahan kekuasaan, dan peradilan yang independen.',
      'Tidak ada kekebalan di hadapan hukum, termasuk bagi pejabat publik.',
      'Kepastian hukum memberi perlindungan dan prediktabilitas bagi warga.',
      'Supremasi hukum adalah fondasi demokrasi dan hak asasi manusia.'
    ],
    drive: { id: '1OCHhg5SuzhVXrUEeW7MB_9nOBk5nGzIn', name: 'Meeting 5 - Rule of Law.pdf' }
  },
  'kw-meeting6': {
    title: 'Human Rights',
    lead: 'Hak asasi manusia adalah hak melekat setiap manusia sejak lahir yang wajib dihormati, dilindungi, dan dipenuhi negara.',
    points: [
      'HAM bersifat universal, tidak dapat dicabut, dan tidak dapat dibagi (indivisible).',
      'Instrumen internasional: Deklarasi Universal Hak Asasi Manusia (DUHAM) 1948.',
      'Di Indonesia HAM dijamin antara lain melalui UUD 1945 Bab XA dan UU No. 39 Tahun 1999.',
      'Negara berkewajiban menghormati, melindungi, dan memenuhi HAM; pelanggaran berat dikategorikan kejahatan terhadap kemanusiaan.'
    ],
    drive: { id: '107vxRjyauK6Yp3XauJ9jsfa_ukp71Bbu', name: 'Meeting 6 - Human Rights.pdf' }
  },
  'kw-deklarasi': {
    title: 'Deklarasi Mahasiswa Indonesia',
    lead: 'Dokumen deklarasi mahasiswa Indonesia sebagai bahan kajian peran mahasiswa dalam kehidupan berbangsa.',
    points: [
      'Deklarasi menjadi cerminan sikap dan tuntutan kolektif mahasiswa pada masanya.',
      'Kajian diarahkan pada nilai perjuangan, persatuan, dan tanggung jawab intelektual.',
      'Mahasiswa diposisikan sebagai agen perubahan yang tetap berpegang pada konstitusi.',
      'Baca dokumen sumber secara langsung melalui tautan Drive.'
    ],
    drive: { id: '14BI2YnA9Xd1M5T3eDy6FV_qLP8-7u9tY', name: 'DEKLARASI MAHASISWA INDONESIA.pdf' }
  },
  'md-sets': {
    title: 'Sets and Cardinality',
    lead: 'Himpunan adalah kumpulan objek yang terdefinisi jelas; kardinalitas |A| menyatakan banyaknya anggota himpunan.',
    points: [
      'Notasi: A = {1, 2, 3}; keanggotaan ditulis a ∈ A.',
      'Operasi himpunan: gabungan (∪), irisan (∩), selisih (\\), komplemen, dan beda setangkup.',
      'Kardinalitas himpunan berhingga adalah jumlah elemennya; himpunan kosong Ø ber-kardinalitas 0.',
      'Diagram Venn membantu memvisualkan relasi antarhimpunan.'
    ],
    drive: { id: '1T-tKR_6QHn9fc3HAc2BtIGW16wjfV9bP', name: '1 MatDis - Sets and Cardinality.pdf' }
  },
  'md-sets2': {
    title: 'Sets: Implication & Contradiction',
    lead: 'Kelanjutan himpunan: implikasi antarproposisi himpunan dan kontradiksi sebagai proposisi yang selalu salah.',
    points: [
      'Implikasi p → q benar kecuali saat p benar dan q salah.',
      'Kontradiksi adalah pernyataan majemuk yang selalu bernilai false untuk semua nilai kebenaran komponennya.',
      'Tautologi adalah sebaliknya: selalu true.',
      'Sifat-sifat aljabar himpunan (komutatif, asosiatif, distributif, De Morgan) membuktikan kesetaraan himpunan.'
    ],
    drive: { id: '1qgvx9QE-MoRWtKG1VRS4D6LlZKOXthuF', name: '2_MatDis - Sets Implication Contradiction.pdf' }
  },
  'md-logic': {
    title: 'Propositional Logic & FOL',
    lead: 'Logika proposisi bekerja pada pernyataan bernilai true/false; logika predikat (FOL) menambahkan kuantor atas variabel.',
    points: [
      'Proposisi adalah kalimat berita yang bernilai benar atau salah, tidak keduanya.',
      'Operator: ¬ (not), ∧ (and), ∨ (or), → (implikasi), ↔ (ekuivalensi).',
      'FOL memakai predikat P(x), kuantor universal ∀, dan eksistensial ∃.',
      'Kuantifier menentukan apakah pernyataan berlaku untuk semua atauminimal ada satu objek dalam domain.'
    ],
    drive: { id: '1oca_WsTob5D1aPlBukJEVJYjf7PrfCll', name: '3 MatDis - Propositional Logic and FOL.pdf' }
  },
  'md-folfunc': {
    title: 'FOL and Functions',
    lead: 'Fungsi dalam FOL memetakan argumen pada domain ke nilai dalam kodomain, menjadi dasar bahasa formal.',
    points: [
      'Fungsi f: A → B memetakan setiap a ∈ A ke tepat satu b ∈ B.',
      'Istilah fungsi: domain, kodomain, range/hasil, dan prapeta (preimage).',
      'Fungsi dapat muncul di dalam predikat FOL sebagai suku fungsi.',
      'Komposisi fungsi menggabungkan dua pemetaan menjadi satu.'
    ],
    drive: { id: '13SvVEuMMveOaVxokBNK_17i1c4B5-KRL', name: '4_MatDis - FOL and functions.pdf' }
  },
  'md-fungsi1': {
    title: 'Fungsi: Involusi, Injeksi, Surjeksi',
    lead: 'Klasifikasi fungsi berdasarkan perilaku pemetaannya: injektif, surjektif, bijektif, dan involusi.',
    points: [
      'Fungsi injektif (satu-satu): tidak ada dua input berbeda yang berbagi output sama.',
      'Fungsi surjektif (onto): setiap anggota kodomain punya prapeta.',
      'Bijektif adalah gabungan injektif dan surjektif; punya fungsi invers.',
      'Involusi adalah fungsi yang merupakan inversnya sendiri: f(f(x)) = x untuk semua x.'
    ],
    drive: { id: '1BRxK4XE_cloRrlIxELcgqT6spnyUVhlX', name: 'MatDis_Pertemuan_1_Fungsi_Involusi_Injeksi_Surjeksi.pptx' }
  },
  'md-fungsi2': {
    title: 'Komposisi Fungsi & Logika',
    lead: 'Komposisi menggabungkan fungsi secara berurutan; materi ini mengaitkannya kembali dengan penalaran logika.',
    points: [
      'Komposisi (g ∘ f)(x) = g(f(x)); diterapkan dari kanan ke kiri.',
      'Domain kodomain harus cocok agar komposisi terdefinisi.',
      'Sifat: komposisi asosiatif, tetapi tidak selalu komutatif.',
      'Latihan komposisi melatih ketelitian domain dan urutan penerapan.'
    ],
    drive: { id: '11QiHUdT1FkVcydO78JRUDdhMd7scSWLl', name: 'MatDis_Pertemuan_2_Komposisi_Fungsi_dan_Logika.pptx' }
  },
  'md-pertemuan34': {
    title: 'Pertemuan 3–4',
    lead: 'Materi lanjutan matematika diskrit pertemuan 3 dan 4 dari folder perkuliahan.',
    points: [
      'Pelajari file sumber secara berurutan untuk keterkaitan antartopik.',
      'Fokuskan latihan pada definisi, contoh, dan pembuktian yang diberikan dosen.',
      'Hubungkan konsep baru dengan himpunan, logika, dan fungsi pada pertemuan sebelumnya.',
      'Catat notasi dan simbol baku yang dipakai pada slide.'
    ],
    drive: { id: '1L3g9NBKPgxECf1swoUJEAGA_8pX_2rs4', name: 'pertemuan3-4.pdf' }
  },
  'md-slides7': {
    title: 'Lecture Slides 7',
    lead: 'Slide pertemuan ke-7 matematika diskrit dari folder perkuliahan.',
    points: [
      'Ikuti alur slide secara berurutan dari definisi ke contoh.',
      'Kerjakan contoh pada slide secara mandiri sebelum membaca penyelesaiannya.',
      'Tandai notasi dan istilah kunci untuk dihubungkan ke pertemuan sebelumnya.',
      'File sumber tersedia melalui tombol Drive di bawah.'
    ],
    drive: { id: '1UXGG4vKFtxG6SyFrWzMoIsLlbEZrX0pv', name: 'Lecture Slides-7.pdf' }
  },
  'md-slides8': {
    title: 'Lecture Slides 8',
    lead: 'Slide pertemuan ke-8 matematika diskrit dari folder perkuliahan.',
    points: [
      'Ikuti alur slide secara berurutan dari definisi ke contoh.',
      'Kerjakan contoh pada slide secara mandiri sebelum membaca penyelesaiannya.',
      'Tandai notasi dan istilah kunci untuk dihubungkan ke pertemuan sebelumnya.',
      'File sumber tersedia melalui tombol Drive di bawah.'
    ],
    drive: { id: '13i6LBfgLph9H44-lI_EIEcVxNBALJB3V', name: 'Lecture Slides-8.pdf' }
  },
  'pan-orientasi': {
    title: 'Orientasi Pendidikan Pancasila',
    lead: 'Pengantar mata kuliah Pendidikan Pancasila: tujuan, ruang lingkup, dan kedudukan Pancasila bagi mahasiswa.',
    points: [
      'Pendidikan Pancasila membina pemahaman dan pengamalan nilai-nilai Pancasila.',
      'Pancasila adalah pandangan hidup, dasar negara, dan ideologi bangsa Indonesia.',
      'Pembelajaran diarahkan pada sikap, bukan sekadar pengetahuan hafalan.',
      'Mahasiswa diharapkan menjadi warga negara yang berkarakter Pancasila.'
    ],
    drive: { id: '11cAKKqhSRzq9aDiN1NsVgEQlvsFSOmqf', name: '1. Orientasi Pendidikan Pancasila 2026.pdf' }
  },
  'pan-sejarah': {
    title: 'Sejarah dan Filosofis Pancasila',
    lead: 'Sejarah perumusan Pancasila: dari BPUPK dan PPKI hingga pengesahan 18 Agustus 1945, beserta makna filosofisnya.',
    points: [
      'Perumusan Pancasila melalui sidang BPUPK (Soekarno, Moh. Hatta, Moh. Yamin) dan PPKI.',
      'Pancasila disahkan sebagai dasar negara dalam Pembukaan UUD 1945.',
      'Nilai ketuhanan, kemanusiaan, persatuan, kerakyatan, dan keadilan sosial menjadi fondasi filosofis.',
      'Pancasila bersifat terbuka: mengaktualisasi diri sesuai perkembangan zaman tanpa mengubah nilai dasarnya.'
    ],
    drive: { id: '1P-OqI46q44JMAbFlQnBxSMfjMk7oBQFI', name: '2. Sejarah dan Filosofi Pancasila.pdf' }
  },
  'pan-dasarnegara': {
    title: 'Pancasila sebagai Dasar Negara',
    lead: 'Sebagai dasar negara, Pancasila menjadi sumber nilai tertinggi penyelenggaraan negara Indonesia.',
    points: [
      'Pancasila menjiwai seluruh peraturan perundang-undangan dan kebijakan negara.',
      'Fungsi dasar negara: sumber legitimasi, cita-cita, dan kriteria penyelenggaraan pemerintahan.',
      'Implementasi diwujudkan dalam sistem hukum, politik, ekonomi, dan sosial budaya.',
      'Penyimpangan dari Pancasila berarti penyimpangan dari dasar negara itu sendiri.'
    ],
    drive: { id: '1Kl7wUAMVKkZr9gd2beSHNdctnIigENBq', name: '3. Pancasila sebagai dasar negara.pdf' }
  },
  'pan-proklamasi': {
    title: 'Hubungan Proklamasi & Pembukaan UUD 1945 dengan Pancasila',
    lead: 'Proklamasi 17 Agustus 1945 dan Pembukaan UUD 1945 menegaskan kemerdekaan sekaligus mengangkat Pancasila sebagai dasar negara.',
    points: [
      'Proklamasi membebaskan bangsa Indonesia dari penjajahan dan memproklamasikan kedaulatan.',
      'Pembukaan UUD 1945 alinea pertama memuat pernyataan kemerdekaan; alinea keempat memuat rumusan Pancasila.',
      'Keduanya menegaskan bahwa kemerdekaan berlandaskan nilai ketuhanan, kemanusiaan, persatuan, kerakyatan, dan keadilan sosial.',
      'Hubungan ini menunjukkan Pancasila lahir bersama kelahiran Republik Indonesia.'
    ],
    drive: { id: '1PcVHSVm2rCF5vyBOb8etzQx_n8UmEqm6', name: '4. HUBUNGAN PROKLAMASI, PEMBUKAAN UUD 1945 DENGAN PANCASILA.pdf' }
  },
  'pan-ideologi': {
    title: 'Pancasila sebagai Ideologi Bangsa',
    lead: 'Sebagai ideologi terbuka, Pancasila memberi arah cita-cita bangsa sekaligus ruang aktualisasi nilai tanpa kehilangan jati diri.',
    points: [
      'Ideologi terbuka berarti nilai dasarnya tetap sedangkan aktualisasinya berkembang mengikuti zaman.',
      'Pancasila menjadi perekat keragaman (Bhinneka Tunggal Ika) dalam satu bangsa.',
      'Implementasi ideologi menuntut konsistensi antara nilai, sikap, dan kebijakan.',
      'Tantangan: radikalisme, materialisme, dan individualisme yang bertentangan dengan nilai Pancasila.'
    ],
    drive: { id: '12VZjAqa-m8RezMF3dvgrBbccDNPnEjsr', name: '5. Pancasila sebagai ideologi bangsa.pdf' }
  }
};

const SUBJECTS = [
  { id: 'pap', label: 'Perancangan Algoritma & Pemrograman', menu: MENU },
  { id: 'analisis', label: 'Analisis Algoritma', menu: [
    { group: 'Materi', items: [
      { id: 'an-pengantar', label: 'Pengantar Analisis Algoritma' },
      { id: 'an-computing', label: 'Computing Algorithms Introduction' },
      { id: 'an-bruteforce', label: 'Brute Force' },
      { id: 'an-rekursi', label: 'Rekursi & Relasi Rekurensi' },
      { id: 'an-dp', label: 'Dynamic Programming' },
      { id: 'an-backtracking', label: 'Backtracking' },
      { id: 'an-branchbound', label: 'Branch and Bound' },
      { id: 'an-hashing', label: 'Hashing' }
    ] }
  ] },
  { id: 'bahasa', label: 'Bahasa Indonesia', menu: [
    { group: 'Materi', items: [
      { id: 'bi-hakikat', label: 'Hakikat Karya Tulis Ilmiah' },
      { id: 'bi-ragam', label: 'Ragam Bahasa Indonesia' },
      { id: 'bi-teks', label: 'Jenis Teks Akademik & Plagiat' },
      { id: 'bi-referensi', label: 'Manajemen Pencarian Referensi' },
      { id: 'bi-makalah', label: 'Teknik Penulisan Makalah' },
      { id: 'bi-artikel', label: 'Teknik Penulisan Artikel Ilmiah' },
      { id: 'bi-proposal', label: 'Teknik Penulisan Proposal Tugas Akhir' },
      { id: 'bi-laporan', label: 'Teknik Penulisan Laporan Tugas Akhir' }
    ] }
  ] },
  { id: 'imk', label: 'Interaksi Manusia & Komputer', menu: [
    { group: 'Materi', items: [
      { id: 'imk-pendahuluan', label: 'Pendahuluan IMK' },
      { id: 'imk-konsep', label: 'Konsep Dasar IMK' },
      { id: 'imk-fundamental', label: 'Fundamental Desain' },
      { id: 'imk-interaksi', label: 'Interaksi Sosial' },
      { id: 'imk-designthinking', label: 'Design Thinking' }
    ] }
  ] },
  { id: 'kewarganegaraan', label: 'Kewarganegaraan', menu: [
    { group: 'Materi', items: [
      { id: 'kw-meeting1', label: 'Citizenship in Higher Education' },
      { id: 'kw-meeting2', label: 'Introduction to Citizenship Education' },
      { id: 'kw-meeting3', label: 'National Identity & Globalization' },
      { id: 'kw-meeting4', label: "Citizens' Rights & Responsibilities" },
      { id: 'kw-meeting5', label: 'Rule of Law' },
      { id: 'kw-meeting6', label: 'Human Rights' },
      { id: 'kw-deklarasi', label: 'Deklarasi Mahasiswa Indonesia' }
    ] }
  ] },
  { id: 'matdis', label: 'Matematika Diskrit', menu: [
    { group: 'Materi', items: [
      { id: 'md-sets', label: 'Sets and Cardinality' },
      { id: 'md-sets2', label: 'Sets: Implication & Contradiction' },
      { id: 'md-logic', label: 'Propositional Logic & FOL' },
      { id: 'md-folfunc', label: 'FOL and Functions' },
      { id: 'md-fungsi1', label: 'Fungsi: Involusi, Injeksi, Surjeksi' },
      { id: 'md-fungsi2', label: 'Komposisi Fungsi & Logika' },
      { id: 'md-pertemuan34', label: 'Pertemuan 3–4' },
      { id: 'md-slides7', label: 'Lecture Slides 7' },
      { id: 'md-slides8', label: 'Lecture Slides 8' }
    ] }
  ] },
  { id: 'pancasila', label: 'Pancasila', menu: [
    { group: 'Materi', items: [
      { id: 'pan-orientasi', label: 'Orientasi Pendidikan Pancasila' },
      { id: 'pan-sejarah', label: 'Sejarah dan Filosofi Pancasila' },
      { id: 'pan-dasarnegara', label: 'Pancasila sebagai Dasar Negara' },
      { id: 'pan-proklamasi', label: 'Proklamasi & Pembukaan UUD 1945' },
      { id: 'pan-ideologi', label: 'Pancasila sebagai Ideologi Bangsa' }
    ] }
  ] }
];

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
  navPills: document.querySelectorAll('.nav-pill[data-algo]'),
  legendDefault: document.getElementById('legend-default'),
  legendCompare: document.getElementById('legend-compare'),
  legendSwap: document.getElementById('legend-swap'),
  legendSorted: document.getElementById('legend-sorted'),
  sideMenu: document.getElementById('side-menu'),
  playerIntro: document.getElementById('player-intro'),
  playerWorkspace: document.getElementById('player-workspace'),
  lessonView: document.getElementById('view-lesson'),
  lessonTag: document.getElementById('lesson-tag'),
  lessonTitle: document.getElementById('lesson-title'),
  lessonLead: document.getElementById('lesson-lead'),
  lessonPoints: document.getElementById('lesson-points'),
  lessonCodeTitle: document.getElementById('lesson-code-title'),
  lessonCode: document.getElementById('lesson-code'),
  lessonNote: document.getElementById('lesson-note'),
  lessonPrev: document.getElementById('lesson-prev'),
  lessonNext: document.getElementById('lesson-next'),
  subjectList: document.getElementById('subject-list'),
  lessonCodeCard: document.getElementById('lesson-code-card'),
  lessonSourceCard: document.getElementById('lesson-source-card'),
  lessonSourceName: document.getElementById('lesson-source-name'),
  lessonSourceLink: document.getElementById('lesson-source-link'),
  themeSelect: document.getElementById('theme-select'),
  sidebarToggle: document.getElementById('sidebar-toggle'),
  homeView: document.getElementById('view-home'),
  navHome: document.getElementById('nav-home'),
  homeSubjects: document.getElementById('home-subjects'),
  homeAlgos: document.getElementById('home-algos'),
  homeStatSubjects: document.getElementById('home-stat-subjects'),
  homeStatTopics: document.getElementById('home-stat-topics'),
  homeStatAlgos: document.getElementById('home-stat-algos'),
  previewOverlay: document.getElementById('drive-preview'),
  previewFrame: document.getElementById('preview-frame'),
  previewTitle: document.getElementById('preview-title'),
  previewOpen: document.getElementById('preview-open'),
  previewClose: document.getElementById('preview-close'),
  previewLoading: document.getElementById('preview-loading'),
  lessonPreviewBtn: document.getElementById('lesson-preview-btn')
};

function applyTheme(theme) {
  const t = ['default', 'ryoku', 'light'].includes(theme) ? theme : 'default';
  if (document.documentElement) document.documentElement.dataset.theme = t;
  if (els.themeSelect) els.themeSelect.value = t;
  document.querySelectorAll('[data-home-theme]').forEach((b) => {
    b.classList.toggle('active', b.dataset.homeTheme === t);
  });
  try {
    localStorage.setItem('pap-theme', t);
  } catch (e) { /* penyimpanan tidak tersedia */ }
}

function makeFrameFactory(initialArray) {
  const arr = [...initialArray];
  const frames = [];
  const sorted = new Set();
  let comp = 0;
  let swaps = 0;
  const push = (kind, pass, caption, compare = [], swap = [], bounds = null) => {
    frames.push({ array: [...arr], compare, swap, sorted: [...sorted], pass, comp, swaps, kind, caption, bounds });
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

function generateBinarySearchFrames(initialArray) {
  const f = makeFrameFactory([...initialArray].sort((a, b) => a - b));
  const { arr, frames } = f;
  const n = arr.length;
  const target = arr[Math.floor(n / 2)];
  let low = 0;
  let high = n - 1;
  let found = -1;
  let step = 0;
  const bounds = () => [low, high];

  f.push('start', 0, `Cari data ${target} pada array yang sudah terurut menaik menggunakan Binary Search.`, [], [], bounds());
  f.push('passStart', 0, `Wilayah pencarian awal: indeks ${low} sampai ${high}. Target berada di paruh mana?`, [], [], bounds());

  while (low <= high) {
    step++;
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) {
      f.push('comp', step, `Periksa titik tengah indeks ${mid} (nilai ${arr[mid]}). Sama dengan target ${target}!`, [mid], [], bounds());
      found = mid;
      f.bumpSwap();
      break;
    }
    if (arr[mid] < target) {
      f.push('comp', step, `Titik tengah indeks ${mid} (${arr[mid]}) lebih kecil dari ${target} — buang paruh kiri, low menjadi ${mid + 1}.`, [mid], [], bounds());
      low = mid + 1;
    } else {
      f.push('comp', step, `Titik tengah indeks ${mid} (${arr[mid]}) lebih besar dari ${target} — buang paruh kanan, high menjadi ${mid - 1}.`, [mid], [], bounds());
      high = mid - 1;
    }
  }

  if (found >= 0) {
    f.push('swap', step, `Ketemu! Data ${target} berada pada indeks ${found}.`, [], [found], bounds());
  }
  f.markAllSorted();
  frames.push({
    array: [...arr], compare: [], swap: [], sorted: [...f.sorted],
    pass: step, comp: step, swaps: found >= 0 ? 1 : 0,
    kind: 'done', bounds: bounds(),
    caption: found >= 0
      ? `Selesai! Data ${target} ditemukan pada indeks ${found}.`
      : `Selesai! Data ${target} tidak ditemukan.`
  });
  return frames;
}

function generateLinearSearchFrames(initialArray) {
  const f = makeFrameFactory(initialArray);
  const { arr, frames } = f;
  const n = arr.length;
  const target = arr.includes(42) ? 42 : arr[Math.floor(n / 2)];
  let found = -1;
  let compCount = 0;

  f.push('start', 0, `Cari data ${target} secara berurutan dari indeks 0 sampai ${n - 1}.`);

  for (let i = 0; i < n; i++) {
    f.bumpComp();
    compCount++;
    if (arr[i] === target) {
      f.push('comp', i + 1, `Periksa indeks ${i} (nilai ${arr[i]}). Sama dengan target ${target}!`, [i]);
      found = i;
      f.bumpSwap();
      break;
    }
    f.push('comp', i + 1, `Periksa indeks ${i} (nilai ${arr[i]}). Bukan target ${target}, lanjut ke berikutnya.`, [i]);
    f.markSorted(i);
  }

  if (found >= 0) {
    f.push('swap', found + 1, `Ketemu! Data ${target} berada pada indeks ${found}.`, [], [found]);
  }
  frames.push({
    array: [...arr], compare: [], swap: [], sorted: [...f.sorted],
    pass: compCount, comp: compCount, swaps: found >= 0 ? 1 : 0,
    kind: 'done',
    caption: found >= 0
      ? `Selesai! Data ${target} ditemukan pada indeks ${found} setelah ${compCount} kali pemeriksaan.`
      : `Selesai! Data ${target} tidak ditemukan.`
  });
  return frames;
}

function generateQuickSortFrames(initialArray) {
  const f = makeFrameFactory(initialArray);
  const { arr } = f;
  const n = arr.length;
  let maxDepth = 1;

  f.push('start', 0, `Array awal dengan ${n} elemen siap diurutkan menggunakan Quick Sort.`);

  const qs = (low, high, depth) => {
    if (low >= high) return;
    maxDepth = Math.max(maxDepth, depth + 1);
    const pivotVal = arr[high];
    f.push('segment', depth + 1, `Pilih pivot ${pivotVal} (indeks ${high}). Kelompokkan elemen <= pivot ke kiri.`, [high], [], [low, high]);

    let i = low - 1;
    for (let j = low; j < high; j++) {
      f.bumpComp();
      const le = arr[j] <= pivotVal;
      f.push('comp', depth + 1,
        `Bandingkan ${arr[j]} dengan pivot ${pivotVal}.` + (le ? ` ${arr[j]} <= pivot, termasuk kelompok kiri.` : ` ${arr[j]} > pivot, tetap di kanan.`),
        [j, high], [], [low, high]);
      if (le) {
        i++;
        if (i !== j) {
          const a = arr[i];
          const b = arr[j];
          [arr[i], arr[j]] = [b, a];
          f.bumpSwap();
          f.push('swap', depth + 1, `Tukar ${b} ke posisi kelompok kiri indeks ${i} dengan ${a}.`, [], [i, j], [low, high]);
        }
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    f.bumpSwap();
    f.markSorted(i + 1);
    f.push('swap', depth + 1, `Letakkan pivot ${pivotVal} pada posisi akhirnya di indeks ${i + 1}.`, [], [i + 1, high], [low, high]);

    qs(low, i, depth + 1);
    qs(i + 2, high, depth + 1);
  };

  qs(0, n - 1, 0);
  return f.finish(maxDepth);
}

function generateHeapSortFrames(initialArray) {
  const f = makeFrameFactory(initialArray);
  const { arr } = f;
  const n = arr.length;

  f.push('start', 0, `Array awal dengan ${n} elemen siap diurutkan menggunakan Heap Sort.`);

  const heapify = (size, i, pass) => {
    let idx = i;
    while (true) {
      let largest = idx;
      const left = 2 * idx + 1;
      const right = 2 * idx + 2;

      if (left < size) {
        f.bumpComp();
        const isLeft = arr[left] > arr[largest];
        f.push('comp', pass, `Anak kiri ${arr[left]} (indeks ${left}) dibandingkan dengan ${arr[largest]} (indeks ${largest}).` + (isLeft ? ` Anak kiri lebih besar.` : ''), [largest, left]);
        if (isLeft) largest = left;
      }
      if (right < size) {
        f.bumpComp();
        const isRight = arr[right] > arr[largest];
        f.push('comp', pass, `Anak kanan ${arr[right]} (indeks ${right}) dibandingkan dengan ${arr[largest]} (indeks ${largest}).` + (isRight ? ` Anak kanan lebih besar.` : ''), [largest, right]);
        if (isRight) largest = right;
      }
      if (largest === idx) break;

      const a = arr[idx];
      const b = arr[largest];
      [arr[idx], arr[largest]] = [b, a];
      f.bumpSwap();
      f.push('swap', pass, `Tukar ${a} dengan ${b} — elemen terbesar turun ke indeks ${largest}.`, [], [idx, largest]);
      idx = largest;
    }
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    f.push('segment', 1, `Bangun max-heap mulai dari indeks ${i} (nilai ${arr[i]}).`, [i]);
    heapify(n, i, 1);
  }

  for (let end = n - 1; end > 0; end--) {
    const pass = n - end;
    const top = arr[0];
    [arr[0], arr[end]] = [arr[end], arr[0]];
    f.bumpSwap();
    f.markSorted(end);
    f.push('swap', pass, `Pindahkan elemen terbesar ${top} ke indeks akhir ${end}, lalu perbaiki heap dari ukuran ${end}.`, [], [0, end]);
    heapify(end, 0, pass);
  }

  return f.finish(Math.max(1, n - 1));
}

function generateShellSortFrames(initialArray) {
  const f = makeFrameFactory(initialArray);
  const { arr } = f;
  const n = arr.length;

  f.push('start', 0, `Array awal dengan ${n} elemen siap diurutkan menggunakan Shell Sort.`);

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    f.push('segment', gap, `Gap = ${gap}: bandingkan elemen yang berjarak ${gap} satu sama lain.`);

    for (let i = gap; i < n; i++) {
      const key = arr[i];
      let j = i;
      while (j >= gap) {
        f.bumpComp();
        const greater = arr[j - gap] > key;
        f.push('comp', gap, `Bandingkan key ${key} dengan ${arr[j - gap]} di indeks ${j - gap} (berjarak ${gap}).`, [j - gap, j]);
        if (!greater) break;
        const shifted = arr[j - gap];
        arr[j] = shifted;
        f.bumpSwap();
        f.push('shift', gap, `${shifted} digeser sejauh gap ke indeks ${j}.`, [], [j - gap, j]);
        j -= gap;
      }
      arr[j] = key;
      if (j !== i) {
        f.push('insert', gap, `Letakkan key ${key} di indeks ${j}.`, [], [j]);
      }
    }
  }

  return f.finish(Math.max(1, Math.floor(n / 2)));
}

const GENERATORS = {
  bubble: generateBubbleSortFrames,
  selection: generateSelectionSortFrames,
  insertion: generateInsertionSortFrames,
  merge: generateMergeSortFrames,
  binary: generateBinarySearchFrames,
  linear: generateLinearSearchFrames,
  quick: generateQuickSortFrames,
  heap: generateHeapSortFrames,
  shell: generateShellSortFrames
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
    else if (frame.bounds && (idx < frame.bounds[0] || idx > frame.bounds[1])) cls += ' outside';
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

let currentSubject = 'pap';
let currentTopic = 'bubble';

function currentSubjectObj() {
  return SUBJECTS.find((s) => s.id === currentSubject) || SUBJECTS[0];
}

function flatMenu() {
  return currentSubjectObj().menu.flatMap((g) => g.items.map((it) => ({ ...it, group: g.group })));
}

function renderSubjects() {
  els.subjectList.innerHTML = '';
  SUBJECTS.forEach((s) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'subject-btn';
    btn.dataset.subject = s.id;
    btn.textContent = s.label;
    if (s.id === currentSubject) btn.classList.add('active');
    btn.addEventListener('click', () => setSubject(s.id));
    els.subjectList.appendChild(btn);
  });
}

function setSubject(id) {
  if (!SUBJECTS.some((s) => s.id === id)) return;
  currentSubject = id;
  renderSubjects();
  syncHomeRail();
  renderMenu();
  const first = flatMenu()[0];
  if (first) showTopic(first.id);
}

function renderMenu() {
  els.sideMenu.innerHTML = '';
  currentSubjectObj().menu.forEach((group) => {
    const wrap = document.createElement('div');
    wrap.className = 'menu-group';
    const h = document.createElement('h3');
    h.textContent = group.group;
    const list = document.createElement('div');
    list.className = 'menu-items';
    group.items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'menu-item';
      btn.dataset.topic = item.id;
      btn.textContent = item.label;
      btn.addEventListener('click', () => showTopic(item.id));
      list.appendChild(btn);
    });
    wrap.appendChild(h);
    wrap.appendChild(list);
    els.sideMenu.appendChild(wrap);
  });
}

let animState = null;

function splitTopLevel(s, sep) {
  const parts = [];
  let depth = 0;
  let inStr = false;
  let inChr = false;
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStr) {
      cur += ch;
      if (ch === '"' && s[i - 1] !== '\\') inStr = false;
      continue;
    }
    if (inChr) {
      cur += ch;
      if (ch === "'" && s[i - 1] !== '\\') inChr = false;
      continue;
    }
    if (ch === '"') inStr = true;
    else if (ch === "'") inChr = true;
    else if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    if (ch === sep && depth === 0) {
      parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim() !== '') parts.push(cur.trim());
  return parts;
}

function fmtAnimVal(v) {
  if (typeof v === 'number') return String(Math.round(v * 10000) / 10000);
  if (Array.isArray(v)) return `[${v.map(fmtAnimVal).join(', ')}]`;
  if (typeof v === 'string' && v.length === 1) return `'${v}'`;
  return String(v);
}

function resolveAnimSubscripts(e, env) {
  let out = String(e);
  for (let iter = 0; iter < 8; iter++) {
    let changed = false;
    out = out.replace(/([A-Za-z_]\w*)((?:\[[^\]]+\])+)/g, (whole, name, brackets) => {
      let cur = env ? env[name] : undefined;
      if (cur === undefined) return whole;
      const idxTexts = [...brackets.matchAll(/\[([^\]]+)\]/g)].map((x) => x[1]);
      for (const idxText of idxTexts) {
        const idx = evalAnimExpr(idxText, env);
        if (idx === null || !Number.isFinite(Number(idx))) return '__BAD__';
        const i = Math.trunc(Number(idx));
        if (Array.isArray(cur) || typeof cur === 'string') {
          if (cur[i] === undefined) return '__BAD__';
          cur = cur[i];
        } else {
          return '__BAD__';
        }
      }
      changed = true;
      return typeof cur === 'number' ? `(${cur})` : typeof cur === 'string' ? `(${JSON.stringify(cur)})` : '__BAD__';
    });
    if (!changed) break;
  }
  return out;
}

function resolveAnimDeref(e, env) {
  return String(e).replace(/(\*+)\s*([A-Za-z_]\w*)/g, (whole, stars, name) => {
    let cur = env ? env[name] : undefined;
    for (let s = 0; s < stars.length; s++) {
      if (typeof cur !== 'string' || cur[0] !== '&') return '__BAD__';
      const rest = cur.slice(1);
      const nm = rest.match(/^[A-Za-z_]\w*/);
      if (!nm) return '__BAD__';
      let val = env ? env[nm[0]] : undefined;
      const idxM = rest.match(/\[(\d+)\]/);
      if (idxM && Array.isArray(val)) val = val[Number(idxM[1])];
      cur = val;
    }
    if (typeof cur === 'number') return `(${cur})`;
    if (typeof cur === 'string') return `(${JSON.stringify(cur)})`;
    return '__BAD__';
  });
}

function ptrRefOfName(name, env) {
  const v = env ? env[name] : undefined;
  if (Array.isArray(v)) return { base: name, idx: 0 };
  if (typeof v === 'string') {
    const m = v.match(/^&([A-Za-z_]\w*)(?:\[(\d+)\])?$/);
    if (m) return { base: m[1], idx: m[2] !== undefined ? Number(m[2]) : 0 };
  }
  return null;
}

function resolveAnimPtrSub(e, env) {
  return String(e).replace(/([A-Za-z_]\w*)\s*-\s*([A-Za-z_]\w*)/g, (whole, a, b) => {
    const ra = ptrRefOfName(a, env);
    const rb = ptrRefOfName(b, env);
    if (ra && rb && ra.base === rb.base) return `(${ra.idx - rb.idx})`;
    return whole;
  });
}

function parseAnimInit(text, env) {
  const t = String(text || '').trim();
  if (t.startsWith('{') && t.endsWith('}')) {
    const inner = t.slice(1, -1).trim();
    if (!inner) return [];
    return splitTopLevel(inner, ',').map((part) => parseAnimInit(part, env));
  }
  return evalAnimExpr(t, env);
}

function flattenAnimInit(v, out) {
  if (Array.isArray(v)) v.forEach((x) => flattenAnimInit(x, out));
  else if (typeof v === 'number') out.push(v);
  return out;
}

function evalAnimExpr(expr, env) {
  if (expr === null || expr === undefined) return null;
  let e = String(expr).trim().replace(/;$/, '');
  if (/^'(\\.|[^'])'$/.test(e)) {
    const inner = e.slice(1, -1);
    if (inner === '\\n') return '\n';
    return inner.replace('\\n', '\n').replace("\\'", "'");
  }
  if (/^"((?:[^"\\]|\\.)*)"$/.test(e)) {
    return e.slice(1, -1).replace(/\\n/g, '\n').replace(/\\"/g, '"');
  }
  e = e.replace(/\(\s*(?:int|float|double|char|long|short|unsigned)\s*\)\s*/g, '');
  e = resolveAnimSubscripts(e, env);
  e = resolveAnimDeref(e, env);
  e = resolveAnimPtrSub(e, env);
  {
    const bareStr = e.match(/^\(?"((?:[^"\\]|\\.)*)"\)?$/);
    if (bareStr) return bareStr[1].replace(/\\n/g, '\n').replace(/\\"/g, '"');
    const callM = e.match(/^([A-Za-z_]\w*)\s*\(([\s\S]*)\)$/);
    if (callM && env) {
      let fnName = callM[1];
      const pv = env[fnName];
      if (typeof pv === 'string' && pv[0] === '&') fnName = pv.slice(1);
      const fn = env[`__fn_${fnName}`];
      if (fn) {
        const argTexts = callM[2].trim() ? splitTopLevel(callM[2], ',') : [];
        const local = { ...env };
        fn.params.forEach((pn, ai) => {
          const av = ai < argTexts.length ? evalAnimExpr(argTexts[ai], env) : null;
          if (av !== null) local[pn] = av;
        });
        const rv = evalAnimExpr(fn.ret, local);
        if (rv !== null) return rv;
      }
    }
  }
  e = e.replace(/\btrue\b/g, '1').replace(/\bfalse\b/g, '0');
  if (/^[A-Za-z_]\w*$/.test(e)) {
    const lone = env ? env[e] : undefined;
    if (typeof lone === 'string') return lone;
  }
  let ok = true;
  e = e.replace(/[A-Za-z_]\w*/g, (name) => {
    const v = env ? env[name] : undefined;
    if (typeof v !== 'number') {
      ok = false;
      return '0';
    }
    return `(${v})`;
  });
  if (!ok || !/^[\d+\-*/%().\s]+$/.test(e)) return null;
  try {
    const v = Function(`return (${e});`)();
    return typeof v === 'number' && Number.isFinite(v) ? v : null;
  } catch (err) {
    return null;
  }
}

function evalAnimCond(cond, env) {
  let e = resolveAnimSubscripts(String(cond).trim(), env);
  let ok = true;
  e = e.replace(/[A-Za-z_]\w*/g, (name) => {
    const v = env ? env[name] : undefined;
    if (typeof v !== 'number') {
      ok = false;
      return '0';
    }
    return `(${v})`;
  });
  if (!ok || !/^[\d+\-*/%().<>=!&\s|]+$/.test(e)) return null;
  try {
    return !!Function(`return (${e});`)();
  } catch (err) {
    return null;
  }
}

function renderAnimPrintf(code, env) {
  const m = code.match(/printf\s*\(\s*"((?:[^"\\]|\\.)*)"\s*(?:,([\s\S]*?))?\s*\)\s*;?\s*$/);
  if (!m) return null;
  let text = m[1].replace(/\\n/g, ' ').replace(/\\t/g, '  ').replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  const args = m[2] ? splitTopLevel(m[2], ',') : [];
  let ai = 0;
  text = text.replace(/%[-+0-9.]*[dficsp]/g, (spec) => {
    if (ai >= args.length) return spec;
    const raw = args[ai++];
    const val = evalAnimExpr(raw, env);
    const kind = spec.slice(-1);
    if (kind === 'd' || kind === 'i') return val === null ? raw : String(Math.trunc(Number(val)));
    if (kind === 'f') {
      const pm = spec.match(/\.(\d+)f/);
      const dec = pm ? Number(pm[1]) : 6;
      return val === null ? raw : Number(val).toFixed(dec);
    }
    if (kind === 'c') {
      if (val === null) return raw;
      return typeof val === 'string' ? val : String.fromCharCode(Number(val));
    }
    if (kind === 'p') {
      const rt = raw.trim();
      const ev = env ? env[rt] : undefined;
      if (typeof ev === 'string' && ev[0] === '&') return ev;
      if (/^[A-Za-z_]\w*$/.test(rt)) return `&${rt}`;
      return val === null ? raw : String(val);
    }
    if (kind === 's') return val === null ? raw.replace(/^"|"$/g, '') : String(val);
    return spec;
  });
  return text.trim();
}

function animChipsFromCode(code, env) {
  const skipWords = new Set(['int', 'char', 'float', 'double', 'void', 'bool', 'if', 'else', 'for', 'while', 'do', 'return', 'break', 'continue', 'switch', 'case', 'default', 'sizeof', 'printf', 'scanf', 'include', 'main', 'true', 'false']);
  const names = [...new Set(code.match(/[A-Za-z_]\w*/g) || [])].filter((w) => !skipWords.has(w));
  return names.slice(0, 6).map((n) => (env && env[n] !== undefined ? `${n} = ${fmtAnimVal(env[n])}` : n));
}

function applyAnimAssignment(text, env, isDecl) {
  // returns {chips, captionBits} or null when text is not a plain assignment
  const clean = text.trim().replace(/;$/, '');
  const inc = clean.match(/^([A-Za-z_]\w*)\s*(\+\+|--)$/) || clean.match(/^(\+\+|--)\s*([A-Za-z_]\w*)$/);
  if (inc) {
    const name = inc[1].replace(/[^A-Za-z_]/g, '') || inc[2];
    const op = (inc[1] === '++' || inc[2] === '++') ? 1 : -1;
    const old = env[name];
    if (typeof old !== 'number') return null;
    env[name] = old + op;
    const sym = op > 0 ? '++' : '--';
    const verb = op > 0 ? 'menaikkan' : 'menurunkan';
    const longForm = op > 0 ? `${name} = ${name} + 1` : `${name} = ${name} - 1`;
    return { chips: [`${name} = ${fmtAnimVal(env[name])}`], bits: [`${name}${sym} ${verb} ${name} dari ${fmtAnimVal(old)} menjadi ${fmtAnimVal(env[name])} — bentuk panjangnya adalah ${longForm}, jadi nilai ${name} sekarang ${fmtAnimVal(env[name])}`] };
  }
  const comp = clean.match(/^([A-Za-z_]\w*)\s*(\+=|-=|\*=|\/=|%=)\s*(.+)$/);
  if (comp) {
    const old = env[comp[1]];
    const rhs = evalAnimExpr(comp[3], env);
    if (typeof old !== 'number' || rhs === null) return null;
    const ops = { '+=': old + rhs, '-=': old - rhs, '*=': old * rhs, '/=': old / rhs, '%=': old % rhs };
    env[comp[1]] = ops[comp[2]];
    const verb = comp[2] === '+=' ? 'ditambahkan' : comp[2] === '-=' ? 'dikurangi' : 'diubah';
    const baseOp = comp[2][0];
    return { chips: [`${comp[1]} = ${fmtAnimVal(env[comp[1]])}`], bits: [`${comp[1]} ${comp[2]} ${fmtAnimVal(rhs)} sama dengan ${comp[1]} = ${fmtAnimVal(old)} ${baseOp} ${fmtAnimVal(rhs)}, jadi ${comp[1]} ${verb} dari ${fmtAnimVal(old)} menjadi ${fmtAnimVal(env[comp[1]])}`] };
  }
  if (!clean.includes('=')) return null;
  const eqParts = splitTopLevel(clean.replace(/=/g, '\u0001'), '\u0001').map((p) => p.trim());
  if (eqParts.length < 2) return null;
  const rhsRaw = eqParts[eqParts.length - 1];
  const rhsNameMatch = rhsRaw.match(/^[A-Za-z_]\w*$/);
  const rhsSourceVal = rhsNameMatch ? env[rhsNameMatch[0]] : undefined;
  const value = evalAnimExpr(rhsRaw, env);
  const targets = eqParts.slice(0, -1);
  const chips = [];
  const bits = [];
  targets.forEach((t) => {
    const name = t.match(/^[A-Za-z_]\w*/);
    if (!name) return;
    const varName = name[0];
    const bracketText = t.slice(varName.length).match(/^(?:\[[^\]]+\])+/);
    if (bracketText) {
      const idxTexts = [...bracketText[0].matchAll(/\[([^\]]+)\]/g)].map((x) => x[1]);
      let container = env[varName];
      let okSub = Array.isArray(container);
      const idxVals = [];
      for (const idxText of idxTexts) {
        const iv = evalAnimExpr(idxText, env);
        if (iv === null || !Number.isFinite(Number(iv))) { okSub = false; break; }
        idxVals.push(Math.trunc(Number(iv)));
      }
      if (okSub) {
        let targetArr = container;
        for (let i = 0; i < idxVals.length - 1; i++) {
          targetArr = targetArr[idxVals[i]];
          if (!Array.isArray(targetArr)) { okSub = false; break; }
        }
      }
      if (!okSub) { chips.push(`${varName}${bracketText[0]} = ${fmtAnimVal(value === null ? rhsRaw : value)}`); return; }
      const lastIdx = idxVals[idxVals.length - 1];
      if (value === null) return;
      let arrRef = container;
      for (let i = 0; i < idxVals.length - 1; i++) arrRef = arrRef[idxVals[i]];
      const oldElem = arrRef[lastIdx];
      arrRef[lastIdx] = value;
      const label = `${varName}${bracketText[0]}`;
      chips.push(`${label} = ${fmtAnimVal(value)}`);
      bits.push(oldElem === undefined ? `${label} diisi ${fmtAnimVal(value)}` : `${label} ditimpa: ${fmtAnimVal(oldElem)} → ${fmtAnimVal(value)}`);
      return;
    }
    const old = env[varName];
    env[varName] = value === null ? rhsRaw.replace(/^"|"$/g, '') : value;
    chips.push(`${varName} = ${fmtAnimVal(env[varName])}`);
    if (rhsNameMatch && rhsNameMatch[0] !== varName && rhsSourceVal !== undefined) {
      bits.push(`${varName} sekarang menyimpan ${fmtAnimVal(env[varName])} — salinan dari ${rhsNameMatch[0]} yang bernilai ${fmtAnimVal(rhsSourceVal)}, bukan tempat yang sama, jadi mengubah ${varName} nanti tidak mengubah ${rhsNameMatch[0]}`);
    } else if (isDecl) bits.push(`${varName} menyimpan ${fmtAnimVal(env[varName])}`);
    else if (old !== undefined) bits.push(`${varName} ditimpa: ${fmtAnimVal(old)} → ${fmtAnimVal(env[varName])}, nilai lama hilang karena ${varName} memakai lokasi memori yang sama`);
    else bits.push(`${varName} = ${fmtAnimVal(env[varName])}`);
  });
  return chips.length ? { chips, bits } : null;
}

function buildLessonSteps(ls) {
  const env = {};
  const steps = [];
  (ls.code || []).forEach((raw, idx) => {
    const code = String(raw).trim();
    if (!code || code === '{' || code === '}' || code === '};' || /^"[^"]*",?$/.test(code)) return;
    const step = { codeIdx: idx, line: code, caption: '', values: [], chips: null };

    if (code.startsWith('//')) {
      step.caption = code.slice(2).trim();
      step.chips = [step.caption.slice(0, 70)];
      steps.push(step);
      return;
    }

    let m = code.match(/^#include\s*<([^>]+)>/);
    if (m) {
      const lib = m[1];
      step.caption = `#include <${lib}> memuat library ${lib} ke program${lib === 'stdio.h' ? ' — dari sinilah printf dan scanf berasal' : ''}. Baris ini adalah perintah untuk compiler (preprocessor): sebelum kode dikompilasi, isi file ${lib} disalin ke program kita, sehingga fungsi-fungsi di dalamnya boleh dipakai. Tanpa baris ini, fungsi library tidak dikenal compiler dan program gagal dikompilasi.`;
      step.chips = [`<${lib}> dimuat`];
      steps.push(step);
      return;
    }

    m = code.match(/([A-Za-z_]\w*)\s*(?:\[[^\]]*\])+\s*=\s*/);
    if (m && code.includes('{', m.index + m[0].length)) {
      const braceStart = code.indexOf('{', m.index + m[0].length);
      let depth = 0;
      let braceEnd = -1;
      for (let ci = braceStart; ci < code.length; ci++) {
        if (code[ci] === '{') depth++;
        else if (code[ci] === '}') { depth--; if (depth === 0) { braceEnd = ci; break; } }
      }
      if (braceEnd === -1) {
        const strs = [];
        for (let j = idx + 1; j < (ls.code || []).length; j++) {
          const fl = String(ls.code[j]);
          (fl.match(/"([^"]*)"/g) || []).forEach((q) => strs.push(q.slice(1, -1)));
          if (fl.includes('}')) break;
        }
        if (strs.length) {
          env[m[1]] = strs;
          step.chips = [`${m[1]} = {${strs.map((s) => `"${s}"`).join(', ')}}`];
          step.caption = `Array string ${m[1]} diisi dari daftar teks pada baris-baris berikutnya (${strs.join(', ')}): setiap baris adalah satu elemen string, yaitu rangkaian char yang diakhiri karakter null. Elemennya diakses dengan indeks seperti ${m[1]}[0] = "${strs[0]}" (elemen pertama, indeks mulai 0), dan seluruh teks di dalamnya bisa langsung dipakai misalnya pada printf %s.`;
          steps.push(step);
          return;
        }
      }
      if (braceEnd > braceStart) {
        const parsed = parseAnimInit(code.slice(braceStart, braceEnd + 1), env);
        env[m[1]] = parsed;
        const flat = flattenAnimInit(parsed, []);
        step.values = flat;
        const nested = Array.isArray(parsed) && parsed.some((x) => Array.isArray(x));
        step.caption = nested
          ? `Array 2 dimensi ${m[1]} dibuat dari kurung kurawal bersarang (${flat.join(', ')}). Elemen diakses per baris lalu kolom: ${m[1]}[baris][kolom] — misalnya ${m[1]}[1][2] adalah baris ke-2, kolom ke-3. Indeks tetap dimulai dari 0, jadi baris 1 adalah baris kedua dan kolom 2 adalah kolom ketiga.`
          : `Array ${m[1]} dibuat berisi ${flat.length} elemen ({${flat.join(', ')}}). Elemen pertama berindeks 0, terakhir berindeks ${flat.length - 1}. Bentuk tulisannya ${m[1]}[indeks]: misalnya ${m[1]}[0] adalah elemen pertama (${flat[0]}) dan ${m[1]}[${flat.length - 1}] adalah elemen terakhir (${flat[flat.length - 1]}), dan urutan nilai di dalam kurung kurawal menentukan elemen mana mendapat nilai mana.`;
        steps.push(step);
        return;
      }
    }

    if (/printf\s*\(/.test(code)) {
      const rendered = renderAnimPrintf(code, env);
      const pm = code.match(/printf\s*\(\s*"((?:[^"\\]|\\.)*)"\s*(?:,([\s\S]*?))?\s*\)\s*;?\s*$/);
      const specMean = { d: '%d menampilkan bilangan bulat (int)', i: '%i sama seperti %d, bilangan bulat (int)', f: '%f menampilkan bilangan desimal (float/double)', c: '%c menampilkan satu karakter (char)', s: '%s menampilkan teks (string)' };
      let argDetail = '';
      if (pm && pm[2]) {
        const specList = (pm[1].match(/%[-+0-9.]*[dfics]/g) || []);
        const argList = splitTopLevel(pm[2], ',');
        const pieces = argList.map((a, ai) => {
          const av = evalAnimExpr(a, env);
          const sp = specList[ai] ? specList[ai].slice(-1) : '';
          return `${a.trim()} = ${av === null ? a.trim() : fmtAnimVal(av)}${sp && specMean[sp] ? `, ditampilkan lewat ${specMean[sp]}` : ''}`;
        });
        if (pieces.length) argDetail = ` Argumen setelah teks diperiksa satu per satu: ${pieces.join('; ')}.`;
      } else if (pm && !specMeanText(pm[1])) {
        argDetail = ' Tidak ada argumen setelah teks, jadi seluruh isi tanda kutip dicetak apa adanya.';
      }
      function specMeanText(f) { return /%[-+0-9.]*[dfics]/.test(f); }
      const newlineDetail = pm && pm[1].includes('\\n') ? ' Urutan \\n di akhir teks membuat kursor pindah ke baris baru setelah teks tercetak, jadi tampilannya berhenti di baris ini dan output berikutnya mulai dari baris baru.' : '';
      const tabDetail = pm && pm[1].includes('\\t') ? ' Urutan \\t membuat tab (loncat ke posisi kolom berikutnya) di antara teks.' : '';
      step.caption = rendered !== null
        ? `printf mencetak teks ke layar: "${rendered}". Teks di dalam tanda kutip dicetak apa adanya, sedangkan setiap format specifier diganti nilai argumennya sebelum tampil.${argDetail}${newlineDetail}${tabDetail}`
        : 'printf mencetak teks ke layar; bagian dalam tanda kutip ditulis apa adanya, %d/%f/%c diganti nilai variabel.';
      step.chips = [rendered !== null && rendered !== '' ? `\u23ce ${rendered}` : 'printf(...)'];
      steps.push(step);
      return;
    }

    if (/scanf\s*\(/.test(code)) {
      const sm = code.match(/scanf\s*\(\s*"((?:[^"\\]|\\.)*)"\s*(?:,([\s\S]*?))?\s*\)\s*;?\s*$/);
      const targets = sm && sm[2] ? splitTopLevel(sm[2], ',') : [];
      const targetNames = targets.map((t) => t.trim()).filter(Boolean);
      const specList = sm ? (sm[1].match(/%[-+0-9.]*[dfics]/g) || []) : [];
      step.caption = `scanf menunggu pengguna mengetik dari keyboard${targetNames.length ? ` dan menyimpan hasilnya ke ${targetNames.join(', ')}` : ''}. Tanda & di depan nama variabel adalah alamat memori variabel itu (address-of): scanf perlu alamatnya supaya bisa menulis nilai hasil input langsung ke lokasi tersebut. Format ${specList.length ? specList.join(' dan ') : '"%..."'} menentukan cara input diubah — %d dibaca sebagai bilangan bulat, %f sebagai desimal, %c sebagai satu karakter. Program berhenti di baris ini sampai pengguna menekan Enter.`;
      step.chips = targetNames.length ? targetNames.map((t, ti) => `${t.replace(/^&/, '')} ← input${specList[ti] ? ` (${specList[ti]})` : ''}`) : animChipsFromCode(code, env);
      steps.push(step);
      return;
    }

    if (/^return\b/.test(code)) {
      step.caption = 'return mengakhiri fungsi di sini juga: tidak ada satu baris pun setelah return yang dijalankan, meskipun masih ada tulisan di bawahnya. Pada main(), nilai 0 dikirim kembali ke sistem operasi sebagai tanda program selesai tanpa error; nilai bukan 0 (misalnya return 1;) dibaca sebagai tanda ada kesalahan.';
      step.chips = [code.replace(/;$/, '')];
      steps.push(step);
      return;
    }

    if (/^for\s*\(/.test(code)) {
      const inside = code.slice(code.indexOf('(') + 1, code.lastIndexOf(')'));
      const parts = splitTopLevel(inside, ';');
      const initApplied = parts[0] ? applyAnimAssignment(parts[0].replace(/^(int|float|double|char|long|short)\s+/, ''), env, true) : null;
      const chipGet = (txt) => {
        const mm = String(txt || '').match(/([A-Za-z_]\w*)\s*(=|<=|>=|==|!=|<|>|\+=|-=|\+\+|--)/);
        if (mm && env[mm[1]] !== undefined) return `${mm[1]} = ${fmtAnimVal(env[mm[1]])}`;
        return String(txt || '').trim();
      };
      step.caption = `for adalah perulangan berencana dengan tiga bagian dalam satu baris, dipisahkan titik koma. Bagian pertama, "${parts[0] || ''}", adalah inisialisasi dan hanya dijalankan satu kali sebelum loop mulai. Bagian kedua, kondisi "${parts[1] || ''}", diperiksa sebelum setiap putaran — termasuk putaran pertama — dan badan loop hanya dijalankan selama hasilnya benar (TRUE); begitu FALSE, loop berhenti dan program lanjut ke baris setelah loop. Bagian ketiga, pembaruan "${parts[2] || ''}", dijalankan setiap kali satu putaran badan loop selesai, sebelum kondisi diperiksa lagi untuk putaran berikutnya.`;
      step.chips = [...new Set([chipGet(parts[0]), chipGet(parts[1]), String(parts[2] || '').trim()].filter(Boolean))];
      steps.push(step);
      return;
    }

    const codeNB = code.replace(/^\}\s*/, '');
    m = codeNB.match(/^(while|if|else\s+if)\s*\(([\s\S]*)\)\s*\{?\s*;?\s*$/);
    if (m) {
      const kind = m[1].replace(/\s+/g, ' ');
      const cond = m[2];
      const result = evalAnimCond(cond, env);
      const verdict = result === null ? 'belum bisa dinilai' : (result ? 'TRUE' : 'FALSE');
      const substituted = cond.replace(/[A-Za-z_]\w*/g, (nm) => {
        const v = env[nm];
        return v === undefined ? nm : typeof v === 'string' ? `'${v}'` : `(${fmtAnimVal(v)})`;
      });
      const subNote = substituted !== cond ? ` Dengan nilai variabel sekarang, kondisinya dibaca sebagai ${cond} → ${substituted}.` : '';
      step.caption = kind === 'while'
        ? `while (${cond}) → ${verdict}.${subNote} Selama hasilnya TRUE, badan loop di bawahnya terus dijalankan berulang putaran demi putaran, dan kondisi ini diperiksa lagi setiap kali badan loop selesai. Loop berhenti tepat saat kondisinya menjadi FALSE, lalu program lanjut ke baris setelah blok while.`
        : `${kind} (${cond}) → ${verdict}.${subNote}${result === false ? ' Karena FALSE, seluruh blok di bawah baris ini dilewati dan tidak dijalankan sama sekali — program melompat ke cabang berikutnya (else if / else) atau ke baris setelah blok if.' : result === true ? ' Karena TRUE, blok di bawah baris ini dijalankan, dan cabang else if / else sesudahnya tidak akan ikut dijalankan.' : ' Nilai variabelnya belum diketahui animasi, jadi hasil kondisinya belum bisa dinilai.'}`;
      step.chips = animChipsFromCode(cond, env);
      if (!step.chips.length) step.chips = [cond];
      steps.push(step);
      return;
    }
    if (/^else\b/.test(codeNB)) {
      step.caption = 'else adalah cabang "selain itu": bloknya hanya dijalankan kalau kondisi if dan semua else if di atasnya FALSE. Begitu ada satu kondisi sebelumnya yang TRUE dan bloknya sudah dijalankan, else tidak ikut berjalan — satu rantai if-else hanya menjalankan tepat satu blok.';
      step.chips = ['else — cabang selainnya'];
      steps.push(step);
      return;
    }
    if (/^do\b/.test(code)) {
      step.caption = 'do { ... } while (...); menjalankan badan loop dulu satu kali penuh, baru mengecek kondisi while di baris penutupnya. Karena pemeriksaan kondisi ada di bawah, badan loop dijamin berjalan minimal satu kali meskipun kondisi awalnya FALSE. Perhatikan: baris penutupnya diakhiri titik koma, jadi ditulis } while (kondisi); bukan } while (kondisi) tanpa titik koma.';
      step.chips = animChipsFromCode(code, env);
      steps.push(step);
      return;
    }
    if (/^switch\s*\(/.test(code)) {
      const vm = code.match(/switch\s*\(\s*([A-Za-z_]\w*)\s*\)/);
      const vn = vm ? vm[1] : '';
      step.caption = `switch (${vn}) membandingkan nilai ${vn}${env[vn] !== undefined ? ` (sekarang ${fmtAnimVal(env[vn])})` : ''} dengan label case satu per satu dari atas ke bawah. Begitu ditemukan case yang nilainya sama persis, eksekusi melompat langsung ke baris itu dan menjalankan bloknya — case-case di atas label yang cocok dilewati semua. Kalau tidak ada case yang cocok, cabang default yang dijalankan.`;
      step.chips = [env[vn] !== undefined ? `${vn} = ${fmtAnimVal(env[vn])}` : `switch (${vn})`];
      steps.push(step);
      return;
    }
    m = code.match(/^case\s+(.+?)\s*:\s*$/);
    if (m) {
      step.caption = `case ${m[1]} adalah label yang cocok hanya kalau nilai switch tepat ${m[1]}. Kalau cocok, kode di bawah label ini yang dijalankan; kalau tidak cocok, blok ini dilewati. Hati-hati: tanpa break; di akhir bloknya, eksekusi terus jatuh (fallthrough) ke blok case berikutnya meskipun nilai switch tidak cocok dengan label itu.`;
      step.chips = [`case ${m[1]}`];
      steps.push(step);
      return;
    }
    if (/^default\s*:/.test(code)) {
      step.caption = 'default adalah jaring pengaman switch: ia berjalan hanya kalau tidak ada satu pun case yang cocok dengan nilai switch. Posisi default boleh di mana saja di dalam switch, tetapi umumnya ditulis paling akhir.';
      step.chips = ['default'];
      steps.push(step);
      return;
    }
    if (/^break\s*;/.test(code)) {
      step.caption = 'break menghentikan loop atau switch saat itu juga: eksekusi melompat keluar ke baris pertama setelah bloknya, dan sisa putaran atau sisa case tidak dijalankan lagi. Di dalam switch, break juga yang mencegah fallthrough ke blok case berikutnya.';
      step.chips = ['break — berhenti'];
      steps.push(step);
      return;
    }
    if (/^continue\s*;/.test(code)) {
      step.caption = 'continue melewati sisa badan loop pada putaran ini saja, lalu langsung lanjut ke pemeriksaan kondisi / pembaruan loop untuk putaran berikutnya. Bedanya dengan break: continue hanya melewati satu putaran, sedangkan break mengakhiri loop sepenuhnya.';
      step.chips = ['continue — putaran berikut'];
      steps.push(step);
      return;
    }

    // pointer declarations / dereference writes / pointer arithmetic / function pointers
    {
      const fnPtr = code.match(/\(\*\s*([A-Za-z_]\w*)\s*\)\s*\([^)]*\)\s*=\s*([A-Za-z_]\w*)/);
      const ptrDecl = code.match(/^(?:int|float|double|char|void|long|short|unsigned)\s*(\*+)\s*([A-Za-z_]\w*)\s*(?:=\s*(.+?))?;$/);
      const derefAssign = code.match(/^(\*+)\s*([A-Za-z_]\w*)\s*=\s*(.+);$/);
      const ptrArith = code.match(/^([A-Za-z_]\w*)\s*(\+\+|--|\+=|-=)\s*(\d*);$/);
      const ptrAssign = !ptrDecl && !derefAssign ? code.match(/^([A-Za-z_]\w*)\s*=\s*(.+);$/) : null;
      const isPtrValue = (v) => typeof v === 'string' && v.startsWith('&');
      const resolvePointee = (startName, stars) => {
        let cur = env[startName];
        let hops = Math.max(1, stars);
        let last = startName;
        while (hops > 0 && typeof cur === 'string' && cur.startsWith('&')) {
          const nm = cur.slice(1).match(/^[A-Za-z_]\w*/);
          if (!nm) break;
          last = nm[0].replace(/\[.*$/, '');
          cur = env[last];
          hops--;
          if (hops === 0) return last;
        }
        return hops === 0 ? last : last;
      };
      if (fnPtr) {
        env[fnPtr[1]] = `&${fnPtr[2]}`;
        step.chips = [`${fnPtr[1]} → fungsi ${fnPtr[2]}`];
        step.caption = `${fnPtr[1]} adalah function pointer: variabel pointer yang isinya alamat (address) sebuah fungsi, di sini fungsi ${fnPtr[2]}. Karena fungsi juga punya alamat di memori, ia bisa disimpan dalam variabel seperti data lain, lalu dipanggil lewat namanya — ${fnPtr[1]}(...) sama artinya dengan ${fnPtr[2]}(...).`;
        steps.push(step);
        return;
      }
      if (code.includes('(*') && !ptrDecl && /\)\s*\{?\s*$/.test(code) && /^[A-Za-z_]/.test(code)) {
        const cbm = code.match(/\(\*\s*([A-Za-z_]\w*)/);
        step.caption = `Definisi fungsi ini menerima parameter berupa function pointer${cbm ? ` yang bernama ${cbm[1]}` : ''}: alamat fungsi yang akan dipanggil dari dalam badan fungsi ini di titik tertentu. Pemanggilnya bebas mengirim fungsi mana pun yang bentuknya cocok, dan fungsi penerima tidak perlu tahu fungsi apa itu — inilah dasar pola callback.`;
        step.chips = [cbm ? `parameter ${cbm[1]} (function pointer)` : 'parameter function pointer'];
        steps.push(step);
        return;
      }
      if (ptrArith && isPtrValue(env[ptrArith[1]])) {
        const name = ptrArith[1];
        const op = ptrArith[2];
        const amt = op === '++' || op === '--' ? 1 : (parseInt(ptrArith[3], 10) || 0);
        const dir = op === '++' || op === '+=' ? 1 : -1;
        const cur = env[name];
        const bm = cur.match(/^&([A-Za-z_]\w*)(?:\[(\d+)\])?/);
        const baseName = bm ? bm[1] : name;
        const curIdx = bm && bm[2] !== undefined ? Number(bm[2]) : 0;
        const newIdx = curIdx + dir * amt;
        env[name] = `&${baseName}[${newIdx}]`;
        const elemVal = Array.isArray(env[baseName]) ? env[baseName][newIdx] : undefined;
        step.chips = [`${name} → ${baseName}[${newIdx}]${elemVal !== undefined ? ` = ${fmtAnimVal(elemVal)}` : ''}`];
        step.caption = `${name}${op === '++' || op === '--' ? op : op + amt} menggeser ${name} ${dir > 0 ? 'maju' : 'mundur'} ${amt} elemen: pointer tidak bertambah sebesar ${amt} byte, melainkan sebesar ${amt} kali ukuran satu elemen yang ditunjuk (${baseName}), karena aritmetika pointer selalu dihitung per elemen. Sekarang ${name} menunjuk ${baseName}[${newIdx}]${elemVal !== undefined ? ` yang isinya ${fmtAnimVal(elemVal)}` : ''} — persis sama dengan menulis &${baseName}[${newIdx}].`;
        steps.push(step);
        return;
      }
      if (derefAssign) {
        const stars = derefAssign[1].length;
        const name = derefAssign[2];
        const rhsRaw = derefAssign[3].trim();
        const rhsVal = evalAnimExpr(rhsRaw, env);
        const pointee = resolvePointee(name, stars);
        const pointeeVal = rhsVal === null ? rhsRaw : rhsVal;
        if (env[pointee] !== undefined || isPtrValue(env[name])) env[pointee] = pointeeVal;
        step.chips = [`${'*'.repeat(stars)}${name} = ${fmtAnimVal(pointeeVal)} → ${pointee} sekarang ${fmtAnimVal(env[pointee] !== undefined ? env[pointee] : pointeeVal)}`];
        step.caption = `${'*'.repeat(stars)}${name} artinya isi alamat yang ditunjuk ${name}. Menulis ${'*'.repeat(stars)}${name} = ${fmtAnimVal(pointeeVal)} tidak membuat variabel baru — nilai ${fmtAnimVal(pointeeVal)} ditulis langsung ke lokasi ${pointee} di memori, jadi ${pointee} ikut berubah menjadi ${fmtAnimVal(env[pointee] !== undefined ? env[pointee] : pointeeVal)} dan perubahan ini terlihat dari mana pun ${pointee} dibaca setelah baris ini.`;
        steps.push(step);
        return;
      }
      if (ptrDecl) {
        const stars = ptrDecl[1];
        const name = ptrDecl[2];
        const rhs = ptrDecl[3] ? ptrDecl[3].trim() : null;
        const kindWord = stars.length >= 2 ? 'pointer ke pointer (double pointer)' : 'pointer';
        if (!rhs) {
          step.chips = [`${stars}${name} disiapkan (belum menunjuk ke mana pun)`];
          step.caption = `${stars}${name} mendeklarasikan ${name} sebagai ${kindWord}: variabel yang isinya alamat memori, bukan nilai biasa. Tanpa nilai awal, isi ${name} masih sampah (uninitialized) — berbahaya kalau langsung dibaca atau ditulis lewat *, karena alamat tujuan tulisannya tidak jelas.`;
        } else {
          const addrM = rhs.match(/^&([A-Za-z_]\w*(?:\[[^\]]+\])?)$/);
          const plusM = rhs.match(/^([A-Za-z_]\w*)\s*\+\s*(\d+)$/);
          const arrM = rhs.match(/^([A-Za-z_]\w*)$/);
          if (addrM) {
            env[name] = `&${addrM[1]}`;
            const baseVar = addrM[1];
            const addIdx = addrM[1].match(/\[(\d+)\]/);
            const elemVal = addIdx && Array.isArray(env[baseVar.replace(/\[.*$/, '')]) ? env[baseVar.replace(/\[.*$/, '')][Number(addIdx[1])] : undefined;
            step.chips = [`${name} → ${addrM[1]}${elemVal !== undefined ? ` = ${fmtAnimVal(elemVal)}` : ''}`];
            step.caption = `${stars}${name} = &${baseVar}: operator & mengambil alamat memori ${baseVar}, dan alamat itulah yang disimpan ke ${name}. Jadi ${name} sekarang menunjuk ${baseVar}${elemVal !== undefined ? ` yang isinya ${fmtAnimVal(elemVal)}` : ''} — nama ${'*'.repeat(stars.length)}${name} selalu berarti nilai yang ada di alamat tersebut, dan mengubah ${'*'.repeat(stars.length)}${name} sama dengan mengubah ${baseVar} itu sendiri.`;
          } else if (plusM && (Array.isArray(env[plusM[1]]) || isPtrValue(env[plusM[1]]))) {
            const baseRef = ptrRefOfName(plusM[1], env) || { base: plusM[1], idx: 0 };
            const baseName = baseRef.base;
            const off = baseRef.idx + Number(plusM[2]);
            env[name] = `&${baseName}[${off}]`;
            const elemVal = Array.isArray(env[baseName]) ? env[baseName][off] : undefined;
            step.chips = [`${name} → ${baseName}[${off}]${elemVal !== undefined ? ` = ${fmtAnimVal(elemVal)}` : ''}`];
            step.caption = `${stars}${name} = ${plusM[1]} + ${Number(plusM[2])} menggeser alamat yang ditunjuk ${plusM[1]} sejauh ${Number(plusM[2])} elemen, jadi ${name} menunjuk ${baseName}[${off}]${elemVal !== undefined ? ` yang isinya ${fmtAnimVal(elemVal)}` : ''}. Aritmetika pointer dihitung per elemen, bukan per byte: lompat ${Number(plusM[2])} elemen dari posisi ${plusM[1]} sekarang.`;
          } else if (arrM && Array.isArray(env[arrM[1]])) {
            env[name] = `&${arrM[1]}[0]`;
            step.chips = [`${name} → ${arrM[1]}[0] = ${fmtAnimVal(env[arrM[1]][0])}`];
            step.caption = `${stars}${name} = ${arrM[1]}: nama array ${arrM[1]} diperlakukan sebagai alamat elemen pertamanya (${arrM[1]}[0]), jadi ${name} menunjuk elemen pertama yang isinya ${fmtAnimVal(env[arrM[1]][0])}. Dari sini ${name} bisa digeser per elemen (${arrM[1]}[i] sama dengan *(${name} + i)), dan ${'*'.repeat(stars.length)}${name} membaca elemen yang sedang ditunjuk.`;
          } else if (arrM && isPtrValue(env[arrM[1]])) {
            env[name] = env[arrM[1]];
            step.chips = [`${name} → ${env[name].slice(1)}`];
            step.caption = `${stars}${name} = ${arrM[1]} menyalin isi ${arrM[1]}: sekarang ${name} menunjuk alamat yang sama, yaitu ${env[name].slice(1)}. Kedua pointer ini menunjuk tempat yang sama, jadi menulis lewat salah satunya terlihat juga lewat yang lain.`;
          } else {
            const v = evalAnimExpr(rhs, env);
            env[name] = v === null ? rhs : v;
            step.chips = [`${stars}${name} = ${fmtAnimVal(env[name])}`];
            step.caption = `${stars}${name} = ${rhs} mengisi ${name} ({kindWord}) dengan nilai di sebelah kanan tanda sama dengan (${fmtAnimVal(env[name])}). Sebagai ${kindWord}, isi ${name} selanjutnya ditafsirkan sebagai alamat memori tujuan.`.replace('{kindWord}', kindWord);
          }
        }
        steps.push(step);
        return;
      }
      if (ptrAssign && (isPtrValue(env[ptrAssign[1]]) || (typeof env[ptrAssign[1]] === 'string' && String(env[ptrAssign[1]]).startsWith('&'))) && (/^\s*&/.test(ptrAssign[2]) || /^\s*[A-Za-z_]\w*\s*\+/.test(ptrAssign[2]) || /^[A-Za-z_]\w*$/.test(ptrAssign[2].trim()))) {
        const name = ptrAssign[1];
        const rhs = ptrAssign[2].trim();
        const plusM = rhs.match(/^([A-Za-z_]\w*)\s*\+\s*(\d+)$/);
        const addrM = rhs.match(/^&([A-Za-z_]\w*(?:\[[^\]]+\])?)$/);
        const idM = rhs.match(/^([A-Za-z_]\w*)$/);
        if (addrM) {
          env[name] = `&${addrM[1]}`;
          step.chips = [`${name} → ${addrM[1]}`];
          step.caption = `${name} = &${addrM[1]} memindahkan ${name} agar menunjuk ${addrM[1]}: isi ${name} yang lama (alamat sebelumnya) diganti alamat baru, variabel yang ditunjuk sebelumnya tidak berubah apa pun.`;
          steps.push(step);
          return;
        }
        if (plusM) {
          const baseRef = ptrRefOfName(plusM[1], env) || { base: plusM[1], idx: 0 };
          const off = baseRef.idx + Number(plusM[2]);
          env[name] = `&${baseRef.base}[${off}]`;
          const elemVal = Array.isArray(env[baseRef.base]) ? env[baseRef.base][off] : undefined;
          step.chips = [`${name} → ${baseRef.base}[${off}]${elemVal !== undefined ? ` = ${fmtAnimVal(elemVal)}` : ''}`];
          step.caption = `${name} = ${plusM[1]} + ${plusM[2]} menggeser ${name} sejauh ${plusM[2]} elemen dari posisi ${plusM[1]} sekarang, jadi sekarang menunjuk ${baseRef.base}[${off}]${elemVal !== undefined ? ` yang isinya ${fmtAnimVal(elemVal)}` : ''} — lompatan dihitung per elemen, bukan per byte.`;
          steps.push(step);
          return;
        }
        if (idM && isPtrValue(env[idM[1]])) {
          env[name] = env[idM[1]];
          step.chips = [`${name} → ${env[name].slice(1)}`];
          step.caption = `${name} = ${idM[1]} menyalin isi ${idM[1]}, jadi sekarang ${name} menunjuk alamat yang sama persis dengan ${idM[1]}: ${env[name].slice(1)}.`;
          steps.push(step);
          return;
        }
      }
    }

    // declaration(s) or plain assignment(s)
    const declM = code.match(/^(int|float|double|char|long|short|unsigned|bool)\s+(.+)$/);
    const bodyText = declM ? declM[2] : code;
    const parts = splitTopLevel(bodyText.replace(/;$/, ''), ',');
    let handled = false;
    const allChips = [];
    const allBits = [];
    parts.forEach((part) => {
      if (declM && !part.includes('=') && /^[A-Za-z_]\w*(?:\[[^\]]*\])?\s*$/.test(part)) {
        const nm = part.match(/^[A-Za-z_]\w*/);
        if (nm) {
          handled = true;
          allChips.push(`${nm[0]} disiapkan (belum terisi)`);
          allBits.push(`${nm[0]} disiapkan sebagai ${declM[1]} tanpa nilai awal — lokasinya sudah dicadangkan, tetapi isinya baru terisi nanti saat ada assignment atau scanf`);
          return;
        }
      }
      const applied = applyAnimAssignment(part, env, Boolean(declM));
      if (applied) {
        handled = true;
        allChips.push(...applied.chips);
        allBits.push(...applied.bits);
      }
    });
    if (handled) {
      const typeMean = {
        int: 'bilangan bulat tanpa pecahan (utuh, boleh negatif), ditulis dengan %d di printf',
        float: 'bilangan desimal presisi tunggal, ditulis dengan %f di printf',
        double: 'bilangan desimal presisi ganda, ditulis dengan %lf di scanf dan %f di printf',
        char: 'tepat satu karakter, ditulis di antara petik tunggal seperti \'A\', dan ditampilkan dengan %c',
        long: 'bilangan bulat dengan rentang lebih besar dari int',
        short: 'bilangan bulat dengan rentang lebih kecil dari int',
        unsigned: 'bilangan bulat yang selalu tidak negatif',
        bool: 'nilai benar/salah (_Bool di C)',
      };
      step.chips = allChips;
      step.caption = declM
        ? `Deklarasi ${declM[1]} (${typeMean[declM[1]] || declM[1]}): ${allBits.join('; ')}. Nama variabel adalah label untuk satu lokasi memori yang dicadangkan dengan ukuran sesuai tipenya, dan nama itu baru boleh dipakai pada baris setelah deklarasi ini.`
        : `Assignment menulis nilai baru ke variabel yang sudah ada: ${allBits.join('; ')}. Variabel tidak pindah tempat dan tidak berubah tipe — hanya isi di lokasi memorinya yang diganti, sehingga nilai sebelumnya tidak bisa dipanggil lagi.`;
      const nums = allChips.map((c) => {
        const mm = c.match(/=\s*(-?\d+(?:\.\d+)?)/);
        return mm ? Number(mm[1]) : null;
      }).filter((v) => v !== null);
      if (nums.length >= 2 && parts.length >= 2) step.values = nums;
      steps.push(step);
      return;
    }

    // function definition / prototype (non-main)
    m = code.match(/^(?:[A-Za-z_][\w\s\*]*?)\b([A-Za-z_]\w*)\s*\(([^)]*)\)\s*(\{|;)?\s*$/);
    if (m && !/^(if|for|while|switch|return)$/.test(m[1])) {
      const isMain = m[1] === 'main';
      if (m[3] === '{') {
        const fnParams = String(m[2] || '').split(',').map((s) => { const mm = s.trim().match(/([A-Za-z_]\w*)\s*(?:\[[^\]]*\])?$/); return mm ? mm[1] : null; }).filter(Boolean);
        let fnRet = null;
        for (let j = idx + 1; j < (ls.code || []).length; j++) {
          const fl = String(ls.code[j]).trim();
          if (fl.startsWith('return')) { fnRet = fl.replace(/^return\s*/, '').replace(/;$/, ''); break; }
          if (fl === '}' || fl === '};') break;
        }
        if (fnRet) env[`__fn_${m[1]}`] = { params: fnParams, ret: fnRet };
      }
      step.caption = isMain
        ? 'int main() { ... } adalah titik masuk program: sistem operasi menjalankan program selalu mulai dari sini, tidak peduli fungsi lain ditulis sebelum atau sesudahnya. Hanya kode di dalam kurung kurawal pertama inilah yang dijalankan pertama kali, baris demi baris dari atas ke bawah, dan program selesai saat eksekusi keluar dari blok main ini (biasanya lewat return 0;).'
        : `${m[3] === ';' ? 'Prototipe' : 'Definisi'} fungsi ${m[1]}(${m[2].trim()}) — ${m[3] === ';' ? 'memberitahu compiler nama fungsi, tipe nilai balikannya, dan parameter yang diterimanya, boleh sebelum fungsinya ditulis (didefinisikan) di bawah. Dengan prototipe di atas, fungsi ini sudah boleh dipanggil dari main() meskipun badannya ada jauh di bawah.' : 'badannya berisi langkah-langkah yang dijalankan setiap kali fungsi ini dipanggil dari tempat lain. Tipe di depan nama fungsi adalah tipe nilai yang dikembalikan return di dalam badannya, dan daftar di dalam kurung adalah parameter: nama variabel lokal yang menampung argumen saat fungsi dipanggil.'}`;
      step.chips = [`${m[1]}(${m[2].trim()})`];
      steps.push(step);
      return;
    }

    // standalone function call
    m = code.match(/^([A-Za-z_]\w*)\s*\(([\s\S]*)\)\s*;$/);
    if (m) {
      const callArgs = m[2].trim() ? splitTopLevel(m[2], ',').map((a) => a.trim()) : [];
      const argVals = callArgs.map((a) => { const v = evalAnimExpr(a, env); return v !== null ? `${a} = ${fmtAnimVal(v)}` : a; });
      step.caption = `Memanggil ${m[1]}(${m[2].trim()}): pertama-tama argumen dihitung${argVals.length ? ` (${argVals.join('; ')})` : ' (tidak ada argumen)'} dan nilainya disalin ke parameter fungsi ${m[1]}. Lalu kontrol program pindah ke baris pertama badan fungsi ${m[1]}, menjalankan isinya sampai ada return di dalam sana, dan kembali lagi tepat ke baris setelah panggilan ini untuk melanjutkan program.`;
      step.chips = animChipsFromCode(code, env);
      if (!step.chips.length) step.chips = [`${m[1]}(...)`];
      steps.push(step);
      return;
    }

    step.caption = `Baris ini dijalankan apa adanya: ${code}. ${animChipsFromCode(code, env).length ? `Variabel yang terlibat sekarang: ${animChipsFromCode(code, env).join('; ')}.` : ''}`;
    step.chips = animChipsFromCode(code, env);
    steps.push(step);
  });
  return steps;
}

function buildNoCodeSteps(pointText) {
  const sentences = String(pointText || '').split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean);
  const chunks = sentences.length ? sentences : [String(pointText || '')];
  const stop = new Set(['yang', 'dan', 'untuk', 'dari', 'dengan', 'adalah', 'ini', 'itu', 'bila', 'hanya', 'baru', 'satu', 'akan', 'bisa', 'pada', 'dalam', 'atau', 'juga', 'tidak', 'ada', 'oleh', 'saat', 'setiap', 'sebuah', 'karena', 'tetapi', 'namun', 'seperti', 'antara', 'tanpa', 'sebelum', 'sesudah', 'ketika', 'sehingga', 'sebuah', 'adalah', 'merupakan', 'digunakan', 'memiliki']);
  const keywordChips = (text) => {
    const picked = [];
    const push = (t) => {
      const v = String(t || '').trim();
      if (v && v.length > 1 && !picked.some((x) => x.toLowerCase() === v.toLowerCase())) picked.push(v);
    };
    (String(text || '').match(/\([^)]{3,40}\)|`[^`]+`|"[^"]+"|'[^']{2,}'/g) || []).forEach((t) => push(t.replace(/^\(|\)$/g, '').trim()));
    (String(text || '').match(/[A-Za-z][A-Za-z-]*/g) || []).forEach((w) => {
      if (w.length >= 5 && !stop.has(w.toLowerCase())) push(w);
    });
    (String(text || '').match(/[A-Za-z][A-Za-z-]*/g) || []).forEach((w) => {
      if (w.length >= 4 && !stop.has(w.toLowerCase())) push(w);
    });
    return picked.slice(0, 6);
  };
  if (chunks.length === 1) {
    return [{
      codeIdx: -1,
      line: '',
      caption: chunks[0],
      values: [],
      chips: keywordChips(chunks[0]),
    }];
  }
  return chunks.map((chunk, i) => ({
    codeIdx: -1,
    line: i === 0 ? '' : chunks[i - 1].slice(0, 80),
    caption: i === 0 ? chunk : `Lanjut: ${chunk}`,
    values: [],
    chips: keywordChips(chunk),
  }));
}

function animStemToken(tok) {
  let t = String(tok || '').toLowerCase();
  t = t.replace(/^(meng|meny|men|me|di|ber|ter|se|pe)/, '');
  t = t.replace(/(kan|an|nya)$/, '');
  return t.length >= 3 ? t : String(tok || '').toLowerCase();
}

function animPointTokens(text) {
  const lower = String(text || '').toLowerCase();
  const words = lower.match(/[a-z_][a-z0-9_]*/g) || [];
  const nums = lower.match(/\d+(?:\.\d+)?/g) || [];
  const syms = lower.match(/==|<=|>=|!=|&&|\|\||\+\+|--|<<|>>/g) || [];
  const stop = new Set(['yang', 'dan', 'untuk', 'dari', 'dengan', 'adalah', 'ini', 'itu', 'bila', 'hanya', 'baru', 'satu', 'akan', 'bisa', 'pada', 'dalam', 'atau', 'juga', 'tidak', 'ada', 'oleh', 'saat', 'tiap', 'setiap', 'sebuah', 'baris', 'kode']);
  const set = new Set();
  words.forEach((w) => { if (w.length >= 3 && !stop.has(w)) set.add(w); });
  nums.forEach((x) => set.add(x));
  syms.forEach((x) => set.add(x));
  return [...set];
}

function animTokenMatch(a, b) {
  const x = String(a).toLowerCase();
  const y = String(b).toLowerCase();
  if (x === y) return 1;
  if (animStemToken(x) === animStemToken(y) && animStemToken(x).length >= 3) return 0.8;
  let suffix = 0;
  while (suffix < Math.min(x.length, y.length) && x[x.length - 1 - suffix] === y[y.length - 1 - suffix]) suffix++;
  if (suffix >= 4) return 0.7;
  return 0;
}

function animStepTokens(step) {
  const lineToks = new Set([...animPointTokens(step.line || ''), ...(String(step.line || '').match(/==|<=|>=|!=|&&|\|\||\+\+|--/g) || [])]);
  let capText = step.caption || '';
  if (/printf\s*\(/.test(step.line || '')) {
    const qm = capText.match(/"([^"]*)"/);
    capText = qm ? qm[1] : '';
  } else {
    capText = capText.split('.')[0];
  }
  const capToks = new Set(animPointTokens(capText));
  const chipToks = new Set(animPointTokens((step.chips || []).join(' ')));
  return { lineToks, capToks, chipToks };
}

function animPointStepScore(pointToks, stepToks) {
  let score = 0;
  pointToks.forEach((pt) => {
    let best = 0;
    stepToks.lineToks.forEach((st) => { best = Math.max(best, animTokenMatch(pt, st) * 3); });
    stepToks.chipToks.forEach((st) => { best = Math.max(best, animTokenMatch(pt, st) * 2); });
    stepToks.capToks.forEach((st) => { best = Math.max(best, animTokenMatch(pt, st)); });
    score += best;
  });
  return score;
}

function buildAnimSteps(ls, pointText, pointIdx) {
  const all = buildLessonSteps(ls);
  if (!all.length) return buildNoCodeSteps(pointText);
  const points = (ls.points || []).length ? ls.points : [pointText];
  const totalPoints = Math.max(1, points.length);
  const n = all.length;
  const stepToks = all.map(animStepTokens);
  const anchors = [];
  let prevAnchor = 0;
  points.forEach((pText, pi) => {
    const pt = animPointTokens(pText);
    const expected = Math.floor((pi * n) / totalPoints);
    let bestIdx = Math.min(n - 1, Math.max(prevAnchor, expected));
    let bestScore = -Infinity;
    for (let si = prevAnchor; si < n; si++) {
      const sc = animPointStepScore(pt, stepToks[si]) - Math.abs(si - expected) * 0.15;
      if (sc > bestScore) { bestScore = sc; bestIdx = si; }
    }
    anchors.push(bestIdx);
    prevAnchor = bestIdx;
  });
  let segment;
  if (totalPoints > n) {
    segment = [all[Math.min(n - 1, Math.max(0, anchors[pointIdx] ?? 0))]];
  } else {
    const anchor = Math.min(n - 1, Math.max(0, anchors[pointIdx] ?? 0));
    let end = n;
    for (let pi = pointIdx + 1; pi < totalPoints; pi++) {
      if (anchors[pi] > anchor) { end = anchors[pi]; break; }
    }
    segment = all.slice(anchor, end);
    if (!segment.length) segment = [all[anchor]];
  }
  return segment.map((s, k) => ({
    ...s,
    caption: k === 0
      ? (segment.length > 1
          ? `${pointText} Animasi ini memainkan persis baris-baris kode yang membahas poin di atas, satu langkah setiap kali tombol Putar berjalan. Langkah pertama adalah baris ini: ${s.caption}`
          : `${pointText} Poin ini dibahas dalam satu baris kode berikut ini: ${s.caption}`)
      : s.caption,
  }));
}

function renderAnimStep() {
  const a = animState;
  if (!a) return;
  const step = a.steps[a.step];
  a.captionEl.textContent = step.caption;
  if (a.lineEl) {
    a.lineEl.textContent = step.line || '';
    a.lineEl.hidden = !step.line;
  }

  if (step.values && step.values.length) {
    const max = Math.max(...step.values.map((v) => Math.abs(v)), 1);
    a.stageEl.innerHTML = step.values.map((v, i) => {
      const h = Math.max(16, Math.round((Math.abs(v) / max) * 100));
      const cls = i === step.values.length - 1 ? 'anim-bar new' : 'anim-bar';
      return `<div class="anim-bar-wrap"><div class="${cls}" style="height:${h}%"></div><span>${v}</span></div>`;
    }).join('');
  } else {
    const chips = step.chips && step.chips.length ? step.chips : (step.tokens || []);
    a.stageEl.innerHTML = chips.length
      ? chips.map((t, i) => `<span class="anim-chip${i === chips.length - 1 ? ' new' : ''}">${escapeHtml(t)}</span>`).join('')
      : '<span class="anim-chip new">(langkah kode)</span>';
  }

  a.countEl.textContent = `${a.step + 1} / ${a.steps.length}`;
  a.fillEl.style.width = `${Math.round(((a.step + 1) / a.steps.length) * 100)}%`;
  a.playBtn.textContent = a.playing ? '⏸ Jeda' : (a.step >= a.steps.length - 1 && a.step > 0 ? '↺ Ulangi' : '▶ Putar');

  Array.from(els.lessonCode.children).forEach((el, i) => {
    el.classList.toggle('active', i === step.codeIdx);
  });
}

function stopAnimTimer() {
  if (animState && animState.timer) {
    clearInterval(animState.timer);
    animState.timer = null;
  }
  if (animState) animState.playing = false;
}

function playAnim() {
  const a = animState;
  if (!a) return;
  if (a.step >= a.steps.length - 1) a.step = 0;
  stopAnimTimer();
  a.playing = true;
  renderAnimStep();
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  a.timer = setInterval(() => {
    if (!animState || animState !== a) return;
    if (a.step < a.steps.length - 1) {
      a.step++;
      renderAnimStep();
    } else {
      stopAnimTimer();
      renderAnimStep();
    }
  }, reduced ? 1800 : 1100);
}

function closeAnim() {
  if (!animState) return;
  const a = animState;
  stopAnimTimer();
  a.panel.hidden = true;
  a.li.classList.remove('point-active');
  a.btn.textContent = '▶ Animasi';
  a.btn.setAttribute('aria-expanded', 'false');
  Array.from(els.lessonCode.children).forEach((el) => el.classList.remove('active'));
  animState = null;
}

function togglePointAnim(pointIdx, pointText, li, btn, panel, ls) {
  if (animState && animState.panel === panel) {
    closeAnim();
    return;
  }
  closeAnim();

  panel.innerHTML = `
    <div class="anim-stage"></div>
    <p class="anim-line mono" aria-hidden="true"></p>
    <p class="anim-caption" aria-live="polite"></p>
    <div class="anim-controls">
      <button type="button" class="btn btn-secondary anim-play">▶ Putar</button>
      <button type="button" class="btn btn-secondary anim-replay">↺ Awal</button>
      <button type="button" class="btn btn-secondary anim-close">Tutup</button>
      <div class="anim-progress"><span class="anim-fill"></span></div>
      <span class="anim-count mono"></span>
    </div>`;
  panel.hidden = false;
  li.classList.add('point-active');
  btn.textContent = '■ Tutup';
  btn.setAttribute('aria-expanded', 'true');

  animState = {
    li, btn, panel, ls,
    steps: buildAnimSteps(ls, pointText, pointIdx),
    step: 0, playing: false, timer: null,
    stageEl: panel.querySelector('.anim-stage'),
    lineEl: panel.querySelector('.anim-line'),
    captionEl: panel.querySelector('.anim-caption'),
    countEl: panel.querySelector('.anim-count'),
    fillEl: panel.querySelector('.anim-fill'),
    playBtn: panel.querySelector('.anim-play')
  };
  panel.querySelector('.anim-play').addEventListener('click', () => {
    if (animState.playing) { stopAnimTimer(); renderAnimStep(); }
    else playAnim();
  });
  panel.querySelector('.anim-replay').addEventListener('click', () => {
    animState.step = 0;
    playAnim();
  });
  panel.querySelector('.anim-close').addEventListener('click', closeAnim);

  playAnim();
}

let currentDriveFile = null;

function openDrivePreview(event) {
  if (event) event.preventDefault();
  if (!currentDriveFile || !els.previewOverlay) return;
  els.previewTitle.textContent = currentDriveFile.name;
  els.previewOpen.href = `https://drive.google.com/file/d/${currentDriveFile.id}/view?usp=sharing`;
  if (els.previewFrame) {
    els.previewFrame.title = `Pratinjau ${currentDriveFile.name}`;
    if (els.previewLoading) els.previewLoading.hidden = false;
    els.previewFrame.onload = () => {
      if (els.previewLoading) els.previewLoading.hidden = true;
    };
    els.previewFrame.src = `https://drive.google.com/file/d/${currentDriveFile.id}/preview`;
  }
  els.previewOverlay.hidden = false;
  if (document.body && document.body.classList) document.body.classList.add('preview-open');
  if (els.previewClose && typeof els.previewClose.focus === 'function') els.previewClose.focus();
}

function closeDrivePreview() {
  if (!els.previewOverlay || els.previewOverlay.hidden) return;
  els.previewOverlay.hidden = true;
  if (els.previewFrame) {
    if (typeof els.previewFrame.removeAttribute === 'function') els.previewFrame.removeAttribute('src');
    else els.previewFrame.src = 'about:blank';
  }
  if (document.body && document.body.classList) document.body.classList.remove('preview-open');
  if (els.lessonPreviewBtn && typeof els.lessonPreviewBtn.focus === 'function') els.lessonPreviewBtn.focus();
}

function subjectTopicCount(s) {
  return s.menu.reduce((n, g) => n + g.items.length, 0);
}

function openAlgoTopic(id) {
  if (currentSubject !== 'pap') setSubject('pap');
  showTopic(id);
}

const HOME_RAIL_SHORT = {
  pap: 'PAP',
  analisis: 'Analisis',
  bahasa: 'B. Indonesia',
  imk: 'IMK',
  kewarganegaraan: 'Kewarganegaraan',
  matdis: 'Matdis',
  pancasila: 'Pancasila'
};

function syncHomeRail() {
  document.querySelectorAll('[data-home-subject]').forEach((b) => {
    b.classList.toggle('active', b.dataset.homeSubject === currentSubject);
  });
}

function renderHome() {
  if (!els.homeSubjects) return;
  const rail = document.getElementById('home-rail-subjects');
  if (rail) {
    rail.innerHTML = '';
    SUBJECTS.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.homeSubject = s.id;
      btn.textContent = HOME_RAIL_SHORT[s.id] || s.label;
      btn.addEventListener('click', () => setSubject(s.id));
      rail.appendChild(btn);
    });
    syncHomeRail();
  }
  els.homeSubjects.innerHTML = '';
  SUBJECTS.forEach((s, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'home-subject-row';
    const num = document.createElement('span');
    num.className = 'home-subject-num';
    num.textContent = String(i + 1).padStart(2, '0');
    const name = document.createElement('span');
    name.className = 'home-subject-name';
    name.textContent = s.label;
    const count = document.createElement('span');
    count.className = 'home-subject-count';
    count.textContent = `${subjectTopicCount(s)} topik`;
    const arrow = document.createElement('span');
    arrow.className = 'home-subject-arrow';
    arrow.textContent = '→';
    arrow.setAttribute('aria-hidden', 'true');
    btn.appendChild(num);
    btn.appendChild(name);
    btn.appendChild(count);
    btn.appendChild(arrow);
    btn.addEventListener('click', () => setSubject(s.id));
    els.homeSubjects.appendChild(btn);
  });

  const pap = SUBJECTS.find((s) => s.id === 'pap');
  const algos = pap.menu.flatMap((g) => g.items).filter((it) => it.algo);
  if (els.homeAlgos) {
    els.homeAlgos.innerHTML = '';
    algos.forEach((it) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'home-algo-chip';
      chip.textContent = it.label;
      chip.addEventListener('click', () => openAlgoTopic(it.id));
      els.homeAlgos.appendChild(chip);
    });
  }
  const totalTopics = SUBJECTS.reduce((n, s) => n + subjectTopicCount(s), 0);
  if (els.homeStatSubjects) els.homeStatSubjects.textContent = String(SUBJECTS.length);
  if (els.homeStatTopics) els.homeStatTopics.textContent = String(totalTopics);
  if (els.homeStatAlgos) els.homeStatAlgos.textContent = String(algos.length);
}

function showHome() {
  closeDrivePreview();
  pause();
  closeAnim();
  if (els.homeView) els.homeView.hidden = false;
  if (els.playerIntro) els.playerIntro.hidden = true;
  if (els.playerWorkspace) els.playerWorkspace.hidden = true;
  if (els.lessonView) els.lessonView.hidden = true;
  if (els.navHome) els.navHome.classList.add('active');
  els.sideMenu.querySelectorAll('.menu-item').forEach((btn) => btn.classList.remove('active'));
  document.title = 'GitIo — Beranda';
  window.scrollTo(0, 0);
}

function showTopic(id) {
  closeDrivePreview();
  closeAnim();
  closeSidebarOnMobile();
  const flat = flatMenu();
  const item = flat.find((it) => it.id === id);
  if (!item) return;
  if (els.homeView) els.homeView.hidden = true;
  if (els.navHome) els.navHome.classList.remove('active');
  currentTopic = id;
  els.sideMenu.querySelectorAll('.menu-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.topic === id);
  });

  if (item.algo) {
    els.lessonView.hidden = true;
    els.playerIntro.hidden = false;
    els.playerWorkspace.hidden = false;
    if (state.algo !== item.algo) switchModule(item.algo);
    window.scrollTo(0, 0);
    return;
  }

  const ls = LESSONS[id];
  if (!ls) return;
  els.playerIntro.hidden = true;
  els.playerWorkspace.hidden = true;
  els.lessonView.hidden = false;

  els.lessonTag.textContent = `${currentSubjectObj().label} • ${item.group}`;
  els.lessonTitle.textContent = ls.title;
  els.lessonLead.textContent = ls.lead;
  els.lessonPoints.innerHTML = '';
  const showAnim = currentSubjectObj().id === 'pap' && !ls.drive;
  ls.points.forEach((p, idx) => {
    const li = document.createElement('li');
    li.className = 'point-item';
    const textEl = document.createElement('span');
    textEl.className = 'point-text';
    textEl.textContent = p;
    li.appendChild(textEl);
    if (showAnim) {
      const panel = document.createElement('div');
      panel.className = 'point-anim';
      panel.hidden = true;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-secondary point-anim-btn';
      btn.textContent = '▶ Animasi';
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', () => togglePointAnim(idx, p, li, btn, panel, ls));
      li.appendChild(btn);
      li.appendChild(panel);
    }
    els.lessonPoints.appendChild(li);
  });
  if (ls.drive) {
    currentDriveFile = ls.drive;
    els.lessonCodeCard.hidden = true;
    els.lessonSourceCard.hidden = false;
    els.lessonSourceName.textContent = ls.drive.name;
    els.lessonSourceLink.href = `https://drive.google.com/file/d/${ls.drive.id}/view?usp=sharing`;
  } else {
    currentDriveFile = null;
    els.lessonCodeCard.hidden = false;
    els.lessonSourceCard.hidden = true;
    els.lessonCode.innerHTML = ls.code
      .map((text, idx) => `<div class="code-line"><span class="line-num">${idx + 1}</span><span class="line-text">${highlightLine(text, 'c')}</span></div>`)
      .join('');
  }
  if (ls.note) {
    els.lessonNote.hidden = false;
    els.lessonNote.textContent = ls.note;
  } else {
    els.lessonNote.hidden = true;
  }

  const idx = flat.findIndex((it) => it.id === id);
  const prev = flat[idx - 1];
  const next = flat[idx + 1];
  els.lessonPrev.disabled = !prev;
  els.lessonNext.disabled = !next;
  els.lessonPrev.textContent = prev ? `← ${prev.label}` : '← Sebelumnya';
  els.lessonNext.textContent = next ? `${next.label} →` : 'Berikutnya →';
  document.title = `Perancangan Algoritma & Pemrograman — ${ls.title}`;
  window.scrollTo(0, 0);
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
  const lg = m.legend || {};
  if (els.legendDefault) els.legendDefault.textContent = lg.def || 'Belum urut';
  if (els.legendCompare) els.legendCompare.textContent = lg.comp || 'Bandingkan';
  if (els.legendSwap) els.legendSwap.textContent = lg.swap || 'Tukar';
  if (els.legendSorted) els.legendSorted.textContent = lg.sorted || 'Terurut';
  els.navPills.forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.algo === algo);
  });
  state.codeLang = null;
  state.codeAlgo = null;
  document.title = `Perancangan Algoritma & Pemrograman — ${m.title}`;
}

function switchModule(algo) {
  if (!MODULES[algo]) return;
  let arr = state.frames.length ? [...state.frames[0].array] : [...DEFAULT_ARRAY];
  if (algo === 'binary') arr = [...arr].sort((a, b) => a - b);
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

els.lessonPrev.addEventListener('click', () => {
  const flat = flatMenu();
  const idx = flat.findIndex((it) => it.id === currentTopic);
  if (idx > 0) showTopic(flat[idx - 1].id);
});
els.lessonNext.addEventListener('click', () => {
  const flat = flatMenu();
  const idx = flat.findIndex((it) => it.id === currentTopic);
  if (idx >= 0 && idx < flat.length - 1) showTopic(flat[idx + 1].id);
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
  if (e.key === 'Escape') {
    closeDrivePreview();
    return;
  }
  if (document.activeElement === els.customArray) return;
  if (els.homeView && !els.homeView.hidden) return;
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

if (els.themeSelect) {
  els.themeSelect.addEventListener('change', (e) => applyTheme(e.target.value));
}
function setSidebar(open, persist = true) {
  if (document.documentElement) document.documentElement.dataset.sidebar = open ? 'open' : 'closed';
  if (els.sidebarToggle) {
    els.sidebarToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    els.sidebarToggle.setAttribute('aria-label', open ? 'Tutup sidebar' : 'Buka sidebar');
  }
  const mnavMenu = document.getElementById('mnav-menu');
  if (mnavMenu) {
    mnavMenu.setAttribute('aria-expanded', open ? 'true' : 'false');
    mnavMenu.setAttribute('aria-label', open ? 'Tutup menu materi' : 'Buka menu materi');
    mnavMenu.classList.toggle('active', open);
  }
  if (!persist) return;
  try {
    localStorage.setItem('pap-sidebar', open ? 'open' : 'closed');
  } catch (e) { /* penyimpanan tidak tersedia */ }
}
function toggleSidebar() {
  const closed = document.documentElement && document.documentElement.dataset.sidebar === 'closed';
  setSidebar(closed);
}
function closeSidebarOnMobile() {
  if (window.innerWidth <= 900) setSidebar(false, false);
}
if (els.sidebarToggle) {
  els.sidebarToggle.addEventListener('click', toggleSidebar);
  const startOpen = !(document.documentElement && document.documentElement.dataset.sidebar === 'closed');
  setSidebar(window.innerWidth <= 900 ? false : startOpen, window.innerWidth > 900);
}
const sidebarBackdrop = document.getElementById('sidebar-backdrop');
if (sidebarBackdrop) sidebarBackdrop.addEventListener('click', () => setSidebar(false, false));
const sidebarCloseBtn = document.getElementById('sidebar-close');
if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', () => setSidebar(false, false));
const mnavHome = document.getElementById('mnav-home');
if (mnavHome) mnavHome.addEventListener('click', () => { closeSidebarOnMobile(); showHome(); });
const mnavMenuBtn = document.getElementById('mnav-menu');
if (mnavMenuBtn) mnavMenuBtn.addEventListener('click', toggleSidebar);
const mnavAlgo = document.getElementById('mnav-algo');
if (mnavAlgo) mnavAlgo.addEventListener('click', () => { closeSidebarOnMobile(); openAlgoTopic('bubble'); });
if (els.navHome) els.navHome.addEventListener('click', showHome);
const homeCtaStart = document.getElementById('home-cta-start');
if (homeCtaStart) {
  homeCtaStart.addEventListener('click', () => {
    const first = flatMenu()[0];
    if (first) showTopic(first.id);
  });
}
const homeCtaAlgo = document.getElementById('home-cta-algo');
if (homeCtaAlgo) homeCtaAlgo.addEventListener('click', () => openAlgoTopic('bubble'));
document.querySelectorAll('[data-home-theme]').forEach((b) => {
  b.addEventListener('click', () => applyTheme(b.dataset.homeTheme));
});
if (els.lessonPreviewBtn) els.lessonPreviewBtn.addEventListener('click', openDrivePreview);
if (els.previewClose) els.previewClose.addEventListener('click', closeDrivePreview);
if (els.previewOverlay) {
  els.previewOverlay.addEventListener('click', (e) => {
    if (e.target === els.previewOverlay) closeDrivePreview();
  });
}

// Initialize
applyTheme(document.documentElement && document.documentElement.dataset.theme ? document.documentElement.dataset.theme : 'default');
renderSubjects();
renderMenu();
renderHome();
setModule('bubble');
loadArray(DEFAULT_ARRAY);
showHome();
