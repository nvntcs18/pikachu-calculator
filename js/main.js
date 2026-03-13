import { createCalculator } from './calculator.js';
import { playSound } from './sounds.js';
import { updateDisplay, flashDisplay, errorDisplay } from './display.js';

const calc = createCalculator();

function animateButton(btn) {
  btn.classList.remove('animate');
  void btn.offsetWidth;
  btn.classList.add('animate');
}

function refreshDisplay() {
  updateDisplay(calc.getDisplay(), calc.getExpression(), calc.getPreview());
}

document.querySelector('.buttons').addEventListener('click', (e) => {
  const btn = e.target.closest('.btn');
  if (!btn) return;

  const action = btn.dataset.action;
  const value = btn.dataset.value;

  animateButton(btn);

  switch (action) {
    case 'digit':
      calc.appendDigit(value);
      playSound('digit');
      break;
    case 'operator':
      calc.setOperator(value);
      playSound('operator');
      break;
    case 'equals':
      calc.calculate();
      if (calc.getDisplay() === 'Error') {
        playSound('error');
        errorDisplay();
      } else {
        playSound('equals');
        flashDisplay();
      }
      break;
    case 'clear':
      calc.clear();
      playSound('clear');
      break;
    case 'toggleSign':
      calc.toggleSign();
      playSound('digit');
      break;
    case 'percentage':
      calc.percentage();
      playSound('digit');
      break;
  }

  refreshDisplay();
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  // Handle backspace directly (no corresponding button in UI)
  if (e.key === 'Backspace') {
    e.preventDefault();
    calc.backspace();
    refreshDisplay();
    return;
  }

  const keyMap = {
    '0': '[data-value="0"]',
    '1': '[data-value="1"]',
    '2': '[data-value="2"]',
    '3': '[data-value="3"]',
    '4': '[data-value="4"]',
    '5': '[data-value="5"]',
    '6': '[data-value="6"]',
    '7': '[data-value="7"]',
    '8': '[data-value="8"]',
    '9': '[data-value="9"]',
    '.': '[data-value="."]',
    '+': '[data-value="+"]',
    '-': '[data-value="-"]',
    '*': '[data-value="\u00d7"]',
    '/': '[data-value="\u00f7"]',
    'Enter': '[data-action="equals"]',
    '=': '[data-action="equals"]',
    'Escape': '[data-action="clear"]',
    '%': '[data-action="percentage"]',
  };

  const selector = keyMap[e.key];
  if (selector) {
    e.preventDefault();
    const btn = document.querySelector(selector);
    if (btn) btn.click();
  }
});
