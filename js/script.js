const calculateBtn = document.getElementById("calculateBtn");
const resultsEl = document.getElementById("results");
const statusBanner = document.getElementById("statusBanner");
const totalCostText = document.getElementById("totalCostText");
const budgetText = document.getElementById("budgetText");
const dayList = document.getElementById("dayList");

// Format numbers as USD 
const formatMoney = (amount) => {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD" });
};

// Validate user inputs 
const isValidInput = (days, dailySpending, budget) => {
  return (
    !Number.isNaN(days) &&
    !Number.isNaN(dailySpending) &&
    !Number.isNaN(budget) &&
    days >= 1 &&
    dailySpending >= 0 &&
    budget >= 0
  );
};

// Build daily cost list using a loop and DOM scripting 
const renderDayList = (days, dailySpending) => {
  dayList.textContent = "";

  for (let day = 1; day <= days; day++) {
    const runningTotal = day * dailySpending;
    const listItem = document.createElement("li");

    const daySpan = document.createElement("span");
    const dayStrong = document.createElement("strong");
    dayStrong.textContent = `Day ${day}`;
    daySpan.appendChild(dayStrong);
    daySpan.append(`: ${formatMoney(dailySpending)}`);

    const totalSpan = document.createElement("span");
    totalSpan.classList.add("running-total");
    totalSpan.textContent = `Running total: ${formatMoney(runningTotal)}`;

    listItem.appendChild(daySpan);
    listItem.appendChild(totalSpan);
    dayList.appendChild(listItem);
  }
};

// Handle the Calculate button click and update UI 
const handleCalculateClick = (event) => {
  event.preventDefault();

  const daysInput = document.getElementById("days");
  const dailySpendingInput = document.getElementById("dailySpending");
  const budgetInput = document.getElementById("budget");

  // Read .value and convert with Number()
  const days = Number(daysInput.value.trim());
  const dailySpending = Number(dailySpendingInput.value.trim());
  const budget = Number(budgetInput.value.trim());

  // Reset error styling before validating
  daysInput.classList.remove("invalid");
  dailySpendingInput.classList.remove("invalid");
  budgetInput.classList.remove("invalid");

  // Explicit if / else rejecting invalid inputs
  if (
    daysInput.value.trim() === "" ||
    dailySpendingInput.value.trim() === "" ||
    budgetInput.value.trim() === "" ||
    !isValidInput(days, dailySpending, budget)
  ) {
    if (daysInput.value.trim() === "" || Number.isNaN(days) || days < 1) {
      daysInput.classList.add("invalid");
    }
    if (dailySpendingInput.value.trim() === "" || Number.isNaN(dailySpending) || dailySpending < 0) {
      dailySpendingInput.classList.add("invalid");
    }
    if (budgetInput.value.trim() === "" || Number.isNaN(budget) || budget < 0) {
      budgetInput.classList.add("invalid");
    }

    statusBanner.textContent = "Please enter valid, non-negative numbers (at least 1 day).";
    resultsEl.classList.remove("hidden");
    dayList.textContent = "";
    totalCostText.textContent = "";
    budgetText.textContent = "";
  } else {
    // Calculation using arithmetic operators
    const totalCost = days * dailySpending;
    const difference = budget - totalCost;

    // Second condition changing the result message
    if (difference >= 0) {
      statusBanner.textContent = `You are under budget by ${formatMoney(difference)}!`;
    } else {
      statusBanner.textContent = `You are over budget by ${formatMoney(Math.abs(difference))}.`;
    }

    totalCostText.textContent = `Total Cost: ${formatMoney(totalCost)}`;
    budgetText.textContent = `Budget: ${formatMoney(budget)}`;

    renderDayList(days, dailySpending);
    resultsEl.classList.remove("hidden");
  }
};

// Safe event attachment without console errors
if (calculateBtn) {
  calculateBtn.addEventListener("click", handleCalculateClick);
}
