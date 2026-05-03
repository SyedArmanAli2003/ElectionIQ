/**
 * Application Constants for ElectIQ v2
 */

const ELECTION_DATE = new Date('2026-11-04T00:00:00Z');

const QUIZ_QUESTIONS = [
  {
    question: "What is the first step to participate in an election?",
    options: ["Go to polling station", "Register as a voter", "Choose a candidate", "Watch the debates"],
    answerIndex: 1
  },
  {
    question: "Who monitors vote counting to ensure fairness?",
    options: ["The winning party", "Only government officials", "Party reps and independent observers", "No one"],
    answerIndex: 2
  },
  {
    question: "What proves your identity at a polling station?",
    options: ["Your phone number", "A selfie", "Valid government-issued ID", "Party membership card"],
    answerIndex: 2
  },
  {
    question: "What happens if a result is contested?",
    options: ["Election is cancelled", "Recount or legal review", "Previous leader stays", "A coin flip decides"],
    answerIndex: 1
  },
  {
    question: "How long is a typical presidential term?",
    options: ["2 years", "3 years", "4-5 years", "10 years"],
    answerIndex: 2
  }
];

const TIMELINE_EVENTS = [
  { id: 1, title: "Election Announced", time: "12 months before", desc: "The official declaration of the upcoming election cycle." },
  { id: 2, title: "Registration Opens", time: "6 months before", desc: "Eligible citizens can start registering to vote." },
  { id: 3, title: "Registration Closes", time: "30 days before", desc: "Final day to register or update voter information." },
  { id: 4, title: "Nominations Filed", time: "90 days before", desc: "Candidates submit official paperwork to run." },
  { id: 5, title: "Campaign Begins", time: "90 days before", desc: "Official start of campaign rallies and advertisements." },
  { id: 6, title: "Debate Season", time: "30-60 days before", desc: "Candidates debate key issues on public platforms." },
  { id: 7, title: "Voting Day", time: "Day 0", desc: "Polls open for citizens to cast their ballots." },
  { id: 8, title: "Count Begins", time: "Day 0 evening", desc: "Polls close and official ballot counting starts." },
  { id: 9, title: "Results Announced", time: "Day 1-3", desc: "Preliminary winners are declared based on counted votes." },
  { id: 10, title: "Certification", time: "Day 7-30", desc: "Official verification and certification of final results." }
];

