/**
 * Main application script for ElectIQ v2.
 * Handles UI interactions, state management, animations, and Google/Firebase integrations.
 */

// --- DOM Element Caching ---
const dom = {
    splash: document.getElementById('splash-screen'),
    splashProgress: document.getElementById('splash-progress'),
    navTabs: document.querySelectorAll('.nav-tab'),
    views: document.querySelectorAll('.view'),
    themeToggle: document.getElementById('theme-toggle'),
    langSelect: document.getElementById('language-select'),
    htmlRoot: document.documentElement,
    body: document.body,
    
    // Text Size Toggles
    textDec: document.getElementById('text-decrease'),
    textNorm: document.getElementById('text-normal'),
    textInc: document.getElementById('text-increase'),
    
    // Home
    cdDays: document.getElementById('cd-days'),
    cdHours: document.getElementById('cd-hours'),
    cdMinutes: document.getElementById('cd-minutes'),
    cdSeconds: document.getElementById('cd-seconds'),
    factTicker: document.getElementById('fact-ticker'),
    featureCards: document.querySelectorAll('.feature-card'),
    trendingList: document.getElementById('trending-list'),
    
    // Process
    processAccordion: document.getElementById('process-accordion'),
    processProgress: document.getElementById('process-progress'),
    processAriaProgress: document.getElementById('process-aria-progress'),
    stepIndicator: document.getElementById('step-indicator'),
    prevStepBtn: document.getElementById('prev-step'),
    nextStepBtn: document.getElementById('next-step'),
    
    // Timeline
    timelineLine: document.getElementById('timeline-line'),
    timelinePoints: document.getElementById('timeline-points'),
    timelinePopup: document.getElementById('timeline-popup'),
    closePopupBtn: document.getElementById('close-popup'),
    popupTitle: document.getElementById('popup-title'),
    popupTime: document.getElementById('popup-time'),
    popupDesc: document.getElementById('popup-desc'),
    whereAreWeBtn: document.getElementById('where-are-we-btn'),
    
    // Quiz
    quizContainer: document.getElementById('quiz-container'),
    quizResults: document.getElementById('quiz-results'),
    quizProgress: document.getElementById('quiz-progress'),
    quizTime: document.getElementById('quiz-time'),
    timerBar: document.getElementById('timer-bar'),
    quizQuestion: document.getElementById('quiz-question'),
    quizOptions: document.getElementById('quiz-options'),
    quizFeedback: document.getElementById('quiz-feedback'),
    nextQuestionBtn: document.getElementById('next-question-btn'),
    scoreDisplay: document.getElementById('score-display'),
    scoreMessage: document.getElementById('score-message'),
    quizReview: document.getElementById('quiz-review'),
    shareScoreBtn: document.getElementById('share-score-btn'),
    retakeQuizBtn: document.getElementById('retake-quiz-btn'),
    
    // Readiness Checklist
    checklistProgressText: document.getElementById('checklist-progress-text'),
    checklistProgressBar: document.getElementById('checklist-progress-bar'),
    checklistItemsContainer: document.getElementById('checklist-items'),
    checklistStatus: document.getElementById('checklist-status'),
    findPollingBtn: document.getElementById('find-polling-btn'),
    
    // Chatbot
    chatbotToggle: document.getElementById('chatbot-toggle'),
    chatbotPanel: document.getElementById('chatbot-panel'),
    chatbotClose: document.getElementById('chatbot-close'),
    chatbotMessages: document.getElementById('chatbot-messages'),
    chatbotInput: document.getElementById('chatbot-input'),
    chatbotSend: document.getElementById('chatbot-send'),
    chatbotTyping: document.getElementById('chatbot-typing'),
    chatSuggestions: document.getElementById('chat-suggestions'),
    
    // Admin
    adminLink: document.getElementById('admin-link'),
    adminView: document.getElementById('admin-view'),
    adminLogin: document.getElementById('admin-login'),
    adminDashboard: document.getElementById('admin-dashboard'),
    adminPin: document.getElementById('admin-pin'),
    adminLoginBtn: document.getElementById('admin-login-btn'),
    adminError: document.getElementById('admin-error'),
    adminLogoutBtn: document.getElementById('admin-logout-btn'),
    adminQueries: document.getElementById('admin-queries'),
    adminScores: document.getElementById('admin-scores')
};

// --- Application State ---
let currentLang = 'en';
let currentProcessStep = 0;
let currentQuizQuestionIndex = 0;
let quizScore = 0;
let quizTimerId = null;
let quizTimeLeft = 30;
let userQuizAnswers = []; // store results for review
let chatMessagesSent = 0;
let chatRateLimitTimer = null;
let synth = window.speechSynthesis;
let currentUtterance = null;
let adminLogoutTimer = null;

