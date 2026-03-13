const expressionEl = document.getElementById('expression');
const displayEl = document.getElementById('display');
const displayArea = displayEl.parentElement;

export function updateDisplay(value, expressionStr, preview) {
  displayEl.textContent = value;

  // Show expression and preview on the same line, but styled differently
  expressionEl.innerHTML = '';
  if (expressionStr) {
    const exprSpan = document.createElement('span');
    exprSpan.textContent = expressionStr;
    expressionEl.appendChild(exprSpan);
  }
  if (preview) {
    if (expressionStr) {
      const spacer = document.createTextNode('  ');
      expressionEl.appendChild(spacer);
    }
    const previewSpan = document.createElement('span');
    previewSpan.textContent = preview;
    previewSpan.style.color = '#FFD700';
    expressionEl.appendChild(previewSpan);
  }

  // Auto-shrink font for long numbers
  if (value.length > 9) {
    displayEl.style.fontSize = '1.8em';
  } else if (value.length > 7) {
    displayEl.style.fontSize = '2.2em';
  } else {
    displayEl.style.fontSize = '2.8em';
  }
}

export function flashDisplay() {
  displayArea.classList.remove('flash');
  void displayArea.offsetWidth;
  displayArea.classList.add('flash');
}

export function errorDisplay() {
  displayArea.classList.remove('error');
  void displayArea.offsetWidth;
  displayArea.classList.add('error');
}
