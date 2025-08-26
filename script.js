//your JS code here. If required.
const inputs = document.querySelectorAll(".code");

inputs[0].focus();

inputs.forEach((input, idx) => {
  input.addEventListener("input", (e) => {
    const value = e.target.value;
    if (/^[0-9]$/.test(value)) {
      if (idx < inputs.length - 1) {
        inputs[idx + 1].focus();
      }
    } else {
      e.target.value = ""; // allow only digits
    }
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace") {
      if (input.value === "" && idx > 0) {
        inputs[idx - 1].focus();
        inputs[idx - 1].value = ""; // clear previous field
      } else {
        input.value = ""; // clear current field
      }
    }
  });
});
