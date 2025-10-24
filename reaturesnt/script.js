// ===== MODAL =====
function showDetails(title, desc, img, price) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-desc').textContent = desc;
  document.getElementById('modal-img').src = img;
  document.getElementById('modal-price').textContent = price;
  document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

// ===== SEARCH =====
function filterMenu() {
  const input = document.getElementById('searchInput').value.toLowerCase();
  const cards = document.querySelectorAll('.card');

  cards.forEach(card => {
    const foodName = card.querySelector('h3').innerText.toLowerCase();
    card.style.display = foodName.includes(input) ? "block" : "none";
  });
}

// ===== CATEGORY FILTER =====
function filterCategory(category) {
  const cards = document.querySelectorAll('.card');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach(btn => btn.classList.remove('active'));

  if(category !== 'all') {
    cards.forEach(card => {
      card.style.display = card.dataset.category === category ? "block" : "none";
    });
  } else {
    cards.forEach(card => card.style.display = "block");
  }

  // Active button highlight
  event.target.classList.add('active');
}

// ===== DARK/LIGHT MODE =====
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
}
function sendMessage(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  alert(`ধন্যবাদ ${name}! ✅ আপনার বার্তা পাঠানো হয়েছে।`);
  document.querySelector(".contact-form").reset();
}
let cart = [];

function addToCart(itemName, price) {
  // যদি আগেই থাকে, quantity বাড়াও
  const existingItem = cart.find(item => item.name === itemName);
  if (existingItem) {
    existingItem.qty++;
  } else {
    cart.push({ name: itemName, price: price, qty: 1 });
  }
  alert(`${itemName} আপনার কার্টে যোগ হয়েছে ✅`);
  saveCart();
}
emailjs.init('UzbFfwNr_k-bSirMb');  // Public Key
emailjs.sendForm(
  'service_i7sac71',   // Service ID
  'template_q27bwdr',  // Template ID
  form
)



