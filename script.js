/**
 * Main application script for ElectIQ.
 * Handles UI interactions, state management, animations, and Firebase integrations.
 */

// --- DOM Element Caching ---
const dom = {
    splash: document.getElementById('splash-screen'),
    splashProgress: document.getElementById('splash-progress'),
    navTabs: document.querySelectorAll('.nav-tab'),
    views: document.querySelectorAll('.view'),
    themeToggle: document.getElementById('theme-toggle'),
    body: document.body,
    
    // Home
    cdDays: document.getElementById('cd-days'),
    cdHours: document.getElementById('cd-hours'),
    cdMinutes: document.getElementById('cd-minutes'),
    cdSeconds: document.getElementById('cd-seconds'),
    factTicker: document.getElementById('fact-ticker'),
    featureCards: document.querySelectorAll('.feature-card'),
    
    // Process
    processAccordion: document.getElementById('process-accordion'),
    processProgress: document.getElementById('process-progress'),
    prevStepBtn: document.getElementById('prev-step'),
    nextStepBtn: document.getElementById('next-step'),
    
    // Timeline
    timelineLine: document.getElementById('timeline-line'),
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
    quizQuestion: document.getElementById('quiz-question'),
    quizOptions: document.getElementById('quiz-options'),
    quizFeedback: document.getElementById('quiz-feedback'),
    nextQuestionBtn: document.getElementById('next-question-btn'),
    scoreDisplay: document.getElementById('score-display'),
    scoreMessage: document.getElementById('score-message'),
    shareScoreBtn: document.getElementById('share-score-btn'),
    retakeQuizBtn: document.getElementById('retake-quiz-btn'),
    
    // Chatbot
    chatbotToggle: document.getElementById('chatbot-toggle'),
    chatbotPanel: document.getElementById('chatbot-panel'),
    chatbotClose: document.getElementById('chatbot-close'),
    chatbotMessages: document.getElementById('chatbot-messages'),
    chatbotInput: document.getElementById('chatbot-input'),
    chatbotSend: document.getElementById('chatbot-send'),
    chatbotTyping: document.getElementById('chatbot-typing')
};

// --- Application State ---
let currentProcessStep = 0;
let currentQuizQuestionIndex = 0;
let quizScore = 0;
let chatMessagesSent = 0;
let chatRateLimitTimer = null;

const PROCESS_STEPS = [
    { icon: 'how_to_reg', title: 'Voter Registration', desc: 'Before you can vote, you must register as a voter. Registration confirms your identity, address, and eligibility. Deadlines vary by region — usually 15-30 days before election day. You can register online, by mail, or in person at government offices.' },
    { icon: 'account_balance', title: 'Candidate Nomination', desc: 'Political parties select candidates through primary elections or internal party votes. Independent candidates must collect a required number of signatures to qualify. Candidates must meet age, citizenship, and residency requirements.' },
    { icon: 'campaign', title: 'Campaign Period', desc: 'Candidates campaign by giving speeches, running ads, attending debates, and meeting voters. Campaign finance laws limit how much money can be raised and spent. Independent media covers and fact-checks candidates.' },
    { icon: 'how_to_vote', title: 'Voting Day', desc: 'Polling stations open early morning and close by evening. Bring valid ID and your voter registration card. You receive a ballot, mark your choice privately, and submit it. First-time voters may need assistance.' },
    { icon: 'insert_chart', title: 'Vote Counting', desc: 'After polls close, trained officials count ballots under observation from party representatives and independent monitors. Electronic machines speed up counting. Disputed ballots are reviewed separately.' },
    { icon: 'emoji_events', title: 'Results & Certification', desc: 'Preliminary results are announced on election night. Official results take days to certify after all ballots including mail-in votes are counted. Losing candidates may request recounts. Winners are officially certified and inaugurated.' }
];

// --- Initialization ---

/**
 * Initializes the application on load.
 */
function initApp() {
    // 1. Splash Screen
    setTimeout(() => {
        dom.splashProgress.style.width = '100%';
    }, 100);

    setTimeout(() => {
        dom.splash.style.opacity = '0';
        setTimeout(() => dom.splash.classList.add('hidden'), 500);
    }, 2500);

    // 2. Setup Event Listeners
    setupNavigation();
    setupThemeToggle();
    setupCountdown();
    setupTicker();
    setupGoogleCharts();
    setupProcessGuide();
    setupTimeline();
    setupQuiz();
    setupChatbot();
}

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
            if(e.key === 'Enter') {
                const target = card.getAttribute('data-target');
                navigateToView(target);
            }
        });
    });
}

