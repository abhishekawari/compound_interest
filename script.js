// Predefined values
const principal = 45000;       // P: starting amount
const annualRate = 0.0357;     // r: 3.57% annual interest
const compoundsPerYear = 1;    // n: compounded once per year
const timeInYears = 3;         // t: duration in years

// Formula: A = P(1 + r/n)^(nt)
const amount =
  principal *
  Math.pow(
    1 + annualRate / compoundsPerYear,
    compoundsPerYear * timeInYears
  );

const formattedAmount = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2
}).format(amount);

// Show the answer on the webpage
document.querySelector("#years").textContent = timeInYears;
document.querySelector("#amount").textContent = formattedAmount;
document.querySelector("#details").textContent =
  `${principal.toLocaleString()} principal at ${(annualRate * 100).toFixed(2)}% interest, compounded annually.`;

// Required console output
console.log(
  `The compound interest after ${timeInYears} years is: ${formattedAmount}`
);