const PROCESS_STEPS = [
    { icon: 'how_to_reg', title: 'Voter Registration', desc: 'Before you can vote, you must register. Registration confirms your identity, address, and eligibility. Deadlines vary by region — usually 15-30 days before election day. Register online, by mail, or in person at government offices. Without registration, you cannot cast a ballot.' },
    { icon: 'account_balance', title: 'Candidate Nomination', desc: 'Political parties select candidates through primary elections or internal votes. Independent candidates must collect a required number of voter signatures. All candidates must meet age, citizenship, and residency requirements set by law.' },
    { icon: 'campaign', title: 'Campaign Period', desc: 'Candidates campaign through speeches, advertisements, debates, and community outreach. Campaign finance laws limit spending and require public disclosure. Independent media covers and fact-checks all candidates throughout this period.' },
    { icon: 'how_to_vote', title: 'Voting Day', desc: 'Polling stations open early morning and close by evening. Bring valid photo ID and voter card. You receive a ballot, mark your choice in private, and submit it securely. Every vote is anonymous and equally counted.' },
    { icon: 'insert_chart', title: 'Vote Counting', desc: 'After polls close, trained officials count every ballot under observation from party representatives and independent monitors. Electronic machines assist counting. All disputed ballots receive individual review. Transparency is legally required.' },
    { icon: 'emoji_events', title: 'Results & Certification', desc: 'Preliminary results are announced on election night. Official certification takes days after all ballots including mail-in votes are verified. Losing candidates may request recounts within legal timeframes. Winners are officially sworn into office.' }
];

// --- Initialization ---

/**
 * Initializes the application on load.
 */
function initApp() {
    // Splash Screen
    setTimeout(() => { dom.splashProgress.style.width = '100%'; }, 100);
    setTimeout(() => {
        dom.splash.style.opacity = '0';
        setTimeout(() => dom.splash.classList.add('hidden'), 500);
    }, 2500);

    // Setup Components
    setupNavigation();
    setupLanguage();
    setupTextSizing();
    setupThemeToggle();
    requestAnimationFrame(updateCountdown);
    setupTicker();
    setupGoogleCharts();
    setupProcessGuide();
    setupTimeline();
    setupQuiz();
    setupChecklist();
    setupGeolocation();
    setupChatbot();
    setupAdmin();
    fetchTrendingTopics();
    
    // Setup interval for trending topics
    setInterval(fetchTrendingTopics, 30000);
}

// --- Core Features ---

/**
 * Sets up navigation between views.
 */
function setupNavigation() {
    dom.navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-target');
            navigateToView(target);
        });
    });

    dom.featureCards.forEach(card => {
        card.addEventListener('click', () => {
            const target = card.getAttribute('data-target');
            navigateToView(target);
        });
        card.addEventListener('keydown', (e) => {
            if(e.key === 'Enter') navigateToView(card.getAttribute('data-target'));
        });
    });
}

/**
 * Navigates to a specific view by ID and logs Analytics event.
 * @param {string} viewId - View ID to navigate to.
 */
function navigateToView(viewId) {
    // Stop any ongoing speech
    stopSpeech();
    
    dom.views.forEach(view => view.classList.remove('active'));
    dom.navTabs.forEach(tab => tab.classList.remove('active'));
    
    const targetView = document.getElementById(viewId);
    if(targetView) targetView.classList.add('active');
    
    const activeTab = document.querySelector(`.nav-tab[data-target="${viewId}"]`);
    if (activeTab) activeTab.classList.add('active');
    
    // Log Firebase Analytics
    if (typeof firebase !== 'undefined' && firebase.analytics) {
        try {
            firebase.analytics().logEvent('page_view', { page_name: viewId });
        } catch(e) { console.error("Analytics error", e); }
    }
}

/**
 * Sets up language translation system.
 */
function setupLanguage() {
    dom.langSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        applyTranslations();
    });
    applyTranslations();
}

/**
 * Applies translations to all elements with data-i18n attribute.
 */
function applyTranslations() {
    const texts = TRANSLATIONS[currentLang];
    if(!texts) return;
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (texts[key]) el.textContent = texts[key];
    });
}

/**
 * Sets up text size toggles (A-/A/A+).
 */
function setupTextSizing() {
    const sizes = { 'text-decrease': '14px', 'text-normal': '16px', 'text-increase': '18px' };
    
    [dom.textDec, dom.textNorm, dom.textInc].forEach(btn => {
        btn.addEventListener('click', () => {
            dom.textDec.classList.remove('active');
            dom.textNorm.classList.remove('active');
            dom.textInc.classList.remove('active');
            btn.classList.add('active');
            dom.htmlRoot.style.fontSize = sizes[btn.id];
        });
    });
}

/**
 * Sets up dark/light mode toggle.
 */
function setupThemeToggle() {
    dom.themeToggle.addEventListener('click', () => {
        dom.body.classList.toggle('light-mode');
        dom.body.classList.toggle('dark-mode');
        const icon = dom.themeToggle.querySelector('.material-icons');
        icon.textContent = dom.body.classList.contains('light-mode') ? 'dark_mode' : 'light_mode';
    });
}

