const services = [
    { id: 1, name: "Umumiy Tibbiyot", desc: "Kasalliklarning oldini olish va davolash", icon: "🩺" },
    { id: 2, name: "Kardiologiya", desc: "Yurak va qon tomir kasalliklari", icon: "❤️" },
    { id: 3, name: "Nevrologiya", desc: "Nerv sistemasi kasalliklari", icon: "🧠" },
    { id: 4, name: "Pediatriya", desc: "Bolalar kasalliklari", icon: "👶" },
    { id: 5, name: "Dermatologiya", desc: "Terii kasalliklari", icon: "🧴" },
    { id: 6, name: "Ginekologiya", desc: "Ayollar kasalliklari", icon: "🌸" },
    { id: 7, name: "Stomatologiya", desc: "Tish va og'iz bo'shlig'i", icon: "🦷" },
    { id: 8, name: "Oftalmologiya", desc: "Ko'z kasalliklari", icon: "👁️" }
];

const doctors = [
    { id: 1, name: "Dr. Ahmadjon", specialty: "Terapevt", rating: 4.9, experience: "15 yil", emoji: "👨‍⚕️" },
    { id: 2, name: "Dr. Nilufar", specialty: "Kardiolog", rating: 4.8, experience: "12 yil", emoji: "👩‍⚕️" },
    { id: 3, name: "Dr. Bahodir", specialty: "Nevrolog", rating: 4.9, experience: "10 yil", emoji: "👨‍⚕️" },
    { id: 4, name: "Dr. Dilshoda", specialty: "Pediatr", rating: 4.8, experience: "8 yil", emoji: "👩‍⚕️" },
    { id: 5, name: "Dr. Samandar", specialty: "Dermatolog", rating: 4.7, experience: "7 yil", emoji: "👨‍⚕️" },
    { id: 6, name: "Dr. Malika", specialty: "Ginekolog", rating: 4.9, experience: "14 yil", emoji: "👩‍⚕️" }
];

const departments = [
    { id: 1, name: "Terapevtika", desc: "Umumiy muolaja", icon: "🩺" },
    { id: 2, name: "Kardiologiya", desc: "Yurak kasalliklari", icon: "❤️" },
    { id: 3, name: "Nevrologiya", desc: "Nerv sistemasi", icon: "🧠" },
    { id: 4, name: "Pediatriya", desc: "Bolalar bo'limi", icon: "👶" },
    { id: 5, name: "Jarrohlik", desc: "Operatsiyalar", icon: "🔬" },
    { id: 6, name: "Laboratoriya", desc: "Tahliklar", icon: "🧪" },
    { id: 7, name: "Rentgen", desc: "Diagnostika", icon: "📸" },
    { id: 8, name: "Fizioterapiya", desc: "Davolash", icon: "💆" }
];

function renderServices() {
    const grid = document.getElementById('servicesGrid');
    grid.innerHTML = services.map(s => `
        <div class="service-card">
            <div class="icon">${s.icon}</div>
            <h3>${s.name}</h3>
            <p>${s.desc}</p>
        </div>
    `).join('');
}

function renderDoctors() {
    const grid = document.getElementById('doctorsGrid');
    grid.innerHTML = doctors.map(d => `
        <div class="doctor-card">
            <div class="doctor-img">${d.emoji}</div>
            <div class="doctor-info">
                <h3>${d.name}</h3>
                <p class="specialty">${d.specialty}</p>
                <div class="rating">${'★'.repeat(Math.floor(d.rating))}${'☆'.repeat(5 - Math.floor(d.rating))} ${d.rating}</div>
                <p style="color:#666;font-size:0.85rem;margin-bottom:15px;">Tajriba: ${d.experience}</p>
                <button class="btn-secondary" onclick="bookDoctor('${d.name}')">Qabulga yozilish</button>
            </div>
        </div>
    `).join('');
}

function renderDepartments() {
    const grid = document.getElementById('departmentsGrid');
    grid.innerHTML = departments.map(d => `
        <div class="department-card" onclick="viewDepartment('${d.name}')">
            <div class="icon">${d.icon}</div>
            <h3>${d.name}</h3>
            <p>${d.desc}</p>
        </div>
    `).join('');
}

function bookDoctor(doctorName) {
    const form = document.querySelector('.appointment-form');
    const select = form.querySelector('select');
    select.value = doctorName.includes('Dr. ') ? doctorName.replace('Dr. ', '').toLowerCase() : doctorName.toLowerCase();
    document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' });
}

function viewDepartment(deptName) {
    alert(`${deptName} bo'limi haqida batafsil ma'lumot:\n\nBu bo'limda yuqori malakali shifokorlar va zamonaviy uskunalar bilan davolash xizmatlari ko'rsatiladi.`);
}

document.querySelector('.appointment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('So\'rovingiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.');
    e.target.reset();
});

document.querySelectorAll('.doctor-card, .service-card, .department-card').forEach(card => {
    card.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') {
            card.style.transform = 'scale(0.98)';
            setTimeout(() => card.style.transform = '', 200);
        }
    });
});

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

renderServices();
renderDoctors();
renderDepartments();