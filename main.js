function plus(num1, num2) {
  return num1 + num2;
}

function formatText(a, b) {
  if (a === "test" && b !== "temp") {
    return b;
  }

  return `${b} random text`;
}

let catCount = 0;

// ここから“使う”コード
console.log(plus(3, 5));
console.log(formatText("test", "hello"));
catCount++;
console.log(catCount);

