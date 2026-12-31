// BUDGET MANAGEMENT SYSTEM

// 1. STORE DATA

let incomes = JSON.parse(localStorage.getItem("incomes")) || [];
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let savings = JSON.parse(localStorage.getItem("savings")) || [];
let budgets = JSON.parse(localStorage.getItem("budgets")) || [];

let selectedYear = new Date().getFullYear();

const months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

// 2. SAVE DATA

function saveData() {
    localStorage.setItem("incomes", JSON.stringify(incomes));
    localStorage.setItem("expenses", JSON.stringify(expenses));
    localStorage.setItem("savings", JSON.stringify(savings));
    localStorage.setItem("budgets", JSON.stringify(budgets));
}

// 3. FORMAT MONEY

function money(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
}

// 4. GET MONTHLY AMOUNT

function getAmount(list, name, month) {
    return list
        .filter(item =>
            item.name === name &&
            item.month === month &&
            item.year === selectedYear
        )
        .reduce((sum, item) => sum + item.amount, 0);
}

// 5. DISPLAY PAGE

function showPage(page) {

    let content = document.getElementById("content");

    if (page === "budget") {
        showBudget();
    }

    else if (page === "dashboard") {

        content.innerHTML = `
            <div class="page-header">
                <div>
                    <h1>Dashboard</h1>
                    <p>Welcome to your financial dashboard.</p>
                </div>
            </div>

            <div class="cards">
                <div class="card">
                    <h3>Total Income</h3>
                    <h2>${money(getTotal(incomes))}</h2>
                </div>

                <div class="card">
                    <h3>Total Expenses</h3>
                    <h2>${money(getTotal(expenses))}</h2>
                </div>

                <div class="card">
                    <h3>Total Savings</h3>
                    <h2>${money(getTotal(savings))}</h2>
                </div>

                <div class="card">
                    <h3>Available Balance</h3>
                    <h2>${money(
                        getTotal(incomes) -
                        getTotal(expenses) -
                        getTotal(savings)
                    )}</h2>
                </div>
            </div>
        `;
    }

    else if (page === "income") {
        showForm("Add Income", "income");
    }

    else if (page === "addexpense") {
        showForm("Add Expense", "expense");
    }

    else if (page === "savings") {
        showForm("Add Savings", "saving");
    }

    else if (page === "expenses") {
        showList("Expense Details", expenses);
    }

    else if (page === "assets") {
        content.innerHTML = `
            <h1>Assets</h1>
            <p>Your available financial balance.</p>
            <div class="card">
                <h3>Available Assets</h3>
                <h2>${money(
                    getTotal(incomes) -
                    getTotal(expenses) -
                    getTotal(savings)
                )}</h2>
            </div>
        `;
    }

    else if (page === "transactions") {
        showTransactions();
    }

    else if (page === "transfer") {
        content.innerHTML = `
            <h1>Transfer</h1>
            <p>Transfer between your budget categories.</p>
            <p>Use the Add Record menu to record income,
            expenses and savings.</p>
        `;
    }

    else if (page === "help") {
        content.innerHTML = `
            <h1>Help</h1>
            <p>Use the sidebar to manage your income,
            expenses, savings and monthly budget.</p>
        `;
    }

    else if (page === "settings") {
        content.innerHTML = `
            <h1>Settings</h1>
            <p>Budget Management System settings.</p>
            <button onclick="clearData()">Clear All Data</button>
        `;
    }
}

// 6. TOTAL CALCULATION

function getTotal(list) {
    return list.reduce((sum, item) => sum + item.amount, 0);
}

// 7. BUDGET PAGE

function showBudget() {

    let content = document.getElementById("content");

    content.innerHTML = `
        <div class="page-header">
            <div>
                <h1>Budgeting</h1>
                <p>Plan and review all your monthly and yearly budgets in one place.</p>
            </div>

            <div>
                Year:
                <select id="yearSelect"
                    onchange="changeYear(this.value)">
                    ${[2025,2026,2027,2028,2029,2030].map(year =>
                        `<option value="${year}"
                        ${year === selectedYear ? "selected" : ""}>
                        ${year}</option>`
                    ).join("")}
                </select>
            </div>
        </div>

        <div class="actions">
            <button class="budget-btn"
                onclick="showForm('Add Budget','budget')">
                ◷ Add Budget
            </button>

            <button class="saving-btn"
                onclick="showPage('savings')">
                ♧ Add Saving
            </button>
        </div>

        <h2 class="section-title">Income Sources</h2>

        <div class="table-box">
            <table>
                <thead>
                    <tr>
                        <th>Income Sources</th>
                        ${months.map(m => `<th>${m}</th>`).join("")}
                        <th>Total</th>
                    </tr>
                </thead>

                <tbody>
                    ${createTableRows(
                        [...new Set(incomes.map(x => x.name))],
                        incomes
                    )}
                </tbody>
            </table>
        </div>

        <h2 class="section-title">Expenses Budget</h2>

        <div class="table-box expense-table">
            <table>
                <thead>
                    <tr>
                        <th>Expenses Budget</th>
                        ${months.map(m => `<th>${m}</th>`).join("")}
                        <th>Total</th>
                    </tr>
                </thead>

                <tbody>
                    ${createTableRows(
                        [...new Set(budgets.map(x => x.name))],
                        budgets,
                        true
                    )}
                </tbody>
            </table>
        </div>

        <h2 class="section-title">Savings</h2>

        <div class="table-box">
            <table>
                <thead>
                    <tr>
                        <th>Savings</th>
                        ${months.map(m => `<th>${m}</th>`).join("")}
                        <th>Total</th>
                    </tr>
                </thead>

                <tbody>
                    ${createTableRows(
                        [...new Set(savings.map(x => x.name))],
                        savings
                    )}
                </tbody>
            </table>
        </div>
    `;
}

