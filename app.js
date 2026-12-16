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
  lessonNext: document.getElementById('lesson-next')
};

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

const FLAT_MENU = MENU.flatMap((g) => g.items.map((it) => ({ ...it, group: g.group })));
let currentTopic = 'bubble';

function renderMenu() {
  els.sideMenu.innerHTML = '';
  MENU.forEach((group) => {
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

function buildAnimSteps(ls, pointText, pointIdx) {
  const skipWords = new Set(['int', 'char', 'float', 'double', 'void', 'bool', 'if', 'else', 'for', 'while', 'do', 'return', 'break', 'continue', 'switch', 'case', 'default', 'sizeof', 'printf', 'scanf', 'include', 'main', 'true', 'false']);
  const steps = [];
  ls.code.forEach((line, idx) => {
    const t = line.trim();
    if (!t || t === '{' || t === '}') return;
    steps.push({ codeIdx: idx, line: t });
  });
  if (!steps.length) return [{ codeIdx: 0, caption: pointText, values: [], tokens: [] }];
  const start = Math.min(pointIdx, steps.length - 1);
  return steps.slice(start).map((s, k) => {
    const codeOnly = s.line.split('//')[0].replace(/"[^"]*"/g, '""');
    const values = (codeOnly.match(/-?\d+(?:\.\d+)?/g) || []).slice(0, 8).map(Number);
    const tokens = [...new Set(codeOnly.match(/[A-Za-z_]\w*/g) || [])].filter((w) => !skipWords.has(w)).slice(0, 6);
    return { codeIdx: s.codeIdx, caption: k === 0 ? pointText : `Kode: ${s.line}`, values, tokens };
  });
}

function renderAnimStep() {
  const a = animState;
  if (!a) return;
  const step = a.steps[a.step];
  a.captionEl.textContent = step.caption;

  if (step.values.length) {
    const max = Math.max(...step.values.map((v) => Math.abs(v)), 1);
    a.stageEl.innerHTML = step.values.map((v, i) => {
      const h = Math.max(16, Math.round((Math.abs(v) / max) * 100));
      const cls = i === step.values.length - 1 ? 'anim-bar new' : 'anim-bar';
      return `<div class="anim-bar-wrap"><div class="${cls}" style="height:${h}%"></div><span>${v}</span></div>`;
    }).join('');
  } else {
    a.stageEl.innerHTML = step.tokens.length
      ? step.tokens.map((t, i) => `<span class="anim-chip${i === step.tokens.length - 1 ? ' new' : ''}">${escapeHtml(t)}</span>`).join('')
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

function showTopic(id) {
  closeAnim();
  const item = FLAT_MENU.find((it) => it.id === id);
  if (!item) return;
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

  els.lessonTag.textContent = item.group;
  els.lessonTitle.textContent = ls.title;
  els.lessonLead.textContent = ls.lead;
  els.lessonPoints.innerHTML = '';
  ls.points.forEach((p, idx) => {
    const li = document.createElement('li');
    li.className = 'point-item';
    const textEl = document.createElement('span');
    textEl.className = 'point-text';
    textEl.textContent = p;
    const panel = document.createElement('div');
    panel.className = 'point-anim';
    panel.hidden = true;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary point-anim-btn';
    btn.textContent = '▶ Animasi';
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => togglePointAnim(idx, p, li, btn, panel, ls));
    li.appendChild(textEl);
    li.appendChild(btn);
    li.appendChild(panel);
    els.lessonPoints.appendChild(li);
  });
  els.lessonCode.innerHTML = ls.code
    .map((text, idx) => `<div class="code-line"><span class="line-num">${idx + 1}</span><span class="line-text">${highlightLine(text, 'c')}</span></div>`)
    .join('');
  if (ls.note) {
    els.lessonNote.hidden = false;
    els.lessonNote.textContent = ls.note;
  } else {
    els.lessonNote.hidden = true;
  }

  const idx = FLAT_MENU.findIndex((it) => it.id === id);
  const prev = FLAT_MENU[idx - 1];
  const next = FLAT_MENU[idx + 1];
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
  const idx = FLAT_MENU.findIndex((it) => it.id === currentTopic);
  if (idx > 0) showTopic(FLAT_MENU[idx - 1].id);
});
els.lessonNext.addEventListener('click', () => {
  const idx = FLAT_MENU.findIndex((it) => it.id === currentTopic);
  if (idx >= 0 && idx < FLAT_MENU.length - 1) showTopic(FLAT_MENU[idx + 1].id);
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
renderMenu();
setModule('bubble');
loadArray(DEFAULT_ARRAY);
showTopic('bubble');
