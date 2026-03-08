const certificatesData = [
    { img: "assets/a.jpg" },
    { img: "assets/b.jpg"},
    { img: "assets/c.jpg"},
    { img: "assets/d.jpg"},
    { img: "assets/e.jpg"},
    { img: "assets/f.jpg"},
    { img: "assets/g.jpg"},
    { img: "assets/h.jpg"},
    { img: "assets/j.jpg"},
    { img: "assets/k.jpg"},
];

const projectsData = [
    {
        title: "Vanture - Travel Platform",
        image: "assets/projet 1.png",
        description: "A modern travel booking platform with destination exploration, trip planning, and seamless booking experience. Features include interactive maps, real-time availability, secure payment processing, and comprehensive travel guides.",
        link: "https://vanture-amber.vercel.app/"
    },
    {
        title: "FoodMan - Food Delivery",
        image: "assets/projet 2.png",
        description: "A food delivery application with restaurant listings, menu browsing, cart management, and order tracking. Includes real-time order updates, multiple payment options, and customer reviews system.",
        link: "https://foodman-smoky.vercel.app/"
    },
    {
        title: "BKSHOP - E-commerce Store",
        image: "assets/projet 3.png",
        description: "A complete e-commerce platform with product catalog, shopping cart, checkout process, and payment integration. Features include product filtering, user reviews, wishlist functionality, and order history.",
        link: "https://nbs15.github.io/BKSHOP/"
    }
];

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const navbar = document.querySelector(".navbar");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
        });
    });
}

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll(".about, .skills, .projects, .certifications, .contact, .project__card, .skill__category, .cert__card, .stat, .contact__item").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
});

const progressBars = document.querySelectorAll(".progress__bar");
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.style.width;
            bar.style.width = "0";
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
            progressObserver.unobserve(bar);
        }
    });
}, { threshold: 0.5 });

progressBars.forEach(bar => {
    progressObserver.observe(bar);
});

const contactForm = document.querySelector(".contact__form");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        if (name && email && message) {
            alert("Thank you for your message! I will get back to you soon.");
            contactForm.reset();
        } else {
            alert("Please fill in all fields.");
        }
    });
}

window.addEventListener("scroll", () => {
    let current = "";
    const sections = document.querySelectorAll("section, header");
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });

    document.querySelectorAll(".nav__links a").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").slice(1) === current) {
            link.style.color = "var(--accent-color)";
        } else {
            link.style.color = "var(--text-light)";
        }
    });
});

window.addEventListener("scroll", () => {
    const heroImage = document.querySelector(".hero__image img");
    if (heroImage) {
        const scrollPosition = window.pageYOffset;
        heroImage.style.transform = `translateY(${scrollPosition * 0.3}px)`;
    }
});

document.addEventListener("mousemove", (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    const cards = document.querySelectorAll(".project__card, .skill__category, .cert__card");
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;
        
        const angle = Math.atan2(e.clientY - cardCenterY, e.clientX - cardCenterX);
        const distance = 20;
        
        card.style.setProperty("--mouse-x", `${Math.cos(angle) * distance}px`);
        card.style.setProperty("--mouse-y", `${Math.sin(angle) * distance}px`);
    });
});

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const h3 = entry.target.querySelector("h3");
            const text = h3.textContent;
            const number = parseInt(text);
            
            if (!isNaN(number)) {
                animateCounter(h3, number);
            }
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll(".stat").forEach(stat => {
    statsObserver.observe(stat);
});

const scrollTopBtn = document.createElement("button");
scrollTopBtn.innerHTML = '<i class="ri-arrow-up-line"></i>';
scrollTopBtn.className = "scroll-top-btn";
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #00d4ff, #7c3aed);
    border: none;
    color: white;
    cursor: pointer;
    z-index: 999;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    box-shadow: 0 8px 32px rgba(0, 212, 255, 0.3);
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = "flex";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

scrollTopBtn.addEventListener("mouseenter", function() {
    this.style.transform = "scale(1.1)";
});

scrollTopBtn.addEventListener("mouseleave", function() {
    this.style.transform = "scale(1)";
});

const cursor = document.createElement("div");
cursor.className = "custom-cursor";
cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 2px solid #00d4ff;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    display: none;
    box-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
`;

document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX - 10 + "px";
    cursor.style.top = e.clientY - 10 + "px";
    cursor.style.display = "block";
});

document.addEventListener("mouseleave", () => {
    cursor.style.display = "none";
});

document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", function(e) {
        // Only create ripple effect for non-link buttons or if it's not a link click
        if (!this.hasAttribute('href')) {
            const ripple = document.createElement("span");
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;
            
            this.style.position = "relative";
            this.style.overflow = "hidden";
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        }
    });
});

const style = document.createElement("style");
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

const loadMoreBtn = document.getElementById("load-more-certs");
const modal = document.getElementById("certs-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalGrid = document.getElementById("modal-certs-grid");

if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
        modal.classList.add("active");
        loadCertificates();
    });
}

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
        modal.classList.remove("active");
    });
}

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
        }
    });
}

function loadCertificates() {
    if (!modalGrid) return;
    
    modalGrid.innerHTML = "";
    certificatesData.forEach((cert, index) => {
        const certCard = document.createElement("div");
        certCard.className = "modal__cert-card";
        certCard.style.animation = `slideUp ${0.3 + index * 0.05}s ease`;
        certCard.innerHTML = `
            <img src="${cert.img}" alt="${cert.title}" />
            <div class="modal__cert-info">
                <h3>${cert.title}</h3>
                <p>${cert.desc}</p>
            </div>
        `;
        
        certCard.addEventListener("click", () => {
            showCertificateDetail(cert);
        });
        
        modalGrid.appendChild(certCard);
    });
}

function showCertificateDetail(cert) {
    const detailModal = document.createElement("div");
    detailModal.className = "detail-modal detail-modal--certificate active";
    detailModal.innerHTML = `
        <div class="detail-modal__content">
            <div class="detail-modal__header">
                <h2>${cert.title}</h2>
                <button class="detail-modal__close">
                    <i class="ri-close-line"></i>
                </button>
            </div>
            <div class="detail-modal__body">
                <img src="${cert.img}" alt="${cert.title}" class="detail-modal__image" />
            </div>
        </div>
    `;
    
    document.body.appendChild(detailModal);
    
    const closeBtn = detailModal.querySelector(".detail-modal__close");
    closeBtn.addEventListener("click", () => {
        detailModal.remove();
    });
    
    detailModal.addEventListener("click", (e) => {
        if (e.target === detailModal) {
            detailModal.remove();
        }
    });
}

document.querySelectorAll(".certifications__grid .cert__card").forEach((card, index) => {
    card.style.cursor = "pointer";
    card.addEventListener("click", () => {
        const cert = certificatesData[index];
        if (cert) {
            showCertificateDetail(cert);
        }
    });
});

document.querySelectorAll(".project__card").forEach(card => {
    card.style.cursor = "pointer";
    card.addEventListener("click", () => {
        const projectIndex = parseInt(card.dataset.project, 10);
        const project = projectsData[projectIndex];

        if (project?.link) {
            window.open(project.link, "_blank", "noopener,noreferrer");
        }
    });
});

console.log("🚀 Portfolio loaded with project and certificate detail modals!");
