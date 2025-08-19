const display = document.getElementById("display");

function appendDisplay(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculateDisplay() {
  display.value = eval(display.value); // it is built in method in js to do simple calculations
}
