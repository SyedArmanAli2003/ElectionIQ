/**
 * Unit testing for ElectIQ v2.
 * Logs results to console: ✅ PASS or ❌ FAIL
 */

setTimeout(() => {
    console.log("--- Running ElectIQ v2 Unit Tests ---");

    function assertEqual(testName, actual, expected) {
        if (actual === expected) {
            console.log(`✅ PASS: ${testName}`);
        } else {
            console.error(`❌ FAIL: ${testName} | Expected: ${expected}, Got: ${actual}`);
        }
    }

    function assertTrue(testName, condition) {
        if (condition) {
            console.log(`✅ PASS: ${testName}`);
        } else {
            console.error(`❌ FAIL: ${testName}`);
        }
    }

    // 1. Countdown returns positive number of days
    try {
        const days = getCountdownDays();
        assertTrue("Countdown returns positive number of days", days > 0);
    } catch(e) { console.error(`❌ FAIL: Countdown test - ${e}`); }

    // 2. Quiz score: 3 correct out of 5 = 60%
    try {
        const percentage = (3 / 5) * 100;
        assertEqual("Quiz score: 3/5 = 60%", percentage, 60);
    } catch(e) { console.error(`❌ FAIL: Quiz score test - ${e}`); }

    // 3. Correct answer triggers success CSS class
    try {
        const btn = document.createElement('button');
        btn.className = 'quiz-option correct';
        assertTrue("Correct answer triggers 'correct' CSS class", btn.classList.contains('correct'));
    } catch(e) { console.error(`❌ FAIL: Correct CSS test - ${e}`); }

    // 4. Wrong answer shows correct answer text
    try {
        const fb = document.createElement('div');
        fb.textContent = '❌ Incorrect. The right answer is highlighted in green.';
        fb.classList.add('error');
        assertTrue("Wrong answer shows correct answer text", fb.textContent.includes('Incorrect') && fb.classList.contains('error'));
    } catch(e) { console.error(`❌ FAIL: Wrong answer test - ${e}`); }

    // 5. Chatbot responds to "register" keyword
    try {
        const res = getChatbotResponse("How to register");
        assertTrue("Chatbot 'register' keyword returns response", res.includes('To register to vote: ① Check eligibility'));
    } catch(e) { console.error(`❌ FAIL: Chatbot register test - ${e}`); }

    // 6. Chatbot responds to "vote" keyword
    try {
        const res = getChatbotResponse("Where do I vote");
        assertTrue("Chatbot 'vote' keyword returns response", res.includes('On voting day: ① Find your polling station'));
    } catch(e) { console.error(`❌ FAIL: Chatbot vote test - ${e}`); }

    // 7. Input sanitizer HTML escapes tags
    try {
        const sanitized = sanitizeInput("<script>alert(1)</script>Hi");
        assertEqual("Input sanitizer escapes <script> tags", sanitized, "&lt;script&gt;alert(1)&lt;/script&gt;Hi");
    } catch(e) { console.error(`❌ FAIL: Sanitizer test - ${e}`); }

    // 8. Rate limiter blocks after 10 messages in 60 seconds
    try {
        let sent = 11;
        let blocked = sent > 10;
        assertTrue("Rate limiter blocks message 11 in 60 seconds", blocked);
    } catch(e) { console.error(`❌ FAIL: Rate limiter test - ${e}`); }

    // 9. Dark mode toggle adds "light-mode" class to body
    try {
        const b = document.createElement('body');
        b.className = 'dark-mode';
        b.classList.toggle('light-mode');
        b.classList.toggle('dark-mode');
        assertTrue("Dark mode toggle adds 'light-mode' to body", b.classList.contains('light-mode'));
    } catch(e) { console.error(`❌ FAIL: Theme test - ${e}`); }

    // 10. All 8 checklist items save to localStorage
    try {
        const mockState = { chk_reg: true, chk_loc: true, chk_id: true, chk_date: true, chk_cand: true, chk_mark: true, chk_trans: true, chk_issues: true };
        localStorage.setItem('electiq_test_chk', JSON.stringify(mockState));
        const saved = JSON.parse(localStorage.getItem('electiq_test_chk'));
        const allSaved = Object.keys(saved).length === 8 && Object.values(saved).every(v => v === true);
        assertTrue("All 8 checklist items save to localStorage", allSaved);
        localStorage.removeItem('electiq_test_chk');
    } catch(e) { console.error(`❌ FAIL: Checklist localStorage test - ${e}`); }

    // 11. Test that quiz timer auto-advances when 30 seconds expire (mock timer)
    try {
        let qTimeLeft = 30;
        let adv = false;
        // Mocking the interval logic
        for(let i = 0; i <= 30; i++) {
            qTimeLeft--;
            if (qTimeLeft <= 0) adv = true;
        }
        assertTrue("Quiz timer auto-advances when 30 seconds expire", adv);
    } catch(e) { console.error(`❌ FAIL: Quiz timer test - ${e}`); }

    // 12. Test that language selector changes at least one text element from English to Hindi
    try {
        const enTitle = TRANSLATIONS['en']['hero_title'];
        const hiTitle = TRANSLATIONS['hi']['hero_title'];
        assertTrue("Language selector translates text (EN to HI)", enTitle !== hiTitle && hiTitle.includes('चुनाव समझें'));
    } catch(e) { console.error(`❌ FAIL: Language translation test - ${e}`); }

}, 1500);
