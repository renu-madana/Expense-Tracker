// ===== Expense Tracker Logic =====

// Get elements
const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const balanceEl = document.getElementById("balance");
const totalExpensesEl = document.getElementById("total-expenses");
const logoutBtn = document.getElementById("logoutBtn");

// Income form elements
const incomeForm = document.getElementById("incomeForm");
const displayIncomeEl = document.getElementById("display-income");

// Data
let expenses = [];
let totalExpenses = 0;
let income = 0;
let balance = 0;

// Update UI
function updateDashboard() {
  balanceEl.textContent = balance;
  totalExpensesEl.textContent = totalExpenses;
  displayIncomeEl.textContent = income;
}

// Handle Income
incomeForm.addEventListener("submit", function (e) {
  e.preventDefault();
  income = parseFloat(document.getElementById("income").value);

  // Recalculate balance
  balance = income - totalExpenses;
  updateDashboard();

  // Reset income form
  incomeForm.reset();
});

// Add Expense
expenseForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  // Update data
  expenses.push({ title, amount, category });
  totalExpenses += amount;
  balance = income - totalExpenses;

  // Update table
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${title}</td>
    <td>₹${amount}</td>
    <td>${category}</td>
  `;
  expenseList.appendChild(row);

  // Update dashboard
  updateDashboard();

  // Reset form
  expenseForm.reset();
});

// Logout
logoutBtn.addEventListener("click", () => {
  window.location.href = "index.html"; // back to login page
});

// Initial UI
updateDashboard();
