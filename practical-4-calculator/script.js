const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result");
const opButtons = document.querySelectorAll(".buttons button");
const clearButton = document.getElementById("clear-btn");

const operations = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => (b === 0 ? null : a / b)
};

function calculate(operation) {
  const raw1 = num1Input.value.trim();
  const raw2 = num2Input.value.trim();

  if (raw1 === "" || raw2 === "") {
    resultBox.textContent = "Please enter both numbers.";
    return;
  }

  const a = Number(raw1);
  const b = Number(raw2);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    resultBox.textContent = "Please enter valid numbers.";
    return;
  }

  const answer = operations[operation](a, b);

  if (answer === null) {
    resultBox.textContent = "Cannot divide by zero.";
    return;
  }

  const formatted = Number.isInteger(answer)
    ? answer
    : Number(answer.toFixed(4));

  resultBox.textContent = "Result: " + formatted;
}

opButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    calculate(btn.dataset.op);
  });
});

clearButton.addEventListener("click", () => {
  num1Input.value = "";
  num2Input.value = "";
  resultBox.textContent = "Result: -";
});
