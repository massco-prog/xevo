const screen = document.getElementById('screen');
const operators = ['+', '-', '*', '/'];
let parts = ['0'];   // numbers and operators, in order
let done = false;    // true right after pressing =

function last() {
  return parts[parts.length - 1];
}

function show() {
  screen.textContent = parts.join(' ').replace(/\*/g, '×').replace(/\//g, '÷');
  screen.scrollLeft = screen.scrollWidth;
}

// Multiply and divide first, then add and subtract.
function solve(list) {
  const terms = [Number(list[0])];
  const signs = [];
  for (let i = 1; i < list.length; i += 2) {
    const op = list[i];
    const n = Number(list[i + 1]);
    if (op === '*') terms[terms.length - 1] *= n;
    else if (op === '/') terms[terms.length - 1] /= n;
    else {
      signs.push(op);
      terms.push(n);
    }
  }
  return signs.reduce((total, op, i) => (op === '+' ? total + terms[i + 1] : total - terms[i + 1]), terms[0]);
}

function press(key) {
  if (last() === 'Error') parts = ['0'];
  const isOperator = operators.includes(key);
  const atOperator = operators.includes(last());

  if (key === 'C') {
    parts = ['0'];
  } else if (key === 'back') {
    if (done || atOperator || last().length === 1) parts.pop();
    else parts[parts.length - 1] = last().slice(0, -1);
    if (parts.length === 0) parts = ['0'];
  } else if (key === '=') {
    if (atOperator) parts.pop();
    const result = solve(parts);
    parts = [Number.isFinite(result) ? String(Number(result.toPrecision(12))) : 'Error'];
  } else if (key === '%') {
    if (!atOperator) parts[parts.length - 1] = String(Number(last()) / 100);
  } else if (isOperator) {
    if (atOperator) parts[parts.length - 1] = key;
    else parts.push(key);
  } else {
    if (done && parts.length === 1) parts = ['0'];
    if (operators.includes(last())) parts.push(key === '.' ? '0.' : key);
    else if (key === '.') {
      if (!last().includes('.')) parts[parts.length - 1] += '.';
    } else if (last() === '0') parts[parts.length - 1] = key;
    else parts[parts.length - 1] += key;
  }

  done = key === '=';
  show();
}

document.getElementById('keys').addEventListener('click', (event) => {
  const key = event.target.dataset.key;
  if (key) press(key);
});
