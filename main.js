const fs = require("fs");

// convert base → BigInt
function baseToBigInt(value, base) {
  const digits = "0123456789abcdefghijklmnopqrstuvwxyz";
  let result = 0n;

  for (let char of value.toLowerCase()) {
    result = result * BigInt(base) + BigInt(digits.indexOf(char));
  }

  return result;
}

// Lagrange interpolation
function lagrange(xs, ys, k) {
  let secret = 0n;

  for (let i = 0; i < k; i++) {
    let num = 1n;
    let den = 1n;

    for (let j = 0; j < k; j++) {
      if (i !== j) {
        num *= -xs[j];
        den *= xs[i] - xs[j];
      }
    }

    secret += ys[i] * num / den;
  }

  return secret;
}

// function to solve any test case
function solve(filename) {
  const raw = fs.readFileSync(filename);
  const data = JSON.parse(raw);

  const k = data.keys.k;

  let xs = [];
  let ys = [];
  let count = 0;

  for (let key in data) {
    if (key === "keys") continue;
    if (count >= k) break;

    xs.push(BigInt(parseInt(key)));
    ys.push(baseToBigInt(data[key].value, parseInt(data[key].base)));

    count++;
  }

  return lagrange(xs, ys, k);
}

// RUN BOTH TEST CASES
const answer1 = solve("test1.json");
const answer2 = solve("test2.json");

console.log("Test Case 1 Secret S =", answer1.toString());
console.log("Test Case 2 Secret S =", answer2.toString());