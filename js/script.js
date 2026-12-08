// Source: Generated with assistance from Gemini AI, customized by Ssegirinya Gilbert Kintu (2026-B291-24307)

// ==========================================================
// INTERACTIVE FEATURE 1: Order & Free Delivery Calculator
// Found on: menu.html
// ==========================================================

// 1. Select the button from the HTML page
const calculateBtn = document.getElementById("calculate-btn");

// Check if the button exists on the current page before adding a click event
if (calculateBtn) {
  calculateBtn.addEventListener("click", calculateOrderTotal);
}

// 2. Function to calculate total cost and check delivery eligibility
function calculateOrderTotal() {
  // Variables storing unit prices in UGX
  const breadPrice = 5000;
  const mandaziPrice = 3000;
  const cakePrice = 45000;

  // Variables reading user input values and converting them to numbers
  const breadQty = Number(document.getElementById("qty-bread").value);
  const mandaziQty = Number(document.getElementById("qty-mandazi").value);
  const cakeQty = Number(document.getElementById("qty-cake").value);

  // Calculate total bill
  const totalCost = (breadQty * breadPrice) + (mandaziQty * mandaziPrice) + (cakeQty * cakePrice);
  const resultBox = document.getElementById("order-result");

  // Conditional logic (if / else if / else) to update the page
  if (totalCost <= 0) {
    resultBox.textContent = "Please select at least 1 item to calculate your order.";
    resultBox.style.borderLeftColor = "#d9822b";
  } else if (totalCost >= 15000) {
    resultBox.innerHTML = "Total: <strong>UGX " + totalCost.toLocaleString() + "</strong> — Congratulations! You qualify for <strong>FREE Campus Delivery</strong>.";
    resultBox.style.borderLeftColor = "#2e7d32";
  } else {
    const amountNeeded = 15000 - totalCost;
    resultBox.innerHTML = "Total: <strong>UGX " + totalCost.toLocaleString() + "</strong> — Add UGX " + amountNeeded.toLocaleString() + " more to unlock Free Campus Delivery (otherwise UGX 2,000 delivery fee applies).";
    resultBox.style.borderLeftColor = "#5c3317";
  }
}


// ==========================================================
// INTERACTIVE FEATURE 2: Live Oven Batch Status Checker
// Found on: contact.html
// ==========================================================

const batchBtn = document.getElementById("batch-btn");

if (batchBtn) {
  batchBtn.addEventListener("click", checkOvenBatch);
}

function checkOvenBatch() {
  // Get the current hour (0 to 23) from the user's device clock
  const now = new Date();
  const currentHour = now.getHours();
  const batchResult = document.getElementById("batch-result");

  // Bakery operates from 6 AM (6) to 9 PM (21)
  if (currentHour < 6 || currentHour >= 21) {
    batchResult.textContent = "Our ovens are resting for the night! Our first warm batch comes out at 7:00 AM tomorrow.";
  } else if (currentHour < 10) {
    batchResult.textContent = "Morning Batch is HOT right now! Next fresh batch comes out at 10:00 AM.";
  } else if (currentHour < 13) {
    batchResult.textContent = "Mid-Morning Batch is ready! Next fresh batch comes out at 1:00 PM.";
  } else if (currentHour < 16) {
    batchResult.textContent = "Afternoon Batch is fresh out of the oven! Next batch comes out at 4:00 PM.";
  } else {
    batchResult.textContent = "Evening Batch is warm and ready for dinner! Order before 8:30 PM for delivery.";
  }
}