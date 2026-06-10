// ── EmailJS Init ────────────────────────────────────────
// Replace with your actual EmailJS public key
emailjs.init("YOUR_EMAILJS_PUBLIC_KEY");

// ── Cart State ──────────────────────────────────────────
const cart = {};   // { "Service Name": { price, qty } }

function addItem(name, price) {
  if (cart[name]) {
    cart[name].qty += 1;
  } else {
    cart[name] = { price, qty: 1 };
  }
  renderCart();
}

function removeItem(name, price) {
  if (cart[name]) {
    cart[name].qty -= 1;
    if (cart[name].qty <= 0) delete cart[name];
  }
  renderCart();
}

function renderCart() {
  const list  = document.getElementById('cart-list');
  const total = document.getElementById('total-amount');
  list.innerHTML = '';

  const keys = Object.keys(cart);
  if (keys.length === 0) {
    list.innerHTML = '<li class="empty-cart">No items added yet.</li>';
    total.textContent = '₹ 0';
    return;
  }

  let sum = 0;
  keys.forEach(name => {
    const { price, qty } = cart[name];
    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `<span>${name} x${qty}</span><span>₹ ${price * qty}</span>`;
    list.appendChild(li);
    sum += price * qty;
  });

  total.textContent = '₹ ' + sum;
}

// ── Book Now ────────────────────────────────────────────
function bookNow() {
  const name  = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const phone = document.getElementById('fphone').value.trim();
  const msg   = document.getElementById('confirm-msg');

  if (!name || !email || !phone) {
    msg.style.color = '#e74c3c';
    msg.textContent = 'Please fill in all fields before booking.';
    return;
  }

  if (Object.keys(cart).length === 0) {
    msg.style.color = '#e74c3c';
    msg.textContent = 'Please add at least one service to the cart.';
    return;
  }

  // Build order summary
  let orderSummary = '';
  let total = 0;
  Object.entries(cart).forEach(([svc, { price, qty }]) => {
    orderSummary += `${svc} x${qty} = ₹${price * qty}\n`;
    total += price * qty;
  });
  orderSummary += `\nTotal: ₹${total}`;

  // EmailJS send
  // Replace service_id and template_id with your actual EmailJS IDs
  emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
    to_name:       name,
    to_email:      email,
    phone:         phone,
    order_details: orderSummary,
    total_amount:  '₹ ' + total
  }).then(() => {
    console.log("Email sent successfully");
  }).catch(err => {
    console.warn("EmailJS error (check credentials):", err);
  });

  // Show thank you message regardless (email may need credentials)
  msg.style.color = '#27ae60';
  msg.textContent = 'Thank you for Booking the Service! We will get back to you soon!';

  // Reset form
  document.getElementById('fname').value  = '';
  document.getElementById('femail').value = '';
  document.getElementById('fphone').value = '';
  Object.keys(cart).forEach(k => delete cart[k]);
  renderCart();
}

// ── Newsletter Subscribe ─────────────────────────────────
function subscribe() {
  const name  = document.getElementById('nl-name').value.trim();
  const email = document.getElementById('nl-email').value.trim();
  const msg   = document.getElementById('nl-msg');

  if (!name || !email) {
    msg.style.color = '#ffe';
    msg.textContent = 'Please enter your name and email.';
    return;
  }

  msg.style.color = '#fff';
  msg.textContent = '🎉 Thanks for subscribing, ' + name + '! Stay tuned for updates.';
  document.getElementById('nl-name').value  = '';
  document.getElementById('nl-email').value = '';
}

// ── Mobile Nav Toggle ────────────────────────────────────
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}