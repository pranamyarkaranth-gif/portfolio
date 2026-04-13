/* ============================================
   PRANAMYA R — Portfolio Scripts
   Pure Vanilla JavaScript
   ============================================ */

(function () {
    'use strict';

    /* ---- DOM Ready ---- */
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        initNavbar();
        initMobileNav();
        initScrollReveal();
        initTypewriter();
        initSkillBars();
        initContactForm();
        initBackToTop();
        initBubbleCursor();
        initSmoothScroll();
        initActiveNavLink();
    }

    /* ============================================
       NAVBAR — Sticky + Scroll Shadow
       ============================================ */
    function initNavbar() {
        var navbar = document.getElementById('navbar');
        var lastScroll = 0;

        window.addEventListener('scroll', function () {
            var currentScroll = window.pageYOffset;
            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            lastScroll = currentScroll;
        });
    }

    /* ============================================
       MOBILE NAV — Toggle Menu
       ============================================ */
    function initMobileNav() {
        var toggle = document.getElementById('nav-toggle');
        var links = document.getElementById('nav-links');
        var navItems = links.querySelectorAll('.nav-link');

        toggle.addEventListener('click', function () {
            toggle.classList.toggle('active');
            links.classList.toggle('open');
            document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
        });

        navItems.forEach(function (item) {
            item.addEventListener('click', function () {
                toggle.classList.remove('active');
                links.classList.remove('open');
                document.body.style.overflow = '';
            });
        });

        // Close menu on outside click
        document.addEventListener('click', function (e) {
            if (!links.contains(e.target) && !toggle.contains(e.target) && links.classList.contains('open')) {
                toggle.classList.remove('active');
                links.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }

    /* ============================================
       SMOOTH SCROLL — Anchor Links
       ============================================ */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                var target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    /* ============================================
       ACTIVE NAV LINK — On Scroll
       ============================================ */
    function initActiveNavLink() {
        var sections = document.querySelectorAll('section[id]');
        var navLinks = document.querySelectorAll('.nav-link');

        function setActive() {
            var scrollY = window.pageYOffset + 120;

            sections.forEach(function (section) {
                var top = section.offsetTop;
                var height = section.offsetHeight;
                var id = section.getAttribute('id');

                if (scrollY >= top && scrollY < top + height) {
                    navLinks.forEach(function (link) {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === '#' + id) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }

        window.addEventListener('scroll', throttle(setActive, 100));
        setActive();
    }

    /* ============================================
       SCROLL REVEAL — Intersection Observer
       ============================================ */
    function initScrollReveal() {
        var reveals = document.querySelectorAll('.reveal');

        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            reveals.forEach(function (el) {
                observer.observe(el);
            });
        } else {
            // Fallback for older browsers
            reveals.forEach(function (el) {
                el.classList.add('visible');
            });
        }
    }

    /* ============================================
       TYPEWRITER EFFECT
       ============================================ */
    function initTypewriter() {
        var element = document.getElementById('typewriter');
        var phrases = [
            'Aspiring Software Developer',
            'AI Enthusiast',
            'Problem Solver',
            'Web Developer',
            'Lifelong Learner'
        ];
        var phraseIndex = 0;
        var charIndex = 0;
        var isDeleting = false;
        var typeSpeed = 80;

        function type() {
            var currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                element.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40;
            } else {
                element.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 80;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typeSpeed = 2000; // Pause at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 400; // Pause before next word
            }

            setTimeout(type, typeSpeed);
        }

        type();
    }

    /* ============================================
       SKILL BARS — Animate on Visible
       ============================================ */
    function initSkillBars() {
        var skillItems = document.querySelectorAll('.skill-item');

        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        var level = entry.target.getAttribute('data-level');
                        var fill = entry.target.querySelector('.skill-fill');
                        if (fill) {
                            setTimeout(function () {
                                fill.style.width = level + '%';
                            }, 200);
                        }
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });

            skillItems.forEach(function (item) {
                observer.observe(item);
            });
        } else {
            skillItems.forEach(function (item) {
                var level = item.getAttribute('data-level');
                var fill = item.querySelector('.skill-fill');
                if (fill) fill.style.width = level + '%';
            });
        }
    }

    /* ============================================
       CONTACT FORM — Validation & Feedback
       ============================================ */
    function initContactForm() {
        var form = document.getElementById('contact-form');
        var feedback = document.getElementById('form-feedback');

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = document.getElementById('name').value.trim();
            var email = document.getElementById('email').value.trim();
            var subject = document.getElementById('subject').value.trim();
            var message = document.getElementById('message').value.trim();

            // Basic validation
            if (!name || !email || !subject || !message) {
                showFeedback('Please fill in all fields.', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showFeedback('Please enter a valid email address.', 'error');
                return;
            }

            // Simulate submission
            var btn = document.getElementById('submit-btn');
            btn.textContent = 'Sending...';
            btn.disabled = true;

            setTimeout(function () {
                showFeedback('Thank you, ' + name + '! Your message has been sent successfully. I\'ll get back to you soon! 🌿', 'success');
                form.reset();
                btn.innerHTML = 'Send Message <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="btn-icon"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
                btn.disabled = false;
            }, 1500);
        });

        function showFeedback(msg, type) {
            feedback.textContent = msg;
            feedback.className = 'form-feedback ' + type;
            setTimeout(function () {
                feedback.className = 'form-feedback';
            }, 5000);
        }

        function isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }
    }

    /* ============================================
       BACK TO TOP BUTTON
       ============================================ */
    function initBackToTop() {
        var btn = document.getElementById('back-to-top');

        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 500) {
                btn.classList.add('show');
            } else {
                btn.classList.remove('show');
            }
        });

        btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ============================================
       BUBBLE CURSOR — Canvas Animation
       ============================================ */
    function initBubbleCursor() {
        var canvas = document.getElementById('bubble-canvas');
        var ctx = canvas.getContext('2d');
        var bubbles = [];
        var mouseX = -100;
        var mouseY = -100;
        var isTouch = 'ontouchstart' in window;

        // Don't run on touch devices for performance
        if (isTouch) {
            canvas.style.display = 'none';
            return;
        }

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        resize();
        window.addEventListener('resize', resize);

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            createBubble(mouseX, mouseY);
        });

        function createBubble(x, y) {
            if (bubbles.length > 30) return; // Limit for performance

            var size = Math.random() * 12 + 4;
            var colors = [
                'rgba(168, 213, 186, 0.5)',
                'rgba(123, 192, 154, 0.4)',
                'rgba(141, 110, 99, 0.3)',
                'rgba(200, 230, 212, 0.5)',
                'rgba(169, 142, 132, 0.3)'
            ];

            bubbles.push({
                x: x + (Math.random() - 0.5) * 20,
                y: y + (Math.random() - 0.5) * 20,
                size: size,
                color: colors[Math.floor(Math.random() * colors.length)],
                vx: (Math.random() - 0.5) * 1.5,
                vy: -Math.random() * 2 - 0.5,
                life: 1,
                decay: Math.random() * 0.02 + 0.01
            });
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (var i = bubbles.length - 1; i >= 0; i--) {
                var b = bubbles[i];
                b.x += b.vx;
                b.y += b.vy;
                b.life -= b.decay;
                b.size *= 0.99;

                if (b.life <= 0 || b.size < 0.5) {
                    bubbles.splice(i, 1);
                    continue;
                }

                ctx.beginPath();
                ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
                ctx.fillStyle = b.color.replace(/[\d.]+\)$/, b.life * 0.6 + ')');
                ctx.fill();
            }

            requestAnimationFrame(animate);
        }

        animate();
    }

    /* ============================================
       RESUME DOWNLOAD
       ============================================ */
    (function () {
        var btn = document.getElementById('resume-download');
        if (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                alert('Resume download will be available soon! 📄');
            });
        }
    })();

    /* ============================================
       UTILITY — Throttle
       ============================================ */
    function throttle(func, limit) {
        var inThrottle;
        return function () {
            var args = arguments;
            var context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(function () {
                    inThrottle = false;
                }, limit);
            }
        };
    }
})();
