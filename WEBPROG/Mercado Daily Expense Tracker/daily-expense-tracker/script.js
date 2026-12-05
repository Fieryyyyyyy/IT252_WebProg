let expenses = [
  { id: 1, title: "Lunch Rice Meal", amount: 120.00, category: "Food" },
  { id: 2, title: "Jeepney Fare", amount: 15.00, category: "Transport" },
  { id: 3, title: "Ballpen", amount: 25.00, category: "Other" }
];
let activeCategory = "All";

const expenseForm = document.getElementById("expense-form");
const titleInput = document.getElementById("title-input");
const amountInput = document.getElementById("amount-input");
const categoryInput = document.getElementById("category-input");
const errorMessage = document.getElementById("error-message");
const expenseList = document.getElementById("expense-list");
const totalAmountEl = document.getElementById("total-amount");
const totalLabelEl = document.getElementById("total-label");
const itemCountEl = document.getElementById("item-count");
const filterButtons = document.querySelectorAll(".filter-btn");

function calculateTotal(list) {
  return list.reduce((sum, item) => sum + item.amount, 0);
}

function getFilteredExpenses() {
  if (activeCategory === "All") {
    return expenses;
  }
  return expenses.filter((item) => item.category === activeCategory);
}

function renderExpenses() {
  const filtered = getFilteredExpenses();
  const total = calculateTotal(filtered);

  totalAmountEl.textContent = "₱" + total.toFixed(2);
  totalLabelEl.textContent = "Total Expenses (" + activeCategory + ")";
  itemCountEl.textContent = filtered.length + " items";

  if (filtered.length === 0) {
    expenseList.innerHTML = '<li class="empty-state">No expenses to show.</li>';
    return;
  }

  expenseList.innerHTML = filtered
    .map((item) => {
      const { id, title, amount, category } = item;
      return `
        <li class="expense-item">
          <div class="item-info">
            <span class="badge badge-${category}">${category}</span>
            <span class="item-title">${title}</span>
          </div>
          <div class="item-actions">
            <span class="item-amount">₱${amount.toFixed(2)}</span>
            <button type="button" class="delete-btn" onclick="deleteExpense(${id})">✕</button>
          </div>
        </li>
      `;
    })
    .join("");
}

function addExpense(event) {
  event.preventDefault();
  errorMessage.textContent = "";

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (title === "") {
    errorMessage.textContent = "Please enter an expense title.";
    return;
  }

  if (amount <= 0 || Number.isNaN(amount)) {
    errorMessage.textContent = "Please enter an amount greater than 0.";
    return;
  }

  const newExpense = {
    id: Date.now(),
    title: title,
    amount: amount,
    category: category
  };

  expenses = [...expenses, newExpense];
  expenseForm.reset();
  renderExpenses();
}

function deleteExpense(id) {
  expenses = expenses.filter((item) => item.id !== id);
  renderExpenses();
}

const setCategoryFilter = (category) => {
  activeCategory = category;
  renderExpenses();
};

expenseForm.addEventListener("submit", addExpense);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    setCategoryFilter(button.dataset.category);
  });
});

renderExpenses();
