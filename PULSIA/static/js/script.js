document.addEventListener("DOMContentLoaded", () => {
    
    // 0. MOTOR DE SCROLL SUAVE (ESTILO MONT-FORT / LENIS)
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Curva de aceleração amanteigada
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 1. ANIMAÇÕES DE SURGIMENTO (REVEAL)
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, observerOptions);
    document.querySelectorAll(".reveal, .reveal-up, .reveal-scale").forEach(el => observer.observe(el));

    // 2. HEADER SMART (Apenas no topo)
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 150) { 
            header.classList.add('header-hidden'); 
        } else { 
            header.classList.remove('header-hidden'); 
        }
    });

    // 3. LÓGICA DO MODAL
    const modal = document.getElementById('leadModal');
    const openBtns = document.querySelectorAll('.open-modal-btn');
    const closeBtn = document.getElementById('closeModal');

    openBtns.forEach(btn => btn.addEventListener('click', () => modal.classList.add('active')));
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => { if(e.target === modal) modal.classList.remove('active'); });

    // 4. MÁSCARA WHATSAPP E THEME TOGGLE
    const whatsapp = document.getElementById('whatsapp');
    if(whatsapp){
        whatsapp.addEventListener('input', (e) => {
            let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
            e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
        });
    }

    const toggle = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');
    const html = document.documentElement;

    const sun = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
    const moon = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';

    const updateTheme = (theme) => {
        html.setAttribute('data-theme', theme);
        icon.innerHTML = theme === 'dark' ? sun : moon;
        localStorage.setItem('pulsia_theme', theme);
    }
    const saved = localStorage.getItem('pulsia_theme') || 'dark';
    updateTheme(saved);

    toggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        updateTheme(current === 'dark' ? 'light' : 'dark');
    });

    // 5. BANCO DE DADOS SUPABASE
    const form = document.getElementById('beta-form');
    const success = document.getElementById('success-message');
    
    const SUPABASE_URL = 'SUA_URL_AQUI'; 
    const SUPABASE_KEY = 'SUA_KEY_AQUI';

    if(form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
                email: document.getElementById('email').value,
                whatsapp: document.getElementById('whatsapp').value
            };

            try {
                const res = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}` },
                    body: JSON.stringify(data)
                });

                if(res.ok) {
                    form.style.display = 'none';
                    success.style.display = 'block';
                    setTimeout(() => { modal.classList.remove('active'); location.reload(); }, 3000);
                }
            } catch (err) { alert("Erro ao enviar. Tente novamente."); }
        });
    }

    // 6. SCROLL TO SEGURO PARA PÁGINAS LEGAIS
    const btnScroll = document.querySelector('.scroll-to-problem');
    if(btnScroll) {
        btnScroll.addEventListener('click', () => {
            // O Lenis lida com a ancoragem de forma suave!
            lenis.scrollTo('#problem', { offset: -50 }); 
        });
    }
});