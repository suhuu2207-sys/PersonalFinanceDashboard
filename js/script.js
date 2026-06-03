let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const savingsEl = document.getElementById("savings");
const transactionList = document.getElementById("transactionList");

let financeChart;
let barChart;
let savingsGoal =
    Number(localStorage.getItem("savingsGoal")) || 0;
let budget =
    Number(localStorage.getItem("budget")) || 0;    

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function saveGoal() {
    localStorage.setItem("savingsGoal", savingsGoal);
}
function saveBudget() {
    localStorage.setItem("budget", budget);
}

function updateBudgetTracker() {

    document.getElementById(
        "budgetValue"
    ).textContent = budget;

    let totalExpense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "expense") {
            totalExpense += transaction.amount;
        }
    });

    document.getElementById(
        "spentValue"
    ).textContent = totalExpense;

    const remaining =
        Math.max(budget - totalExpense, 0);

    document.getElementById(
        "remainingValue"
    ).textContent = remaining;

    let progress = 0;

    if (budget > 0) {
        progress = Math.min(
            (totalExpense / budget) * 100,
            100
        );
    }

    document.getElementById(
        "budgetFill"
    ).style.width = progress + "%";
}

function updateGoalTracker() {

    document.getElementById("goalValue").textContent =
        savingsGoal;

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }
    });

    const savings = totalIncome - totalExpense;

    document.getElementById(
        "currentSavings"
    ).textContent = savings;

    let progress = 0;

    if (savingsGoal > 0) {
        progress = Math.min(
            (savings / savingsGoal) * 100,
            100
        );
    }

    document.getElementById(
        "goalProgress"
    ).textContent = progress.toFixed(1);

    document.getElementById(
        "progressFill"
    ).style.width = progress + "%";
}

function updateDashboard() {
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }
    });

    const balance = totalIncome - totalExpense;

    balanceEl.textContent = "₹" + balance;
    incomeEl.textContent = "₹" + totalIncome;
    expenseEl.textContent = "₹" + totalExpense;
    savingsEl.textContent = "₹" + balance;
}

function updateChart() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }
    });

    const ctx = document.getElementById("financeChart");

    if (financeChart) {
        financeChart.destroy();
    }

    financeChart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [totalIncome, totalExpense]
            }]
        }
    });
}

function updateBarChart() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }
    });

    const ctx =
        document.getElementById("barChart");

    if (barChart) {
        barChart.destroy();
    }

    barChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                label: "Amount",
                data: [
                    totalIncome,
                    totalExpense
                ]
            }]
        },
        options: {
            responsive: true
        }
    });
}

function renderTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach((transaction, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${transaction.title}</td>
            <td>₹${transaction.amount}</td>
            <td>${transaction.type}</td>
            <td>${transaction.date}</td>
            <td>
                <button onclick="deleteTransaction(${index})">
                    Delete
                </button>
            </td>
        `;

        transactionList.appendChild(row);
    });

    updateDashboard();
    updateChart();
    updateGoalTracker();
    updateBudgetTracker();
    updateBudgetTracker();
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveTransactions();
    renderTransactions();
}

document.getElementById("addBtn").addEventListener("click", () => {

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const date = document.getElementById("date").value;

    if (title === "" || amount <= 0 || date === "") {
        alert("Please fill all fields");
        return;
    }

    const transaction = {
        title,
        amount,
        type,
        date
    };

    transactions.push(transaction);

    saveTransactions();
    renderTransactions();

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("type").value = "income";
    document.getElementById("date").value = "";
});

document
.getElementById("saveGoalBtn")
.addEventListener("click", () => {

    savingsGoal = Number(
        document.getElementById("goalAmount").value
    );

    saveGoal();
    updateGoalTracker();
});

document
.getElementById("saveBudgetBtn")
.addEventListener("click", () => {

    budget = Number(
        document.getElementById("budgetAmount").value
    );

    saveBudget();
    updateBudgetTracker();
});

renderTransactions();
updateGoalTracker();
updateBudgetTracker();
updateBarChart();

const themeToggle =
    document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle(
        "dark-mode"
    );

    localStorage.setItem(
        "darkMode",
        document.body.classList.contains(
            "dark-mode"
        )
    );
});

if (
    localStorage.getItem("darkMode") ===
    "true"
) {
    document.body.classList.add(
        "dark-mode"
    );
}