/**
 * Updates the countdown timer using requestAnimationFrame.
 */
function updateCountdown() {
    const now = new Date();
    const diff = ELECTION_DATE - now;

    if (diff <= 0) {
        dom.cdDays.textContent = "000";
        dom.cdHours.textContent = "00";
        dom.cdMinutes.textContent = "00";
        dom.cdSeconds.textContent = "00";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    dom.cdDays.textContent = String(days).padStart(3, '0');
    dom.cdHours.textContent = String(hours).padStart(2, '0');
    dom.cdMinutes.textContent = String(minutes).padStart(2, '0');
    dom.cdSeconds.textContent = String(seconds).padStart(2, '0');
    
    requestAnimationFrame(updateCountdown);
}

/**
 * Returns days until election (for testing).
 * @returns {number} Days until election.
 */
function getCountdownDays() {
    const diff = ELECTION_DATE - new Date();
    return diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0;
}

/**
 * Sets up rotating fact ticker.
 */
function setupTicker() {
    let tickerIndex = 0;
    function rotateTicker() {
        dom.factTicker.style.opacity = '0';
        setTimeout(() => {
            dom.factTicker.textContent = `"${DID_YOU_KNOW[tickerIndex]}"`;
            dom.factTicker.style.opacity = '1';
            tickerIndex = (tickerIndex + 1) % DID_YOU_KNOW.length;
        }, 500);
    }
    rotateTicker();
    setInterval(rotateTicker, 4000);
}

// --- Google Charts Integration ---

/**
 * Loads and initializes Google Charts (Donut, Timeline, Bar).
 */
function setupGoogleCharts() {
    google.charts.load("current", {packages:["corechart", "timeline", "bar"]});
    google.charts.setOnLoadCallback(() => {
        drawDonutChart();
        drawGanttChart();
        // Bar chart is drawn at the end of the quiz
    });
    
    window.addEventListener('resize', () => {
        drawDonutChart();
        drawGanttChart();
    });
    
    const observer = new MutationObserver(() => {
        drawDonutChart();
        drawGanttChart();
    });
    observer.observe(dom.body, { attributes: true, attributeFilter: ['class'] });
}

/**
 * Draws Global Voter Demographics Donut Chart.
 */
function drawDonutChart() {
    if (!document.getElementById('donutchart')) return;
    const data = google.visualization.arrayToDataTable([
        ['Demographic', 'Percentage'],
        ['Youth 18-30', 28],
        ['Adults 31-60', 45],
        ['Seniors 60+', 27]
    ]);
    const options = {
        pieHole: 0.4,
        backgroundColor: 'transparent',
        legend: { textStyle: { color: 'var(--text-color)' } },
        pieSliceText: 'none',
        colors: ['#22c55e', '#f59e0b', '#3b82f6'],
        chartArea: { width: '90%', height: '90%' }
    };
    const chart = new google.visualization.PieChart(document.getElementById('donutchart'));
    chart.draw(data, options);
}

/**
 * Draws Election Gantt-style Timeline Chart.
 */
function drawGanttChart() {
    const container = document.getElementById('timelinechart');
    if (!container) return;
    
    const chart = new google.visualization.Timeline(container);
    const dataTable = new google.visualization.DataTable();
    
    dataTable.addColumn({ type: 'string', id: 'Phase' });
    dataTable.addColumn({ type: 'string', id: 'Name' });
    dataTable.addColumn({ type: 'date', id: 'Start' });
    dataTable.addColumn({ type: 'date', id: 'End' });

    // Mock dates based on Nov 4, 2026
    const eDate = new Date('2026-11-04');
    
    dataTable.addRows([
      [ 'Pre-Election', 'Announcement', new Date(eDate.getFullYear()-1, eDate.getMonth(), eDate.getDate()), new Date(eDate.getFullYear(), eDate.getMonth()-6, eDate.getDate()) ],
      [ 'Registration', 'Voter Registration', new Date(eDate.getFullYear(), eDate.getMonth()-6, eDate.getDate()), new Date(eDate.getFullYear(), eDate.getMonth()-1, eDate.getDate()) ],
      [ 'Campaigning', 'Campaign Period', new Date(eDate.getFullYear(), eDate.getMonth()-3, eDate.getDate()), eDate ],
      [ 'Campaigning', 'Debates', new Date(eDate.getFullYear(), eDate.getMonth()-2, eDate.getDate()), new Date(eDate.getFullYear(), eDate.getMonth()-1, eDate.getDate()) ],
      [ 'Election', 'Voting Day', eDate, new Date(eDate.getFullYear(), eDate.getMonth(), eDate.getDate()+1) ],
      [ 'Post-Election', 'Results & Certification', new Date(eDate.getFullYear(), eDate.getMonth(), eDate.getDate()+1), new Date(eDate.getFullYear(), eDate.getMonth(), eDate.getDate()+30) ]
    ]);

    const isLightMode = dom.body.classList.contains('light-mode');
    
    const options = {
      backgroundColor: 'transparent',
      timeline: { 
          rowLabelStyle: { fontName: 'Inter', fontSize: 14, color: isLightMode ? '#334155' : '#ffffff' },
          barLabelStyle: { fontName: 'Inter', fontSize: 12 }
      }
    };
    chart.draw(dataTable, options);
}

/**
 * Draws Quiz Performance Bar Chart.
 */
function drawQuizBarChart() {
    const container = document.getElementById('barchart');
    if (!container) return;
    
    const correctCount = quizScore;
    const wrongCount = QUIZ_QUESTIONS.length - quizScore;

    const data = google.visualization.arrayToDataTable([
      ['Result', 'Questions', { role: 'style' }],
      ['Correct', correctCount, '#22c55e'],
      ['Wrong', wrongCount, '#ef4444']
    ]);

    const isLightMode = dom.body.classList.contains('light-mode');
    const textColor = isLightMode ? '#334155' : '#ffffff';

    const options = {
        backgroundColor: 'transparent',
        legend: { position: 'none' },
        hAxis: { textStyle: { color: textColor }, minValue: 0, maxValue: 5 },
        vAxis: { textStyle: { color: textColor } }
    };
    
    const chart = new google.visualization.BarChart(container);
    chart.draw(data, options);
}


// --- Process Guide ---

/**
 * Sets up Process Guide accordion and Web Speech API.
 */
function setupProcessGuide() {
    dom.processAccordion.innerHTML = PROCESS_STEPS.map((step, index) => `
        <div class="accordion-item" id="step-${index}">
            <button class="accordion-header" onclick="toggleProcessStep(${index})">
                <span class="material-icons">${step.icon}</span>
                Step ${index + 1}: ${step.title}
            </button>
            <div class="accordion-content" id="step-content-${index}">
                <p>${step.desc}</p>
                <button class="read-aloud-btn" id="read-btn-${index}" onclick="toggleReadAloud(${index})">
                    <span class="material-icons">volume_up</span> 
                    <span class="read-text">Read Aloud</span>
                </button>
            </div>
        </div>
    `).join('');

    dom.prevStepBtn.addEventListener('click', () => { if (currentProcessStep > 0) toggleProcessStep(currentProcessStep - 1); });
    dom.nextStepBtn.addEventListener('click', () => { if (currentProcessStep < PROCESS_STEPS.length - 1) toggleProcessStep(currentProcessStep + 1); });

    toggleProcessStep(0);
}

/**
 * Toggles process step expansion.
 * @param {number} index - Step index.
 */
function toggleProcessStep(index) {
    currentProcessStep = index;
    stopSpeech(); // Stop speech if changing tabs
    
    PROCESS_STEPS.forEach((_, i) => {
        const item = document.getElementById(`step-${i}`);
        const content = document.getElementById(`step-content-${i}`);
        
        if (i === index) {
            content.classList.add('expanded');
            if(i > 0) document.getElementById(`step-${i-1}`).classList.add('completed');
        } else {
            content.classList.remove('expanded');
        }
        
        if (i < index) item.classList.add('completed');
        else item.classList.remove('completed');
    });

    const val = index + 1;
    dom.processAriaProgress.setAttribute('aria-valuenow', val);
    dom.processProgress.style.width = `${(index / (PROCESS_STEPS.length - 1)) * 100}%`;
    dom.stepIndicator.textContent = `Step ${val} of ${PROCESS_STEPS.length}`;

    dom.prevStepBtn.disabled = index === 0;
    dom.nextStepBtn.disabled = index === PROCESS_STEPS.length - 1;
}

/**
 * Toggles Web Speech API read aloud feature.
 * @param {number} index - Step index to read.
 */
function toggleReadAloud(index) {
    const btn = document.getElementById(`read-btn-${index}`);
    const textSpan = btn.querySelector('.read-text');
    const iconSpan = btn.querySelector('.material-icons');

    if (synth.speaking && currentUtterance && currentUtterance.stepIndex === index) {
        // Currently speaking this step, so stop
        stopSpeech();
    } else {
        // Speak new step
        stopSpeech(); // Stop anything else
        
        const textToRead = PROCESS_STEPS[index].desc;
        currentUtterance = new SpeechSynthesisUtterance(textToRead);
        currentUtterance.stepIndex = index;
        
        // Update UI to "Stop"
        textSpan.textContent = "Stop";
        iconSpan.textContent = "stop";
        
        currentUtterance.onend = () => resetSpeechUI();
        currentUtterance.onerror = () => resetSpeechUI();
        
        synth.speak(currentUtterance);
    }
}

/**
 * Stops ongoing Web Speech.
 */
function stopSpeech() {
    if (synth.speaking) synth.cancel();
    resetSpeechUI();
}

/**
 * Resets all Read Aloud buttons to default state.
 */
function resetSpeechUI() {
    document.querySelectorAll('.read-aloud-btn').forEach(btn => {
        btn.querySelector('.read-text').textContent = "Read Aloud";
        btn.querySelector('.material-icons').textContent = "volume_up";
    });
    currentUtterance = null;
}

// --- Timeline View ---

/**
 * Sets up Visual Timeline.
 */
function setupTimeline() {
    const currentPhaseIndex = 4; // Mocking "Campaign Begins"

    TIMELINE_EVENTS.forEach((event, index) => {
        const point = document.createElement('div');
        point.className = 'timeline-point';
        point.setAttribute('tabindex', '0');
        point.setAttribute('aria-label', `${event.title} milestone`);
        
        if (index < currentPhaseIndex) point.classList.add('past');
        else if (index === currentPhaseIndex) point.classList.add('current');

        point.innerHTML = `<div class="timeline-point-label">${event.title}</div>`;
        
        point.addEventListener('click', () => showTimelinePopup(event));
        point.addEventListener('keydown', (e) => { if(e.key === 'Enter') showTimelinePopup(event); });

        dom.timelinePoints.appendChild(point);
    });

    dom.closePopupBtn.addEventListener('click', () => dom.timelinePopup.classList.add('hidden'));

    dom.whereAreWeBtn.addEventListener('click', () => {
        const cur = document.querySelector('.timeline-point.current');
        if (cur) {
            cur.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            cur.click();
        }
    });
}

function showTimelinePopup(event) {
    dom.popupTitle.textContent = event.title;
    dom.popupTime.textContent = event.time;
    dom.popupDesc.textContent = event.desc;
    dom.timelinePopup.classList.remove('hidden');
}


// --- Quiz View ---

/**
 * Sets up Quiz logic.
 */
function setupQuiz() {
    dom.nextQuestionBtn.addEventListener('click', loadNextQuestion);
    dom.retakeQuizBtn.addEventListener('click', resetQuiz);
    dom.shareScoreBtn.addEventListener('click', shareScore);
    loadQuestion(0);
}

/**
 * Loads a quiz question and starts timer.
 * @param {number} index - Question index.
 */
function loadQuestion(index) {
    const q = QUIZ_QUESTIONS[index];
    dom.quizProgress.textContent = `Question ${index + 1} of ${QUIZ_QUESTIONS.length}`;
    dom.quizQuestion.textContent = q.question;
    dom.quizOptions.innerHTML = '';
    dom.quizFeedback.textContent = '';
    dom.quizFeedback.className = 'quiz-feedback';
    dom.nextQuestionBtn.classList.add('hidden');

    q.options.forEach((option, i) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = option;
        btn.addEventListener('click', () => handleQuizAnswer(i, q.answerIndex, btn));
        dom.quizOptions.appendChild(btn);
    });
    
    startQuizTimer();
}

