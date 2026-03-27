// Initialize AOS
AOS.init({ duration: 1000, once: true });

// 1. IMPROVED SMOOTH SCROLLING
function smoothScroll(targetId) {
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
        const offset = 20; 
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = targetElement.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}        

// Adjust video opacity based on theme
const video = document.getElementById('bg-video');
if (video) {
    video.style.opacity = document.body.classList.contains('light-theme') ? '0.1' : '0.3';
};

// 3. AUTO-HIDE SIDE NAV ON SCROLL
let lastScrollTop = 0;
const sideNav = document.querySelector('.nav-extension');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop) {
        sideNav.style.opacity = '0.5';
    } else {
        sideNav.style.opacity = '1';
    }
    lastScrollTop = scrollTop;
});

// 2. THEME SWITCHER
const themeCheckbox = document.getElementById('theme-checkbox');
if (themeCheckbox) {
    if (localStorage.getItem('bmsit-theme') === 'light') {
        document.body.classList.add('light-theme');
        themeCheckbox.checked = true;
    }

    themeCheckbox.addEventListener('change', () => {
        document.body.classList.toggle('light-theme');
        if (document.body.classList.contains('light-theme')) {
            localStorage.setItem('bmsit-theme', 'light');
        } else {
            localStorage.setItem('bmsit-theme', 'dark');
        }
        if (video) {
            video.style.opacity = themeCheckbox.checked ? '0.05' : '0.15';
        }
    });

    if (video) {
        video.style.opacity = themeCheckbox.checked ? '0.05' : '0.15';
    }
}

// Custom Cursor Glow
const cursorGlow = document.querySelector('.cursor-glow');
if (cursorGlow) {
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursorGlow, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.15,
            ease: "power2.out"
        });
    });
}

// Data Array updated with beautiful commercial-grade background images mapped from Unsplash
const sectionData = {
    "Admissions": {
        title: "Join the Legacy",
        icon: '<i class="fas fa-user-graduate"></i>',
        bgImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        skills: ["Undergraduate", "Postgraduate", "PhD Programs"],
        desc: "BMSIT offers diverse engineering and scientific programs. Admission to our undergraduate programs is highly competitive, based on performance in state and national level entrance examinations like KCET and COMEDK. We look for bright minds ready to innovate and lead in the ever-evolving world of technology."
    },
    "Academics & Examinations": {
        title: "Excellence in Education",
        icon: '<i class="fas fa-book"></i>',
        bgImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        skills: ["Curriculum", "Assessment", "Results"],
        desc: "Our rigorous academic framework is designed to challenge students while providing robust support systems. We follow an autonomous curriculum updated constantly to meet industry standards. Examinations are conducted with utmost fairness and transparency to accurately measure student competency."
    },
    "Circular's & Notifications": {
        title: "Stay Updated",
        icon: '<i class="fas fa-bullhorn"></i>',
        bgImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        skills: ["Announcements", "Events", "Deadlines"],
        desc: "Stay informed with the latest updates from BMS Institute of Technology. Find all official circulars, event notifications, fee payment deadlines, and academic schedules here. We ensure our students and faculty never miss out on important institutional announcements."
    },
    "Student Corner": {
        title: "Life at RVCE",
        icon: '<i class="fas fa-users"></i>',
        bgImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        skills: ["Clubs", "Festivals", "Competitions"],
        desc: "The Student Corner is the heartbeat of BMSIT. With over 20+ active technical and cultural clubs, student life here is vibrant and dynamic. From the annual 8th Mile cultural fest to hackathons and robotics competitions, there is always an opportunity to showcase your talent."
    },
    "Placement & Training": {
        title: "Career Launchpad",
        icon: '<i class="fas fa-briefcase"></i>',
        bgImage: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        skills: ["Internships", "Recruitment", "Skill Training"],
        desc: "Our dedicated Placement & Training cell ensures that students are industry-ready. We boast a near 100% placement record for eligible students, with top-tier companies visiting our campus annually. We provide extensive training in soft skills, aptitude, and technical interviews."
    },
    "Research & Consulting": {
        title: "Innovation Hub",
        icon: '<i class="fas fa-flask"></i>',
        bgImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        skills: ["Projects", "Patents", "Industry Ties"],
        desc: "Research is a core pillar of BMSIT. Our faculty and students continuously engage in cutting-edge research across various domains. We hold strong consulting ties with industries and government organizations, offering our technological expertise to solve real-world problems."
    },
    "Facilities": {
        title: "World-Class Infrastructure",
        icon: '<i class="fas fa-building"></i>',
        bgImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        skills: ["Library", "Labs", "Hostels"],
        desc: "The campus boasts state-of-the-art laboratories, a massive central library with digital access, modern classrooms, sports complexes, and comfortable hostel accommodations. We provide an environment that perfectly blends study, research, and recreation."
    },
    "Campus Diaries": {
        title: "Memories & Milestones",
        icon: '<i class="fas fa-camera"></i>',
        bgImage: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        skills: ["Gallery", "Stories", "Magazine"],
        desc: "Explore the beautiful journey of our students through Campus Diaries. A collection of photographs, success stories, and our yearly college magazine that encapsulates the essence, triumphs, and daily life of a BMSIT student."
    },
    "Alumni": {
        title: "Our Global Network",
        icon: '<i class="fas fa-handshake"></i>',
        bgImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        skills: ["Network", "Mentorship", "Giving Back"],
        desc: "The BMSIT Alumni Association connects thousands of graduates spread across the globe. Our alumni are leaders in top tech corporations, founders of successful startups, and researchers in premier institutes. They actively contribute back through mentorship and scholarships."
    },
    "Contact Us": {
        title: "Get in Touch",
        icon: '<i class="fas fa-envelope"></i>',
        bgImage: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        skills: ["Address", "Phone", "Email"],
        desc: "BMS Institute of Technology, Doddaballapur Main Road, Avalahalli, Yelahanka, Bengaluru - 560064, Karnataka, India. \nPhone: +91-080-68188100 \nEmail: principal@bmsit.edu.in \nReach out for admissions, queries, or collaboration opportunities."
    }
};

