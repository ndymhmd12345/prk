const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

/* بيانات وهمية */
let users = [
    { username: "admin", password: "1234" }
];

let expenses = [];

/* LOGIN */
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username && u.password === password);

    if (!user) return res.json({ error: "invalid" });

    res.json({ token: "123456" });
});

/* ADD EXPENSE */
app.post("/add-expense", (req, res) => {
    expenses.push({
        ...req.body,
        time: new Date().toLocaleString()
    });

    res.json({ ok: true });
});

/* GET EXPENSES */
app.get("/expenses", (req, res) => {
    res.json(expenses);
});

/* الصفحة الرئيسية */
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public/index.html"));
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});