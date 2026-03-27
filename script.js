/* ============================================
   ABHINAV DEVELOPER PORTFOLIO - SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Cursor Glow Effect ----
    const cursorGlow = document.getElementById('cursorGlow');
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });

    // ---- Particle Canvas ----
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.4 + 0.1;
            this.hue = Math.random() > 0.5 ? 260 : 190;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 70%, 65%, ${this.opacity})`;
            ctx.fill();
        }
    }

    function initParticles() {
        const count = Math.min(80, Math.floor(window.innerWidth / 15));
        particles = [];
        for (let i = 0; i < count; i++) particles.push(new Particle());
    }
    initParticles();

    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    const opacity = (1 - dist / 120) * 0.12;
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(108, 92, 231, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        connectParticles();
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ---- Typing Effect ----
    const roles = ['AI Web Developer', 'FIDE Chess Player', 'Creative Coder', '15yo Prodigy', 'Problem Solver'];
    const typedText = document.getElementById('typedText');
    let roleIndex = 0, charIndex = 0, isDeleting = false, typingSpeed = 80;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        if (!isDeleting) {
            typedText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = charIndex === currentRole.length ? 2000 : 80;
            if (charIndex === currentRole.length) isDeleting = true;
        } else {
            typedText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 500;
            }
        }
        setTimeout(typeEffect, typingSpeed);
    }
    typeEffect();

    // ---- Navbar Scroll ----
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        sections.forEach(section => {
            const top = section.offsetTop - 150;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            if (window.scrollY >= top && window.scrollY < bottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === id) link.classList.add('active');
                });
            }
        });
    });

    // ---- Mobile Nav ----
    const navToggle = document.getElementById('navToggle');
    const navLinksContainer = document.getElementById('navLinks');
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('open');
        navLinksContainer.classList.toggle('open');
    });
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('open');
            navLinksContainer.classList.remove('open');
        });
    });

    // ---- Counter Animation ----
    const statNumbers = document.querySelectorAll('.stat-number');
    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 2000;
        const start = performance.now();
        function update(currentTime) {
            const progress = Math.min((currentTime - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(target * eased);
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target;
        }
        requestAnimationFrame(update);
    }

    // ---- Scroll Reveal ----
    const revealElements = document.querySelectorAll('.about-card, .skill-card, .project-card, .chess-stat-card, .contact-info-panel, .contact-form');
    revealElements.forEach(el => el.classList.add('reveal'));
    let statsAnimated = false, skillsAnimated = false, ratingAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (!skillsAnimated && entry.target.classList.contains('skill-card')) {
                    skillsAnimated = true;
                    document.querySelectorAll('.skill-progress').forEach(bar => {
                        setTimeout(() => { bar.style.width = bar.getAttribute('data-width') + '%'; }, 200);
                    });
                }
            }
        });
    }, { threshold: 0.2 });
    revealElements.forEach(el => observer.observe(el));

    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !statsAnimated) {
                statsAnimated = true;
                statNumbers.forEach(el => animateCounter(el));
            }
        }, { threshold: 0.3 }).observe(heroSection);
    }

    // ---- Chess Rating Animation ----
    function animateRating() {
        const ratingNumber = document.getElementById('ratingNumber');
        const ratingCircle = document.getElementById('ratingCircle');
        const rating = 1700;
        const circumference = 2 * Math.PI * 90;
        const offset = circumference - ((rating / 3000) * circumference);
        const svg = ratingCircle.closest('svg');
        if (!svg.querySelector('defs')) {
            const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
            const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
            gradient.setAttribute('id', 'gradient');
            gradient.setAttribute('x1', '0%'); gradient.setAttribute('y1', '0%');
            gradient.setAttribute('x2', '100%'); gradient.setAttribute('y2', '0%');
            [['0%','#6c5ce7'],['50%','#a855f7'],['100%','#06b6d4']].forEach(([off, color]) => {
                const stop = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
                stop.setAttribute('offset', off); stop.setAttribute('stop-color', color);
                gradient.appendChild(stop);
            });
            defs.appendChild(gradient);
            svg.insertBefore(defs, svg.firstChild);
        }
        setTimeout(() => { ratingCircle.style.strokeDashoffset = offset; }, 300);
        const start = performance.now();
        function updateNumber(t) {
            const progress = Math.min((t - start) / 2000, 1);
            ratingNumber.textContent = Math.floor(rating * (1 - Math.pow(1 - progress, 3)));
            if (progress < 1) requestAnimationFrame(updateNumber);
            else ratingNumber.textContent = rating;
        }
        requestAnimationFrame(updateNumber);
    }

    const chessSection = document.querySelector('.chess');
    if (chessSection) {
        new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !ratingAnimated) {
                ratingAnimated = true;
                animateRating();
            }
        }, { threshold: 0.3 }).observe(chessSection);
    }

    // ---- Smooth Scroll ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // ---- Contact Form ----
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            setTimeout(() => {
                submitBtn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
                submitBtn.classList.add('success');
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.classList.remove('success');
                    submitBtn.disabled = false;
                    contactForm.reset();
                }, 3000);
            }, 1500);
        });
    }

    // ---- Skill/Project Hover Tilt ----
    document.querySelectorAll('.skill-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const rotateX = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
            const rotateY = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
            card.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(500px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
            card.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
        });
    });

    // ================================================================
    //  MODAL SYSTEM
    // ================================================================
    function openModal(id) {
        document.body.style.overflow = 'hidden';
        document.getElementById(id).classList.add('open');
    }
    function closeModal(id) {
        document.body.style.overflow = '';
        document.getElementById(id).classList.remove('open');
    }

    // Open via launch buttons and demo buttons
    document.querySelectorAll('[data-modal]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = btn.getAttribute('data-modal');
            openModal(modalId);
            if (modalId === 'chatModal') initChat();
            if (modalId === 'chessModal') initChessEngine();
        });
    });

    // Close via overlay click or close button
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal(overlay.id);
        });
    });
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => closeModal(btn.getAttribute('data-modal')));
    });

    // ESC key closes modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.open').forEach(m => closeModal(m.id));
        }
    });

    // ================================================================
    //  AI CHATBOT
    // ================================================================
    let chatInitialized = false;

    const chatKB = [
        { patterns: ['who is abhinav', 'tell me about abhinav', 'about you', 'introduce'],
          response: `👤 I'm Abhinav — a 15-year-old AI Web Developer and FIDE-rated chess player from India 🇮🇳. I build intelligent, beautiful web applications that combine AI with modern design.` },
        { patterns: ['chess', 'fide', 'rating', '1700'],
          response: `♟️ Abhinav is a FIDE-rated chess player with a rating of <strong>1700</strong>! Chess has sharpened his strategic thinking and problem-solving skills — directly applied to writing clean, scalable code.` },
        { patterns: ['project', 'built', 'work', 'portfolio'],
          response: `🚀 Key projects include:<br>• <strong>AI Chat Assistant</strong> — NLP-powered chatbot<br>• <strong>Chess Engine</strong> — Minimax AI with alpha-beta pruning<br>• <strong>Portfolio Generator</strong> — Instant portfolio creation tool<br>...and 50+ more!` },
        { patterns: ['skill', 'technology', 'stack', 'language', 'use'],
          response: `🛠️ Abhinav's tech arsenal: <strong>HTML5, CSS3, JavaScript, React, Node.js, Python, AI/ML, TensorFlow, Git</strong> — and always learning more!` },
        { patterns: ['contact', 'reach', 'email', 'phone', 'hire'],
          response: `📞 Get in touch with Abhinav:<br>• 📱 Phone: <strong>+91 7987566020</strong><br>• 📧 Email: <strong>ffabhi418@gmail.com</strong><br>• 📍 Location: India 🇮🇳` },
        { patterns: ['age', 'old', 'young', '15', 'year'],
          response: `🎂 Abhinav is just <strong>15 years old</strong>! At this age, he has already built 50+ projects, achieved a 1700 FIDE chess rating, and is actively working on AI-powered web applications.` },
        { patterns: ['hello', 'hi', 'hey', 'greet', 'sup'],
          response: `👋 Hey there! I'm Abhinav's AI Assistant. I can tell you about his skills, projects, chess journey, or how to contact him. What would you like to know?` },
        { patterns: ['ai', 'machine learning', 'ml', 'artificial intelligence'],
          response: `🤖 AI & Machine Learning is Abhinav's specialty! He integrates ML models into web apps, builds NLP chatbots, and is passionate about making AI accessible and beautiful.` },
        { patterns: ['bye', 'goodbye', 'see you', 'cya'],
          response: `👋 Goodbye! Feel free to explore the portfolio and reach out to Abhinav for any collaborations. Have a great day! 😊` },
        { patterns: ['react', 'frontend', 'css', 'html', 'web'],
          response: `💻 Abhinav excels at frontend development — HTML5, CSS3, JavaScript, and React are his primary tools. He creates visually stunning and performant web applications.` },
        { patterns: ['india', 'location', 'country', 'where'],
          response: `🇮🇳 Abhinav is based in <strong>India</strong> and works on projects for clients and competitions globally!` },
        { patterns: ['thanks', 'thank you', 'awesome', 'great', 'nice', 'cool', 'amazing'],
          response: `😊 You're welcome! Abhinav would love to connect with you. Feel free to reach out through the contact section!` },
    ];

    function getBotResponse(msg) {
        const lower = msg.toLowerCase();
        for (const entry of chatKB) {
            if (entry.patterns.some(p => lower.includes(p))) return entry.response;
        }
        return `🤔 Interesting question! I'm not sure about that specific detail, but you can reach Abhinav directly at <strong>ffabhi418@gmail.com</strong> or <strong>+91 7987566020</strong> for more information!`;
    }

    function addMessage(text, sender) {
        const chatWindow = document.getElementById('chatWindow');
        const msg = document.createElement('div');
        msg.className = `chat-message ${sender}`;
        const avatar = document.createElement('div');
        avatar.className = 'chat-avatar';
        avatar.innerHTML = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble';
        bubble.innerHTML = text;
        msg.appendChild(avatar);
        msg.appendChild(bubble);
        chatWindow.appendChild(msg);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    function showTyping() {
        const chatWindow = document.getElementById('chatWindow');
        const typing = document.createElement('div');
        typing.className = 'chat-message bot';
        typing.id = 'typingIndicator';
        const avatar = document.createElement('div');
        avatar.className = 'chat-avatar';
        avatar.innerHTML = '<i class="fas fa-robot"></i>';
        const typingBubble = document.createElement('div');
        typingBubble.className = 'chat-typing';
        typingBubble.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
        typing.appendChild(avatar);
        typing.appendChild(typingBubble);
        chatWindow.appendChild(typing);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }

    function hideTyping() {
        const t = document.getElementById('typingIndicator');
        if (t) t.remove();
    }

    function handleChatSend() {
        const input = document.getElementById('chatInput');
        const text = input.value.trim();
        if (!text) return;
        input.value = '';
        addMessage(text, 'user');
        showTyping();
        const delay = 700 + Math.random() * 600;
        setTimeout(() => {
            hideTyping();
            addMessage(getBotResponse(text), 'bot');
        }, delay);
    }

    function initChat() {
        if (chatInitialized) return;
        chatInitialized = true;
        setTimeout(() => {
            addMessage(`👋 Hi! I'm Abhinav's AI Assistant. Ask me anything about his skills, projects, chess journey, or how to contact him!`, 'bot');
        }, 400);
        document.getElementById('chatSendBtn').addEventListener('click', handleChatSend);
        document.getElementById('chatInput').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') handleChatSend();
        });
        document.querySelectorAll('.suggestion-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                document.getElementById('chatInput').value = chip.getAttribute('data-msg');
                handleChatSend();
            });
        });
    }

    // ================================================================
    //  CHESS ENGINE
    // ================================================================
    let chessInitialized = false;
    let chessGame = null;

    // Piece Unicode symbols
    const PIECES = {
        wK:'♔', wQ:'♕', wR:'♖', wB:'♗', wN:'♘', wP:'♙',
        bK:'♚', bQ:'♛', bR:'♜', bB:'♝', bN:'♞', bP:'♟'
    };

    // Values for evaluation
    const PIECE_VALUES = { K:20000, Q:900, R:500, B:330, N:320, P:100 };

    // Piece-square tables for positional bonuses (from white's perspective)
    const PST = {
        P: [
            0,  0,  0,  0,  0,  0,  0,  0,
           50, 50, 50, 50, 50, 50, 50, 50,
           10, 10, 20, 30, 30, 20, 10, 10,
            5,  5, 10, 25, 25, 10,  5,  5,
            0,  0,  0, 20, 20,  0,  0,  0,
            5, -5,-10,  0,  0,-10, -5,  5,
            5, 10, 10,-20,-20, 10, 10,  5,
            0,  0,  0,  0,  0,  0,  0,  0
        ],
        N: [
           -50,-40,-30,-30,-30,-30,-40,-50,
           -40,-20,  0,  0,  0,  0,-20,-40,
           -30,  0, 10, 15, 15, 10,  0,-30,
           -30,  5, 15, 20, 20, 15,  5,-30,
           -30,  0, 15, 20, 20, 15,  0,-30,
           -30,  5, 10, 15, 15, 10,  5,-30,
           -40,-20,  0,  5,  5,  0,-20,-40,
           -50,-40,-30,-30,-30,-30,-40,-50
        ],
        B: [
           -20,-10,-10,-10,-10,-10,-10,-20,
           -10,  0,  0,  0,  0,  0,  0,-10,
           -10,  0,  5, 10, 10,  5,  0,-10,
           -10,  5,  5, 10, 10,  5,  5,-10,
           -10,  0, 10, 10, 10, 10,  0,-10,
           -10, 10, 10, 10, 10, 10, 10,-10,
           -10,  5,  0,  0,  0,  0,  5,-10,
           -20,-10,-10,-10,-10,-10,-10,-20
        ],
        R: [
            0,  0,  0,  0,  0,  0,  0,  0,
            5, 10, 10, 10, 10, 10, 10,  5,
           -5,  0,  0,  0,  0,  0,  0, -5,
           -5,  0,  0,  0,  0,  0,  0, -5,
           -5,  0,  0,  0,  0,  0,  0, -5,
           -5,  0,  0,  0,  0,  0,  0, -5,
           -5,  0,  0,  0,  0,  0,  0, -5,
            0,  0,  0,  5,  5,  0,  0,  0
        ],
        Q: [
           -20,-10,-10, -5, -5,-10,-10,-20,
           -10,  0,  0,  0,  0,  0,  0,-10,
           -10,  0,  5,  5,  5,  5,  0,-10,
            -5,  0,  5,  5,  5,  5,  0, -5,
             0,  0,  5,  5,  5,  5,  0, -5,
           -10,  5,  5,  5,  5,  5,  0,-10,
           -10,  0,  5,  0,  0,  0,  0,-10,
           -20,-10,-10, -5, -5,-10,-10,-20
        ],
        K: [
           -30,-40,-40,-50,-50,-40,-40,-30,
           -30,-40,-40,-50,-50,-40,-40,-30,
           -30,-40,-40,-50,-50,-40,-40,-30,
           -30,-40,-40,-50,-50,-40,-40,-30,
           -20,-30,-30,-40,-40,-30,-30,-20,
           -10,-20,-20,-20,-20,-20,-20,-10,
            20, 20,  0,  0,  0,  0, 20, 20,
            20, 30, 10,  0,  0, 10, 30, 20
        ]
    };

    class ChessGame {
        constructor() {
            this.board = this.initBoard();
            this.turn = 'w';
            this.selected = null;
            this.validMoves = [];
            this.moveHistory = [];
            this.boardHistory = [];
            this.captures = { w: [], b: [] };
            this.gameOver = false;
            this.castlingRights = { wK: true, wQ: true, bK: true, bQ: true };
            this.enPassant = null;
        }

        initBoard() {
            const b = Array(64).fill(null);
            const backRank = ['R','N','B','Q','K','B','N','R'];
            backRank.forEach((p, i) => { b[i] = 'b'+p; b[56+i] = 'w'+p; });
            for (let i = 0; i < 8; i++) { b[8+i] = 'bP'; b[48+i] = 'wP'; }
            return b;
        }

        pieceAt(sq) { return this.board[sq]; }
        color(sq) { const p = this.board[sq]; return p ? p[0] : null; }
        opponent(col) { return col === 'w' ? 'b' : 'w'; }

        inBounds(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }
        sq(r, c) { return r * 8 + c; }
        row(sq) { return Math.floor(sq / 8); }
        col(sq) { return sq % 8; }

        generateMoves(board, sq, justCaptures = false) {
            const piece = board[sq];
            if (!piece) return [];
            const [col, type] = [piece[0], piece[1]];
            const moves = [];
            const r = this.row(sq), c = this.col(sq);

            const push = (to, special) => moves.push({ from: sq, to, special });
            const slide = (drs) => {
                for (const [dr, dc] of drs) {
                    let nr = r + dr, nc = c + dc;
                    while (this.inBounds(nr, nc)) {
                        const ts = this.sq(nr, nc);
                        if (board[ts]) {
                            if (board[ts][0] !== col) push(ts);
                            break;
                        }
                        if (!justCaptures) push(ts);
                        nr += dr; nc += dc;
                    }
                }
            };

            if (type === 'P') {
                const dir = col === 'w' ? -1 : 1;
                const startRow = col === 'w' ? 6 : 1;
                const promRow = col === 'w' ? 0 : 7;
                const fwd = this.sq(r + dir, c);
                if (!board[fwd] && !justCaptures) {
                    push(fwd, r + dir === promRow ? 'promo' : null);
                    if (r === startRow && !board[this.sq(r + 2*dir, c)])
                        push(this.sq(r + 2*dir, c));
                }
                for (const dc of [-1, 1]) {
                    if (!this.inBounds(r + dir, c + dc)) continue;
                    const ts = this.sq(r + dir, c + dc);
                    if (board[ts] && board[ts][0] !== col)
                        push(ts, r + dir === promRow ? 'promo' : null);
                    if (ts === this.enPassant)
                        push(ts, 'ep');
                }
            } else if (type === 'N') {
                for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
                    const nr = r + dr, nc = c + dc;
                    if (this.inBounds(nr, nc)) {
                        const ts = this.sq(nr, nc);
                        if (!board[ts] || board[ts][0] !== col) push(ts);
                    }
                }
            } else if (type === 'B') {
                slide([[-1,-1],[-1,1],[1,-1],[1,1]]);
            } else if (type === 'R') {
                slide([[-1,0],[1,0],[0,-1],[0,1]]);
            } else if (type === 'Q') {
                slide([[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]]);
            } else if (type === 'K') {
                for (const [dr, dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]) {
                    const nr = r + dr, nc = c + dc;
                    if (this.inBounds(nr, nc)) {
                        const ts = this.sq(nr, nc);
                        if (!board[ts] || board[ts][0] !== col) push(ts);
                    }
                }
                // Castling
                if (!justCaptures) {
                    if (col === 'w' && r === 7 && c === 4) {
                        if (this.castlingRights.wK && !board[61] && !board[62] && board[63] === 'wR')
                            push(62, 'castle-K');
                        if (this.castlingRights.wQ && !board[59] && !board[58] && !board[57] && board[56] === 'wR')
                            push(58, 'castle-Q');
                    }
                    if (col === 'b' && r === 0 && c === 4) {
                        if (this.castlingRights.bK && !board[5] && !board[6] && board[7] === 'bR')
                            push(6, 'castle-K');
                        if (this.castlingRights.bQ && !board[1] && !board[2] && !board[3] && board[0] === 'bR')
                            push(2, 'castle-Q');
                    }
                }
            }
            return moves;
        }

        isSquareAttacked(board, sq, byColor) {
            for (let i = 0; i < 64; i++) {
                if (board[i] && board[i][0] === byColor) {
                    const moves = this.generateMoves(board, i, true);
                    if (moves.some(m => m.to === sq)) return true;
                }
            }
            return false;
        }

        findKing(board, col) {
            return board.findIndex(p => p === col + 'K');
        }

        applyMove(board, move) {
            const nb = [...board];
            let ep = null;
            const piece = nb[move.from];
            const col = piece[0];
            const type = piece[1];

            if (move.special === 'ep') {
                const capRow = col === 'w' ? this.row(move.to) + 1 : this.row(move.to) - 1;
                nb[this.sq(capRow, this.col(move.to))] = null;
            }
            if (move.special === 'castle-K') {
                if (col === 'w') { nb[61] = 'wR'; nb[63] = null; }
                else { nb[5] = 'bR'; nb[7] = null; }
            }
            if (move.special === 'castle-Q') {
                if (col === 'w') { nb[59] = 'wR'; nb[56] = null; }
                else { nb[3] = 'bR'; nb[0] = null; }
            }

            nb[move.to] = move.special === 'promo' ? col + 'Q' : piece;
            nb[move.from] = null;

            if (type === 'P' && Math.abs(this.row(move.from) - this.row(move.to)) === 2)
                ep = this.sq((this.row(move.from) + this.row(move.to)) / 2, this.col(move.from));

            return { board: nb, ep };
        }

        getLegalMoves(board, col, enPassant) {
            const oldEP = this.enPassant;
            this.enPassant = enPassant;
            const legal = [];
            for (let sq = 0; sq < 64; sq++) {
                if (!board[sq] || board[sq][0] !== col) continue;
                const moves = this.generateMoves(board, sq);
                for (const move of moves) {
                    const { board: nb } = this.applyMove(board, move);
                    const kingPos = this.findKing(nb, col);
                    if (!this.isSquareAttacked(nb, kingPos, this.opponent(col)))
                        legal.push(move);
                }
            }
            this.enPassant = oldEP;
            return legal;
        }

        evaluate(board) {
            let score = 0;
            for (let sq = 0; sq < 64; sq++) {
                const p = board[sq];
                if (!p) continue;
                const col = p[0], type = p[1];
                const val = PIECE_VALUES[type] || 0;
                const idx = col === 'w' ? sq : 63 - sq;
                const pst = PST[type] ? PST[type][idx] : 0;
                score += col === 'w' ? (val + pst) : -(val + pst);
            }
            return score;
        }

        minimax(board, depth, alpha, beta, isMax, ep) {
            if (depth === 0) return this.evaluate(board);
            const col = isMax ? 'b' : 'w';
            const moves = this.getLegalMoves(board, col, ep);
            if (moves.length === 0) {
                const kingPos = this.findKing(board, col);
                return this.isSquareAttacked(board, kingPos, this.opponent(col))
                    ? (isMax ? -99999 + depth : 99999 - depth)
                    : 0;
            }
            if (isMax) {
                let best = -Infinity;
                for (const move of moves) {
                    const { board: nb, ep: nep } = this.applyMove(board, move);
                    best = Math.max(best, this.minimax(nb, depth - 1, alpha, beta, false, nep));
                    alpha = Math.max(alpha, best);
                    if (beta <= alpha) break;
                }
                return best;
            } else {
                let best = Infinity;
                for (const move of moves) {
                    const { board: nb, ep: nep } = this.applyMove(board, move);
                    best = Math.min(best, this.minimax(nb, depth - 1, alpha, beta, true, nep));
                    beta = Math.min(beta, best);
                    if (beta <= alpha) break;
                }
                return best;
            }
        }

        getBestMove(depth = 3) {
            const moves = this.getLegalMoves(this.board, 'b', this.enPassant);
            if (moves.length === 0) return null;
            let best = -Infinity, bestMove = moves[0];
            for (const move of moves) {
                const { board: nb, ep: nep } = this.applyMove(this.board, move);
                const score = this.minimax(nb, depth - 1, -Infinity, Infinity, false, nep);
                if (score > best) { best = score; bestMove = move; }
            }
            return bestMove;
        }

        toAN(sq) {
            return 'abcdefgh'[this.col(sq)] + (8 - this.row(sq));
        }

        makeMove(move) {
            const capturedPiece = this.board[move.to];
            if (move.special === 'ep') {
                const capSq = this.sq(this.turn === 'w' ? this.row(move.to)+1 : this.row(move.to)-1, this.col(move.to));
                this.captures[this.turn].push(this.board[capSq][1]);
            } else if (capturedPiece) {
                this.captures[this.turn].push(capturedPiece[1]);
            }

            // Update castling rights
            if (move.from === 60) { this.castlingRights.wK = false; this.castlingRights.wQ = false; }
            if (move.from === 4)  { this.castlingRights.bK = false; this.castlingRights.bQ = false; }
            if (move.from === 63 || move.to === 63) this.castlingRights.wK = false;
            if (move.from === 56 || move.to === 56) this.castlingRights.wQ = false;
            if (move.from === 7  || move.to === 7)  this.castlingRights.bK = false;
            if (move.from === 0  || move.to === 0)  this.castlingRights.bQ = false;

            this.boardHistory.push([...this.board]);
            const moveAN = this.toAN(move.from) + '-' + this.toAN(move.to);
            const { board: nb, ep } = this.applyMove(this.board, move);
            this.board = nb;
            this.enPassant = ep;
            this.moveHistory.push({ move, an: moveAN, player: this.turn });
            this.turn = this.opponent(this.turn);
        }

        undo() {
            if (this.boardHistory.length === 0) return;
            this.board = this.boardHistory.pop();
            const last = this.moveHistory.pop();
            if (last) {
                this.captures[last.player].pop();
                this.turn = last.player;
            }
            this.enPassant = null;
            this.gameOver = false;
        }

        isCheckmate(col) {
            const moves = this.getLegalMoves(this.board, col, this.enPassant);
            if (moves.length > 0) return false;
            const kingPos = this.findKing(this.board, col);
            return this.isSquareAttacked(this.board, kingPos, this.opponent(col));
        }

        isStalemate(col) {
            const moves = this.getLegalMoves(this.board, col, this.enPassant);
            return moves.length === 0 && !this.isSquareAttacked(this.board, this.findKing(this.board, col), this.opponent(col));
        }

        isInCheck(col) {
            return this.isSquareAttacked(this.board, this.findKing(this.board, col), this.opponent(col));
        }
    }

    // ---- Chess Rendering ----
    function initChessEngine() {
        if (chessInitialized) { renderChessBoard(); return; }
        chessInitialized = true;
        chessGame = new ChessGame();

        const canvas = document.getElementById('chessCanvas');
        const SZ = canvas.width / 8; // square size

        // Add rank/file labels
        const rankLabels = document.getElementById('rankLabels');
        const fileLabels = document.getElementById('fileLabels');
        if (rankLabels) rankLabels.innerHTML = ['8','7','6','5','4','3','2','1'].map(r=>`<span>${r}</span>`).join('');
        if (fileLabels) fileLabels.innerHTML = ['a','b','c','d','e','f','g','h'].map(f=>`<span>${f}</span>`).join('');

        renderChessBoard();
        renderMoveHistory();

        canvas.addEventListener('click', (e) => {
            if (chessGame.gameOver || chessGame.turn === 'b') return;
            const rect = canvas.getBoundingClientRect();
            const scaleX = canvas.width / rect.width;
            const scaleY = canvas.height / rect.height;
            const x = (e.clientX - rect.left) * scaleX;
            const y = (e.clientY - rect.top) * scaleY;
            const c = Math.floor(x / SZ);
            const r = Math.floor(y / SZ);
            const sq = r * 8 + c;

            if (chessGame.selected !== null) {
                const legalMove = chessGame.validMoves.find(m => m.to === sq);
                if (legalMove) {
                    chessGame.makeMove(legalMove);
                    chessGame.selected = null;
                    chessGame.validMoves = [];
                    renderChessBoard();
                    renderMoveHistory();
                    updateCaptures();
                    checkGameEnd();
                    if (!chessGame.gameOver) {
                        updateStatus('🤖 AI is thinking...');
                        setTimeout(() => {
                            const aiMove = chessGame.getBestMove(3);
                            if (aiMove) {
                                chessGame.makeMove(aiMove);
                                renderChessBoard();
                                renderMoveHistory();
                                updateCaptures();
                                checkGameEnd();
                                if (!chessGame.gameOver) updateStatus('Your turn — play White ♔');
                            }
                        }, 50);
                    }
                } else if (chessGame.color(sq) === 'w') {
                    selectSquare(sq);
                } else {
                    chessGame.selected = null;
                    chessGame.validMoves = [];
                    renderChessBoard();
                }
            } else if (chessGame.color(sq) === 'w') {
                selectSquare(sq);
            }
        });

        document.getElementById('newGameBtn').addEventListener('click', () => {
            chessGame = new ChessGame();
            chessInitialized = false;
            chessInitialized = true;
            renderChessBoard();
            renderMoveHistory();
            updateCaptures();
            updateStatus('Your turn — play White ♔');
            document.getElementById('chessHint').querySelector('span').textContent =
                'Click a piece to select it, then click a highlighted square to move.';
        });

        document.getElementById('undoMoveBtn').addEventListener('click', () => {
            chessGame.undo(); // undo AI move
            chessGame.undo(); // undo player move
            renderChessBoard();
            renderMoveHistory();
            updateCaptures();
            updateStatus('Your turn — play White ♔');
        });
    }

    function selectSquare(sq) {
        chessGame.selected = sq;
        chessGame.validMoves = chessGame.getLegalMoves(chessGame.board, 'w', chessGame.enPassant)
            .filter(m => m.from === sq);
        renderChessBoard();
    }

    function renderChessBoard() {
        if (!chessGame) return;
        const canvas = document.getElementById('chessCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const SZ = canvas.width / 8;
        const LIGHT = '#f0d9b5', DARK = '#b58863';
        const SEL = 'rgba(20,85,30,0.5)', MOVE = 'rgba(20,85,30,0.35)';
        const CHECK = 'rgba(220,50,40,0.6)';

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const sq = r * 8 + c;
                let fill = (r + c) % 2 === 0 ? LIGHT : DARK;
                ctx.fillStyle = fill;
                ctx.fillRect(c * SZ, r * SZ, SZ, SZ);

                if (sq === chessGame.selected) {
                    ctx.fillStyle = SEL;
                    ctx.fillRect(c * SZ, r * SZ, SZ, SZ);
                }

                if (chessGame.validMoves.some(m => m.to === sq)) {
                    if (chessGame.board[sq]) {
                        ctx.strokeStyle = 'rgba(20,85,30,0.6)';
                        ctx.lineWidth = 3;
                        ctx.strokeRect(c*SZ+2, r*SZ+2, SZ-4, SZ-4);
                    } else {
                        ctx.fillStyle = MOVE;
                        ctx.beginPath();
                        ctx.arc(c * SZ + SZ/2, r * SZ + SZ/2, SZ * 0.18, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }

                const p = chessGame.board[sq];
                if (p) {
                    if (p[1] === 'K' && chessGame.isInCheck(p[0])) {
                        ctx.fillStyle = CHECK;
                        ctx.fillRect(c * SZ, r * SZ, SZ, SZ);
                    }
                    ctx.font = `bold ${SZ * 0.7}px serif`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.shadowColor = 'rgba(0,0,0,0.4)';
                    ctx.shadowBlur = 4;
                    ctx.fillStyle = p[0] === 'w' ? '#fff' : '#111';
                    ctx.strokeStyle = p[0] === 'w' ? '#333' : '#fff';
                    ctx.lineWidth = 0.8;
                    ctx.strokeText(PIECES[p], c * SZ + SZ/2, r * SZ + SZ/2);
                    ctx.fillText(PIECES[p], c * SZ + SZ/2, r * SZ + SZ/2);
                    ctx.shadowBlur = 0;
                }
            }
        }
    }

    function renderMoveHistory() {
        const list = document.getElementById('movesList');
        if (!list || !chessGame) return;
        list.innerHTML = '';
        const history = chessGame.moveHistory;
        for (let i = 0; i < history.length; i += 2) {
            const entry = document.createElement('div');
            entry.className = 'move-entry';
            const num = document.createElement('span');
            num.className = 'move-num'; num.textContent = (i/2+1) + '.';
            const white = document.createElement('span');
            white.className = 'move-white'; white.textContent = history[i]?.an || '';
            const black = document.createElement('span');
            black.className = 'move-black'; black.textContent = history[i+1]?.an || '';
            entry.appendChild(num); entry.appendChild(white); entry.appendChild(black);
            list.appendChild(entry);
        }
        list.scrollTop = list.scrollHeight;
    }

    function updateCaptures() {
        const pieceNames = { K:'♔', Q:'♕', R:'♖', B:'♗', N:'♘', P:'♙' };
        if (document.getElementById('whiteCaptured'))
            document.getElementById('whiteCaptured').textContent =
                chessGame.captures.w.map(p => pieceNames[p] || p).join(' ');
        if (document.getElementById('blackCaptured'))
            document.getElementById('blackCaptured').textContent =
                chessGame.captures.b.map(p => pieceNames[p] || p).join(' ');
    }

    function updateStatus(text) {
        const el = document.getElementById('chessStatusText');
        if (el) el.textContent = text;
    }

    function checkGameEnd() {
        const col = chessGame.turn;
        if (chessGame.isCheckmate(col)) {
            chessGame.gameOver = true;
            const winner = col === 'w' ? '🤖 AI wins by Checkmate!' : '🎉 You win by Checkmate!';
            updateStatus(winner);
            document.getElementById('chessHint').querySelector('span').textContent = winner;
        } else if (chessGame.isStalemate(col)) {
            chessGame.gameOver = true;
            updateStatus('🤝 Stalemate — Draw!');
        } else if (chessGame.isInCheck(col)) {
            updateStatus(col === 'w' ? '⚠️ You are in Check!' : '⚠️ AI is in Check!');
        }
    }

    // ================================================================
    //  PORTFOLIO GENERATOR
    // ================================================================
    let selectedColor = '#6c5ce7';
    let generatedHTML = '';

    document.querySelectorAll('.pg-color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.pg-color-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedColor = btn.getAttribute('data-color');
        });
    });

    const pgGenerateBtn = document.getElementById('pgGenerateBtn');
    const pgDownloadBtn = document.getElementById('pgDownloadBtn');
    if (pgGenerateBtn) {
        pgGenerateBtn.addEventListener('click', generatePortfolio);
    }
    if (pgDownloadBtn) {
        pgDownloadBtn.addEventListener('click', () => {
            if (!generatedHTML) return;
            const blob = new Blob([generatedHTML], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'portfolio.html';
            a.click();
            URL.revokeObjectURL(url);
        });
    }

    function generatePortfolio() {
        const name = document.getElementById('pg-name').value.trim() || 'Your Name';
        const role = document.getElementById('pg-role').value.trim() || 'Developer';
        const bio = document.getElementById('pg-bio').value.trim() || 'A passionate developer.';
        const email = document.getElementById('pg-email').value.trim();
        const phone = document.getElementById('pg-phone').value.trim();
        const skillsRaw = document.getElementById('pg-skills').value.trim();
        const projectsRaw = document.getElementById('pg-projects').value.trim();
        const color = selectedColor;

        const skills = skillsRaw.split(',').map(s => s.trim()).filter(Boolean);
        const projects = projectsRaw.split('\n').map(line => {
            const [pName, ...descParts] = line.split('|');
            return { name: (pName || '').trim(), desc: (descParts.join('|') || '').trim() };
        }).filter(p => p.name);

        const skillsHTML = skills.map(s => `<span class="skill-tag">${s}</span>`).join('');
        const projectsHTML = projects.map(p => `
            <div class="proj-card">
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
            </div>`).join('');

        const contactHTML = [
            email ? `<p>📧 <a href="mailto:${email}">${email}</a></p>` : '',
            phone ? `<p>📱 ${phone}</p>` : ''
        ].join('');

        // Lighten/darken helpers via inline hex
        generatedHTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${name} | ${role}</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{--c:${color};--bg:#0a0a0f;--card:rgba(20,20,35,0.8);--text:#e8e8f0;--muted:#888}
body{font-family:'Inter',sans-serif;background:var(--bg);color:var(--text);line-height:1.7}
a{color:var(--c);text-decoration:none}
.hero{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:60px 24px;background:radial-gradient(ellipse at center,rgba(108,92,231,.12) 0%,transparent 70%)}
.hero h1{font-size:clamp(2.5rem,6vw,4.5rem);font-weight:900;letter-spacing:-2px;background:linear-gradient(135deg,var(--c),#fff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:12px}
.hero .role{font-size:1.1rem;color:var(--c);font-weight:600;letter-spacing:1px;margin-bottom:24px}
.hero .bio{max-width:600px;color:var(--muted);font-size:1rem;margin-bottom:36px}
.cta{display:inline-flex;align-items:center;gap:10px;padding:13px 30px;background:var(--c);color:#fff;border-radius:10px;font-weight:700;font-size:0.95rem;transition:.2s}
.cta:hover{opacity:.85;transform:translateY(-2px)}
section{padding:100px 24px;max-width:960px;margin:0 auto}
h2{font-size:2rem;font-weight:800;margin-bottom:40px;letter-spacing:-1px}
h2 span{color:var(--c)}
.skills-wrap{display:flex;flex-wrap:wrap;gap:10px}
.skill-tag{padding:7px 16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:50px;font-size:.85rem;color:var(--text)}
.proj-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}
.proj-card{background:var(--card);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:28px;transition:.2s;border-top:2px solid var(--c)}
.proj-card:hover{transform:translateY(-4px)}
.proj-card h3{font-size:1.1rem;font-weight:700;margin-bottom:8px}
.proj-card p{color:var(--muted);font-size:.88rem}
.contact-info{background:var(--card);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:36px}
.contact-info p{font-size:1rem;margin-bottom:12px;color:var(--text)}
footer{text-align:center;padding:40px 24px;color:var(--muted);font-size:.8rem;border-top:1px solid rgba(255,255,255,.06)}
@media(max-width:600px){.hero h1{font-size:2rem}section{padding:60px 16px}}
</style>
</head>
<body>
<div class="hero">
  <h1>${name}</h1>
  <p class="role">${role}</p>
  <p class="bio">${bio}</p>
  <a href="#contact" class="cta">Get In Touch →</a>
</div>
${skills.length ? `
<section id="skills">
  <h2>My <span>Skills</span></h2>
  <div class="skills-wrap">${skillsHTML}</div>
</section>` : ''}
${projects.length ? `
<section id="projects">
  <h2>Featured <span>Projects</span></h2>
  <div class="proj-grid">${projectsHTML}</div>
</section>` : ''}
${(email || phone) ? `
<section id="contact">
  <h2>Get In <span>Touch</span></h2>
  <div class="contact-info">${contactHTML}</div>
</section>` : ''}
<footer>Built with ❤️ by ${name} • Generated by Abhinav's Portfolio Generator</footer>
</body>
</html>`;

        // Show preview
        const frame = document.getElementById('portfolioPreviewFrame');
        const emptyState = document.getElementById('pgEmptyState');
        frame.style.display = 'block';
        if (emptyState) emptyState.style.display = 'none';
        frame.srcdoc = generatedHTML;

        // Enable download
        if (pgDownloadBtn) pgDownloadBtn.disabled = false;
    }

    console.log('%c🚀 Abhinav Developer Portfolio Loaded!', 'color: #6c5ce7; font-size: 16px; font-weight: bold;');
});
