let total = 0;

function addExpense() {
    let name=document.getElementById("name").value;
    let amount=Number(document.getElementById("amount").value);

    if(name===""||amount<= 0) {
        alert("Enter valid details");
        return;
    }

    let li=document.createElement("li");
    li.innerHTML = `${name} - ₹${amount}
        <button onclick="deleteExpense(this, ${amount})">Delete</button>`;

    document.getElementById("expenseList").appendChild(li);

    total += amount;
    document.getElementById("total").innerText = total;
    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
}
function deleteExpense(button,amount){
    button.parentElement.remove();

    total-=amount;
    document.getElementById("total").innerText=total;
}