const CHATBOT_RESPONSES = {
  "register": "To register to vote: ① Check eligibility (18+, citizen, resident) ② Visit election office or register online ③ Provide ID and address proof ④ Confirm before the deadline — usually 15-30 days before election day. Need more details? Check our Process Guide! 📋",
  "registration": "To register to vote: ① Check eligibility (18+, citizen, resident) ② Visit election office or register online ③ Provide ID and address proof ④ Confirm before the deadline — usually 15-30 days before election day. Need more details? Check our Process Guide! 📋",
  "vote": "On voting day: ① Find your polling station ② Bring valid photo ID ③ Check in with officials ④ Receive ballot ⑤ Mark privately ⑥ Submit. Polls open 7am-8pm typically. Check our Timeline for exact dates! 📅",
  "voting": "On voting day: ① Find your polling station ② Bring valid photo ID ③ Check in with officials ④ Receive ballot ⑤ Mark privately ⑥ Submit. Polls open 7am-8pm typically. Check our Timeline for exact dates! 📅",
  "how to vote": "On voting day: ① Find your polling station ② Bring valid photo ID ③ Check in with officials ④ Receive ballot ⑤ Mark privately ⑥ Submit. Polls open 7am-8pm typically. Check our Timeline for exact dates! 📅",
  "candidate": "Candidates qualify by: meeting age and citizenship requirements, winning a party primary, or collecting enough voter signatures. They file nomination papers with the election commission. Learn more in Step 2 of our Process Guide! 📋",
  "nominee": "Candidates qualify by: meeting age and citizenship requirements, winning a party primary, or collecting enough voter signatures. They file nomination papers with the election commission. Learn more in Step 2 of our Process Guide! 📋",
  "nomination": "Candidates qualify by: meeting age and citizenship requirements, winning a party primary, or collecting enough voter signatures. They file nomination papers with the election commission. Learn more in Step 2 of our Process Guide! 📋",
  "count": "After polls close: trained officials count every ballot under observation from party reps and independent monitors. Results announced within 1-3 days, certification within 30 days. See Step 5 and 6 in our Process Guide! 📋",
  "counting": "After polls close: trained officials count every ballot under observation from party reps and independent monitors. Results announced within 1-3 days, certification within 30 days. See Step 5 and 6 in our Process Guide! 📋",
  "results": "After polls close: trained officials count every ballot under observation from party reps and independent monitors. Results announced within 1-3 days, certification within 30 days. See Step 5 and 6 in our Process Guide! 📋",
  "timeline": "Key dates: Registration opens 6 months before → Closes 30 days before → Campaigns run 90 days → Debates 30-60 days before → Voting Day → Results in 1-3 days → Certification within 30 days. See our full Timeline view! 📅",
  "when": "Key dates: Registration opens 6 months before → Closes 30 days before → Campaigns run 90 days → Debates 30-60 days before → Voting Day → Results in 1-3 days → Certification within 30 days. See our full Timeline view! 📅",
  "schedule": "Key dates: Registration opens 6 months before → Closes 30 days before → Campaigns run 90 days → Debates 30-60 days before → Voting Day → Results in 1-3 days → Certification within 30 days. See our full Timeline view! 📅",
  "dates": "Key dates: Registration opens 6 months before → Closes 30 days before → Campaigns run 90 days → Debates 30-60 days before → Voting Day → Results in 1-3 days → Certification within 30 days. See our full Timeline view! 📅",
  "eligible": "You can vote if you are: 18+ years old, a citizen, registered before the deadline, and not legally disqualified. Requirements vary by country. Check the Am I Ready checklist! ✅",
  "eligibility": "You can vote if you are: 18+ years old, a citizen, registered before the deadline, and not legally disqualified. Requirements vary by country. Check the Am I Ready checklist! ✅",
  "who can vote": "You can vote if you are: 18+ years old, a citizen, registered before the deadline, and not legally disqualified. Requirements vary by country. Check the Am I Ready checklist! ✅",
  "id": "Accepted ID includes: government photo ID, passport, driver's license, voter card, or national ID. Requirements vary by region. Bring at least 2 forms of ID to be safe!",
  "documents": "Accepted ID includes: government photo ID, passport, driver's license, voter card, or national ID. Requirements vary by region. Bring at least 2 forms of ID to be safe!",
  "identification": "Accepted ID includes: government photo ID, passport, driver's license, voter card, or national ID. Requirements vary by region. Bring at least 2 forms of ID to be safe!",
  "fraud": "Elections are protected by: independent commissions, party observers at every station, sealed ballot boxes, chain of custody records, public announcements, and legal dispute processes. Your vote is secure!",
  "rigging": "Elections are protected by: independent commissions, party observers at every station, sealed ballot boxes, chain of custody records, public announcements, and legal dispute processes. Your vote is secure!",
  "fair": "Elections are protected by: independent commissions, party observers at every station, sealed ballot boxes, chain of custody records, public announcements, and legal dispute processes. Your vote is secure!",
  "security": "Elections are protected by: independent commissions, party observers at every station, sealed ballot boxes, chain of custody records, public announcements, and legal dispute processes. Your vote is secure!",
  "ready": "Use our Am I Ready to Vote? checklist to make sure you're fully prepared! It covers 8 key steps from registration to polling day. Click the ✅ tab above!",
  "checklist": "Use our Am I Ready to Vote? checklist to make sure you're fully prepared! It covers 8 key steps from registration to polling day. Click the ✅ tab above!",
  "prepared": "Use our Am I Ready to Vote? checklist to make sure you're fully prepared! It covers 8 key steps from registration to polling day. Click the ✅ tab above!"
};

const DEFAULT_CHATBOT_RESPONSE = "I can help with voter registration, voting process, candidates, timelines, eligibility, and election security. What would you like to know? Or try our interactive sections above!";

const DID_YOU_KNOW = [
  "Over 4 billion people voted in elections in 2024",
  "The secret ballot was introduced in Australia in 1856",
  "Electronic voting machines are used in 30+ countries",
  "Voter turnout varies from 40% to 90% globally",
  "18 is the most common minimum voting age worldwide"
];