// 4. UI/UX Interaction Upgrades (VanillaTilt & Dynamic Backgrounds & GSAP)
gsap.registerPlugin(ScrollTrigger);

// Hero Animations
gsap.from(".main-title", { y: 50, opacity: 0, duration: 1.2, ease: "power4.out", delay: 0.2 });
gsap.from(".hero-subtitle", { y: 30, opacity: 0, duration: 1, ease: "power3.out", delay: 0.6 });

const modal = document.getElementById('character-modal');
const modalName = document.getElementById('modal-name');
const modalDesc = document.getElementById('modal-desc');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalSkills = document.getElementById('modal-skills');

document.querySelectorAll('.bento-item').forEach(card => {
    const nameText = card.querySelector('h3').innerText;
    const data = sectionData[nameText];

    // Build the dynamic Background Image for the modern UI grid
    if (data && data.bgImage) {
        card.style.backgroundImage = `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.8)), url(${data.bgImage})`;
        card.style.backgroundSize = "cover";
        card.style.backgroundPosition = "center";
        
        // Add VanillaTilt for a 3D Glassmorphism Interaction
        VanillaTilt.init(card, {
            max: 12,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
            scale: 1.05
        });
    }

    card.addEventListener('click', () => {
        if (nameText === "Contact Us") {
            smoothScroll('#contact-section');
            return;
        }
        
        if (data) {
            modalName.innerText = nameText;
            modalTitle.innerText = data.title;
            modalDesc.innerText = data.desc;
            
            // Render modal image side with the fetched BG image instead of just an icon
            modalImg.innerHTML = '';
            modalImg.style.backgroundImage = `url(${data.bgImage})`;
            modalImg.style.backgroundSize = "cover";
            modalImg.style.backgroundPosition = "center";

            // Skill Badges
            modalSkills.innerHTML = data.skills.map(s => `<span class="skill-badge">${s}</span>`).join('');

            // GSAP Modal Pop Animation
            modal.style.display = 'flex';
            gsap.fromTo(modal, {opacity: 0}, {opacity: 1, duration: 0.3});
            modal.classList.add('active');
        }
    });
});

// Advanced Department Archive Animation using GSAP
gsap.utils.toArray('.archive-item').forEach((item, index) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: ".archives-grid",
            start: "top 80%"
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        delay: index * 0.05,
        ease: "back.out(1.7)"
    });
});

// Close Modal Function with GSAP
const closeModal = () => {
    modal.classList.remove('active');
    gsap.to(modal, {
        opacity: 0, duration: 0.3, onComplete: () => {
            modal.style.display = 'none';
        }
    });
};

document.querySelector('.close-modal').onclick = closeModal;

window.onclick = (e) => { 
    if (e.target === modal) closeModal(); 
};

// Form Submission Logic
const contactForm = document.getElementById('bmsit-contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const statusDiv = document.getElementById('form-status');
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        
        // Button loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.style.opacity = '0.7';
        submitBtn.disabled = true;
        
        // Simulate network delay for UX
        setTimeout(() => {
            contactForm.reset();
            submitBtn.innerHTML = 'Submit Inquiry';
            submitBtn.style.opacity = '1';
            submitBtn.disabled = false;
            statusDiv.style.display = 'block';
            
            // GSAP success animation
            gsap.fromTo(statusDiv, {opacity: 0, y: -10}, {opacity: 1, y: 0, duration: 0.5});
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                gsap.to(statusDiv, {opacity: 0, duration: 0.5, onComplete: () => statusDiv.style.display = 'none'});
            }, 5000);
        }, 1500);
    });
}