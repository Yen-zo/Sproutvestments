/* Added local Save data
   for balance and demo card status
   Added CSV transaction importing functionality.
   Added transaction panel display functionality.

*/

// Load saved demo data
let balanceCents = Number(localStorage.getItem("balanceCents")) || 0;
let hasDemoCard = localStorage.getItem("hasDemoCard") === "true";

const balance = document.getElementById("balance");
const depositButton = document.getElementById("deposit-button");
const withdrawButton = document.getElementById("withdraw-button");
const status = document.getElementById("status");
const cardStatus = document.getElementById("card-status");
const setupButton = document.getElementById("setup-button");
const cardDialog = document.getElementById("card-dialog");
const cardForm = document.getElementById("card-form");
const cancelButton = document.getElementById("cancel-button");


function saveData() {
    localStorage.setItem("balanceCents", balanceCents);
    localStorage.setItem("hasDemoCard", hasDemoCard);
}

function updateDisplay() {
    balance.textContent = (balanceCents / 100).toLocaleString("en-US", {
        style: "currency",
        currency: "USD"
    });
    depositButton.disabled = !hasDemoCard;
    withdrawButton.disabled = !hasDemoCard || balanceCents < 100;

    saveData();
}

function deposit() {
    if (!hasDemoCard) return;
    balanceCents += 100;
    status.textContent = "$1.00 in demo funds deposited.";
    updateDisplay();
}

function withdraw() {
    if (!hasDemoCard || balanceCents < 100) return;
    balanceCents -= 100;
    status.textContent = "$1.00 in demo funds withdrawn.";
    updateDisplay();
}

cardForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hasDemoCard = true;
    cardStatus.textContent = "Demo card ending in 4242";
    setupButton.textContent = "View demo card";
    status.textContent = "Demo card ready. You can now deposit $1.";
    cardDialog.close();
    updateDisplay();
});

setupButton.addEventListener("click", () => cardDialog.showModal());
cancelButton.addEventListener("click", () => cardDialog.close());
depositButton.addEventListener("click", deposit);
withdrawButton.addEventListener("click", withdraw);

updateDisplay();

function parseCSV(text) {
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;

    text = text.replace(/^\uFEFF/, "");

    for (let i = 0; i < text.length; i++) {
        const char = text[i];

        if (char === '"') {
            if (quoted && text[i + 1] === '"') {
                field += '"';
                i++;
            } else {
                quoted = !quoted;
            }
        } else if (char === "," && !quoted) {
            row.push(field);
            field = "";
        } else if ((char === "\n" || char === "\r") && !quoted) {
            row.push(field);

            if (row.some(value => value.trim() !== "")) {
                rows.push(row);
            }

            row = [];
            field = "";

            if (char === "\r" && text[i + 1] === "\n") {
                i++;
            }
        } else {
            field += char;
        }
    }

    if (quoted) {
        throw new Error("Unclosed CSV quotation.");
    }

    row.push(field);

    if (row.some(value => value.trim() !== "")) {
        rows.push(row);
    }

    return rows;
}

if (hasDemoCard) {
    cardStatus.textContent = "Demo card ending in 4242";
    setupButton.textContent = "View demo card";
    status.textContent = "Demo card ready. You can now deposit $1.";
} else {
    cardDialog.showModal();
}

// Transaction importing
const csvFile = document.getElementById("csv-file");
const importButton = document.getElementById("import-button");
const importStatus = document.getElementById("import-status");

let importedTransactions = [];

async function importTransactions() {
    const file = csvFile.files[0];

    if (!file) {
        importStatus.textContent = "Please select a CSV file.";
        return;
    }

    try {
        const content = await file.text();
        const rows = parseCSV(content);

        const headers = rows.shift();

        if (!headers || !headers.includes("Amount") ||
            !headers.includes("Credit Debit Indicator") ||
            !headers.includes("Description")) {
            throw new Error("Invalid transaction format.");
        }

        if (rows.some(row => row.length !== headers.length)) {
            throw new Error("Invalid CSV row.");
        }

        importedTransactions = rows.map(row =>
            Object.fromEntries(
                headers.map((header, index) => [header, row[index]])
            )
        );

        importStatus.textContent =
            `${importedTransactions.length} transactions imported.`;
        displayTransactions();
    } catch (error) {
        console.error(error.name);
        importStatus.textContent = "Unable to import CSV file.";
    }
}

importButton.addEventListener("click", importTransactions);

function getTransactionDirection(transaction) {
    const indicator = transaction["Credit Debit Indicator"]
        ?.trim().toLowerCase();

    if (["credit", "c", "cr", "crdt"].includes(indicator)) {
        return "Credit";
    }

    if (["debit", "d", "dr", "dbit"].includes(indicator)) {
        return "Debit";
    }

    return "Unknown";
}

function displayTransactions() {
    const panel = document.getElementById("transaction-panel");
    const tbody = document.getElementById("transaction-body");
    const count = document.getElementById("transaction-count");

    const columns = [
        "Transaction Date",
        "Description",
        "Amount",
        "Credit Debit Indicator",
        "Category",
        "type",
        "Type Group",
        "Posting Date",
        "Reference",
        "Card Ending",
        "Instructed Currency",
        "Currency Exchange Rate",
        "Instructed Amount",
        "Check Serial Number",
        "Rewards Total",
        "Rewards Type"
    ];

    tbody.replaceChildren();

    const fragment = document.createDocumentFragment();

    importedTransactions.forEach(transaction => {
        const row = document.createElement("tr");
        const direction = getTransactionDirection(transaction);

        columns.forEach(column => {
            const cell = document.createElement("td");

            cell.textContent = column === "Credit Debit Indicator"
                ? direction
                : transaction[column] || "—";

            if (column === "Amount") {
                if (direction === "Credit") {
                    cell.classList.add("transaction-credit");
                } else if (direction === "Debit") {
                    cell.classList.add("transaction-debit");
                }
            }

            row.appendChild(cell);
        });

        fragment.appendChild(row);
    });

    tbody.appendChild(fragment);

    count.textContent =
        `${importedTransactions.length} transactions · Navy Federal`;

    panel.hidden = false;

    document.querySelector("main")
        .classList.add("transactions-open");
}