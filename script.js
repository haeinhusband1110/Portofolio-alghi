 const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".navbar a");

menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("open");
  menuBtn.textContent = navbar.classList.contains("open") ? "✕" : "☰";
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});

// ================= KAMUS BAHASA (ID & EN) =================
const translations = {
  id: {
    nav_home: "Beranda",
    nav_about: "Tentang",
    nav_services: "Layanan",
    nav_portfolio: "Portofolio",
    nav_cert: "Sertifikat",
    nav_contact: "Kontak",
    home_eyebrow: "SELAMAT DATANG DI PORTOFOLIO SAYA",
    home_greeting: "Halo, saya",
    home_role_prefix: "Saya seorang",
    home_desc: "Saya Shahihul Alghifari Raharjo. Saya membuat website modern yang responsif dan mudah digunakan. Halaman ini dibangun menggunakan HTML, CSS, dan JavaScript dengan standar industri terbaik.",
    btn_contact: "Hubungi Saya",
    btn_projects: "Lihat Project",
    about_eyebrow: "TENTANG SAYA",
    about_title_1: "Tentang",
    about_title_2: "Saya",
    about_heading: "Siapa Saya?",
    about_desc: "Halo, saya Shahihul Alghifari Raharjo, biasa dipanggil Al atau Alzz. Saya adalah seorang pelajar dari SMK Krian 1 jurusan Rekayasa Perangkat Lunak (RPL) yang memiliki minat besar di bidang pengembangan web dan desain antarmuka. Saya selalu bersemangat mempelajari teknologi baru dan mengaplikasikannya ke dalam proyek nyata yang solutif.",
    about_cta: "Mari bekerja sama →",
    services_eyebrow: "APA YANG SAYA KERJAKAN",
    services_title_1: "Layanan",
    services_title_2: "Saya",
    srv_1_title: "Pengembangan Web",
    srv_1_desc: "Membangun website interaktif, dinamis, dan fungsional berstandar tinggi menggunakan HTML5, CSS3, dan JavaScript ES6+ modern.",
    srv_1_li1: "Clean & Modular Code",
    srv_1_li2: "Optimized Performance",
    srv_2_title: "Desain Responsif",
    srv_2_desc: "Memastikan tampilan tata letak website menyesuaikan secara mulus dan rapi di berbagai ukuran layar, mulai dari desktop, tablet, hingga smartphone.",
    srv_2_li1: "Mobile-First Approach",
    srv_2_li2: "Flexible Grid & Flexbox",
    srv_3_title: "Desain UI/UX",
    srv_3_desc: "Merancang antarmuka pengguna yang bersih, estetis, dan intuitif guna memberikan pengalaman berinternet yang sangat nyaman bagi pengunjung.",
    srv_3_li1: "User Centered Design",
    srv_3_li2: "Modern Color Palette",
    port_eyebrow: "HASIL PEKERJAAN",
    port_title_1: "Project",
    port_title_2: "Terbaru",
    proj_1_title: "Video Kangkung",
    proj_1_desc: "Dokumentasi video mendalam mengenai tugas praktik budidaya teknik menanam kangkung secara hidroponik dan konvensional.",
    proj_2_title: "Dashboard Blogger Artikel",
    proj_2_desc: "Tampilan antarmuka dashboard manajemen postingan blog yang memuat berbagai artikel edukatif tentang perangkat keras komputer.",
    proj_3_title: "Portofolio Personal",
    proj_3_desc: "Website portofolio personal interaktif dan responsif tingkat lanjut yang dirancang dari nol dengan fitur ganti bahasa dan tema.",
    cert_eyebrow: "PENCAPAIAN & KEAHLIAN",
    cert_title_1: "Sertifikat",
    cert_title_2: "Saya",
    cert_1_title: "Introduction to HTML",
    cert_1_issuer: "Penerbit: Sololearn",
    cert_1_desc: "Sertifikasi penyelesaian kursus dasar pemahaman teoretis dan praktis dalam menyusun struktur halaman web menggunakan HTML.",
    cert_2_title: "Introduction to CSS",
    cert_2_issuer: "Penerbit: Sololearn",
    cert_2_desc: "Sertifikasi penyelesaian kursus dalam menguasai styling, tata letak, dan desain estetika antarmuka web menggunakan CSS.",
    cert_3_title: "Pengantar Desain UI/UX",
    cert_3_issuer: "Penerbit: SMK Krian 1",
    cert_3_desc: "Pelatihan khusus mengenai prinsip dasar perancangan antarmuka pengguna digital, wireframing, dan kenyamanan navigasi pengguna.",
    contact_eyebrow: "HUBUNGI SAYA",
    contact_title_1: "Kontak",
    contact_title_2: "Saya",
    form_name: "Nama Lengkap",
    form_email: "Alamat Email",
    form_subject: "Subjek Pesan",
    form_message: "Tulis pesan kamu di sini...",
    form_submit: "Kirim Pesan",
    form_success: "✓ Pesan berhasil dikirim! Terima kasih telah menghubungi.",
    footer_text: "© 2026 Alzz Portfolio. Dibuat dengan HTML, CSS & JavaScript."
  },
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Services",
    nav_portfolio: "Portfolio",
    nav_cert: "Certificates",
    nav_contact: "Contact",
    home_eyebrow: "WELCOME TO MY PORTFOLIO",
    home_greeting: "Hi, I'm",
    home_role_prefix: "I am a",
    home_desc: "I'm Shahihul Alghifari Raharjo. I build modern, responsive, and user-friendly websites with top industry standards. This page is built using HTML, CSS, and JavaScript.",
    btn_contact: "Contact Me",
    btn_projects: "View Projects",
    about_eyebrow: "ABOUT ME",
    about_title_1: "About",
    about_title_2: "Me",
    about_heading: "Who Am I?",
    about_desc: "Hello, I'm Shahihul Alghifari Raharjo, usually called Al or Alzz. I am a Software Engineering (RPL) student at SMK Krian 1 with a strong passion for web development and UI design. I am always eager to learn new technologies and apply them to practical, solution-driven projects.",
    about_cta: "Let's work together →",
    services_eyebrow: "WHAT I DO",
    services_title_1: "My",
    services_title_2: "Services",
    srv_1_title: "Web Development",
    srv_1_desc: "Building interactive, dynamic, and high-standard functional websites using modern HTML5, CSS3, and JavaScript ES6+.",
    srv_1_li1: "Clean & Modular Code",
    srv_1_li2: "Optimized Performance",
    srv_2_title: "Responsive Design",
    srv_2_desc: "Ensuring website layouts adapt smoothly and neatly across various screen sizes, ranging from desktops and tablets to mobile phones.",
    srv_2_li1: "Mobile-First Approach",
    srv_2_li2: "Flexible Grid & Flexbox",
    srv_3_title: "UI/UX Design",
    srv_3_desc: "Designing clean, aesthetic, and intuitive user interfaces to provide visitors with a comfortable browsing experience.",
    srv_3_li1: "User Centered Design",
    srv_3_li2: "Modern Color Palette",
    port_eyebrow: "MY WORK",
    port_title_1: "Latest",
    port_title_2: "Projects",
    proj_1_title: "Water Spinach Video",
    proj_1_desc: "In-depth video documentation of a practical school assignment regarding hydroponic and conventional water spinach cultivation techniques.",
    proj_2_title: "Blogger Article Dashboard",
    proj_2_desc: "Blog post management dashboard interface featuring various educational articles about computer hardware.",
    proj_3_title: "Personal Portfolio",
    proj_3_desc: "An advanced responsive personal portfolio website built from scratch featuring language switching and dark/light themes.",
    cert_eyebrow: "ACHIEVEMENTS & SKILLS",
    cert_title_1: "My",
    cert_title_2: "Certificates",
    cert_1_title: "Introduction to HTML",
    cert_1_issuer: "Issuer: Sololearn",
    cert_1_desc: "Course completion certificate demonstrating theoretical and practical understanding of structuring web pages using HTML.",
    cert_2_title: "Introduction to CSS",
    cert_2_issuer: "Issuer: Sololearn",
    cert_2_desc: "Course completion certificate mastering styling, layout, and aesthetic web interface design using CSS.",
    cert_3_title: "Introduction to UI/UX Design",
    cert_3_issuer: "Issuer: SMK Krian 1",
    cert_3_desc: "Specialized training on core principles of digital user interface design, wireframing, and optimal user navigation comfort.",
    contact_eyebrow: "GET IN TOUCH",
    contact_title_1: "Contact",
    contact_title_2: "Me",
    form_name: "Full Name",
    form_email: "Email Address",
    form_subject: "Message Subject",
    form_message: "Write your message here...",
    form_submit: "Send Message",
    form_success: "✓ Message sent successfully! Thank you for reaching out.",
    footer_text: "© 2026 Alzz Portfolio. Built with HTML, CSS & JavaScript."
  }
};

