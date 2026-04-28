let express = require("express");
let bodyParser = require("body-parser");
let fs = require("fs");

const app = express();
app.use(express.static(__dirname));
app.use(bodyParser.urlencoded({ extended: true }));

// Load HTML file
app.get("/", (req, res) => {
   app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
    });
});

// Handle form submission
app.post("/protectaccess", (req, res) => {
    let name = req.body.name;
    let password = req.body.pw;
    let id = req.body.IDnumber;

    let nameValid = name && !/^\d+$/.test(name);

    let passwordValid = password.length >= 10 && /[A-Za-z]/.test(password) && /\d/.test(password);

    let idValid = /^(\d{3}-?){3}\d{3}$/.test(id) && !/[.]/.test(id);

    // Clean ID (remove dashes/dots)
    let cleanID = id.replace(/[-.]/g, "");

    // Mask password
    let maskedPassword = "*".repeat(password.length);

    let resultText = "";

    if (nameValid && passwordValid && idValid) {
        resultText = "Successful";
    } else {
        resultText = "Access Denied Invalid Data";
    }

    // Save to file
    let output = `${name}, ${maskedPassword}, ${cleanID}`;
    fs.writeFileSync("results.txt", output);

    // Display result
    let color = resultText === "Successful" ? "green" : "red";

    res.send(`
        <h1 style="color:${color}">${resultText}</h1>
        <p>${output}</p>
    `);
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});