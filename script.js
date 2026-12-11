// Demo state only. No payment processing or data storage.
let balanceCents = 0;
let hasDemoCard = false;

const balance = document.getElementById("balance");
const depositButton = document.getElementById("deposit-button");
const withdrawButton = document.getElementById("withdraw-button");
const status = document.getElementById("status");
const cardStatus = document.getElementById("card-status");
const setupButton = document.getElementById("setup-button");
const cardDialog = document.getElementById("card-dialog");
const cardForm = document.getElementById("card-form");
const cancelButton = document.getElementById("cancel-button");

function updateDisplay() {
    balance.textContent = (balanceCents / 100).toLocaleString("en-US", {
        style: "currency",
        currency: "USD"
    });
    depositButton.disabled = !hasDemoCard;
    withdrawButton.disabled = !hasDemoCard || balanceCents < 100;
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
cardDialog.showModal();
