document.querySelector(".order-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const prices = {
    "Hot Beverages": 50,
    "Cold Beverages": 110,
    "Refreshment": 90,
    "Special Combos": 200,
    "Dessert": 120,
    "Burger & French Fries": 150
  };

  const inputs = document.querySelectorAll(".order-form input[type='number']");
  const billSection = document.querySelector(".bill-section");
  const billOutput = document.getElementById("billOutput");
  const billMessage = document.getElementById("billMessage");

  let total = 0;
  let hasOrder = false;
  let html = `
    <div class="bill-header">
      <span class="bill-item">Item</span>
      <span class="bill-qty">Qty</span>
      <span class="bill-price">Price</span>
    </div>
  `;

  inputs.forEach(input => {
    const qty = parseInt(input.value);
    const item = input.dataset.item;
    if (qty > 0) {
      hasOrder = true;
      const price = prices[item] * qty;
      total += price;
      html += `
        <div class="bill-row">
          <span class="bill-item">${item}</span>
          <span class="bill-qty">${qty}</span>
          <span class="bill-price">₹${price}</span>
        </div>
      `;
    }
  });

  if (!hasOrder) {
    billSection.classList.add("hidden"); // hide bill
    billMessage.textContent = "⚠️ Please select at least one item to generate the bill.";
    billMessage.classList.add("warning");
    billMessage.classList.remove("success");
    return;
  }

  // Show bill if items ordered
  billSection.classList.remove("hidden");

  html += `
    <div class="bill-total">
      <span class="bill-item">Total</span>
      <span class="bill-qty"></span>
      <span class="bill-price">₹${total}</span>
    </div>
  `;

  billOutput.innerHTML = html;
  billMessage.textContent = "✅ Your order is preparing. It will be delivered soon!";
  billMessage.classList.remove("warning");
  billMessage.classList.add("success");
});
