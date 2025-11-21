function fibs(n) {
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    let result = [0, 1];

    for (let i = 3; i <= n; i++) {
        result.push(result.at(-1) + result.at(-2));     
    }

    return result;
}

console.log(`fibs(8) = ${fibs(8)}`);

function fibsRec(n) {
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    let prev = fibsRec(n - 1);
    return prev.concat(prev.at(-1) + prev.at(-2));
}

console.log(`fibsRec(8) = ${fibsRec(8)}`);