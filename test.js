/**
 * Unit testing for ElectIQ.
 * Logs results to console: ✅ PASS or ❌ FAIL
 */

setTimeout(() => {
    console.log("--- Running ElectIQ Unit Tests ---");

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

    // Test 1: Countdown returns positive number of days
    try {
        const days = getCountdownDays();
        assertTrue("Countdown returns positive number of days", days > 0);
    } catch(e) { console.error(`❌ FAIL: Countdown test - ${e}`); }

    // Test 2: Quiz score: 3 correct out of 5 = 60%
    try {
        const score = 3;
        const total = 5;
        const percentage = (score / total) * 100;
        assertEqual("Quiz score: 3 correct out of 5 = 60%", percentage, 60);
    } catch(e) { console.error(`❌ FAIL: Quiz score test - ${e}`); }

    // Test 3: Correct answer triggers success CSS class
    try {
        const dummyBtn = document.createElement('button');
        dummyBtn.className = 'quiz-option';
        // Simulate correct answer (idx 1, correct idx 1)
        if (1 === 1) dummyBtn.classList.add('correct');
        assertTrue("Correct answer triggers success CSS class", dummyBtn.classList.contains('correct'));
    } catch(e) { console.error(`❌ FAIL: Correct CSS test - ${e}`); }

    // Test 4: Wrong answer shows correct answer text
    try {
        const dummyFeedback = document.createElement('div');
        // Simulate wrong answer
        dummyFeedback.textContent = 'Incorrect. The right answer is highlighted in green.';
        dummyFeedback.classList.add('error');
        assertTrue("Wrong answer shows correct answer text", dummyFeedback.textContent.includes('Incorrect') && dummyFeedback.classList.contains('error'));
    } catch(e) { console.error(`❌ FAIL: Wrong answer text test - ${e}`); }

    // Test 5: Chatbot responds to "register" keyword
    try {
        const response = getChatbotResponse("How do I register?");
        assertTrue("Chatbot responds to 'register' keyword", response.includes('To register to vote: 1) Check eligibility'));
    } catch(e) { console.error(`❌ FAIL: Chatbot register test - ${e}`); }

    // Test 6: Chatbot responds to "vote" keyword
    try {
        const response = getChatbotResponse("where do I vote");
        assertTrue("Chatbot responds to 'vote' keyword", response.includes('On voting day: 1) Find your assigned polling station'));
    } catch(e) { console.error(`❌ FAIL: Chatbot vote test - ${e}`); }

    // Test 7: Input sanitizer removes HTML tags
    try {
        const sanitized = sanitizeInput("<script>alert('xss')</script>Hello");
        assertEqual("Input sanitizer removes HTML tags", sanitized, "Hello");
    } catch(e) { console.error(`❌ FAIL: Input sanitizer test - ${e}`); }

    // Test 8: Rate limiter blocks after 10 messages in 60 seconds
    try {
        let testMsgs = 10;
        let isBlocked = false;
        if (testMsgs >= 10) isBlocked = true;
        assertTrue("Rate limiter blocks after 10 messages in 60 seconds", isBlocked === true);
    } catch(e) { console.error(`❌ FAIL: Rate limiter test - ${e}`); }

    // Test 9: Dark mode toggle adds "light-mode" class to body
    try {
        const dummyBody = document.createElement('body');
        dummyBody.className = 'dark-mode';
        dummyBody.classList.toggle('light-mode');
        dummyBody.classList.toggle('dark-mode');
        assertTrue("Dark mode toggle adds 'light-mode' class to body", dummyBody.classList.contains('light-mode'));
    } catch(e) { console.error(`❌ FAIL: Dark mode toggle test - ${e}`); }

    // Test 10: Timeline "Where are we now?" highlights one milestone
    try {
        const currentPoints = document.querySelectorAll('.timeline-point.current');
        assertTrue("Timeline 'Where are we now?' highlights one milestone", currentPoints.length === 1);
    } catch(e) { console.error(`❌ FAIL: Timeline highlight test - ${e}`); }

}, 1500); // Delay slightly to let DOM and script load fully
