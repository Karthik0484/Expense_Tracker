// ARRAY TO STORE TRANSACTIONS

let transactions = [];


// FUNCTION TO ADD TRANSACTION

function addTransaction(e){

e.preventDefault();

let text = document.getElementById("text").value;
let amount = document.getElementById("amount").value;

amount = Number(amount);


// CREATE OBJECT

let transaction = {

id: Date.now(),
text: text,
amount: amount

};


// ADD TO ARRAY

transactions.push(transaction);


// UPDATE UI

updateValues();
addTransactionDOM(transaction);


// CLEAR INPUT

document.getElementById("text").value="";
document.getElementById("amount").value="";

}


// ADD TRANSACTION TO DOM

function addTransactionDOM(transaction){

let list = document.getElementById("list");

let sign = transaction.amount < 0 ? "-" : "+";

let li = document.createElement("li");

li.innerHTML =

`${transaction.text} ${sign}₹${Math.abs(transaction.amount)}

<button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>`;

list.appendChild(li);

}


// UPDATE BALANCE

function updateValues(){

let amounts = transactions.map(t => t.amount);

let total = amounts.reduce((acc,item) => acc + item , 0);

let income = amounts
.filter(item => item > 0)
.reduce((acc,item) => acc + item ,0);

let expense = amounts
.filter(item => item < 0)
.reduce((acc,item) => acc + item ,0);


document.getElementById("balance").innerText = `₹${total}`;

document.getElementById("income").innerText = `₹${income}`;

document.getElementById("expense").innerText = `₹${Math.abs(expense)}`;

}


// REMOVE TRANSACTION

function removeTransaction(id){

transactions = transactions.filter(t => t.id !== id);

document.getElementById("list").innerHTML="";

for(let t of transactions){

addTransactionDOM(t);

}

updateValues();

}


// FORM EVENT

document.getElementById("form").addEventListener("submit",addTransaction);