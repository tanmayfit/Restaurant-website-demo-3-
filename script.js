// ===== Menu Data =====
const menuItems = [
  {
    name: "Paneer Tikka",
    category: "starter",
    price: "₹220",
    desc: "Tandoor mein grilled paneer, spices ke saath",
    img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200"
  },
  {
    name: "Chicken Seekh Kebab",
    category: "starter",
    price: "₹280",
    desc: "Minced chicken, taaza herbs ke saath grilled",
    img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200"
  },
  {
    name: "Butter Chicken",
    category: "main",
    price: "₹350",
    desc: "Creamy tomato gravy mein pakaya hua chicken",
    img: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=200"
  },
  {
    name: "Dal Makhani",
    category: "main",
    price: "₹240",
    desc: "Slow-cooked black lentils, makhan aur cream",
    img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200"
  },
  {
    name: "Paneer Butter Masala",
    category: "main",
    price: "₹280",
    desc: "Rich tomato gravy mein paneer cubes",
    img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200"
  },
  {
    name: "Gulab Jamun",
    category: "dessert",
    price: "₹120",
    desc: "Garma garam gulab jamun, sugar syrup mein",
    img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200"
  },
  {
    name: "Rasmalai",
    category: "dessert",
    price: "₹150",
    desc: "Malai aur elaichi ke saath soft rasmalai",
    img: "https://images.unsplash.com/photo-1606471191009-63994c53433b?w=200"
  },
  {
    name: "Masala Chai",
    category: "drinks",
    price: "₹60",
    desc: "Traditional Indian spiced tea",
    img: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200"
  },
  {
    name: "Fresh Lime Soda",
    category: "drinks",
    price: "₹80",
    desc: "Taaza nimbu, soda aur pudina ke saath",
    img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=200"
  }
];

// ===== Render Menu Cards =====
const menuGrid = document.getElementById('menuGrid');

function renderMenu(filter = 'all') {
  menuGrid.innerHTML = '';
  const filtered = filter === 'all' ? menuItems : menuItems.filter(item => item.category === filter);

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="menu-card-info">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <span class="price">${item.price}</span>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}
renderMenu();

// ===== Menu Filter Buttons =====
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.filter);
  });
});

// ===== Sticky Header on Scroll =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Scroll top button visibility
  if (window.scrollY > 400) {
    scrollTopBtn.style.display = 'flex';
  } else {
    scrollTopBtn.style.display = 'none';
  }
});

// ===== Mobile Hamburger Menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// ===== Testimonial Slider =====
const testimonialCards = document.querySelectorAll('.testimonial-card');
const sliderDotsContainer = document.getElementById('sliderDots');
let currentSlide = 0;

// Create dots dynamically
testimonialCards.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => showSlide(i));
  sliderDotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
  testimonialCards.forEach(card => card.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  testimonialCards[index].classList.add('active');
  dots[index].classList.add('active');
  currentSlide = index;
}

function nextSlide() {
  let next = (currentSlide + 1) % testimonialCards.length;
  showSlide(next);
}

// Auto slide every 4 seconds
setInterval(nextSlide, 4000);

// ===== Reservation Form =====
const reservationForm = document.getElementById('reservationForm');
const formMsg = document.getElementById('formMsg');

reservationForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const guests = document.getElementById('guests').value;

  if (!name || !phone || !date || !time || !guests) {
    formMsg.textContent = "Kripya sabhi fields bharein!";
    formMsg.style.color = "red";
    return;
  }

  // Yahan aap apna backend / API call add kar sakte ho
  formMsg.textContent = `Dhanyavaad ${name}! Aapki table ${date} ko ${time} baje ${guests} logon ke liye book ho gayi hai.`;
  formMsg.style.color = "green";

  reservationForm.reset();
});

// ===== Scroll to Top Button =====
const scrollTopBtn = document.getElementById('scrollTopBtn');
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Smooth Scroll for Nav Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
