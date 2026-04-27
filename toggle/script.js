const toggleBtn = document.getElementById("toggle");

const basic = document.getElementById("basic");
const premium = document.getElementById("premium");

// toggleBtn.addEventListener("change", () => {
//   if (toggleBtn.checked) {
//     basic.textContent = "$100/year";
//     premium.textContent = "$500/year";
//   } else {
//     basic.textContent = "$10/month";
//     premium.textContent = "$50/month";
//   }
// });

const discount = 0.2; // 20%

const monthlyPrices = {
  basic: 10,
  premium: 50
};

toggleBtn.addEventListener("change", () => {
  if (toggleBtn.checked) {
    basic.textContent = `$${monthlyPrices.basic * 12 * (1 - discount)}/year`;
    premium.textContent = `$${monthlyPrices.premium * 12 * (1 - discount)}/year`;
  } else {
    basic.textContent = `$${monthlyPrices.basic}/month`;
    premium.textContent = `$${monthlyPrices.premium}/month`;
  }
});