const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("form");

let transactions = [];

form.addEventListener("submit", function(e){
    e.preventDefault();

    const text = document.getElementById("text").value;
    const amount = +document.getElementById("amount").value;

    const transaction = {
        text: text,
        amount: amount
    };

    transactions.push(transaction);
    updateUI();

    form.reset();
});

function updateUI(){
    list.innerHTML = "";

    let total = 0;
    let inc = 0;
    let exp = 0;

    transactions.forEach(t => {
        total += t.amount;

        if(t.amount > 0){
            inc += t.amount;
        } else {
            exp += t.amount;
        }

        const li = document.createElement("li");
        li.classList.add(t.amount > 0 ? "plus" : "minus");

        li.innerHTML = `
            ${t.text} 
            <span>₹${t.amount}</span>
            <button class="delete" onclick="removeTransaction(${t.id})">x</button>
        `;

        list.appendChild(li);
    });

    // ✅ Correct display
    balance.innerText = "₹" + total;
    income.innerText = "₹" + inc;
    expense.innerText = "₹" + Math.abs(exp);
}

function removeTransaction(id){
    transactions = transactions.filter(t => t.id !== id);
    updateUI();
}