/**
 * Navigates to a specific view by ID.
 * @param {string} viewId - The ID of the view to navigate to.
 */
function navigateToView(viewId) {
    dom.views.forEach(view => view.classList.remove('active'));
    dom.navTabs.forEach(tab => tab.classList.remove('active'));
    
    document.getElementById(viewId).classList.add('active');
    
    const activeTab = document.querySelector(`.nav-tab[data-target="${viewId}"]`);
    if (activeTab) activeTab.classList.add('active');
}

/**
 * Sets up dark/light mode toggle functionality.
 */
function setupThemeToggle() {
    dom.themeToggle.addEventListener('click', () => {
        dom.body.classList.toggle('light-mode');
        dom.body.classList.toggle('dark-mode');
        const icon = dom.themeToggle.querySelector('.material-icons');
        if (dom.body.classList.contains('light-mode')) {
            icon.textContent = 'dark_mode';
        } else {
            icon.textContent = 'light_mode';
        }
    });
}

/**
 * Sets up and updates the countdown timer to the election date.
 */
function setupCountdown() {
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
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

/**
 * Returns a positive number of days until the election (exported for testing).
 * @returns {number} Days until election.
 */
function getCountdownDays() {
    const diff = ELECTION_DATE - new Date();
    return diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0;
}

/**
 * Sets up the rotating fact ticker.
 */
function setupTicker() {
    let tickerIndex = 0;
    
    function updateTicker() {
        dom.factTicker.style.opacity = '0';
        setTimeout(() => {
            dom.factTicker.textContent = `"${DID_YOU_KNOW[tickerIndex]}"`;
            dom.factTicker.style.opacity = '1';
            tickerIndex = (tickerIndex + 1) % DID_YOU_KNOW.length;
        }, 500);
    }

    updateTicker();
    setInterval(updateTicker, 4000);
}

/**
 * Sets up the Google Charts visualization for voter demographics.
 */
function setupGoogleCharts() {
    google.charts.load("current", {packages:["corechart"]});
    google.charts.setOnLoadCallback(drawChart);

    function drawChart() {
        const data = google.visualization.arrayToDataTable([
            ['Demographic', 'Percentage'],
            ['Youth', 28],
            ['Adults', 45],
            ['Seniors', 27]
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
    
    window.addEventListener('resize', drawChart);
    
    // Observer to redraw when theme changes
    const observer = new MutationObserver(() => drawChart());
    observer.observe(dom.body, { attributes: true, attributeFilter: ['class'] });
}

/**
 * Sets up the process guide accordion and navigation.
 */
function setupProcessGuide() {
    // Generate accordion items
    dom.processAccordion.innerHTML = PROCESS_STEPS.map((step, index) => `
        <div class="accordion-item" id="step-${index}">
            <button class="accordion-header" onclick="toggleProcessStep(${index})">
                <span class="material-icons">${step.icon}</span>
                Step ${index + 1}: ${step.title}
            </button>
            <div class="accordion-content" id="step-content-${index}">
                <p>${step.desc}</p>
            </div>
        </div>
    `).join('');

    // Event listeners
    dom.prevStepBtn.addEventListener('click', () => {
        if (currentProcessStep > 0) toggleProcessStep(currentProcessStep - 1);
    });

    dom.nextStepBtn.addEventListener('click', () => {
        if (currentProcessStep < PROCESS_STEPS.length - 1) toggleProcessStep(currentProcessStep + 1);
    });

    // Initialize first step
    toggleProcessStep(0);
}

/**
 * Toggles a specific process step to open/close state.
 * @param {number} index - Index of the step to toggle.
 */
function toggleProcessStep(index) {
    currentProcessStep = index;
    
    // Update UI
    PROCESS_STEPS.forEach((_, i) => {
        const item = document.getElementById(`step-${i}`);
        const content = document.getElementById(`step-content-${i}`);
        
        if (i === index) {
            content.classList.add('expanded');
            if(i > 0) document.getElementById(`step-${i-1}`).classList.add('completed');
        } else {
            content.classList.remove('expanded');
        }
        
        if (i < index) {
            item.classList.add('completed');
        } else {
            item.classList.remove('completed');
        }
    });

    // Update Progress Bar
    const progressPercentage = ((index) / (PROCESS_STEPS.length - 1)) * 100;
    dom.processProgress.style.width = `${progressPercentage}%`;

    // Update Buttons
    dom.prevStepBtn.disabled = index === 0;
    dom.nextStepBtn.disabled = index === PROCESS_STEPS.length - 1;
}

/**
 * Sets up the horizontal timeline.
 */
function setupTimeline() {
    const container = document.querySelector('.timeline-container-scroll');
    const pointsContainer = document.createElement('div');
    pointsContainer.className = 'timeline-points-container';
    
    // Determine current phase mock (e.g., Campaign Begins)
    const currentPhaseIndex = 4; // Mocking that we are at "Campaign Begins"

    TIMELINE_EVENTS.forEach((event, index) => {
        const point = document.createElement('div');
        point.className = 'timeline-point';
        point.setAttribute('tabindex', '0');
        point.setAttribute('aria-label', `${event.title} milestone`);
        
        if (index < currentPhaseIndex) point.classList.add('past');
        else if (index === currentPhaseIndex) point.classList.add('current');

        point.innerHTML = `
            <div class="timeline-point-label">${event.title}</div>
        `;
        
        point.addEventListener('click', () => showTimelinePopup(event, point));
        point.addEventListener('keydown', (e) => {
            if(e.key === 'Enter') showTimelinePopup(event, point);
        });

        pointsContainer.appendChild(point);
    });

    container.appendChild(pointsContainer);

    // Popup Close
    dom.closePopupBtn.addEventListener('click', () => {
        dom.timelinePopup.classList.add('hidden');
    });

    // Where are we now button
    dom.whereAreWeBtn.addEventListener('click', () => {
        const currentPoint = document.querySelector('.timeline-point.current');
        if (currentPoint) {
            currentPoint.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            currentPoint.click();
        }
    });
}

/**
 * Shows the timeline popup for a given event.
 * @param {Object} event - The timeline event object.
 * @param {HTMLElement} element - The DOM element triggering the popup.
 */
function showTimelinePopup(event, element) {
    dom.popupTitle.textContent = event.title;
    dom.popupTime.textContent = event.time;
    dom.popupDesc.textContent = event.desc;
    dom.timelinePopup.classList.remove('hidden');
}

/**
 * Sets up the quiz functionality.
 */
function setupQuiz() {
    dom.nextQuestionBtn.addEventListener('click', loadNextQuestion);
    dom.retakeQuizBtn.addEventListener('click', resetQuiz);
    dom.shareScoreBtn.addEventListener('click', shareScore);
    
    loadQuestion(0);
}

/**
 * Loads a specific quiz question.
 * @param {number} index - Index of the question to load.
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
}

/**
 * Handles the selection of a quiz answer.
 * @param {number} selectedIndex - Index of the selected option.
 * @param {number} correctIndex - Index of the correct option.
 * @param {HTMLElement} btn - The clicked button element.
 */
function handleQuizAnswer(selectedIndex, correctIndex, btn) {
    // Disable all options
    const options = dom.quizOptions.querySelectorAll('.quiz-option');
    options.forEach(opt => opt.disabled = true);

    if (selectedIndex === correctIndex) {
        btn.classList.add('correct');
        dom.quizFeedback.textContent = 'Correct!';
        dom.quizFeedback.classList.add('success');
        quizScore++;
    } else {
        btn.classList.add('wrong');
        options[correctIndex].classList.add('correct');
        dom.quizFeedback.textContent = 'Incorrect. The right answer is highlighted in green.';
        dom.quizFeedback.classList.add('error');
    }

    dom.nextQuestionBtn.classList.remove('hidden');
}

/**
 * Loads the next quiz question or shows results if finished.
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
 * Displays the final quiz results.
 */
function showQuizResults() {
    dom.quizContainer.classList.add('hidden');
    dom.quizResults.classList.remove('hidden');
    dom.scoreDisplay.textContent = `${quizScore}/${QUIZ_QUESTIONS.length}`;
    
    if (quizScore === 5) {
        dom.scoreMessage.textContent = "🏆 Election Expert! Democracy thanks you!";
    } else if (quizScore >= 3) {
        dom.scoreMessage.textContent = "🗳️ Well Informed Voter! Keep it up!";
    } else {
        dom.scoreMessage.textContent = "📚 Keep Learning! Review the Process Guide";
    }
}

/**
 * Resets the quiz to the beginning state.
 */
function resetQuiz() {
    currentQuizQuestionIndex = 0;
    quizScore = 0;
    dom.quizResults.classList.add('hidden');
    dom.quizContainer.classList.remove('hidden');
    loadQuestion(0);
}

/**
 * Shares the quiz score by copying to clipboard.
 */
function shareScore() {
    const text = `I scored ${quizScore}/${QUIZ_QUESTIONS.length} on ElectIQ's election quiz! 🗳️`;
    navigator.clipboard.writeText(text).then(() => {
        const originalText = dom.shareScoreBtn.textContent;
        dom.shareScoreBtn.textContent = 'Copied!';
        setTimeout(() => dom.shareScoreBtn.textContent = originalText, 2000);
    });
}

/**
 * Sets up the chatbot UI and event listeners.
 */
function setupChatbot() {
    dom.chatbotToggle.addEventListener('click', () => {
        dom.chatbotPanel.classList.remove('hidden');
        dom.chatbotInput.focus();
    });

    dom.chatbotClose.addEventListener('click', () => {
        dom.chatbotPanel.classList.add('hidden');
    });

    dom.chatbotSend.addEventListener('click', handleChatbotSend);
    dom.chatbotInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleChatbotSend();
    });
}

/**
 * Sanitizes input string to remove HTML tags.
 * @param {string} str - Input string.
 * @returns {string} Sanitized string.
 */
function sanitizeInput(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML.substring(0, 200); // Strip HTML, max 200 chars
}

/**
 * Handles sending a message to the chatbot.
 */
function handleChatbotSend() {
    let text = dom.chatbotInput.value.trim();
    if (!text) return;
    
    // Rate Limiting (max 10 msgs per minute)
    if (chatMessagesSent >= 10) {
        appendBotMessage("⚠️ You are sending messages too quickly. Please wait a moment.");
        return;
    }
    chatMessagesSent++;
    if (!chatRateLimitTimer) {
        chatRateLimitTimer = setTimeout(() => {
            chatMessagesSent = 0;
            chatRateLimitTimer = null;
        }, 60000);
    }

    text = sanitizeInput(text);
    
    // Add user message
    appendUserMessage(text);
    dom.chatbotInput.value = '';

    // Log to Firebase
    logChatQuery(text);

    // Show typing indicator
    dom.chatbotTyping.classList.remove('hidden');
    scrollToBottomChat();

    // Process Response
    setTimeout(() => {
        dom.chatbotTyping.classList.add('hidden');
        const response = getChatbotResponse(text);
        appendBotMessage(response);
    }, 1000); // 1 sec typing animation
}

/**
 * Determines chatbot response based on keywords.
 * @param {string} text - User's input text.
 * @returns {string} Bot response.
 */
function getChatbotResponse(text) {
    const lowerText = text.toLowerCase();
    for (const keyword in CHATBOT_RESPONSES) {
        if (lowerText.includes(keyword)) {
            return CHATBOT_RESPONSES[keyword];
        }
    }
    return DEFAULT_CHATBOT_RESPONSE;
}

/**
 * Appends a user message to the chat.
 * @param {string} text - The message text.
 */
function appendUserMessage(text) {
    const div = document.createElement('div');
    div.className = 'message user-message';
    div.textContent = text;
    dom.chatbotMessages.appendChild(div);
    scrollToBottomChat();
}

/**
 * Appends a bot message to the chat with feedback buttons.
 * @param {string} text - The message text.
 */
function appendBotMessage(text) {
    const div = document.createElement('div');
    div.className = 'message bot-message';
    
    const textNode = document.createTextNode(text);
    div.appendChild(textNode);
    
    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = 'feedback-container';
    feedbackDiv.innerHTML = `
        <button class="feedback-btn" aria-label="Helpful" onclick="this.parentElement.innerHTML='Thank you for feedback!'">👍 Helpful</button>
        <button class="feedback-btn" aria-label="Not helpful" onclick="this.parentElement.innerHTML='Thank you for feedback!'">👎 Not helpful</button>
    `;
    div.appendChild(feedbackDiv);
    
    dom.chatbotMessages.appendChild(div);
    scrollToBottomChat();
}

/**
 * Scrolls the chat panel to the bottom.
 */
function scrollToBottomChat() {
    dom.chatbotMessages.scrollTop = dom.chatbotMessages.scrollHeight;
}

/**
 * Logs user queries to Firebase Database.
 * @param {string} query - User's input text.
 */
function logChatQuery(query) {
    if (typeof firebase !== 'undefined' && firebase.database) {
        try {
            firebase.database().ref('electiq/queries').push({
                query: query,
                timestamp: firebase.database.ServerValue.TIMESTAMP
            });
        } catch (e) {
            console.error("Firebase logging failed", e);
        }
    }
}

// Start app
document.addEventListener('DOMContentLoaded', initApp);