/**
 * Starts 30-second quiz timer.
 */
function startQuizTimer() {
    clearInterval(quizTimerId);
    quizTimeLeft = 30;
    dom.quizTime.textContent = quizTimeLeft;
    dom.timerBar.style.width = '100%';
    dom.timerBar.style.transition = 'none'; // reset
    
    // Force reflow
    void dom.timerBar.offsetWidth;
    dom.timerBar.style.transition = 'width 1s linear';
    
    quizTimerId = setInterval(() => {
        quizTimeLeft--;
        dom.quizTime.textContent = quizTimeLeft;
        dom.timerBar.style.width = `${(quizTimeLeft/30)*100}%`;
        
        if (quizTimeLeft <= 0) {
            clearInterval(quizTimerId);
            handleQuizAnswer(-1, QUIZ_QUESTIONS[currentQuizQuestionIndex].answerIndex, null); // Timeout
        }
    }, 1000);
}

/**
 * Handles quiz answer selection or timeout.
 * @param {number} selectedIndex - -1 if timeout.
 * @param {number} correctIndex - Correct option index.
 * @param {HTMLElement} btn - Clicked button.
 */
function handleQuizAnswer(selectedIndex, correctIndex, btn) {
    clearInterval(quizTimerId); // Stop timer
    
    const options = dom.quizOptions.querySelectorAll('.quiz-option');
    options.forEach(opt => opt.disabled = true);
    
    const isCorrect = selectedIndex === correctIndex;
    
    if (isCorrect) {
        if(btn) btn.classList.add('correct');
        dom.quizFeedback.textContent = '✅ Correct!';
        dom.quizFeedback.classList.add('success');
        quizScore++;
    } else {
        if(btn) btn.classList.add('wrong');
        options[correctIndex].classList.add('correct');
        if (selectedIndex === -1) {
            dom.quizFeedback.textContent = '⏰ Time is up! The correct answer is highlighted.';
        } else {
            dom.quizFeedback.textContent = '❌ Incorrect. The right answer is highlighted in green.';
        }
        dom.quizFeedback.classList.add('error');
    }
    
    // Record for review
    userQuizAnswers.push({
        question: QUIZ_QUESTIONS[currentQuizQuestionIndex].question,
        userAnswer: selectedIndex !== -1 ? QUIZ_QUESTIONS[currentQuizQuestionIndex].options[selectedIndex] : "Timeout",
        correctAnswer: QUIZ_QUESTIONS[currentQuizQuestionIndex].options[correctIndex],
        isCorrect: isCorrect
    });

    dom.nextQuestionBtn.classList.remove('hidden');
}

