// JavaScript for The Crazy 72-Hour ROI Funnel

document.addEventListener('DOMContentLoaded', () => {
    // --- Element Selectors ---
    const progressBar = document.querySelector('.progress-bar');
    const progressText = document.querySelector('.progress-text');
    const laptopScreen = document.querySelector('.laptop-screen');
    const leadForm = document.getElementById('lead-form');

    // --- Gamified Progress Bar ---
    function updateProgressBar() {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPosition = window.scrollY;
        const scrollPercentage = (scrollPosition / totalHeight) * 100;

        progressBar.style.width = `${scrollPercentage}%`;
        progressText.textContent = `You’re ${Math.round(scrollPercentage)}% to Free Audit`;

        if(scrollPercentage >= 100) {
            progressText.textContent = "You've reached the end! Claim your audit!";
        }
    }

    // --- Countdown Timer ---
    function startCountdown(elementId, hours, minutes, seconds) {
        let totalTime = hours * 3600 + minutes * 60 + seconds;
        const countdownElement = document.getElementById(elementId);

        if (!countdownElement) return;

        const timer = setInterval(() => {
            if (totalTime <= 0) {
                clearInterval(timer);
                countdownElement.textContent = "00:00:00";
                return;
            }

            totalTime--;
            const h = Math.floor(totalTime / 3600).toString().padStart(2, '0');
            const m = Math.floor((totalTime % 3600) / 60).toString().padStart(2, '0');
            const s = (totalTime % 60).toString().padStart(2, '0');
            countdownElement.textContent = `${h}:${m}:${s}`;
        }, 1000);
    }

    // --- Live Counters ---
    function startLiveCounters() {
        // Views Counter
        const viewsCounter = document.getElementById('views-counter');
        if (viewsCounter) {
            let currentViews = parseInt(viewsCounter.textContent, 10);
            setInterval(() => {
                currentViews += Math.floor(Math.random() * 5) + 1;
                viewsCounter.textContent = currentViews.toLocaleString();
            }, 2000);
        }

        // Leads Counter (on laptop)
        const leadsCounter = document.getElementById('js-leads-counter');
        if (leadsCounter) {
            let currentLeads = parseInt(leadsCounter.textContent, 10);
            setInterval(() => {
                currentLeads++;
                leadsCounter.textContent = currentLeads;
            }, 300);
        }

        // Slot Scarcity
        const slotsElement = document.getElementById('slots');
        const slotsGuaranteeElement = document.getElementById('slots-guarantee');
        if (slotsElement && slotsGuaranteeElement) {
            let slotsLeft = 3;
            setInterval(() => {
                if (Math.random() > 0.85 && slotsLeft > 1) {
                    slotsLeft--;
                    slotsElement.innerText = slotsLeft;
                    slotsGuaranteeElement.innerText = slotsLeft;
                }
            }, 9000);
        }
    }

    // --- FAQ Accordion ---
    function setupFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            answer.style.maxHeight = 0;
            answer.style.padding = '0 20px';
            question.addEventListener('click', () => {
                const isOpen = answer.style.maxHeight !== '0px';
                // Close all answers
                faqItems.forEach(i => {
                    i.querySelector('.faq-answer').style.maxHeight = '0px';
                    i.querySelector('.faq-answer').style.padding = '0 20px';
                    i.classList.remove('active');
                });
                // Open the clicked one if it was closed
                if (!isOpen) {
                    answer.style.maxHeight = answer.scrollHeight + "px";
                    answer.style.padding = '20px';
                    item.classList.add('active');
                }
            });
        });
    }

    // --- Confetti on Form Submit ---
    function setupForm() {
        if (!leadForm) return;
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const confettiCanvas = document.getElementById('confetti-canvas');
            const myConfetti = confetti.create(confettiCanvas, {
                resize: true,
                useWorker: true
            });
            myConfetti({
                particleCount: 200,
                spread: 160,
                origin: { y: 0.6 }
            });

            // Simulate form submission
            laptopScreen.innerHTML = `<h2>AUDIT BOOKED! 🎉</h2><p>Check your WhatsApp!</p>`;
            leadForm.reset();
        });
    }

    // --- Laptop Screen Content on Hover ---
    function setupPackageHovers() {
        const packages = document.querySelectorAll('.package-card');
        packages.forEach(pkg => {
            pkg.addEventListener('mouseenter', () => {
                const title = pkg.querySelector('h4').textContent;
                laptopScreen.innerHTML = `<h3>${title} Preview</h3><div class="growth-meter-preview"></div>`;
            });
        });
    }


    // --- Initial Laptop Screen Content ---
    function setInitialLaptopScreen() {
        laptopScreen.innerHTML = `
            <div>
                <div style="font-size: 1.2rem; font-weight: 800;">LIVE CLIENT DASHBOARD</div>
                <div>ROI: <span style="color: #28a745;">+30% ↑</span></div>
                <div>Leads: <span id="js-leads-counter">5217</span></div>
                <div style="color: #28a745; font-weight: 800; margin-top: 5px;">GUARANTEED OR FREE</div>
            </div>
        `;
    }

    // --- Event Listeners ---
    window.addEventListener('scroll', () => {
        updateProgressBar();
    });

    // --- Initial Calls ---
    setInitialLaptopScreen();
    startCountdown('hero-countdown', 2, 17, 0);
    startCountdown('guarantee-countdown', 1, 22, 18);
    startLiveCounters();
    setupFAQ();
    setupForm();
    setupPackageHovers();
    updateProgressBar();
});
