function mergeSort(array) {
    if (array.length <= 1) {
        return array;
    }

    let mid = Math.floor(array.length / 2);
    let firstHalf = mergeSort(array.slice(0, mid));
    let secondHalf = mergeSort(array.slice(mid));
    return merge(firstHalf, secondHalf);
}

function merge(A, B) {
    let i = 0, j = 0, k = 0;
    let result = [];

    while (i < A.length && j < B.length) {
        result[k++] = (A[i] < B[j]) ? A[i++] : B[j++];
    }

    while (i < A.length) {
       result[k++] = A[i++];
    }

    while (j < B.length) {
       result[k++] = B[j++];
    }

    return result;
}

console.log(`mergeSort([]) -> ${mergeSort([])}`);
console.log(`mergeSort([73]) -> ${mergeSort([73])}`);
console.log(`mergeSort([1, 2, 3, 4, 5]) -> ${mergeSort([1, 2, 3, 4, 5])}`);
console.log(`mergeSort([3, 2, 1, 13, 8, 5, 0, 1]) -> ${mergeSort([3, 2, 1, 13, 8, 5, 0, 1])}`);
console.log(`mergeSort([105, 79, 100, 110]) -> ${mergeSort([105, 79, 100, 110])}`);