/**
 * Loads next question or shows results.
 */
function loadNextQuestion() {
    currentQuizQuestionIndex++;
    if (currentQuizQuestionIndex < QUIZ_QUESTIONS.length) {
        loadQuestion(currentQuizQuestionIndex);
    } else {
        showQuizResults();
    }
}

/**
 * Displays quiz results, renders bar chart, and logs to Firebase.
 */
function showQuizResults() {
    dom.quizContainer.classList.add('hidden');
    dom.quizResults.classList.remove('hidden');
    dom.scoreDisplay.textContent = `${quizScore}/${QUIZ_QUESTIONS.length}`;
    
    if (quizScore === 5) dom.scoreMessage.textContent = "🏆 Election Expert! Democracy thanks you!";
    else if (quizScore >= 3) dom.scoreMessage.textContent = "🗳️ Well Informed Voter! Keep it up!";
    else dom.scoreMessage.textContent = "📚 Keep Learning! Try the Process Guide";
    
    // Build Review
    dom.quizReview.innerHTML = userQuizAnswers.filter(a => !a.isCorrect).map(a => `
        <div class="review-item">
            <strong>Q:</strong> ${a.question}<br>
            <strong>Your Answer:</strong> ${a.userAnswer}<br>
            <strong>Correct Answer:</strong> ${a.correctAnswer}
        </div>
    `).join('');
    
    // Draw Bar Chart
    drawQuizBarChart();
    
    // Log to Firebase
    if (typeof firebase !== 'undefined' && firebase.database) {
        try {
            firebase.database().ref('electiq/scores').push({
                score: quizScore,
                total: QUIZ_QUESTIONS.length,
                timestamp: firebase.database.ServerValue.TIMESTAMP
            });
        } catch(e) { console.error(e); }
    }
}