const CHECKLIST_ITEMS = [
  { id: "chk_reg", text: "I know my voter registration status" },
  { id: "chk_loc", text: "I know my assigned polling station location" },
  { id: "chk_id", text: "I have valid photo ID ready" },
  { id: "chk_date", text: "I know what date election day is" },
  { id: "chk_cand", text: "I know the candidates and their positions" },
  { id: "chk_mark", text: "I know how to mark my ballot correctly" },
  { id: "chk_trans", text: "I have arranged transport to the polling station" },
  { id: "chk_issues", text: "I know what to do if I face issues at the station" }
];

const TRANSLATIONS = {
  "en": {
    "nav_home": "Home",
    "nav_process": "Process",
    "nav_timeline": "Timeline",
    "nav_quiz": "Quiz",
    "nav_ready": "Am I Ready?",
    "hero_title": "Understand Elections. Make Informed Choices.",
    "hero_sub": "Your interactive guide to the democratic process — from registration to certification",
    "next_election": "Next Election Countdown",
    "days": "Days", "hours": "Hours", "minutes": "Minutes", "seconds": "Seconds",
    "dyk": "Did You Know?",
    "card_process": "How Elections Work",
    "card_timeline": "Election Timeline",
    "card_quiz": "Test Your Knowledge",
    "card_ready": "Am I Ready to Vote?",
    "voter_demographics": "Global Voter Demographics",
    "trending_topics": "🔥 Trending Topics",
    "process_title": "The Election Process",
    "read_aloud": "🔊 Read Aloud",
    "stop_reading": "⏹ Stop",
    "prev": "Previous",
    "next": "Next",
    "timeline_title": "Election Timeline",
    "where_now": "📍 Where are we now?",
    "quiz_complete": "Quiz Complete!",
    "share_score": "📋 Share Score",
    "retake_quiz": "🔄 Retake Quiz",
    "ready_title": "Am I Ready to Vote?",
    "find_polling": "📍 Find My Polling Station"
  },
  "hi": {
    "nav_home": "होम",
    "nav_process": "प्रक्रिया",
    "nav_timeline": "समय रेखा",
    "nav_quiz": "प्रश्नोत्तरी",
    "nav_ready": "क्या मैं तैयार हूँ?",
    "hero_title": "चुनाव समझें। सूचित विकल्प चुनें।",
    "hero_sub": "लोकतांत्रिक प्रक्रिया के लिए आपका इंटरैक्टिव गाइड - पंजीकरण से प्रमाणन तक",
    "next_election": "अगले चुनाव की उल्टी गिनती",
    "days": "दिन", "hours": "घंटे", "minutes": "मिनट", "seconds": "सेकंड",
    "dyk": "क्या आप जानते हैं?",
    "card_process": "चुनाव कैसे काम करते हैं",
    "card_timeline": "चुनाव समय रेखा",
    "card_quiz": "अपने ज्ञान का परीक्षण करें",
    "card_ready": "क्या मैं वोट देने के लिए तैयार हूँ?",
    "voter_demographics": "वैश्विक मतदाता जनसांख्यिकी",
    "trending_topics": "🔥 रुझान वाले विषय",
    "process_title": "चुनाव प्रक्रिया",
    "read_aloud": "🔊 ज़ोर से पढ़ें",
    "stop_reading": "⏹ रुकें",
    "prev": "पिछला",
    "next": "अगला",
    "timeline_title": "चुनाव समय रेखा",
    "where_now": "📍 हम अभी कहाँ हैं?",
    "quiz_complete": "प्रश्नोत्तरी पूरी हुई!",
    "share_score": "📋 स्कोर साझा करें",
    "retake_quiz": "🔄 प्रश्नोत्तरी फिर से लें",
    "ready_title": "क्या मैं वोट देने के लिए तैयार हूँ?",
    "find_polling": "📍 अपना मतदान केंद्र खोजें"
  },
  "es": {
    "nav_home": "Inicio",
    "nav_process": "Proceso",
    "nav_timeline": "Cronograma",
    "nav_quiz": "Cuestionario",
    "nav_ready": "¿Estoy listo?",
    "hero_title": "Entender las elecciones. Tomar decisiones informadas.",
    "hero_sub": "Su guía interactiva para el proceso democrático, desde el registro hasta la certificación",
    "next_election": "Cuenta regresiva para las próximas elecciones",
    "days": "Días", "hours": "Horas", "minutes": "Minutos", "seconds": "Segundos",
    "dyk": "¿Sabías que?",
    "card_process": "Cómo funcionan las elecciones",
    "card_timeline": "Cronograma electoral",
    "card_quiz": "Pon a prueba tus conocimientos",
    "card_ready": "¿Estoy listo para votar?",
    "voter_demographics": "Demografía electoral mundial",
    "trending_topics": "🔥 Temas de tendencia",
    "process_title": "El proceso electoral",
    "read_aloud": "🔊 Leer en voz alta",
    "stop_reading": "⏹ Detener",
    "prev": "Anterior",
    "next": "Siguiente",
    "timeline_title": "Cronograma electoral",
    "where_now": "📍 ¿Dónde estamos ahora?",
    "quiz_complete": "¡Cuestionario completo!",
    "share_score": "📋 Compartir puntuación",
    "retake_quiz": "🔄 Volver a hacer",
    "ready_title": "¿Estoy listo para votar?",
    "find_polling": "📍 Encontrar mi centro de votación"
  },
  "fr": {
    "nav_home": "Accueil",
    "nav_process": "Processus",
    "nav_timeline": "Calendrier",
    "nav_quiz": "Quiz",
    "nav_ready": "Suis-je prêt ?",
    "hero_title": "Comprendre les élections. Faire des choix éclairés.",
    "hero_sub": "Votre guide interactif du processus démocratique — de l'inscription à la certification",
    "next_election": "Compte à rebours de la prochaine élection",
    "days": "Jours", "hours": "Heures", "minutes": "Minutes", "seconds": "Secondes",
    "dyk": "Le saviez-vous ?",
    "card_process": "Comment fonctionnent les élections",
    "card_timeline": "Calendrier électoral",
    "card_quiz": "Testez vos connaissances",
    "card_ready": "Suis-je prêt à voter ?",
    "voter_demographics": "Démographie mondiale des électeurs",
    "trending_topics": "🔥 Sujets tendances",
    "process_title": "Le processus électoral",
    "read_aloud": "🔊 Lire à haute voix",
    "stop_reading": "⏹ Arrêter",
    "prev": "Précédent",
    "next": "Suivant",
    "timeline_title": "Calendrier électoral",
    "where_now": "📍 Où en sommes-nous ?",
    "quiz_complete": "Quiz terminé !",
    "share_score": "📋 Partager le score",
    "retake_quiz": "🔄 Refaire le quiz",
    "ready_title": "Suis-je prêt à voter ?",
    "find_polling": "📍 Trouver mon bureau de vote"
  },
  "ar": {
    "nav_home": "الرئيسية",
    "nav_process": "العملية",
    "nav_timeline": "الجدول الزمني",
    "nav_quiz": "اختبار",
    "nav_ready": "هل أنا مستعد؟",
    "hero_title": "فهم الانتخابات. اتخاذ خيارات مستنيرة.",
    "hero_sub": "دليلك التفاعلي للعملية الديمقراطية - من التسجيل إلى التصديق",
    "next_election": "العد التنازلي للانتخابات القادمة",
    "days": "أيام", "hours": "ساعات", "minutes": "دقائق", "seconds": "ثواني",
    "dyk": "هل كنت تعلم؟",
    "card_process": "كيف تعمل الانتخابات",
    "card_timeline": "الجدول الزمني للانتخابات",
    "card_quiz": "اختبر معلوماتك",
    "card_ready": "هل أنا مستعد للتصويت؟",
    "voter_demographics": "التركيبة السكانية العالمية للناخبين",
    "trending_topics": "🔥 المواضيع الرائجة",
    "process_title": "العملية الانتخابية",
    "read_aloud": "🔊 اقرأ بصوت عالٍ",
    "stop_reading": "⏹ قف",
    "prev": "السابق",
    "next": "التالي",
    "timeline_title": "الجدول الزمني للانتخابات",
    "where_now": "📍 أين نحن الآن؟",
    "quiz_complete": "اكتمل الاختبار!",
    "share_score": "📋 مشاركة النتيجة",
    "retake_quiz": "🔄 إعادة الاختبار",
    "ready_title": "هل أنا مستعد للتصويت؟",
    "find_polling": "📍 ابحث عن مركز الاقتراع الخاص بي"
  }
};
