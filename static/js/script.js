document.addEventListener('DOMContentLoaded', () => {
    // ---- Navbar Toggle ----
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('open');
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('nav')) {
                navToggle.classList.remove('active');
                navLinks.classList.remove('open');
            }
        });
    }

    // ---- Upload & Demo Buttons ----
    const status = document.getElementById('status');
    const uploadBtn = document.getElementById('uploadBtn');
    const demoBtn = document.getElementById('demoBtn');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const fileInput = document.getElementById('fileInput');

    function showStatus(message, type) {
        if (!status) return;
        status.className = 'status visible ' + type;
        status.innerHTML = message;
    }

    // Upload button triggers file input
    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', () => fileInput.click());
    }

    // Analyze button triggers upload
    if (analyzeBtn && fileInput) {
        analyzeBtn.addEventListener('click', () => {
            if (fileInput.files && fileInput.files[0]) {
                uploadFile(fileInput.files[0]);
            }
        });
    }

    // File input change
    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                if (analyzeBtn) analyzeBtn.disabled = false;
            }
        });
    }

    // Demo button
    if (demoBtn) {
        demoBtn.addEventListener('click', () => {
            showStatus('<span class="spinner"></span> Running demo analysis...', 'loading');
            fetch('/demo', { method: 'POST' })
                .then(res => {
                    if (!res.ok) throw new Error('Demo failed');
                    return res.json();
                })
                .then(data => {
                    if (data.success && data.redirect) {
                        window.location.href = data.redirect;
                    } else if (data.success) {
                        showStatus(data.message, 'success');
                    } else {
                        showStatus(data.message, 'error');
                    }
                })
                .catch(() => {
                    showStatus('Demo unavailable. Please try later.', 'error');
                });
        });
    }

    // ---- Upload Logic ----
    function uploadFile(file) {
        const formData = new FormData();
        formData.append('image', file);
        showStatus('<span class="spinner"></span> Analyzing image...', 'loading');
        fetch('/analyze', {
            method: 'POST',
            body: formData
        })
        .then(res => {
            if (!res.ok) throw new Error('Upload failed');
            return res.json();
        })
        .then(data => {
            if (data.success && data.redirect) {
                window.location.href = data.redirect;
            } else if (data.success) {
                showStatus(data.message, 'success');
            } else {
                showStatus(data.message, 'error');
            }
        })
        .catch(() => {
            showStatus('Something went wrong. Please try again.', 'error');
        });
    }

    // ---- Contact Form ----
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span class="spinner"></span> Sending...';
            btn.disabled = true;
            setTimeout(() => {
                btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Message Sent!';
                btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                    contactForm.reset();
                }, 2000);
            }, 1000);
        });
    }
});