/**
 * Resets Quiz.
 */
function resetQuiz() {
    currentQuizQuestionIndex = 0;
    quizScore = 0;
    userQuizAnswers = [];
    dom.quizResults.classList.add('hidden');
    dom.quizContainer.classList.remove('hidden');
    loadQuestion(0);
}

/**
 * Shares score to clipboard.
 */
function shareScore() {
    const text = `I scored ${quizScore}/${QUIZ_QUESTIONS.length} on ElectIQ! 🗳️ Test your knowledge!`;
    navigator.clipboard.writeText(text).then(() => {
        const og = dom.shareScoreBtn.innerHTML;
        dom.shareScoreBtn.textContent = 'Copied!';
        setTimeout(() => dom.shareScoreBtn.innerHTML = og, 2000);
    });
}


// --- Readiness Checklist ---

/**
 * Sets up Checklist and localStorage syncing.
 */
function setupChecklist() {
    let savedState = JSON.parse(localStorage.getItem('electiq_checklist')) || {};
    
    dom.checklistItemsContainer.innerHTML = CHECKLIST_ITEMS.map((item, idx) => `
        <div class="checklist-item ${savedState[item.id] ? 'checked' : ''}" id="item-${item.id}" tabindex="0" role="checkbox" aria-checked="${!!savedState[item.id]}">
            <span class="material-icons check-icon">${savedState[item.id] ? 'check_box' : 'check_box_outline_blank'}</span>
            <span>${item.text}</span>
        </div>
    `).join('');
    
    CHECKLIST_ITEMS.forEach((item) => {
        const el = document.getElementById(`item-${item.id}`);
        const toggle = () => toggleChecklistItem(item.id, el);
        el.addEventListener('click', toggle);
        el.addEventListener('keydown', (e) => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }});
    });
    
    updateChecklistProgress();
}

/**
 * Toggles a checklist item and updates storage.
 * @param {string} id - Item ID.
 * @param {HTMLElement} el - Element.
 */
function toggleChecklistItem(id, el) {
    let savedState = JSON.parse(localStorage.getItem('electiq_checklist')) || {};
    const isChecked = !savedState[id];
    savedState[id] = isChecked;
    localStorage.setItem('electiq_checklist', JSON.stringify(savedState));
    
    if (isChecked) {
        el.classList.add('checked');
        el.querySelector('.material-icons').textContent = 'check_box';
        el.setAttribute('aria-checked', 'true');
    } else {
        el.classList.remove('checked');
        el.querySelector('.material-icons').textContent = 'check_box_outline_blank';
        el.setAttribute('aria-checked', 'false');
    }
    
    updateChecklistProgress();
}

