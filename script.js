let expenses = [];

function addExpense() {

    const title = document.getElementById("title").value;
    const amount = document.getElementById("amount").value;

    if (title === "" || amount === "") {
        alert("Please enter all fields.");
        return;
    }

    const expense = {
        title: title,
        amount: Number(amount)
    };

    expenses.push(expense);

    displayExpenses();
    updateTotal();

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
}

function displayExpenses() {

    const list = document.getElementById("expenseList");

    list.innerHTML = "";

    expenses.forEach((expense, index) => {

        list.innerHTML += `
            <li>
                ${expense.title} - ₹${expense.amount}
                <button onclick="deleteExpense(${index})">Delete</button>
            </li>
        `;
    });

}

function deleteExpense(index) {

    expenses.splice(index, 1);

    displayExpenses();
    updateTotal();

}

function updateTotal() {

    let total = 0;

    expenses.forEach(expense => {
        total += expense.amount;
    });

    document.getElementById("total").innerText = "₹" + total;

}