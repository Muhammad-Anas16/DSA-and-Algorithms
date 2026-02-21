function countPrimeSetBits(left, right) { // DSA Question 1 I solved
    const primes = [2,3,5,7,11,13,17,19]; // possible prime counts
    let total = 0;

    for (let num = left; num <= right; num++) {
        let onesCount = 0;

        // count 1s using for loop and bit manipulation
        for (let n = num; n > 0; n = n >> 1) {
            onesCount += n & 1; // last bit check
        }

        if (primes.includes(onesCount)) {
            total++;
        }
    }

    return total;
}

// Example
console.log(countPrimeSetBits(6, 10)); // Output: 4