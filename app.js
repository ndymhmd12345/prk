const API = "http://localhost:3000";

let data = [];
let chart;

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    fetch(API + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: user, password: pass })
    })
    .then(res => res.json())
    .then(res => {
        if (res.token) {
            localStorage.setItem("token", res.token);

            document.getElementById("loginBox").style.display = "none";
            document.getElementById("app").style.display = "block";

            loadExpenses();
        } else {
            alert("Login failed");
        }
    })
    .catch(() => alert("Server error"));
}

function addExpense() {
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;

    if (!amount) return;

    fetch(API + "/add-expense", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": localStorage.getItem("token")
        },
        body: JSON.stringify({ amount, category })
    })
    .then(() => {
        document.getElementById("amount").value = "";
        loadExpenses();
    })
    .catch(() => alert("Error adding expense"));
}

function loadExpenses() {
    fetch(API + "/expenses")
        .then(res => res.json())
        .then(res => {
            data = res;
            render();
        })
        .catch(() => alert("Error loading data"));
}

function render() {
    const list = document.getElementById("list");
    let total = 0;

    list.innerHTML = "";

    data.forEach(item => {
        total += Number(item.amount);

        list.innerHTML += `
        <div class="item">
            <div>${item.category} - ${item.amount}</div>
            <div>${item.time}</div>
        </div>`;
    });

    document.getElementById("total").innerText = total;
}

/* ✅ دي أهم واحدة كانت ناقصة */
window.onload = function () {
    if (localStorage.getItem("token")) {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("app").style.display = "block";
        loadExpenses();
    }
};