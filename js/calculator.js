export function createCalculator() {
  let expression = [];  // Array of { type: 'number'|'operator', value: string }
  let currentInput = '0';
  let justCalculated = false;
  let waitingForInput = false;
  let lastOperator = null;   // For repeating = (e.g., 5+3=8, =11, =14)
  let lastOperand = null;

  function formatResult(num) {
    if (!isFinite(num)) return 'Error';
    return parseFloat(num.toFixed(10)).toString();
  }

  function evaluate(expr) {
    if (expr.length === 0) return null;

    const numbers = [];
    const ops = [];
    for (const token of expr) {
      if (token.type === 'number') numbers.push(parseFloat(token.value));
      else ops.push(token.value);
    }

    if (numbers.length < 2) return null;

    // First pass: × and ÷ (operator precedence)
    let i = 0;
    while (i < ops.length) {
      if (ops[i] === '×' || ops[i] === '÷') {
        if (ops[i] === '÷' && numbers[i + 1] === 0) return 'Error';
        const result = ops[i] === '×'
          ? numbers[i] * numbers[i + 1]
          : numbers[i] / numbers[i + 1];
        numbers.splice(i, 2, result);
        ops.splice(i, 1);
      } else {
        i++;
      }
    }

    // Second pass: + and -
    let result = numbers[0];
    for (i = 0; i < ops.length; i++) {
      if (ops[i] === '+') result += numbers[i + 1];
      else result -= numbers[i + 1];
    }

    return result;
  }

  return {
    getDisplay() {
      return currentInput;
    },

    getExpression() {
      if (expression.length === 0) return '';
      const parts = expression.map(t => t.value);

      if (justCalculated) {
        // After =, show full expression: "99 - 33 ="
        return parts.join(' ') + ' =';
      }

      if (waitingForInput) {
        // Just pressed operator, show: "99 -"
        return parts.join(' ');
      }

      // Actively typing second number, show: "99 - 33"
      return parts.join(' ') + ' ' + currentInput;
    },

    getPreview() {
      if (expression.length < 2) return '';
      if (justCalculated) return '';
      if (waitingForInput) return '';
      // Live preview while typing second operand
      const fullExpr = [...expression, { type: 'number', value: currentInput }];
      const result = evaluate(fullExpr);
      if (result === 'Error' || result === null) return '';
      return '= ' + formatResult(result);
    },

    appendDigit(digit) {
      if (justCalculated) {
        expression = [];
        justCalculated = false;
        waitingForInput = false;
        currentInput = digit === '.' ? '0.' : digit;
        return;
      }
      if (waitingForInput) {
        waitingForInput = false;
        currentInput = digit === '.' ? '0.' : digit;
        return;
      }
      if (currentInput === '0' && digit !== '.') {
        currentInput = digit;
      } else if (digit === '.' && currentInput.includes('.')) {
        return;
      } else if (currentInput.replace(/[^0-9]/g, '').length >= 15) {
        return;
      } else {
        currentInput += digit;
      }
    },

    backspace() {
      if (justCalculated || waitingForInput) {
        // After = or operator, backspace does nothing meaningful
        return;
      }
      if (currentInput.length <= 1 || (currentInput.length === 2 && currentInput.startsWith('-'))) {
        currentInput = '0';
      } else {
        currentInput = currentInput.slice(0, -1);
      }
    },

    setOperator(op) {
      if (justCalculated) {
        expression = [{ type: 'number', value: currentInput }];
        expression.push({ type: 'operator', value: op });
        justCalculated = false;
        waitingForInput = true;
        return;
      }
      if (waitingForInput && expression.length > 0 && expression[expression.length - 1].type === 'operator') {
        expression[expression.length - 1].value = op;
        return;
      }
      expression.push({ type: 'number', value: currentInput });
      expression.push({ type: 'operator', value: op });
      waitingForInput = true;
    },

    calculate() {
      // Repeated = : use last operator and operand
      if (justCalculated && lastOperator && lastOperand !== null) {
        const num = parseFloat(currentInput);
        let result;
        switch (lastOperator) {
          case '+': result = num + lastOperand; break;
          case '-': result = num - lastOperand; break;
          case '×': result = num * lastOperand; break;
          case '÷':
            if (lastOperand === 0) { currentInput = 'Error'; expression = []; return; }
            result = num / lastOperand;
            break;
          default: return;
        }
        expression = [
          { type: 'number', value: currentInput },
          { type: 'operator', value: lastOperator },
          { type: 'number', value: formatResult(lastOperand) }
        ];
        currentInput = formatResult(result);
        justCalculated = true;
        return;
      }

      if (expression.length === 0) return;

      // Save last operator and operand for repeat =
      const lastOp = expression[expression.length - 1];
      let operandValue;

      if (waitingForInput) {
        // Pressed = right after operator: use current display as second operand
        operandValue = currentInput;
        expression.push({ type: 'number', value: currentInput });
      } else {
        operandValue = currentInput;
        expression.push({ type: 'number', value: currentInput });
      }

      if (lastOp && lastOp.type === 'operator') {
        lastOperator = lastOp.value;
        lastOperand = parseFloat(operandValue);
      }

      const result = evaluate(expression);
      if (result === 'Error') {
        currentInput = 'Error';
        expression = [];
        justCalculated = true;
        waitingForInput = false;
        lastOperator = null;
        lastOperand = null;
        return;
      }
      if (result === null) return;
      currentInput = formatResult(result);
      justCalculated = true;
      waitingForInput = false;
    },

    clear() {
      expression = [];
      currentInput = '0';
      justCalculated = false;
      waitingForInput = false;
      lastOperator = null;
      lastOperand = null;
    },

    toggleSign() {
      if (currentInput === '0' || currentInput === 'Error') return;
      if (currentInput.startsWith('-')) {
        currentInput = currentInput.slice(1);
      } else {
        currentInput = '-' + currentInput;
      }
    },

    percentage() {
      const num = parseFloat(currentInput);
      currentInput = formatResult(num / 100);
    },
  };
}