/**
 * Updates UI for checklist progress.
 */
function updateChecklistProgress() {
    let savedState = JSON.parse(localStorage.getItem('electiq_checklist')) || {};
    const checkedCount = Object.values(savedState).filter(v => v).length;
    const total = CHECKLIST_ITEMS.length;
    
    dom.checklistProgressText.textContent = `${checkedCount}/${total} Complete`;
    dom.checklistProgressBar.style.width = `${(checkedCount/total)*100}%`;
    
    if (checkedCount === total) {
        dom.checklistStatus.innerHTML = `🎉 You're ready to vote! Democracy needs you!`;
    } else {
        const remain = total - checkedCount;
        dom.checklistStatus.innerHTML = `You need ${remain} more steps — <a href="#" onclick="navigateToView('process-view')">click here to learn</a>`;
    }
}

/**
 * Sets up Geolocation for Find Polling Station.
 */
function setupGeolocation() {
    dom.findPollingBtn.addEventListener('click', () => {
        const origText = dom.findPollingBtn.innerHTML;
        dom.findPollingBtn.textContent = "Locating...";
        
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    dom.findPollingBtn.innerHTML = origText;
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    const mapUrl = `https://www.google.com/maps/search/?api=1&query=polling+station+near+${lat},${lng}`;
                    window.open(mapUrl, '_blank');
                },
                (error) => {
                    dom.findPollingBtn.innerHTML = origText;
                    alert("Unable to retrieve location. Please allow location access or search manually on maps.");
                }
            );
        } else {
            dom.findPollingBtn.innerHTML = origText;
            alert("Geolocation is not supported by this browser.");
        }
    });
}


// --- Chatbot ---

/**
 * Sets up Chatbot interactions.
 */
function setupChatbot() {
    dom.chatbotToggle.addEventListener('click', () => {
        dom.chatbotPanel.classList.remove('hidden');
        dom.chatbotInput.focus();
    });
    dom.chatbotClose.addEventListener('click', () => dom.chatbotPanel.classList.add('hidden'));
    
    const send = () => handleChatbotSend();
    dom.chatbotSend.addEventListener('click', send);
    dom.chatbotInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
}

/**
 * Sanitizes input to remove HTML tags.
 * @param {string} str - User input.
 * @returns {string} Sanitized string.
 */
function sanitizeInput(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML.substring(0, 200);
}

/**
 * Handles sending a chatbot message.
 */
function handleChatbotSend() {
    let text = dom.chatbotInput.value.trim();
    if (!text) return;
    
    if (chatMessagesSent >= 10) {
        appendBotMessage("⚠️ You are sending messages too quickly. Please wait a minute.");
        return;
    }
    chatMessagesSent++;
    if (!chatRateLimitTimer) {
        chatRateLimitTimer = setTimeout(() => { chatMessagesSent = 0; chatRateLimitTimer = null; }, 60000);
    }

    text = sanitizeInput(text);
    appendUserMessage(text);
    dom.chatbotInput.value = '';

    // Log Query
    if (typeof firebase !== 'undefined' && firebase.database) {
        try {
            firebase.database().ref('electiq/queries').push({
                query: text,
                timestamp: firebase.database.ServerValue.TIMESTAMP
            });
        } catch(e) { console.error(e); }
    }

    dom.chatbotTyping.classList.remove('hidden');
    scrollToBottomChat();

    setTimeout(() => {
        dom.chatbotTyping.classList.add('hidden');
        appendBotMessage(getChatbotResponse(text));
    }, 1000);
}

/**
 * Gets chatbot response based on keywords.
 * @param {string} text - User query.
 * @returns {string} Response text.
 */
function getChatbotResponse(text) {
    const lowerText = text.toLowerCase();
    for (const keyword in CHATBOT_RESPONSES) {
        if (lowerText.includes(keyword)) return CHATBOT_RESPONSES[keyword];
    }
    return DEFAULT_CHATBOT_RESPONSE;
}

function appendUserMessage(text) {
    const div = document.createElement('div');
    div.className = 'message user-message';
    div.textContent = text;
    dom.chatbotMessages.appendChild(div);
    scrollToBottomChat();
}

function appendBotMessage(text) {
    const div = document.createElement('div');
    div.className = 'message bot-message';
    div.textContent = text;
    
    const fb = document.createElement('div');
    fb.className = 'feedback-container';
    fb.innerHTML = `
        <button class="feedback-btn" aria-label="Helpful" onclick="this.parentElement.innerHTML='Thank you!'">👍</button>
        <button class="feedback-btn" aria-label="Not helpful" onclick="this.parentElement.innerHTML='Thank you!'">👎</button>
    `;
    div.appendChild(fb);
    
    dom.chatbotMessages.appendChild(div);
    scrollToBottomChat();
}

