// pikachu-calculator/tests/calculator.test.js
import { createCalculator } from '../js/calculator.js';

const results = document.getElementById('results');
const summary = document.getElementById('summary');
let passed = 0;
let failed = 0;

function assert(condition, message) {
  const div = document.createElement('div');
  if (condition) {
    div.className = 'pass';
    div.textContent = `✓ ${message}`;
    passed++;
  } else {
    div.className = 'fail';
    div.textContent = `✗ ${message}`;
    failed++;
  }
  results.appendChild(div);
}

function showSummary() {
  summary.textContent = `${passed} passed, ${failed} failed`;
  summary.className = failed > 0 ? 'fail' : 'pass';
}

// Test: calculator initializes with display "0"
const calc = createCalculator();
assert(calc.getDisplay() === '0', 'Initial display is "0"');

// Test: append single digit
const calc2 = createCalculator();
calc2.appendDigit('5');
assert(calc2.getDisplay() === '5', 'Append digit 5 shows "5"');

// Test: append multiple digits
const calc3 = createCalculator();
calc3.appendDigit('1');
calc3.appendDigit('2');
calc3.appendDigit('3');
assert(calc3.getDisplay() === '123', 'Append 1,2,3 shows "123"');

// Test: append decimal
const calc4 = createCalculator();
calc4.appendDigit('1');
calc4.appendDigit('.');
calc4.appendDigit('5');
assert(calc4.getDisplay() === '1.5', 'Append 1.5 shows "1.5"');

// Test: no double decimal
const calc5 = createCalculator();
calc5.appendDigit('1');
calc5.appendDigit('.');
calc5.appendDigit('.');
calc5.appendDigit('5');
assert(calc5.getDisplay() === '1.5', 'Double decimal ignored');

// Test: leading zero replaced
const calc6 = createCalculator();
calc6.appendDigit('0');
calc6.appendDigit('5');
assert(calc6.getDisplay() === '5', 'Leading zero replaced by digit');

// Test: addition
const calcAdd = createCalculator();
calcAdd.appendDigit('5');
calcAdd.setOperator('+');
calcAdd.appendDigit('3');
calcAdd.calculate();
assert(calcAdd.getDisplay() === '8', '5 + 3 = 8');

// Test: subtraction
const calcSub = createCalculator();
calcSub.appendDigit('9');
calcSub.setOperator('-');
calcSub.appendDigit('4');
calcSub.calculate();
assert(calcSub.getDisplay() === '5', '9 - 4 = 5');

// Test: multiplication
const calcMul = createCalculator();
calcMul.appendDigit('6');
calcMul.setOperator('×');
calcMul.appendDigit('7');
calcMul.calculate();
assert(calcMul.getDisplay() === '42', '6 × 7 = 42');

// Test: division
const calcDiv = createCalculator();
calcDiv.appendDigit('8');
calcDiv.setOperator('÷');
calcDiv.appendDigit('2');
calcDiv.calculate();
assert(calcDiv.getDisplay() === '4', '8 ÷ 2 = 4');

// Test: division by zero
const calcDivZero = createCalculator();
calcDivZero.appendDigit('5');
calcDivZero.setOperator('÷');
calcDivZero.appendDigit('0');
calcDivZero.calculate();
assert(calcDivZero.getDisplay() === 'Error', '5 ÷ 0 = Error');

// Test: chained operations (5 + 3 = 8, then + 2 = 10)
const calcChain = createCalculator();
calcChain.appendDigit('5');
calcChain.setOperator('+');
calcChain.appendDigit('3');
calcChain.calculate();
calcChain.setOperator('+');
calcChain.appendDigit('2');
calcChain.calculate();
assert(calcChain.getDisplay() === '10', 'Chained: 5+3+2 = 10');

// Test: decimal result
const calcDec = createCalculator();
calcDec.appendDigit('1');
calcDec.setOperator('÷');
calcDec.appendDigit('4');
calcDec.calculate();
assert(calcDec.getDisplay() === '0.25', '1 ÷ 4 = 0.25');

// Test: clear
const calcClear = createCalculator();
calcClear.appendDigit('5');
calcClear.clear();
assert(calcClear.getDisplay() === '0', 'Clear resets to 0');

// Test: toggle sign
const calcSign = createCalculator();
calcSign.appendDigit('5');
calcSign.toggleSign();
assert(calcSign.getDisplay() === '-5', 'Toggle sign: 5 → -5');
calcSign.toggleSign();
assert(calcSign.getDisplay() === '5', 'Toggle sign: -5 → 5');

// Test: percentage
const calcPct = createCalculator();
calcPct.appendDigit('5');
calcPct.appendDigit('0');
calcPct.percentage();
assert(calcPct.getDisplay() === '0.5', '50% = 0.5');

// Test: recovery after error
const calcRecover = createCalculator();
calcRecover.appendDigit('5');
calcRecover.setOperator('÷');
calcRecover.appendDigit('0');
calcRecover.calculate();
assert(calcRecover.getDisplay() === 'Error', 'Div by zero → Error');
calcRecover.appendDigit('3');
assert(calcRecover.getDisplay() === '3', 'Can input after error');

// Test: max digit limit (15 digits)
const calcMax = createCalculator();
for (let i = 0; i < 16; i++) calcMax.appendDigit('1');
assert(calcMax.getDisplay().length === 15, 'Max 15 digits enforced');

showSummary();