// ================= LOGIKA GANTI BAHASA =================
const langBtn = document.getElementById("langBtn");
let currentLang = localStorage.getItem("lang") || "id";

function applyLanguage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  langBtn.textContent = lang === "id" ? "EN" : "ID";
  localStorage.setItem("lang", lang);
}

langBtn.addEventListener("click", () => {
  currentLang = currentLang === "id" ? "en" : "id";
  applyLanguage(currentLang);
});

applyLanguage(currentLang);

// ================= LOGIKA DARK / LIGHT MODE =================
const themeBtn = document.getElementById("themeBtn");
const themeIcon = themeBtn.querySelector("i");
let currentTheme = localStorage.getItem("theme") || "dark";

function applyTheme(theme) {
  if (theme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
    themeIcon.className = "bx bx-moon";
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeIcon.className = "bx bx-sun";
  }
  localStorage.setItem("theme", theme);
}

themeBtn.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(currentTheme);
});

applyTheme(currentTheme);

// ================= EFEK TEKS MENGETIK =================
const words = ["Web Developer", "Graphic Designer", "Programmer"];
const typingText = document.getElementById("typingText");

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!deleting) {
    charIndex++;
    typingText.textContent = currentWord.slice(0, charIndex);

    if (charIndex === currentWord.length) {
      deleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    charIndex--;
    typingText.textContent = currentWord.slice(0, charIndex);

    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, deleting ? 55 : 90);
}

