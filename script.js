// Select necessary DOM elements
const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const tipButtons = document.querySelectorAll(".tip-button");
const customTipInput = document.getElementById("customInput");
const tipAmountDisplay = document.getElementById("tip-amount");
const totalDisplay = document.getElementById("total");
const resetButton = document.getElementById("reset");

let selectedTip = 0;

// Calculate and display results
function calculateTip() {
  const bill = parseFloat(billInput.value) || 0;
  const people = parseInt(peopleInput.value, 10) || 0;

  if (people > 0) {
    const tipAmount = (bill * selectedTip) / 100 / people;
    const totalPerPerson = bill / people + tipAmount;

    tipAmountDisplay.textContent = `$${tipAmount.toFixed(2)}`;
    totalDisplay.textContent = `$${totalPerPerson.toFixed(2)}`;

    clearPeopleInputError();
  } else {
    tipAmountDisplay.textContent = "$0.00";
    totalDisplay.textContent = "$0.00";

    // Only show an error if the user has entered an invalid value
    if (peopleInput.value !== "") {
      showPeopleInputError();
    } else {
      clearPeopleInputError();
    }
  }
}

// Display people input error
function showPeopleInputError() {
  const errorMessage = document.querySelector(".error-message");

  peopleInput.classList.add("error");
  peopleInput.setAttribute("aria-invalid", "true");

  if (!errorMessage) {
    const errorElement = document.createElement("p");

    errorElement.textContent = "Can't be zero";
    errorElement.classList.add("error-message");

    peopleInput.parentElement.appendChild(errorElement);
  }
}

// Clear people input error
function clearPeopleInputError() {
  const errorMessage = document.querySelector(".error-message");

  peopleInput.classList.remove("error");
  peopleInput.removeAttribute("aria-invalid");

  if (errorMessage) {
    errorMessage.remove();
  }
}

// Handle preset tip button clicks
function handleTipButtonClick(event) {
  // Remove selected styling from all preset buttons
  tipButtons.forEach((button) => {
    button.classList.remove("selected");
  });

  // Clear custom tip input
  customTipInput.value = "";

  // Highlight selected button
  const button = event.currentTarget;
  button.classList.add("selected");

  // Get selected percentage
  selectedTip = parseFloat(button.textContent) || 0;

  calculateTip();
  updateResetButtonState();
}

// Handle custom tip input
function handleCustomTipInput() {
  // Remove selected styling from preset buttons
  tipButtons.forEach((button) => {
    button.classList.remove("selected");
  });

  // Update selected tip percentage
  selectedTip = parseFloat(customTipInput.value) || 0;

  calculateTip();
  updateResetButtonState();
}

// Reset calculator
function resetCalculator() {
  billInput.value = "";
  peopleInput.value = "";
  customTipInput.value = "";

  tipButtons.forEach((button) => {
    button.classList.remove("selected");
  });

  selectedTip = 0;

  tipAmountDisplay.textContent = "$0.00";
  totalDisplay.textContent = "$0.00";

  clearPeopleInputError();
  updateResetButtonState();
}

// Update reset button state
function updateResetButtonState() {
  const billValue = parseFloat(billInput.value) || 0;
  const peopleValue = parseFloat(peopleInput.value) || 0;

  const tipSelected =
    Array.from(tipButtons).some((button) =>
      button.classList.contains("selected")
    ) || customTipInput.value.trim() !== "";

  const hasValues = billValue > 0 || peopleValue > 0 || tipSelected;

  resetButton.disabled = !hasValues;
  resetButton.style.opacity = hasValues ? "1" : "0.5";
}

// Event listeners
billInput.addEventListener("input", calculateTip);
peopleInput.addEventListener("input", calculateTip);

tipButtons.forEach((button) => {
  button.addEventListener("click", handleTipButtonClick);
});

customTipInput.addEventListener("input", handleCustomTipInput);

resetButton.addEventListener("click", resetCalculator);

// Update reset button on initial page load
updateResetButtonState();
