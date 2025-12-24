import { menuArray } from './data.js'

const menuEl = document.getElementById('menu')
const orderEl = document.getElementById('order')

let orderItems = [] // will store ids (or items)

function getMenuHtml() {
  return menuArray.map(item => {
    return `
      <div class="menu-item">
        <div class="item-left">
          <div class="item-emoji">${item.emoji}</div>
          <div class="item-info">
            <div class="item-title">${item.name}</div>
            <div class="item-desc">${item.ingredients.join(', ')}</div>
            <div class="item-price">$${item.price}</div>
          </div>
        </div>
        <button class="add-btn" data-id="${item.id}">+</button>
      </div>
    `
  }).join('')
}

function renderOrder() {
  if (orderItems.length === 0) {
    orderEl.classList.add('hidden')
    orderEl.innerHTML = ''
    return
  }

  orderEl.classList.remove('hidden')

  const rowsHtml = orderItems.map(item => {
    return `
      <div class="order-row">
        <div class="order-left">
          <div>${item.name}</div>
          <button class="order-remove" data-remove-id="${item.id}">remove</button>
        </div>
        <div>$${item.price}</div>
      </div>
    `
  }).join('')

  const total = orderItems.reduce((sum, item) => sum + item.price, 0)

  orderEl.innerHTML = `
    <div class="order-title">Your order</div>
    ${rowsHtml}
    <hr class="order-divider" />
    <div class="order-total">
      <div>Total price:</div>
      <div>$${total}</div>
    </div>
    <button class="styled-btn" id="complete-order-btn">Complete order</button>
  `
}

// Event delegation: handle + clicks and remove clicks
document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('.add-btn')
  const removeBtn = e.target.closest('.order-remove')

  if (addBtn) {
    const id = Number(addBtn.dataset.id)
    const item = menuArray.find(i => i.id === id)
    if (!item) return

    orderItems.push(item)        // add item
    renderOrder()
  }

  if (removeBtn) {
    const id = Number(removeBtn.dataset.removeId)
    const index = orderItems.findIndex(i => i.id === id)
    if (index > -1) {
      orderItems.splice(index, 1) // remove one instance
      renderOrder()
    }
  }
})

menuEl.innerHTML = getMenuHtml()
renderOrder()

const modalOverlay = document.getElementById("modal-overlay");
document.addEventListener("click", (e) => {
  if (e.target.id === "complete-order-btn") openModal();
});
const payForm = document.getElementById("pay-form");

function openModal() {
  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
  document.getElementById("name").focus();
}

function closeModal() {
  modalOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

// click outside modal closes it
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});

// ESC closes it
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

payForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const customerName = document.getElementById("name").value.trim();

  closeModal();

  // clear the order data
  orderItems = [];

  // replace "Your order" section with thank-you message
  orderEl.classList.remove("hidden");
  orderEl.innerHTML = `
    <div class="thank-you">
      Thanks, ${customerName}! Your order is on its way!
    </div>
  `;
});