typeEffect();

// ================= MENANDAI MENU AKTIF SAAT SCROLL =================
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const top = section.offsetTop - 180;
    if (window.scrollY >= top) current = section.id;
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ================= ANIMASI MUNCUL SAAT DI-SCROLL =================
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach(el => observer.observe(el));

// ================= MODAL DETAIL (ZOOM GAMBAR & TULISAN) =================
const imageModal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalCaption = document.getElementById("modalCaption");
const modalClose = document.getElementById("modalClose");

const clickableCards = document.querySelectorAll(".project-card, .cert-card, .service-card");

clickableCards.forEach(card => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    const title = card.querySelector("h3").textContent;
    const descEl = card.querySelector("p:not(.cert-issuer)");
    const desc = descEl ? descEl.textContent : "";
    
    const issuerEl = card.querySelector(".cert-issuer");
    const issuerText = issuerEl ? `<br><strong style="color: var(--primary); font-size: 0.9rem;">${issuerEl.textContent}</strong>` : "";

    imageModal.classList.add("active");
    modalTitle.textContent = title;
    modalCaption.innerHTML = desc + issuerText;

    if (img) {
      modalImg.style.display = "block";
      modalImg.src = img.src;
    } else {
      modalImg.style.display = "none";
    }
  });
});

modalClose.addEventListener("click", () => {
  imageModal.classList.remove("active");
});

imageModal.addEventListener("click", (e) => {
  if (e.target === imageModal) {
    imageModal.classList.remove("active");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    imageModal.classList.remove("active");
  }
});

// ================= DEMO FORM PENGIRIMAN PESAN =================
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", e => {
  e.preventDefault();
  formMessage.textContent = translations[currentLang].form_success;
  form.reset();

  setTimeout(() => {
    formMessage.textContent = "";
  }, 4000);
});