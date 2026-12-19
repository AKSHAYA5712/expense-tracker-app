const balance = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const type = document.getElementById('type');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function addTransaction(e) {
  e.preventDefault();

  const transaction = {
    id: Date.now(),
    text: text.value,
    amount: Number(amount.value),
    type: type.value
  };

  transactions.push(transaction);
  saveAndRender();
  form.reset();
}

function deleteTransaction(id) {
  transactions = transactions.filter(item => item.id !== id);
  saveAndRender();
}

function saveAndRender() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
  render();
}

function render() {
  list.innerHTML = '';

  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(item => {
    if (item.type === 'income') {
      totalIncome += item.amount;
    } else {
      totalExpense += item.amount;
    }

    const li = document.createElement('li');
    li.className = item.type;
    li.innerHTML = `
      <span>${item.text}</span>
      <span>${item.type === 'income' ? '+' : '-'}₹${item.amount}
        <button class="delete-btn" onclick="deleteTransaction(${item.id})">X</button>
      </span>
    `;
    list.appendChild(li);
  });

  incomeEl.textContent = '₹' + totalIncome;
  expenseEl.textContent = '₹' + totalExpense;
  balance.textContent = '₹' + (totalIncome - totalExpense);
}

form.addEventListener('submit', addTransaction);
render();