/**
 * Calculator Web Application - Enhanced
 * Demonstrates: HTML5 forms/controls, CSS3 styling, JavaScript event handling,
 * functions, operators, DOM manipulation, input validation, and responsive design.
 */

(function () {
  'use strict';

  // =========================
  // DOM Elements
  // =========================
  const currentOperandElement = document.getElementById('currentOperand');
  const previousOperandElement = document.getElementById('previousOperand');
  const errorMessageElement = document.getElementById('errorMessage');
  const calculatorForm = document.getElementById('calculatorForm');
  const historyListElement = document.getElementById('historyList');
  const clearHistoryButton = document.getElementById('clearHistory');
  const appStatusElement = document.getElementById('appStatus');

  // =========================
  // Calculator State
  // =========================
  const state = {
    currentOperand: '0',
    previousOperand: null,
    operation: null,
    shouldResetDisplay: false,
    error: false,
    history: [],
  };

  // =========================
  // Helper: Number Formatting
  // =========================

  /**
   * Fix floating-point precision (e.g. 0.1 + 0.2 = 0.30000000000000004)
   */
  function cleanNumber(value) {
    return Number(value.toFixed(10));
  }

  /**
   * Format with comma thousands separators, preserving decimals.
   */
  function formatNumber(numStr) {
    if (numStr === null || numStr === undefined || numStr === '') return '0';
    const isNegative = numStr.startsWith('-');
    const working = isNegative ? numStr.slice(1) : numStr;
    const [intPart, decPart] = working.split('.');
    const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const result = decPart !== undefined ? formattedInt + '.' + decPart : formattedInt;
    return isNegative ? '-' + result : result;
  }

  function parseNumber(displayStr) {
    if (!displayStr) return 0;
    return parseFloat(displayStr.replace(/,/g, ''));
  }

  // =========================
  // History
  // =========================

  function addToHistory(expression, result) {
    const entry = {
      id: Date.now(),
      expression,
      result: formatNumber(result.toString()),
    };
    state.history.unshift(entry);
    if (state.history.length > 50) state.history.pop();
    renderHistory();
  }

  function renderHistory() {
    if (!historyListElement) return;
    if (state.history.length === 0) {
      historyListElement.innerHTML = '<div class="history-empty">No calculations yet</div>';
      return;
    }
    historyListElement.innerHTML = state.history
      .map(
        (item) => `
        <div class="history-item">
          <div class="history-expression">${escapeHtml(item.expression)}</div>
          <div class="history-result">${item.result}</div>
        </div>
      `
      )
      .join('');
  }

  function clearHistory() {
    state.history = [];
    renderHistory();
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // =========================
  // Core Logic
  // =========================

  /**
   * Compute pending binary operation. Throws on invalid (e.g. divide by zero).
   */
  function compute(prev, current, operation) {
    const a = parseNumber(prev);
    const b = parseNumber(current);

    switch (operation) {
      case '+': return cleanNumber(a + b);
      case '−': return cleanNumber(a - b);
      case '*': return cleanNumber(a * b);
      case '/':
        if (b === 0) throw new Error('Cannot divide by zero');
        return cleanNumber(a / b);
      case '%':
        if (b === 0) throw new Error('Cannot divide by zero');
        return cleanNumber((a / 100) * b);
      default: return b;
    }
  }

  function appendNumber(input) {
    if (state.error) clearAll();

    if (input === '.' && state.currentOperand.includes('.')) return;

    if (state.shouldResetDisplay) {
      state.currentOperand = input === '.' ? '0.' : input;
      state.shouldResetDisplay = false;
      state.error = false;
      hideError();
      updateDisplay();
      return;
    }

    if (state.currentOperand === '0' && input !== '.') {
      state.currentOperand = input;
    } else {
      state.currentOperand += input;
    }

    state.error = false;
    hideError();
    updateDisplay();
  }

  function chooseOperation(operation) {
    if (state.error) return;

    if (state.operation !== null) {
      try {
        computePending();
      } catch (err) {
        showError(err.message);
        return;
      }
    }

    state.operation = operation;
    state.previousOperand = state.currentOperand;
    state.shouldResetDisplay = true;

    const opSymbol = getOperationSymbol(operation);
    previousOperandElement.textContent = formatNumber(state.previousOperand) + ' ' + opSymbol;
    hideError();
  }

  function computePending() {
    if (state.operation === null || state.previousOperand === null) return;

    try {
      const result = compute(state.previousOperand, state.currentOperand, state.operation);
      if (!isFinite(result) || isNaN(result)) throw new Error('Invalid calculation');

      const expression = `${formatNumber(state.previousOperand)} ${getOperationSymbol(state.operation)} ${formatNumber(state.currentOperand)} =`;
      state.currentOperand = cleanNumber(result).toString();

      addToHistory(expression, result);

      previousOperandElement.textContent = expression + ' ' + formatNumber(state.currentOperand);
    } catch (err) {
      showError(err.message);
      state.currentOperand = 'Error';
      state.error = true;
      state.operation = null;
      state.previousOperand = null;
      updateDisplay();
      return;
    }

    state.operation = null;
    state.previousOperand = null;
    state.shouldResetDisplay = true;
    state.error = false;
    hideError();
    updateDisplay();
  }

  function percentage() {
    if (state.error) return;
    try {
      const current = parseNumber(state.currentOperand);
      const result = cleanNumber(current / 100);
      state.currentOperand = result.toString();
      state.shouldResetDisplay = true;
      state.error = false;
      hideError();
      updateDisplay();
    } catch (err) {
      showError(err.message);
    }
  }

  function clearAll() {
    state.currentOperand = '0';
    state.previousOperand = null;
    state.operation = null;
    state.shouldResetDisplay = false;
    state.error = false;
    previousOperandElement.textContent = '';
    hideError();
    updateDisplay();
  }

  function clearEntry() {
    if (state.error) {
      clearAll();
      return;
    }
    state.currentOperand = '0';
    state.shouldResetDisplay = false;
    state.error = false;
    hideError();
    updateDisplay();
  }

  // =========================
  // Display
  // =========================

  function updateDisplay() {
    currentOperandElement.textContent = formatNumber(state.currentOperand);

    if (state.operation !== null && state.previousOperand !== null) {
      previousOperandElement.textContent =
        formatNumber(state.previousOperand) + ' ' + getOperationSymbol(state.operation);
    } else if (!state.operation && state.previousOperand === null) {
      previousOperandElement.textContent = '';
    }
  }

  function showError(message) {
    errorMessageElement.textContent = message;
    errorMessageElement.style.display = 'block';
    currentOperandElement.textContent = 'Error';
    if (appStatusElement) appStatusElement.textContent = 'Error';
  }

  function hideError() {
    errorMessageElement.style.display = 'none';
    if (appStatusElement) appStatusElement.textContent = 'Ready';
  }

  function getOperationSymbol(op) {
    const map = { '+': '+', '−': '−', '*': '×', '/': '÷', '%': '%' };
    return map[op] || op;
  }

  // =========================
  // Event Handling
  // =========================

  calculatorForm.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const number = button.dataset.number;
    const action = button.dataset.action;
    if (number !== undefined) appendNumber(number);
    else if (action) handleAction(action);
  });

  function handleAction(action) {
    switch (action) {
      case 'clear-all': clearAll(); break;
      case 'clear-entry': clearEntry(); break;
      case 'percent': percentage(); break;
      case 'equals': computePending(); break;
      case 'add': chooseOperation('+'); break;
      case 'subtract': chooseOperation('−'); break;
      case 'multiply': chooseOperation('*'); break;
      case 'divide': chooseOperation('/'); break;
    }
  }

  clearHistoryButton.addEventListener('click', clearHistory);

  document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (/^[0-9]$/.test(key)) { event.preventDefault(); appendNumber(key); return; }
    if (key === '.') { event.preventDefault(); appendNumber('.'); return; }
    if (key === '+' || key === '-') { event.preventDefault(); chooseOperation(key === '+' ? '+' : '−'); return; }
    if (key === '*') { event.preventDefault(); chooseOperation('*'); return; }
    if (key === '/') { event.preventDefault(); chooseOperation('/'); return; }
    if (key === '%') { event.preventDefault(); percentage(); return; }
    if (key === 'Enter' || key === '=') { event.preventDefault(); computePending(); return; }
    if (key === 'Backspace') { event.preventDefault(); clearEntry(); return; }
    if (key === 'Escape') { event.preventDefault(); clearAll(); return; }
  });

  calculatorForm.addEventListener('submit', (event) => event.preventDefault());

  // =========================
  // Init
  // =========================
  updateDisplay();
  renderHistory();
})();