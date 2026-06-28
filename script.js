/**
 * Cinematic Proposal Event Orchestration Script
 * Framework-free, production-optimized architectural execution.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Elements Cache Map
    const UI = {
        loader: document.getElementById('loader'),
        progressBar: document.getElementById('scroll-progress'),
        audioToggle: document.getElementById('audio-toggle'),
        bgMusic: document.getElementById('bg-music'),
        scrollButtons: document.querySelectorAll('.scroll-btn'),
        revealElements: document.querySelectorAll('.scroll-reveal'),
        btnYes: document.getElementById('btn-yes'),
        proposalBox: document.getElementById('proposal-box'),
        proposalCelebration: document.getElementById('proposal-celebration'),
        permYes: document.getElementById('perm-yes'),
        permMaybe: document.getElementById('perm-maybe'),
        popup: document.getElementById('love-popup'),
        canvas: document.getElementById('ambient-canvas')
    };

    // Global Interactive State Management Object
    const state = {
        typingComplete: false,
        ambientParticles: [],
        mouseTrail: []
    };

    // Hero Letter Text Payload
    const heroLetterText = `My Dearest Hira,\n\nYou are the loveliest lady in my world.\nEvery smile of yours brightens my darkest days.\nEvery moment with you feels like a beautiful dream.\nThank you for making my life so special.`;

    /* ==========================================================================
       1. Application Bootstrap & Load State Management
       ========================================================================== */
    window.addEventListener('load', () => {
        setTimeout(() => {
            UI.loader.style.opacity = '0';
            setTimeout(() => {
                UI.loader.classList.add('hidden');
                executeTypingEffect(heroLetterText, document.querySelector('.typed-text-target'), 45);
            }, 800);
        }, 1500); // Guarantees critical render thread completes before dynamic layout entry
    });

    /* ==========================================================================
       2. Asynchronous Monitored Typing Engine
       ========================================================================== */
    function executeTypingEffect(text, container, speed) {
        let index = 0;
        container.innerHTML = '';
        
        function appendCharacter() {
            if (index < text.length) {
                const char = text.charAt(index);
                if (char === '\n') {
                    container.innerHTML += '<br>';
                } else {
                    container.innerHTML += char;
                }
                index++;
                setTimeout(appendCharacter, speed);
            } else {
                state.typingComplete = true;
                const nextBtn = document.querySelector('#landing .scroll-btn');
                if (nextBtn) nextBtn.style.opacity = '1';
            }
        }
        appendCharacter();
    }

    /* ==========================================================================
       3. Canvas Particle Engine Architecture (Background Ambience & Sparkles)
       ========================================================================== */
    const ctx = UI.canvas.getContext('2d');
    
    function resizeCanvas() {
        UI.canvas.width = window.innerWidth;
        UI.canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Particle Object Definitions
    class AmbientObject {
        constructor(type) {
            this.type = type; // 'heart' or 'star'
            this.reset();
        }
        reset() {
            this.x = Math.random() * UI.canvas.width;
            this.y = UI.canvas.height + Math.random() * 100;
            this.size = Math.random() * 15 + 8;
            this.speedY = -(Math.random() * 1.2 + 0.4);
            this.speedX = Math.sin(Math.random() * Math.PI) * 0.4;
            this.alpha = Math.random() * 0.5 + 0.2;
            this.scaleSpeed = Math.random() * 0.005 + 0.002;
            this.angle = Math.random() * 360;
            this.spin = Math.random() * 0.5 - 0.25;
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.angle += this.spin;
            
            if (this.y < -20 || this.x < -20 || this.x > UI.canvas.width + 20) {
                this.reset();
            }
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.translate(this.x, this.y);
            
            if (this.type === 'heart') {
                ctx.rotate(this.angle * Math.PI / 180);
                ctx.fillStyle = '#ff75a0';
                ctx.beginPath();
                ctx.moveTo(0, 0);
                // Parametric heart execution vector paths
                ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, -this.size/3, -this.size, 0);
                ctx.bezierCurveTo(-this.size, this.size/2, -this.size/3, this.size, 0, this.size * 1.2);
                ctx.bezierCurveTo(this.size/3, this.size, this.size, this.size/2, this.size, 0);
                ctx.bezierCurveTo(this.size, -this.size/3, this.size/2, -this.size/2, 0, 0);
                ctx.closePath();
                ctx.fill();
            } else {
                // Soft glowing architectural stars
                ctx.fillStyle = '#f9d976';
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#f9d976';
                ctx.beginPath();
                for (let i = 0; i < 5; i++) {
                    ctx.lineTo(Math.cos((18+72*i)*Math.PI/180)*this.size/2, -Math.sin((18+72*i)*Math.PI/180)*this.size/2);
                    ctx.lineTo(Math.cos((54+72*i)*Math.PI/180)*this.size/4, -Math.sin((54+72*i)*Math.PI/180)*this.size/4);
                }
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();
        }
    }

    // Interactive Cursor Mouse Sparkle Particle Definition
    class SparkleInstance {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 6 + 2;
            this.speedX = (Math.random() - 0.5) * 3;
            this.speedY = (Math.random() - 0.5) * 3;
            this.alpha = 1;
            this.color = `hsl(${Math.random() * 40 + 330}, 100%, 75%)`; // Palette variant dynamic colors
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.alpha -= 0.02;
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 5;
            ctx.shadowColor = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    // Initialize Global Ambience Pool
    for (let i = 0; i < 40; i++) {
        state.ambientParticles.push(new AmbientObject(i % 2 === 0 ? 'heart' : 'star'));
    }

    // Unified Intermittent Animation Frame Rendering Loop Matrix
    function renderPipeline() {
        ctx.clearRect(0, 0, UI.canvas.width, UI.canvas.height);
        
        // Background Environmental Layer Processing
        state.ambientParticles.forEach(p => {
            p.update();
            p.draw();
        });

        // Mouse Trail Layer Processing
        for (let i = state.mouseTrail.length - 1; i >= 0; i--) {
            const sparkle = state.mouseTrail[i];
            sparkle.update();
            if (sparkle.alpha <= 0) {
                state.mouseTrail.splice(i, 1);
            } else {
                sparkle.draw();
            }
        }
        requestAnimationFrame(renderPipeline);
    }
    requestAnimationFrame(renderPipeline);

    // Track Mouse Coordinates to Feed Sparkle Emitter
    window.addEventListener('mousemove', (e) => {
        if(Math.random() < 0.35) { // Throttled tracking to ensure smooth performance
            state.mouseTrail.push(new SparkleInstance(e.clientX, e.clientY));
        }
    });

    /* ==========================================================================
       4. Audio Engine Controller (No Autoplay Interlock Compliance)
       ========================================================================== */
    UI.audioToggle.addEventListener('click', () => {
        if (UI.bgMusic.paused) {
            UI.bgMusic.play().then(() => {
                UI.audioToggle.classList.add('playing');
            }).catch(err => console.log("Media playback tracking interlocked: ", err));
        } else {
            UI.bgMusic.pause();
            UI.audioToggle.classList.remove('playing');
        }
    });

    /* ==========================================================================
       5. Scroll Interactivity, Progress Bars, and Target Insetting Elements
       ========================================================================== */
    window.addEventListener('scroll', () => {
        // Update System Progress Track Indicator
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        UI.progressBar.style.width = scrolled + "%";

        // Viewport Intersection Monitoring
        UI.revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.85) {
                el.classList.add('revealed');
            }
        });
    });

    // Handle smooth anchor targeting safely via standard web APIs
    UI.scrollButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetSelector = btn.getAttribute('data-target');
            const targetEl = document.querySelector(targetSelector);
            if(targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    /* ==========================================================================
       6. Dynamic Custom Notification Modal Engine
       ========================================================================== */
    function renderCustomToast(message, duration = 4000) {
        UI.popup.innerHTML = message;
        UI.popup.classList.remove('hidden');
        setTimeout(() => UI.popup.classList.add('active'), 50);

        setTimeout(() => {
            UI.popup.classList.remove('active');
            setTimeout(() => UI.popup.classList.add('hidden'), 400);
        }, duration);
    }

    /* ==========================================================================
       7. Interactive Event Hook Callbacks (Proposal & Request Modules)
       ========================================================================== */
    
    // Core Proposal Confetti and Heart Storm Emitter
    function igniteRainingHearts() {
        for(let i=0; i<60; i++) {
            setTimeout(() => {
                const heart = new AmbientObject('heart');
                heart.y = -20; // Forces spawn above the visual fold
                heart.speedY = Math.random() * 3 + 2; // Increases descent velocity speed metrics
                heart.alpha = Math.random() * 0.5 + 0.5;
                state.ambientParticles.push(heart);
            }, i * 80);
        }
    }

    UI.btnYes.addEventListener('click', () => {
        // Enact beautiful section state structural change
        document.querySelector('.proposal-body').classList.add('hidden');
        UI.proposalCelebration.classList.remove('hidden');
        
        // Execute heavy celebration effects
        igniteRainingHearts();
        renderCustomToast("💖 The happiest moment in my life! I love you endlessly, Hira! 💍");
    });

    // Permission Management Event Handles
    UI.permYes.addEventListener('click', () => {
        igniteRainingHearts();
        renderCustomToast(" Yay! Thank you, my love! I promise to stay safe and make you proud! 🏊‍♂️❤️");
    });

    UI.permMaybe.addEventListener('click', () => {
        renderCustomToast("🥺 I completely understand, sweetie. We will talk about it whenever you want! Your comfort is everything to me. 😊💖");
    });

});