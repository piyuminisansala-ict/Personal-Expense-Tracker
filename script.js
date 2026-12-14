let transactions = [];

function addTransaction() {
    let description = document.getElementById("description").value.trim();
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    if (description === "" ||
        document.getElementById("amount").value === "") {
        alert("Please fill in all fields!");
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
        return;
    }

    let transaction = {
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

    updateDashboard();
}

function updateDashboard() {
    let income = 0;
    let expenses = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expenses += transaction.amount;
        }
    });

    let balance = income - expenses;

    document.getElementById("income").textContent =
        "Rs. " + income.toFixed(2);

    document.getElementById("expenses").textContent =
        "Rs. " + expenses.toFixed(2);

    document.getElementById("balance").textContent =
        "Rs. " + balance.toFixed(2);

    displayTransactions();
}

function displayTransactions() {
    let list = document.getElementById("transactionList");
    list.innerHTML = "";

    transactions.forEach(function(transaction, index) {
        let item = document.createElement("li");

        let details = document.createElement("span");
        details.textContent =
            transaction.description + " - Rs. " +
            transaction.amount.toFixed(2) +
            " (" + transaction.type + ")";

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            transactions.splice(index, 1);
            updateDashboard();
        };

        item.appendChild(details);
        item.appendChild(deleteButton);
        list.appendChild(item);
    });
}