// 8. CREATE MONTHLY TABLE ROWS

function createTableRows(names, list, isBudget = false) {

    if (names.length === 0) {
        return `<tr><td colspan="14">No records available</td></tr>`;
    }

    let rows = names.map(name => {

        let total = 0;

        let cells = months.map((month, index) => {

            let amount = getAmount(list, name, index);

            total += amount;

            return `<td>${money(amount)}</td>`;
        }).join("");

        return `
            <tr>
                <td>${escapeHTML(name)}</td>
                ${cells}
                <td><b>${money(total)}</b></td>
            </tr>
        `;
    }).join("");

    let grandTotal = 0;

    list.forEach(item => {
        if (item.year === selectedYear) {
            grandTotal += item.amount;
        }
    });

    return rows + `
        <tr class="total-row">
            <td>Total</td>
            ${months.map((month, index) => `
                <td>${money(
                    list.filter(item =>
                        item.month === index &&
                        item.year === selectedYear
                    ).reduce((sum, item) => sum + item.amount, 0)
                )}</td>
            `).join("")}
            <td>${money(grandTotal)}</td>
        </tr>
    `;
}

// 9. CHANGE YEAR

function changeYear(year) {
    selectedYear = Number(year);
    showBudget();
}

// 10. DISPLAY FORM

function showForm(title, type) {

    let content = document.getElementById("content");

    let categories = `
        <option value="Food">Food</option>
        <option value="Shopping">Shopping</option>
        <option value="Rent">Rent</option>
        <option value="Travel">Travel</option>
        <option value="Education">Education</option>
        <option value="Salary">Salary</option>
        <option value="Freelance">Freelance</option>
        <option value="Other">Other</option>
    `;

    content.innerHTML = `
        <h1>${title}</h1>

        <form class="form-box" onsubmit="addRecord(event,'${type}')">

            <label>Name / Category</label>

            <select id="recordName" required>
                <option value="">Select Category</option>
                ${categories}
            </select>

            <label>Amount (₹)</label>

            <input type="number" id="recordAmount"
                placeholder="Enter amount"
                min="0.01" step="0.01" required>

            <label>Month</label>

            <select id="recordMonth" required>
                ${months.map((month, index) =>
                    `<option value="${index}"
                    ${index === new Date().getMonth() ? "selected" : ""}>
                    ${month}</option>`
                ).join("")}
            </select>

            <label>Year</label>

            <input type="number" id="recordYear"
                value="${selectedYear}" min="2000" max="2100" required>

            <button type="submit">Save Record</button>

        </form>
    `;
}

// 11. ADD RECORD

function addRecord(event, type) {

    event.preventDefault();

    let name = document.getElementById("recordName").value;
    let amount = Number(document.getElementById("recordAmount").value);
    let month = Number(document.getElementById("recordMonth").value);
    let year = Number(document.getElementById("recordYear").value);

    if (!name || !Number.isFinite(amount) || amount <= 0 ||
        !Number.isInteger(year) || year < 2000 || year > 2100) {
        alert("Please enter valid details.");
        return;
    }

    let record = {
        name: name,
        amount: amount,
        month: month,
        year: year
    };

    if (type === "income") {
        incomes.push(record);
    }

    else if (type === "expense") {
        expenses.push(record);
    }

    else if (type === "saving") {
        savings.push(record);
    }

    else if (type === "budget") {
        budgets.push(record);
    }

    saveData();

    alert("Record added successfully!");

    selectedYear = year;

    if (type === "budget" || type === "saving") {
        showBudget();
    } else {
        showPage("dashboard");
    }
}

// 12. DISPLAY EXPENSE LIST

function showList(title, list) {

    let content = document.getElementById("content");

    let filtered = list.filter(item => item.year === selectedYear);

    content.innerHTML = `
        <h1>${title}</h1>
        <div class="table-box">
            <table>
                <tr>
                    <th>Category</th>
                    <th>Month</th>
                    <th>Amount</th>
                    <th>Year</th>
                </tr>

                ${filtered.map(item => `
                    <tr>
                        <td>${escapeHTML(item.name)}</td>
                        <td>${months[item.month]}</td>
                        <td>${money(item.amount)}</td>
                        <td>${item.year}</td>
                    </tr>
                `).join("")}
            </table>
        </div>
    `;
}

// 13. DISPLAY TRANSACTIONS

function showTransactions() {

    let content = document.getElementById("content");

    let records = [
        ...incomes.map(x => ({...x, type: "Income"})),
        ...expenses.map(x => ({...x, type: "Expense"})),
        ...savings.map(x => ({...x, type: "Saving"}))
    ].filter(x => x.year === selectedYear);

    content.innerHTML = `
        <h1>Transactions</h1>
        <div class="table-box">
            <table>
                <tr>
                    <th>Type</th>
                    <th>Category</th>
                    <th>Month</th>
                    <th>Amount</th>
                </tr>

                ${records.map(item => `
                    <tr>
                        <td>${item.type}</td>
                        <td>${escapeHTML(item.name)}</td>
                        <td>${months[item.month]}</td>
                        <td>${money(item.amount)}</td>
                    </tr>
                `).join("")}
            </table>
        </div>
    `;
}

// 14. CLEAR DATA

function clearData() {

    if (confirm("Are you sure you want to delete all records?")) {

        incomes = [];
        expenses = [];
        savings = [];
        budgets = [];

        saveData();

        alert("All data cleared!");

        showPage("dashboard");
    }
}

// 15. LOGOUT

function logout() {

    if (confirm("Do you want to leave the website?")) {
        showPage("dashboard");
    }
}

// 16. PROTECT DISPLAY TEXT

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// 17. OPEN WEBSITE

showPage("budget");