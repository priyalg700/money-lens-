// Variables to store our data
let budget = 0;
let bankBalance = 0;
let payments = [];
let limitReached = false;
let pendingAmount = 0;
let otp = 0;

// This function adds up all the payments made so far
// (payments stopped by the parent are not counted)
function getSpent() {
  let spent = 0;
  for (let item of payments) {
    if (item.status != "Stopped by parent") {
      spent = spent + item.amount;
    }
  }
  return spent;
}

// This function runs when the Save Setup button is clicked
function saveSetup() {
  budget = Number(document.getElementById("budget").value);
  bankBalance = Number(document.getElementById("bankBalance").value);

  if (budget <= 0) {
    document.getElementById("setupMsg").innerText = "Please enter a budget greater than 0.";
  } else if (bankBalance <= 0) {
    document.getElementById("setupMsg").innerText = "Please enter your bank balance.";
  } else {
    document.getElementById("setupMsg").innerText = "Setup saved! Your account is linked (demo).";
    updateStatus();
  }
}

// This function updates the Budget Status section
function updateStatus() {
  let spent = getSpent();
  let left = budget - spent;
  let percent = (spent / budget) * 100;

  // Find how many days are left in this month (including today)
  let today = new Date();
  let lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  let daysLeft = lastDay - today.getDate() + 1;

  let perDay = 0;
  if (left > 0) {
    perDay = Math.round(left / daysLeft);
  }

  document.getElementById("showBudget").innerText = budget;
  document.getElementById("showSpent").innerText = spent;
  document.getElementById("showLeft").innerText = left;
  document.getElementById("showDaily").innerText = perDay;
  document.getElementById("showBalance").innerText = bankBalance;

  let statusBox = document.getElementById("showStatus");

  if (percent >= 100) {
    statusBox.innerText = "Limit reached";
  } else if (percent >= 70) {
    statusBox.innerText = "Careful";
  } else {
    statusBox.innerText = "Safe";
  }
}

// This function runs when the Simulate UPI Payment button is clicked
function simulatePayment() {
  let amount = Number(document.getElementById("payAmount").value);
  let msg = document.getElementById("payMsg");

  if (budget <= 0) {
    msg.innerText = "Please save your setup first.";
  } else if (amount <= 0) {
    msg.innerText = "Please enter a valid payment amount.";
  } else if (amount > bankBalance) {
    msg.innerText = "Payment failed: not enough bank balance.";
  } else if (pendingAmount > 0) {
    msg.innerText = "Another payment is already waiting for your parent's approval.";
  } else if (limitReached == true) {
    // Limit is already reached, so this payment is stopped until the parent approves
    pendingAmount = amount;
    otp = Math.floor(1000 + Math.random() * 9000);

    msg.innerText = "Limit already reached! This UPI payment is stopped. An OTP has been sent to your parent. Enter it in the Parent Approval section.";
    document.getElementById("parentPhone").innerText = `SMS: Your child is trying to pay Rs. ${amount} after reaching the monthly limit. OTP to approve: ${otp}`;
  } else {
    recordPayment(amount, "Normal");
  }
}

// This function saves a payment in the list
function recordPayment(amount, status) {
  bankBalance = bankBalance - amount;

  let newPayment = {
    amount: amount,
    status: status,
    balanceAfter: bankBalance
  };
  payments.push(newPayment);

  let dailyAllowance = budget / 30;
  let days = Math.round((amount / dailyAllowance) * 10) / 10;
  let text = `Payment recorded. Rs. ${amount} = ${days} days of your pocket money.`;

  if (getSpent() >= budget) {
    limitReached = true;
    text = text + " Limit reached! From now on, every payment needs your parent's OTP.";
  }

  document.getElementById("payMsg").innerText = text;
  updateStatus();
  showHistory();
}

// This function runs when the Approve Payment button is clicked
function approvePayment() {
  let entered = Number(document.getElementById("enteredOtp").value);
  let msg = document.getElementById("approvalMsg");

  if (pendingAmount <= 0) {
    msg.innerText = "There is no payment waiting for approval.";
  } else if (entered == otp) {
    recordPayment(pendingAmount, "Approved by parent");
    pendingAmount = 0;
    otp = 0;
    document.getElementById("parentPhone").innerText = "No message yet.";
    msg.innerText = "OTP correct. Payment approved by parent and recorded.";
  } else {
    msg.innerText = "Wrong OTP. The payment is still stopped.";
  }
}

// This function runs when the Decline Payment button is clicked
function declinePayment() {
  let msg = document.getElementById("approvalMsg");

  if (pendingAmount <= 0) {
    msg.innerText = "There is no payment waiting for approval.";
  } else {
    let stopped = {
      amount: pendingAmount,
      status: "Stopped by parent",
      balanceAfter: bankBalance
    };
    payments.push(stopped);

    pendingAmount = 0;
    otp = 0;
    document.getElementById("parentPhone").innerText = "No message yet.";
    msg.innerText = "Payment declined. The UPI payment has been stopped.";
    showHistory();
  }
}

// This function runs when the Check Impact button is clicked
function checkImpact() {
  let price = Number(document.getElementById("price").value);
  let msg = document.getElementById("impactMsg");

  if (budget <= 0) {
    msg.innerText = "Please save your setup first.";
  } else if (price <= 0) {
    msg.innerText = "Please enter a valid price.";
  } else {

    let spent = getSpent();
    let dailyAllowance = budget / 30;
    let percent = Math.round((price / budget) * 100);
    let days = Math.round((price / dailyAllowance) * 10) / 10;
    let leftAfter = budget - spent - price;
    let verdict = "";

    if (limitReached == true) {
      verdict = "Your limit is already reached. This payment would need your parent's OTP.";
    } else if (leftAfter <= 0) {
      verdict = "This would reach your limit. Payments after that would need your parent's OTP.";
    } else if (spent + price >= budget * 0.7) {
      verdict = "Careful. You will be close to your limit.";
    } else {
      verdict = "Safe to buy.";
    }

    msg.innerText = `This is ${percent}% of your monthly budget and ${days} days of your pocket money. Budget left after buying: Rs. ${leftAfter}. ${verdict}`;
  }
}

// This function fills the Payment History table
function showHistory() {
  let body = document.getElementById("historyBody");
  body.innerHTML = "";

  let number = 1;
  for (let item of payments) {
    body.innerHTML = body.innerHTML + `<tr><td>${number}</td><td>${item.amount}</td><td>${item.status}</td><td>${item.balanceAfter}</td></tr>`;
    number = number + 1;
  }
}