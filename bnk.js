'use strict';

// DECLARE VARIABLES
let userName = document.getElementById('input-name');
let userPin = document.getElementById('pin');
let form = document.querySelector('.form');
let charts = document.querySelector(".chart");
let transfer = document.querySelector(".transfers");
let loans = document.querySelector(".looan");
let recieverr = document.querySelector(".reciever");

// USER ACCOUNT
let accName = [
  {
    name: "Zebdiel otoo kabu",
    movements: [5000, -150, -790, 3400],
    interestRate: 1.5,
    pin: 7777,
  }
];

userName.addEventListener("keydown", handleLogin);
userPin.addEventListener("keydown", handleLogin);

function handleLogin(e) {
  if (e.key === "Enter") {
    e.preventDefault();

    let userText = userName.value.trim();
    let pin = Number(userPin.value);
    let matched = accName.find(acc => acc.name === userText && acc.pin === pin);

    if (!matched) {
      alert("❌ Wrong username or Pin");
      return;
    }

    let frstname = matched.name.split(" ")[0];
    alert(`✅ Logged in successfully as ${frstname}`);
    form.style.opacity = "0";

    // --- CALCULATE ACCOUNT INFO ---
    let deposit = matched.movements.filter(mov => mov > 0);
    let withdrawals = matched.movements.filter(mov => mov < 0);
    let balance = matched.movements.reduce((a, b) => a + b, 0);
    let totalDeposit = deposit.reduce((a, b) => a + b, 0);
    let totalWithdrawal = withdrawals.reduce((a, b) => a + b, 0);

    // --- DISPLAY ACCOUNT DASHBOARD ---
    let chart = document.createElement("div");
    chart.classList.add("dashboard");
    chart.innerHTML = `
      <h4>${frstname}'s Account</h4>
      <p><strong>Deposit:</strong> ${totalDeposit}</p>
      <p><strong>Withdrawals:</strong> ${totalWithdrawal}</p>
      <p><strong>Balance:</strong> <span class="balance">${balance}</span></p>
      <ul>
        ${matched.movements.map(mov => `<li>${mov > 0 ? "Deposit" : "Withdrawal"}: ${mov}</li>`).join("")}
      </ul>
    `;
    charts.appendChild(chart);

    // --- TRANSFER SECTION ---
    let transfers = document.createElement("div");
    transfers.classList.add("dash");
    transfers.innerHTML = `
      <h4>Transfer Money</h4>
      <div class="inputs">
        <input type="text" placeholder="Send To" class="send-to">
        <input type="text" class="amount" placeholder="Amount">
        <div class="transfer-arrow"><h4>&rarr;</h4></div>
      </div>
      <div class="text">
        <h5>Transfer to</h5>
        <h5>Amount</h5>
      </div>
    `;
    transfer.appendChild(transfers);

    // --- TRANSFER LOGIC ---
    let transferArrow = transfers.querySelector(".transfer-arrow");
    let balanceDisplay = chart.querySelector(".balance");

    transferArrow.addEventListener('click', function () {
      let recipientInput = transfers.querySelector(".send-to");
      let amountInput = transfers.querySelector(".amount");

      let recipient = recipientInput.value.trim();
      let amount = Number(amountInput.value.trim());

      if (!recipient || !amount || amount <= 0) {
        alert("⚠️ Please fill in all fields properly");
        return;
      }

      if (amount > balance) {
        alert("❌ Not enough funds in your account");
        return;
      }

      // Update balance and movements
      matched.movements.push(amount);
      balance -= amount;
      balanceDisplay.textContent = balance;

      // Show in receiver section
      let client = document.createElement("div");
      client.classList.add("clients");
      client.innerHTML = `
        <div class="recievers"></div>
        <h6>Client Name</h6> <h4>${recipient}</h4>
        <h6>Amount Received</h6> <h4>${amount}</h4>
      `;
      recieverr.appendChild(client);

      alert(`💸 Sent ${amount} to ${recipient}`);

      // Clear inputs
      recipientInput.value = "";
      amountInput.value = "";
    });

    // --- LOAN SECTION ---
    let requestloan = document.createElement("div");
    requestloan.classList.add("loan");
    requestloan.innerHTML = `
      <h4>Request Loan</h4>
      <div class="input2">
        <input type="text" placeholder="Loan Amount">
      </div>
      <div class="text">
        <h5>Amount</h5>
      </div>
    `;
    loans.appendChild(requestloan);
  }
}
