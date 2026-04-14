document.addEventListener('DOMContentLoaded', () => {
    
    // --- 0. Set Current Year ---
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // --- 1. Sticky Glass Navbar ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. Mobile Menu (Hamburger) ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-links');
    const navLinksList = document.querySelectorAll('.nav-item');
    
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    navLinksList.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.querySelector('i').classList.replace('fa-times', 'fa-bars');
            
            // Handle Active state
            navLinksList.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // --- 3. Intersection Observer (Modern Staggered Reveal) ---
    const revealElements = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .reveal-zoom');

    // Remove the initial 'is-visible' classes just in case, CSS handles the starting opacity:0
    
    // Create the observer
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px 0px -100px 0px', // trigger a bit before it enters
        threshold: 0.1 // 10% visible
    };

    const elementObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add class to trigger CSS transition
                entry.target.classList.add('is-visible');
                // Unobserve after it revealed once to keep it visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements that have animation classes
    revealElements.forEach(el => {
        elementObserver.observe(el);
    });

    // --- 4. Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            e.preventDefault();
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80, // offset for navbar height
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 5. Mouse Move Parallax Effect (Hero Images) ---
    // Only apply on desktop where user acts with mouse
    if (window.innerWidth > 768) {
        document.addEventListener("mousemove", (e) => {
            const floats = document.querySelectorAll('.floating-stat');
            
            // Calculate center of screen
            let _w = window.innerWidth/2;
            let _h = window.innerHeight/2;
            // Get mouse position relative to center
            let _mouseX = e.clientX;
            let _mouseY = e.clientY;
            // Depth calculations
            let _depth1 = `${50 - (_mouseX - _w) * 0.01}% ${50 - (_mouseY - _h) * 0.01}%`;
            let _depth2 = `${50 - (_mouseX - _w) * 0.02}% ${50 - (_mouseY - _h) * 0.02}%`;
            let _depth3 = `${50 - (_mouseX - _w) * 0.04}% ${50 - (_mouseY - _h) * 0.04}%`;
            
            // Apply slight translate to floating stats
            floats.forEach((float, index) => {
                 let factor = (index + 1) * 0.02; // depth factor
                 let moveX = (_mouseX - _w) * factor;
                 let moveY = (_mouseY - _h) * factor;
                 // Don't override CSS transforms completely, add translations
                 float.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
    }

    // --- 6. Form Submission to Email (Web3Forms) ---
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Mengirim...`;
            btn.style.opacity = '0.8';
            btn.disabled = true;
            
            // 1. Ambil data dari formulir
            const formData = new FormData(form);
            
            // 2. Tambahkan Access Key dari Web3Forms (GANTI DENGAN KUNCI ANDA)
            formData.append("access_key", "fb301d65-5be6-4574-b6bb-58091ca4c3a2");
            
            try {
                // 3. Kirim data ke API Web3Forms
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    body: formData
                });
                
                const data = await response.json();

                if (data.success) {
                    btn.innerHTML = `<i class="fa-solid fa-check"></i> Pesan Terkirim!`;
                    btn.style.background = '#22c55e'; // Green success
                    form.reset();
                } else {
                    console.error("Error", data);
                    btn.innerHTML = `<i class="fa-solid fa-xmark"></i> Gagal Mengirim`;
                    btn.style.background = '#ef4444'; // Red error
                }
            } catch (error) {
                console.error("Submission failed", error);
                btn.innerHTML = `<i class="fa-solid fa-xmark"></i> Koneksi Gagal`;
                btn.style.background = '#ef4444'; 
            } finally {
                // Reset tombol kembali ke awal setelah 3 detik
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = ''; // reset to default glow gradient
                    btn.style.opacity = '1';
                    btn.disabled = false;
                }, 3000);
            }
        });
    }
});
