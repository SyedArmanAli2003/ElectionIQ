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
    question: "What typically proves your identity at a polling station?",
    options: ["Your phone number", "A selfie", "Valid government-issued ID", "Your party membership"],
    answerIndex: 2
  },
  {
    question: "What happens if an election result is contested?",
    options: ["The election is cancelled", "A recount or legal review is conducted", "The previous leader stays in power", "A coin flip decides"],
    answerIndex: 1
  },
  {
    question: "How long is a typical presidential term in most democracies?",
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
  { id: 6, title: "Debate Season", time: "60-30 days before", desc: "Candidates debate key issues on public platforms." },
  { id: 7, title: "Voting Day", time: "Day 0", desc: "Polls open for citizens to cast their ballots." },
  { id: 8, title: "Count Begins", time: "Day 0 evening", desc: "Polls close and official ballot counting starts." },
  { id: 9, title: "Results Announced", time: "Day 1-3", desc: "Preliminary winners are declared based on counted votes." },
  { id: 10, title: "Certification", time: "Day 7-30", desc: "Official verification and certification of final results." }
];

const CHATBOT_RESPONSES = {
  "register": "To register to vote: 1) Check eligibility (age 18+, citizen, resident) 2) Visit your local election office or register online 3) Provide ID and address proof 4) Confirm registration before the deadline (usually 15-30 days before election day)",
  "registration": "To register to vote: 1) Check eligibility (age 18+, citizen, resident) 2) Visit your local election office or register online 3) Provide ID and address proof 4) Confirm registration before the deadline (usually 15-30 days before election day)",
  "vote": "On voting day: 1) Find your assigned polling station 2) Bring valid photo ID 3) Check in with officials 4) Receive your ballot 5) Mark your choice privately 6) Submit your ballot. Polls typically open 7am-8pm.",
  "voting": "On voting day: 1) Find your assigned polling station 2) Bring valid photo ID 3) Check in with officials 4) Receive your ballot 5) Mark your choice privately 6) Submit your ballot. Polls typically open 7am-8pm.",
  "how to vote": "On voting day: 1) Find your assigned polling station 2) Bring valid photo ID 3) Check in with officials 4) Receive your ballot 5) Mark your choice privately 6) Submit your ballot. Polls typically open 7am-8pm.",
  "candidate": "Candidates qualify by: meeting age/citizenship requirements, winning a party primary, or collecting enough voter signatures as independents. They then officially file nomination papers with the election commission.",
  "nominee": "Candidates qualify by: meeting age/citizenship requirements, winning a party primary, or collecting enough voter signatures as independents. They then officially file nomination papers with the election commission.",
  "nomination": "Candidates qualify by: meeting age/citizenship requirements, winning a party primary, or collecting enough voter signatures as independents. They then officially file nomination papers with the election commission.",
  "count": "After polls close, trained officials count every ballot under observation from party representatives and independent monitors. Electronic machines assist but all results are verified manually. Final certification takes days to weeks.",
  "counting": "After polls close, trained officials count every ballot under observation from party representatives and independent monitors. Electronic machines assist but all results are verified manually. Final certification takes days to weeks.",
  "results": "After polls close, trained officials count every ballot under observation from party representatives and independent monitors. Electronic machines assist but all results are verified manually. Final certification takes days to weeks.",
  "timeline": "Key election dates: Registration opens 6 months before → Registration closes 30 days before → Campaigns run for 90 days → Debates happen 30-60 days before → Voting Day → Results in 1-3 days → Official certification within 30 days.",
  "when": "Key election dates: Registration opens 6 months before → Registration closes 30 days before → Campaigns run for 90 days → Debates happen 30-60 days before → Voting Day → Results in 1-3 days → Official certification within 30 days.",
  "schedule": "Key election dates: Registration opens 6 months before → Registration closes 30 days before → Campaigns run for 90 days → Debates happen 30-60 days before → Voting Day → Results in 1-3 days → Official certification within 30 days.",
  "dates": "Key election dates: Registration opens 6 months before → Registration closes 30 days before → Campaigns run for 90 days → Debates happen 30-60 days before → Voting Day → Results in 1-3 days → Official certification within 30 days.",
  "eligible": "You can typically vote if you are: 18+ years old, a citizen of the country, registered to vote before the deadline, not serving a felony sentence (varies by country), and mentally competent.",
  "eligibility": "You can typically vote if you are: 18+ years old, a citizen of the country, registered to vote before the deadline, not serving a felony sentence (varies by country), and mentally competent.",
  "who can vote": "You can typically vote if you are: 18+ years old, a citizen of the country, registered to vote before the deadline, not serving a felony sentence (varies by country), and mentally competent.",
  "id": "Accepted ID at polling stations usually includes: government-issued photo ID, passport, driver's license, voter registration card, or national ID card. Requirements vary by country and region.",
  "documents": "Accepted ID at polling stations usually includes: government-issued photo ID, passport, driver's license, voter registration card, or national ID card. Requirements vary by country and region.",
  "identification": "Accepted ID at polling stations usually includes: government-issued photo ID, passport, driver's license, voter registration card, or national ID card. Requirements vary by country and region.",
  "rigging": "Elections are protected by: independent election commissions, party observers at every polling station, sealed ballot boxes, chain of custody records, public result announcements, and legal processes for disputes and recounts.",
  "fraud": "Elections are protected by: independent election commissions, party observers at every polling station, sealed ballot boxes, chain of custody records, public result announcements, and legal processes for disputes and recounts.",
  "fair": "Elections are protected by: independent election commissions, party observers at every polling station, sealed ballot boxes, chain of custody records, public result announcements, and legal processes for disputes and recounts."
};

const DEFAULT_CHATBOT_RESPONSE = "I can help with voter registration, voting process, candidates, timelines, eligibility, and election security. What would you like to know?";

const DID_YOU_KNOW = [
  "Over 4 billion people voted in elections in 2024",
  "The secret ballot was introduced in Australia in 1856",
  "Electronic voting machines are used in 30+ countries",
  "Voter turnout varies from 40% to 90% globally"
];