function scrollToBottomChat() {
    dom.chatbotMessages.scrollTop = dom.chatbotMessages.scrollHeight;
}

/**
 * Fetches trending topics from Firebase.
 */
function fetchTrendingTopics() {
    if (typeof firebase === 'undefined' || !firebase.database) return;
    try {
        const queriesRef = firebase.database().ref('electiq/queries').limitToLast(50);
        queriesRef.once('value', (snapshot) => {
            const vals = snapshot.val();
            if(!vals) return;
            
            const words = {};
            Object.values(vals).forEach(v => {
                const q = v.query.toLowerCase();
                // Simple keyword extraction based on known intents
                Object.keys(CHATBOT_RESPONSES).forEach(kw => {
                    if(q.includes(kw)) words[kw] = (words[kw] || 0) + 1;
                });
            });
            
            const sorted = Object.entries(words).sort((a,b) => b[1] - a[1]).slice(0,3);
            if (sorted.length > 0) {
                dom.trendingList.innerHTML = sorted.map(s => `<li>${capitalize(s[0])} (${s[1]} searches)</li>`).join('');
                dom.chatSuggestions.textContent = `💬 Most asked: ${sorted.map(s=>capitalize(s[0])).join(', ')}`;
            } else {
                dom.trendingList.innerHTML = `<li>Registration</li><li>Voting Process</li><li>Timeline</li>`;
            }
        });
    } catch(e) { console.error(e); }
}

function capitalize(str) { return str.charAt(0).toUpperCase() + str.slice(1); }

// --- Admin Panel ---

/**
 * Sets up Admin Panel auth and data fetching.
 */
function setupAdmin() {
    dom.adminLink.addEventListener('click', (e) => {
        e.preventDefault();
        navigateToView('admin-view');
        checkAdminSession();
    });

    // Sanitize PIN input (numbers only, max 4)
    dom.adminPin.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '').substring(0, 4);
    });

    dom.adminLoginBtn.addEventListener('click', () => {
        const pin = dom.adminPin.value;
        if (pin === "2024") {
            sessionStorage.setItem('electiq_admin', Date.now().toString());
            dom.adminPin.value = '';
            dom.adminError.textContent = '';
            showAdminDashboard();
        } else {
            dom.adminError.textContent = "Invalid PIN.";
        }
    });

    dom.adminLogoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('electiq_admin');
        checkAdminSession();
    });
}

/**
 * Checks if Admin session is valid (30 min expiry).
 */
function checkAdminSession() {
    const authTime = sessionStorage.getItem('electiq_admin');
    if (authTime) {
        const diff = Date.now() - parseInt(authTime);
        if (diff < 30 * 60 * 1000) { // 30 mins
            showAdminDashboard();
            
            // Reset timer
            clearTimeout(adminLogoutTimer);
            adminLogoutTimer = setTimeout(() => {
                sessionStorage.removeItem('electiq_admin');
                checkAdminSession();
                alert("Admin session expired.");
            }, 30 * 60 * 1000);
            
            return;
        }
    }
    
    // Not auth
    dom.adminLogin.classList.remove('hidden');
    dom.adminDashboard.classList.add('hidden');
}

/**
 * Shows Admin Dashboard and fetches data.
 */
function showAdminDashboard() {
    dom.adminLogin.classList.add('hidden');
    dom.adminDashboard.classList.remove('hidden');
    fetchAdminData();
}

/**
 * Fetches data from Firebase for Admin view.
 */
function fetchAdminData() {
    if (typeof firebase === 'undefined' || !firebase.database) {
        dom.adminQueries.innerHTML = "<li>Firebase not connected</li>";
        return;
    }
    try {
        // Queries
        firebase.database().ref('electiq/queries').limitToLast(10).once('value', (snap) => {
            const vals = snap.val();
            if(!vals) return dom.adminQueries.innerHTML = "<li>No queries found</li>";
            dom.adminQueries.innerHTML = Object.values(vals).reverse().map(v => 
                `<li>"${sanitizeInput(v.query)}" <span style="font-size:0.8rem;opacity:0.6;">(${new Date(v.timestamp).toLocaleString()})</span></li>`
            ).join('');
        });
        
        // Scores
        firebase.database().ref('electiq/scores').limitToLast(10).once('value', (snap) => {
            const vals = snap.val();
            if(!vals) return dom.adminScores.innerHTML = "<li>No scores found</li>";
            dom.adminScores.innerHTML = Object.values(vals).reverse().map(v => 
                `<li>Score: ${v.score}/${v.total} <span style="font-size:0.8rem;opacity:0.6;">(${new Date(v.timestamp).toLocaleString()})</span></li>`
            ).join('');
        });
    } catch(e) { console.error(e); }
}

// Start app
document.addEventListener('DOMContentLoaded', initApp);
