const state = {
  profile: null,
  activeView: "home",
  dailyFocus: "balanced",
  dailyStep: 0,
  dailyActive: false,
  vocabMode: "flashcards",
  vocabFlashcardIndex: 0,
  grammarMode: "fill",
  grammarTopic: "presentSimple",
  mixedGrammar: false,
  mixedGrammarTopics: ["presentSimple", "pastSimple", "future"],
  examMode: "words",
  examTense: "presentSimple",
  examCategory: "vocab",
  examStudyMode: "flashcards",
  examScore: { correct: 0, total: 0 },
  examSet: [],
  examIndex: 0,
  examAnswered: false,
  examStarted: false,
  examSummaryRecorded: false,
  examFlipped: false,
  examSelectedLeft: "",
  examMatched: [],
  completedStations: [],
  currentStation: 1,
  earnedBadges: [],
  sectionSteps: {},
  grammarCorrectStreak: 0,
  homeworkSessions: 0,
  examSessions: 0,
  triedExerciseTypes: [],
  firstStudyDate: "",
  firstDayXp: 0,
  listeningIndex: 0,
  points: 0,
  streak: 0,
  lastStudyDate: "",
  achievements: [],
  mistakes: {},
  strengths: {},
  examWords: [],
  coins: 0,
  correctStreak: 0,
  bestCorrectStreak: 0,
  totalAnswers: 0,
  correctAnswers: 0,
  wordsLearned: [],
  dailyStats: [],
  ownedRewards: [],
  activeTheme: "default",
  xpBoostUntil: "",
  challenge: {
    active: false,
    mode: "",
    correct: 0,
    total: 0,
    startedAt: 0,
    endsAt: 0,
    aiScore: 0,
  },
};

const gradeLabels = ["א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט", "י", "יא", "יב"];

const placementQuestions = [
  {
    prompt: "Choose the correct sentence:",
    answers: ["She go to school.", "She goes to school.", "She going school."],
    correct: 1,
  },
  {
    prompt: "What is the opposite of difficult?",
    answers: ["easy", "early", "empty"],
    correct: 0,
  },
  {
    prompt: "Complete: Yesterday, I ___ my homework.",
    answers: ["do", "did", "does"],
    correct: 1,
  },
  {
    prompt: "Choose the best meaning of improve:",
    answers: ["להשתפר", "לשכוח", "להתחיל"],
    correct: 0,
  },
  {
    prompt: "Complete: If it rains, we ___ stay home.",
    answers: ["will", "were", "have"],
    correct: 0,
  },
];

const vocabBank = [
  { word: "curious", meaning: "סקרן", sentence: "The ___ student asked many questions." },
  { word: "challenge", meaning: "אתגר", sentence: "Learning a new language is a big ___." },
  { word: "improve", meaning: "להשתפר", sentence: "Practice helps you ___ your English." },
  { word: "confident", meaning: "בטוח בעצמו", sentence: "She felt ___ before the test." },
  { word: "explain", meaning: "להסביר", sentence: "Can you ___ the answer?" },
  { word: "discover", meaning: "לגלות", sentence: "Readers ___ new ideas in books." },
  { word: "prepare", meaning: "להתכונן", sentence: "We need to ___ for the exam." },
  { word: "accurate", meaning: "מדויק", sentence: "Try to give an ___ answer." },
];

const translationBank = {
  ...Object.fromEntries(vocabBank.map((item) => [item.word.toLowerCase(), item.meaning])),
  answer: "תשובה",
  ask: "לשאול",
  beautiful: "יפה",
  because: "כי / בגלל",
  begin: "להתחיל",
  book: "ספר",
  boring: "משעמם",
  breakfast: "ארוחת בוקר",
  city: "עיר",
  coach: "מאמן",
  difficult: "קשה",
  easy: "קל",
  enjoy: "ליהנות",
  exam: "מבחן",
  family: "משפחה",
  fast: "מהיר",
  favorite: "אהוב",
  friend: "חבר",
  game: "משחק",
  homework: "שיעורי בית",
  important: "חשוב",
  learn: "ללמוד",
  lesson: "שיעור",
  listen: "להקשיב",
  movie: "סרט",
  music: "מוזיקה",
  practice: "תרגול / להתאמן",
  question: "שאלה",
  remember: "לזכור",
  school: "בית ספר",
  sentence: "משפט",
  sport: "ספורט",
  story: "סיפור",
  student: "תלמיד",
  study: "ללמוד",
  team: "קבוצה",
  test: "מבחן",
  text: "טקסט",
  understand: "להבין",
  word: "מילה",
  write: "לכתוב",
};

const defaultExamWords = [
  { word: "ambitious", meaning: "שאפתן", sentence: "She is very ___ about her career." },
  { word: "enormous", meaning: "עצום", sentence: "The elephant is an ___ animal." },
  { word: "genuine", meaning: "אמיתי / כן", sentence: "He gave a ___ smile." },
  { word: "hesitate", meaning: "להסס", sentence: "Do not ___ to ask for help." },
  { word: "opportunity", meaning: "הזדמנות", sentence: "This test is an ___ to improve." },
  { word: "challenging", meaning: "מאתגר", sentence: "The task was ___ but useful." },
  { word: "suggest", meaning: "להציע", sentence: "I ___ that we study together." },
  { word: "environment", meaning: "סביבה", sentence: "A quiet ___ helps students learn." },
];

const examGrammarBank = {
  presentSimple: {
    label: "Present Simple",
    rule: "ב-Present Simple מוסיפים s או es לפועל עם he / she / it.",
    questions: [
      { prompt: "She ___ (go) to school every day.", answer: "goes", options: ["goes", "go", "going", "went"], wrong: "She go to school every day.", fixed: "She goes to school every day." },
      { prompt: "He ___ (watch) TV after dinner.", answer: "watches", options: ["watch", "watches", "watched", "watching"], wrong: "He watch TV after dinner.", fixed: "He watches TV after dinner." },
      { prompt: "They ___ (play) football on Fridays.", answer: "play", options: ["plays", "play", "played", "playing"], wrong: "They plays football on Fridays.", fixed: "They play football on Fridays." },
      { prompt: "My sister ___ (study) English.", answer: "studies", options: ["study", "studies", "studying", "studied"], wrong: "My sister study English.", fixed: "My sister studies English." },
      { prompt: "We ___ (need) more practice.", answer: "need", options: ["needs", "need", "needed", "needing"], wrong: "We needs more practice.", fixed: "We need more practice." },
    ],
  },
  pastSimple: {
    label: "Past Simple",
    rule: "ב-Past Simple משתמשים בצורה השנייה של הפועל, ובדרך כלל מוסיפים ed לפעלים רגילים.",
    questions: [
      { prompt: "I ___ (visit) my friend yesterday.", answer: "visited", options: ["visit", "visited", "visits", "visiting"], wrong: "I visit my friend yesterday.", fixed: "I visited my friend yesterday." },
      { prompt: "She ___ (go) to the park last week.", answer: "went", options: ["goes", "go", "went", "going"], wrong: "She go to the park last week.", fixed: "She went to the park last week." },
      { prompt: "They ___ (finish) the project.", answer: "finished", options: ["finish", "finished", "finishes", "finishing"], wrong: "They finish the project yesterday.", fixed: "They finished the project yesterday." },
      { prompt: "He ___ (eat) breakfast at 8.", answer: "ate", options: ["eats", "eat", "ate", "eating"], wrong: "He eat breakfast at 8 yesterday.", fixed: "He ate breakfast at 8 yesterday." },
      { prompt: "We ___ (watched) a movie.", answer: "watched", options: ["watch", "watched", "watches", "watching"], wrong: "We watch a movie last night.", fixed: "We watched a movie last night." },
    ],
  },
  future: {
    label: "Future (will)",
    rule: "בעתיד עם will כותבים will ואז פועל בסיסי בלי s ובלי ed.",
    questions: [
      { prompt: "She ___ (call) you tomorrow.", answer: "will call", options: ["will call", "calls", "called", "calling"], wrong: "She will calls you tomorrow.", fixed: "She will call you tomorrow." },
      { prompt: "They ___ (arrive) soon.", answer: "will arrive", options: ["arrived", "will arrive", "arrives", "arriving"], wrong: "They will arrives soon.", fixed: "They will arrive soon." },
      { prompt: "I ___ (help) you later.", answer: "will help", options: ["helped", "helps", "will help", "helping"], wrong: "I will helped you later.", fixed: "I will help you later." },
      { prompt: "We ___ (study) tonight.", answer: "will study", options: ["will study", "studied", "studies", "studying"], wrong: "We will studies tonight.", fixed: "We will study tonight." },
      { prompt: "He ___ (be) ready.", answer: "will be", options: ["is", "was", "will be", "being"], wrong: "He will is ready.", fixed: "He will be ready." },
    ],
  },
  presentPerfect: {
    label: "Present Perfect",
    rule: "ב-Present Perfect משתמשים ב-have / has ואז הפועל בצורה השלישית.",
    questions: [
      { prompt: "She ___ (finish) her homework.", answer: "has finished", options: ["finished", "has finished", "have finished", "finishes"], wrong: "She have finished her homework.", fixed: "She has finished her homework." },
      { prompt: "They ___ (see) this movie.", answer: "have seen", options: ["saw", "has seen", "have seen", "see"], wrong: "They has seen this movie.", fixed: "They have seen this movie." },
      { prompt: "I ___ (learn) many words.", answer: "have learned", options: ["learned", "has learned", "have learned", "learn"], wrong: "I has learned many words.", fixed: "I have learned many words." },
      { prompt: "He ___ (write) a story.", answer: "has written", options: ["wrote", "has written", "have written", "writes"], wrong: "He have written a story.", fixed: "He has written a story." },
      { prompt: "We ___ (practice) today.", answer: "have practiced", options: ["practice", "practiced", "has practiced", "have practiced"], wrong: "We has practiced today.", fixed: "We have practiced today." },
    ],
  },
};

const defaultExamText = {
  title: "A New Study Club",
  body: "Noam and his friends wanted to improve their English before the school exam. They decided to create a small study club that met twice a week after school. Each student brought something useful: one brought new vocabulary words, another prepared grammar questions, and Noam chose short texts to read together. At first, the work felt challenging, but after two weeks they became more confident. They learned that studying with friends can make difficult tasks easier and more enjoyable. On the day of the exam, Noam felt calm because he had practiced in different ways.",
  mc: [
    { q: "Why did Noam and his friends create a study club?", options: ["To improve their English", "To play computer games", "To plan a trip", "To watch a movie"], answer: "To improve their English", explain: "הם רצו להשתפר באנגלית לפני המבחן." },
    { q: "How often did the club meet?", options: ["Every day", "Once a month", "Twice a week", "Only on Fridays"], answer: "Twice a week", explain: "בטקסט כתוב שהם נפגשו פעמיים בשבוע." },
    { q: "What did Noam choose?", options: ["Grammar questions", "Short texts", "Food", "Music"], answer: "Short texts", explain: "נועם בחר טקסטים קצרים לקריאה יחד." },
    { q: "How did Noam feel on exam day?", options: ["Angry", "Calm", "Bored", "Late"], answer: "Calm", explain: "הוא הרגיש רגוע כי תרגל בדרכים שונות." },
  ],
  tf: [
    { text: "The students met before school.", answer: false, explain: "הם נפגשו אחרי בית הספר." },
    { text: "Each student brought something useful.", answer: true, explain: "כל תלמיד הביא משהו שעזר לקבוצה." },
    { text: "The study club made learning easier.", answer: true, explain: "הם גילו שלמידה עם חברים מקלה על משימות קשות." },
    { text: "Noam felt nervous on exam day.", answer: false, explain: "בטקסט כתוב שהוא הרגיש רגוע." },
  ],
  open: [
    { q: "What did the friends want to improve?", keywords: ["english"], answer: "English" },
    { q: "Who chose short texts?", keywords: ["noam"], answer: "Noam" },
    { q: "Why did Noam feel calm?", keywords: ["practiced", "practice", "ways"], answer: "Because he practiced in different ways." },
  ],
};

const grammarTopics = {
  presentSimple: {
    label: "Present Simple",
    explanation: "משתמשים בזמן הזה לדברים שקורים בדרך כלל, הרגלים ועובדות.",
    examples: ["I play football after school.", "She studies English every day."],
    fill: { q: "She ___ English every day.", options: ["study", "studies", "studying"], a: 1 },
    fix: { q: "He go to school every morning.", a: "He goes to school every morning." },
    choice: { q: "Which sentence is correct?", options: ["They plays tennis.", "They play tennis.", "They playing tennis."], a: 1 },
  },
  presentProgressive: {
    label: "Present Progressive",
    explanation: "משתמשים בזמן הזה לפעולה שקורית עכשיו או בתקופה הנוכחית.",
    examples: ["I am studying now.", "They are playing outside."],
    fill: { q: "Look! She ___ a book.", options: ["reads", "is reading", "read"], a: 1 },
    fix: { q: "They is playing outside.", a: "They are playing outside." },
    choice: { q: "Which sentence is happening now?", options: ["He is running.", "He runs every day.", "He ran yesterday."], a: 0 },
  },
  presentPerfect: {
    label: "Present Perfect",
    explanation: "משתמשים בזמן הזה לפעולה שקרתה בעבר ויש לה קשר להווה.",
    examples: ["I have finished my homework.", "She has visited London."],
    fill: { q: "I ___ my homework already.", options: ["finished", "have finished", "finish"], a: 1 },
    fix: { q: "She have visited London.", a: "She has visited London." },
    choice: { q: "Choose the Present Perfect sentence.", options: ["I have seen that movie.", "I saw it yesterday.", "I see it now."], a: 0 },
  },
  presentPerfectProgressive: {
    label: "Present Perfect Progressive",
    explanation: "משתמשים בזמן הזה לפעולה שהתחילה בעבר וממשיכה או השפיעה עד עכשיו.",
    examples: ["I have been studying for two hours.", "She has been practicing English."],
    fill: { q: "They ___ soccer since 4 o'clock.", options: ["play", "have been playing", "played"], a: 1 },
    fix: { q: "He has been study all morning.", a: "He has been studying all morning." },
    choice: { q: "Which sentence shows an action continuing until now?", options: ["We have been waiting.", "We waited yesterday.", "We wait every day."], a: 0 },
  },
  pastSimple: {
    label: "Past Simple",
    explanation: "משתמשים בזמן עבר לפעולה שהסתיימה בעבר.",
    examples: ["I visited my friend yesterday.", "They watched a movie last night."],
    fill: { q: "We ___ pizza yesterday.", options: ["eat", "ate", "eats"], a: 1 },
    fix: { q: "She visit her grandma last week.", a: "She visited her grandma last week." },
    choice: { q: "Choose the past sentence.", options: ["I walk now.", "I walked home.", "I walking home."], a: 1 },
  },
  pastProgressive: {
    label: "Past Progressive",
    explanation: "משתמשים בזמן הזה לפעולה שהייתה באמצע התרחשות בעבר.",
    examples: ["I was reading when you called.", "They were playing at 5 o'clock."],
    fill: { q: "At 8 PM, we ___ dinner.", options: ["were eating", "eat", "ate"], a: 0 },
    fix: { q: "She were watching TV.", a: "She was watching TV." },
    choice: { q: "Which sentence describes an action in progress in the past?", options: ["I was sleeping.", "I sleep every night.", "I slept yesterday."], a: 0 },
  },
  pastPerfect: {
    label: "Past Perfect",
    explanation: "משתמשים בזמן הזה לפעולה שקרתה לפני פעולה אחרת בעבר.",
    examples: ["I had finished before the lesson started.", "They had left when we arrived."],
    fill: { q: "She ___ before I called.", options: ["left", "had left", "leaves"], a: 1 },
    fix: { q: "They had went home.", a: "They had gone home." },
    choice: { q: "Choose the Past Perfect sentence.", options: ["He had eaten before practice.", "He eats now.", "He will eat later."], a: 0 },
  },
  pastPerfectProgressive: {
    label: "Past Perfect Progressive",
    explanation: "משתמשים בזמן הזה לפעולה שנמשכה עד נקודה מסוימת בעבר.",
    examples: ["I had been studying for an hour before the test.", "She had been waiting since noon."],
    fill: { q: "We ___ for two hours before the bus arrived.", options: ["waited", "had been waiting", "wait"], a: 1 },
    fix: { q: "He had been play for an hour.", a: "He had been playing for an hour." },
    choice: { q: "Which sentence shows a past action that continued?", options: ["They had been working.", "They work today.", "They will work."], a: 0 },
  },
  future: {
    label: "Future Simple",
    explanation: "משתמשים בעתיד כדי לדבר על דברים שיקרו בהמשך.",
    examples: ["I will call you tomorrow.", "They are going to study tonight."],
    fill: { q: "Tomorrow, I ___ practice English.", options: ["will", "was", "did"], a: 0 },
    fix: { q: "I will studied tomorrow.", a: "I will study tomorrow." },
    choice: { q: "Which sentence talks about the future?", options: ["She will travel.", "She traveled.", "She travels every day."], a: 0 },
  },
  goingTo: {
    label: "Be Going To",
    explanation: "משתמשים ב-going to לתוכניות וכוונות שכבר החלטנו עליהן.",
    examples: ["I am going to study tonight.", "They are going to visit us."],
    fill: { q: "She ___ going to practice later.", options: ["is", "are", "were"], a: 0 },
    fix: { q: "We is going to learn.", a: "We are going to learn." },
    choice: { q: "Choose the planned future sentence.", options: ["I am going to read.", "I read yesterday.", "I am reading now."], a: 0 },
  },
  futureProgressive: {
    label: "Future Progressive",
    explanation: "משתמשים בזמן הזה לפעולה שתהיה באמצע התרחשות בעתיד.",
    examples: ["I will be studying at 8 PM.", "They will be traveling tomorrow morning."],
    fill: { q: "At 9 PM, I ___ TV.", options: ["will watch", "will be watching", "watched"], a: 1 },
    fix: { q: "She will be study tonight.", a: "She will be studying tonight." },
    choice: { q: "Which sentence describes an action in progress in the future?", options: ["We will be working.", "We worked.", "We work every day."], a: 0 },
  },
  futurePerfect: {
    label: "Future Perfect",
    explanation: "משתמשים בזמן הזה לפעולה שתסתיים לפני זמן מסוים בעתיד.",
    examples: ["I will have finished by tomorrow.", "She will have learned 20 words by Friday."],
    fill: { q: "By next week, I ___ the book.", options: ["will finish", "will have finished", "finished"], a: 1 },
    fix: { q: "They will have finish the project.", a: "They will have finished the project." },
    choice: { q: "Choose the Future Perfect sentence.", options: ["I will have completed it.", "I completed it.", "I complete it."], a: 0 },
  },
  futurePerfectProgressive: {
    label: "Future Perfect Progressive",
    explanation: "משתמשים בזמן הזה כדי להדגיש כמה זמן פעולה תימשך עד נקודה בעתיד.",
    examples: ["By June, I will have been learning English for a year.", "She will have been practicing for two hours."],
    fill: { q: "By 6 PM, we ___ for three hours.", options: ["will study", "will have been studying", "studied"], a: 1 },
    fix: { q: "He will have been work all day.", a: "He will have been working all day." },
    choice: { q: "Which sentence shows duration until a future point?", options: ["They will have been waiting.", "They waited.", "They wait now."], a: 0 },
  },
};

const generatedTexts = [
  {
    title: "A Smart Study Plan",
    topic: "חיי יום-יום",
    body:
      "Maya wanted to improve her English before an important test. She made a small plan: ten new words every day, one grammar exercise, and one short text. After a week, she felt more confident because she could understand questions faster.",
    questions: [
      { q: "מה מאיה רצתה לשפר?", options: ["את האנגלית שלה", "את החדר שלה", "את הטלפון שלה"], a: 0, explain: "הטקסט אומר שהיא רצתה לשפר את האנגלית לפני מבחן." },
      { q: "כמה מילים חדשות היא למדה בכל יום?", options: ["5", "10", "20"], a: 1, explain: "בתוכנית שלה הופיעו ten new words every day." },
      { q: "איך היא הרגישה אחרי שבוע?", options: ["יותר בטוחה", "יותר עייפה", "מבולבלת"], a: 0, explain: "כתוב שהיא הרגישה more confident." },
    ],
  },
  {
    title: "The Team Challenge",
    topic: "משחקים",
    body:
      "A group of students joined a school challenge. They had to read clues in English and solve puzzles together. At first, the task seemed difficult, but each student used a different skill. By the end, they discovered that teamwork made the challenge easier.",
    questions: [
      { q: "מה התלמידים היו צריכים לפתור?", options: ["פאזלים", "מבחן במתמטיקה", "משחק כדורגל"], a: 0, explain: "הם קראו רמזים באנגלית ופתרו puzzles." },
      { q: "מה עזר להם בסוף?", options: ["עבודת צוות", "מזל", "מורה חדש"], a: 0, explain: "המשפט האחרון אומר ש-teamwork הפך את האתגר לקל יותר." },
    ],
  },
  {
    title: "The Big Match",
    topic: "ספורט",
    body:
      "Noam plays basketball after school. On Friday, his team had an important match. They practiced passing, shooting, and listening to the coach. Noam missed two shots, but he did not give up. In the last minute, he scored and his team won.",
    questions: [
      { q: "איזה ספורט נועם משחק?", options: ["כדורסל", "טניס", "שחייה"], a: 0, explain: "הטקסט מתחיל ב-Noam plays basketball." },
      { q: "מה נועם עשה בדקה האחרונה?", options: ["קלע", "עזב", "נפל"], a: 0, explain: "כתוב In the last minute, he scored." },
      { q: "נכון או לא נכון: נועם ויתר אחרי שהחטיא.", options: ["נכון", "לא נכון"], a: 1, explain: "כתוב he did not give up." },
    ],
  },
  {
    title: "A New Game",
    topic: "משחקים",
    body:
      "Lior downloaded a new puzzle game. The first level was easy, but the next levels were harder. He read the instructions in English and learned new words like move, collect, and unlock. After a few tries, he understood the game better.",
    questions: [
      { q: "איזה סוג משחק ליאור הוריד?", options: ["משחק פאזל", "משחק מירוצים", "משחק כדורגל"], a: 0, explain: "כתוב a new puzzle game." },
      { q: "איזו מילה לא הופיעה בטקסט?", options: ["unlock", "collect", "swim"], a: 2, explain: "הטקסט מזכיר move, collect, unlock, אבל לא swim." },
    ],
  },
  {
    title: "Morning Routine",
    topic: "חיי יום-יום",
    body:
      "Every morning, Dana wakes up at seven. She eats breakfast, packs her bag, and walks to school. On the way, she listens to short English stories. This small habit helps her learn new words without feeling stressed.",
    questions: [
      { q: "מתי דנה קמה?", options: ["בשבע", "בשמונה", "בעשר"], a: 0, explain: "כתוב she wakes up at seven." },
      { q: "מה היא שומעת בדרך לבית הספר?", options: ["סיפורים קצרים באנגלית", "חדשות", "מוזיקה בעברית"], a: 0, explain: "כתוב she listens to short English stories." },
      { q: "למה ההרגל עוזר לה?", options: ["ללמוד מילים חדשות", "לרוץ מהר", "לישון יותר"], a: 0, explain: "הטקסט אומר שזה helps her learn new words." },
    ],
  },
];

const listeningClips = [
  {
    text: "I play basketball after school.",
    question: "מה שמעת?",
    options: ["I play basketball after school.", "I played basketball yesterday.", "I watch basketball at school."],
    a: 0,
    explain: "המשפט בזמן Present Simple ומתאר הרגל אחרי בית הספר.",
  },
  {
    text: "She is reading a book now.",
    question: "איזה משפט נאמר?",
    options: ["She reads a book every day.", "She is reading a book now.", "She read a book yesterday."],
    a: 1,
    explain: "המילה now רומזת לפעולה שקורית עכשיו.",
  },
  {
    text: "They finished the game before dinner.",
    question: "מה הם סיימו?",
    options: ["the lesson", "the game", "the movie"],
    a: 1,
    explain: "במשפט נאמר finished the game.",
  },
];

const sentenceErrors = [
  {
    sentence: "She go to school every day.",
    options: ["She", "go", "school", "every"],
    a: 1,
    explain: "עם she/he/it בזמן Present Simple מוסיפים s לפועל: She goes.",
  },
  {
    sentence: "I am play football now.",
    options: ["I", "am play", "football", "now"],
    a: 1,
    explain: "ב-Present Progressive צריך am/is/are + verb-ing: I am playing.",
  },
  {
    sentence: "They was at home yesterday.",
    options: ["They", "was", "home", "yesterday"],
    a: 1,
    explain: "עם They משתמשים ב-were: They were at home yesterday.",
  },
  {
    sentence: "He didn't went to the game.",
    options: ["He", "didn't", "went", "game"],
    a: 2,
    explain: "אחרי didn't הפועל חוזר לצורת בסיס: He didn't go.",
  },
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const waveThemes = {
  home: ["#3b0faa", "#1a0570", "#0d47a1"],
  vocab: ["#6a0dad", "#9c27b0", "#7b1fa2"],
  grammar: ["#0d47a1", "#1565c0", "#0288d1"],
  exam: ["#4a0080", "#6a1b9a", "#8e24aa"],
  games: ["#006064", "#00838f", "#0097a7"],
  profile: ["#1a237e", "#283593", "#3949ab"],
  progress: ["#1a237e", "#283593", "#3949ab"],
  settings: ["#311b92", "#4527a0", "#512da8"],
  texts: ["#512da8", "#1976d2", "#00acc1"],
  listening: ["#004d80", "#0277bd", "#26c6da"],
  homework: ["#5e35b1", "#3949ab", "#039be5"],
  journey: ["#00a896", "#7b2ff7", "#f5b544"],
  placement: ["#5e35b1", "#3949ab", "#039be5"],
  onboarding: ["#5e35b1", "#3949ab", "#039be5"],
};

const journeyWorlds = [
  {
    id: 1,
    title: "יסודות",
    icon: "🌱",
    className: "world-foundations",
    stations: [
      { id: 1, title: "מילים בסיסיות", xp: 0, view: "vocab", icon: "Aa" },
      { id: 2, title: "משפטים פשוטים", xp: 50, view: "vocab", icon: "✦" },
      { id: 3, title: "זמן הווה", xp: 100, view: "grammar", icon: "✓" },
      { id: 4, title: "שאלות ותשובות", xp: 150, view: "texts", icon: "?" },
      { id: 5, title: "בוחן עולם 1", requires: [1, 2, 3, 4], view: "exam", icon: "★" },
    ],
  },
  {
    id: 2,
    title: "מתקדמים",
    icon: "⚡",
    className: "world-advanced",
    stations: [
      { id: 6, title: "זמן עבר", requires: [5], view: "grammar", icon: "↺" },
      { id: 7, title: "אוצר מילים מתקדם", xp: 250, view: "vocab", icon: "📚" },
      { id: 8, title: "דקדוק מתקדם", xp: 300, view: "grammar", icon: "✏" },
      { id: 9, title: "הבנת טקסט", xp: 350, view: "texts", icon: "≡" },
      { id: 10, title: "בוחן עולם 2", requires: [6, 7, 8, 9], view: "exam", icon: "★" },
    ],
  },
  {
    id: 3,
    title: "מאסטר",
    icon: "👑",
    className: "world-master",
    stations: [
      { id: 11, title: "למבחן - אוצר מילים", requires: [10], view: "exam", icon: "📝" },
      { id: 12, title: "למבחן - דקדוק", xp: 450, view: "exam", icon: "✏" },
      { id: 13, title: "שיעורי בית שבועיים", xp: 500, view: "homework", icon: "🏫" },
      { id: 14, title: "טקסטים מורכבים", xp: 550, view: "texts", icon: "📖" },
      { id: 15, title: "בוחן מאסטר סופי", requires: [11, 12, 13, 14], view: "exam", icon: "👑" },
    ],
  },
];

const badgeDefinitions = [
  { id: "streak_7", icon: "🔥", name: "שבוע בוער", desc: "7 ימים רצופים", tip: "שמור על רצף של 7 ימים.", done: () => state.streak >= 7 },
  { id: "streak_30", icon: "⚡", name: "חודש בלתי נפסק", desc: "30 ימים רצופים", tip: "המשך ללמוד 30 ימים ברצף.", done: () => state.streak >= 30 },
  { id: "streak_100", icon: "💎", name: "אגדה", desc: "100 ימים רצופים", tip: "הגע ל-100 ימים ברצף.", done: () => state.streak >= 100 },
  { id: "words_50", icon: "📝", name: "איסוף מילים", desc: "למד 50 מילים", tip: "המשך לתרגל אוצר מילים.", done: () => state.wordsLearned.length >= 50 },
  { id: "words_200", icon: "📚", name: "ספריית מילים", desc: "למד 200 מילים", tip: "אסוף 200 מילים.", done: () => state.wordsLearned.length >= 200 },
  { id: "words_500", icon: "🧠", name: "מילון חי", desc: "למד 500 מילים", tip: "הגע ל-500 מילים.", done: () => state.wordsLearned.length >= 500 },
  { id: "grammar_20", icon: "✏️", name: "תלמיד חרוץ", desc: "20 שאלות דקדוק נכון", tip: "ענה נכון על 20 שאלות דקדוק.", done: () => (state.strengths.grammar || 0) >= 20 },
  { id: "grammar_streak_50", icon: "🎯", name: "מדויק", desc: "50 שאלות דקדוק נכון ברצף", tip: "שמור על 50 תשובות דקדוק נכונות ברצף.", done: () => state.grammarCorrectStreak >= 50 },
  { id: "grammar_200", icon: "👑", name: "מאסטר דקדוק", desc: "200 שאלות דקדוק נכון", tip: "ענה נכון על 200 שאלות דקדוק.", done: () => (state.strengths.grammar || 0) >= 200 },
  { id: "exam_3", icon: "📋", name: "מוכן למבחן", desc: "השלים 3 סשנים של למבחן", tip: "סיים 3 סטים בסקשן למבחן.", done: () => state.examSessions >= 3 },
  { id: "homework_5", icon: "🏫", name: "תלמיד מצטיין", desc: "הגיש 5 שיעורי בית", tip: "השתמש בעזרה בשיעורי בית 5 פעמים.", done: () => state.homeworkSessions >= 5 },
  { id: "graduate", icon: "🎓", name: "בוגר", desc: "השלים את כל תחנות המפה", tip: "השלים את כל תחנות המסע.", done: () => state.completedStations.length >= 15 },
  { id: "first", icon: "🌟", name: "ראשון", desc: "השלים את התרגיל הראשון", tip: "ענה על תרגיל אחד.", done: () => state.totalAnswers >= 1 },
  { id: "first_day_100", icon: "🚀", name: "מתחיל חזק", desc: "100 XP ביום הראשון", tip: "צבור 100 XP ביום הראשון שלך.", done: () => state.firstDayXp >= 100 },
  { id: "curious", icon: "🌈", name: "סקרן", desc: "ניסה את כל סוגי התרגילים", tip: "נסה אוצר מילים, דקדוק, טקסטים, שמיעה, למבחן ושיעורי בית.", done: () => ["vocab", "grammar", "texts", "listening", "exam", "homework"].every((item) => state.triedExerciseTypes.includes(item)) },
];

const guideTips = {
  home: "!?Ready to learn",
  vocab: "Learn 3 new words today! 📝",
  grammar: "Grammar is your superpower! ✏️",
  exam: "You've got this! 💪",
  homework: "Almost done! Keep going! 🚀",
  texts: "Read, think, answer! 📖",
  listening: "Listen carefully! 🎧",
  journey: "One step at a time! 🗺️",
  progress: "Look how far you came! ⭐",
};

const quickTryQuestions = {
  vocab: [
    { q: "What does enormous mean?", options: ["עצום", "אמיתי", "מהסס"], correct: 0 },
    { q: "What does suggest mean?", options: ["להציע", "לשכוח", "לרוץ"], correct: 0 },
    { q: "What does opportunity mean?", options: ["הזדמנות", "סביבה", "אתגר"], correct: 0 },
  ],
  grammar: [
    { q: "She ___ to school every day.", options: ["go", "goes", "going"], correct: 1 },
    { q: "Yesterday I ___ football.", options: ["play", "played", "plays"], correct: 1 },
    { q: "Tomorrow we ___ study.", options: ["will", "did", "are"], correct: 0 },
  ],
  texts: [
    { q: "In a text, the main idea is usually...", options: ["הרעיון המרכזי", "מילה אקראית", "רק הכותרת"], correct: 0 },
    { q: "A detail in a text gives...", options: ["מידע נוסף", "ציון", "צליל"], correct: 0 },
    { q: "If a question asks why, look for...", options: ["סיבה", "שם של צבע", "מספר בלבד"], correct: 0 },
  ],
  listening: [
    { q: "What should you do before answering?", options: ["להקשיב עד הסוף", "לנחש מיד", "לסגור קול"], correct: 0 },
    { q: "I like music. What is the topic?", options: ["music", "food", "school"], correct: 0 },
    { q: "She is reading. What action did you hear?", options: ["reading", "running", "eating"], correct: 0 },
  ],
  exam: [
    { q: "Best exam habit:", options: ["לתרגל קצת כל יום", "ללמוד רק בדקה האחרונה", "לדלג על טעויות"], correct: 0 },
    { q: "Before answering, you should...", options: ["לקרוא את כל השאלה", "ללחוץ מהר", "להתעלם מהאפשרויות"], correct: 0 },
    { q: "A wrong answer helps you know...", options: ["מה לתרגל", "שכדאי להפסיק", "שאין צורך ללמוד"], correct: 0 },
  ],
  homework: [
    { q: "Choose the correct sentence:", options: ["I has a dog.", "I have a dog.", "I having a dog."], correct: 1 },
    { q: "What should you check first in a sentence?", options: ["הפועל והזמן", "צבע הדף", "אורך המילה"], correct: 0 },
    { q: "She ___ happy today.", options: ["is", "are", "am"], correct: 0 },
  ],
};

const waveState = {
  canvas: null,
  ctx: null,
  width: 0,
  height: 0,
  startedAt: 0,
  transitionStartedAt: 0,
  transitionDuration: 1500,
  colors: [],
  fromColors: [],
  targetColors: [],
};

function save() {
  localStorage.setItem("englishCoachState", JSON.stringify(state));
}

function load() {
  const saved = localStorage.getItem("englishCoachState");
  if (!saved) return;
  Object.assign(state, JSON.parse(saved));
  if (!state.dailyFocus) state.dailyFocus = "balanced";
  if (!Number.isFinite(state.dailyStep)) state.dailyStep = 0;
  if (typeof state.dailyActive !== "boolean") state.dailyActive = false;
  normalizeGameState();
}

function normalizeGameState() {
  state.points = Number(state.points) || 0;
  state.coins = Number(state.coins) || 0;
  state.correctStreak = Number(state.correctStreak) || 0;
  state.bestCorrectStreak = Number(state.bestCorrectStreak) || 0;
  state.totalAnswers = Number(state.totalAnswers) || 0;
  state.correctAnswers = Number(state.correctAnswers) || 0;
  state.wordsLearned = Array.isArray(state.wordsLearned) ? state.wordsLearned : [];
  state.dailyStats = Array.isArray(state.dailyStats) ? state.dailyStats : [];
  state.ownedRewards = Array.isArray(state.ownedRewards) ? state.ownedRewards : [];
  state.achievements = Array.isArray(state.achievements) ? state.achievements : [];
  state.examCategory = state.examCategory || "vocab";
  state.examStudyMode = state.examStudyMode || "flashcards";
  state.examScore = state.examScore || { correct: 0, total: 0 };
  state.examScore.correct = Number(state.examScore.correct) || 0;
  state.examScore.total = Number(state.examScore.total) || 0;
  state.examSet = Array.isArray(state.examSet) ? state.examSet : [];
  state.examIndex = Number(state.examIndex) || 0;
  state.examAnswered = Boolean(state.examAnswered);
  state.examStarted = Boolean(state.examStarted);
  state.examSummaryRecorded = Boolean(state.examSummaryRecorded);
  state.examFlipped = Boolean(state.examFlipped);
  state.examSelectedLeft = state.examSelectedLeft || "";
  state.examMatched = Array.isArray(state.examMatched) ? state.examMatched : [];
  state.completedStations = Array.isArray(state.completedStations) ? state.completedStations : [];
  state.currentStation = Number(state.currentStation) || 1;
  state.earnedBadges = Array.isArray(state.earnedBadges) ? state.earnedBadges : [];
  state.sectionSteps = state.sectionSteps && typeof state.sectionSteps === "object" ? state.sectionSteps : {};
  state.grammarCorrectStreak = Number(state.grammarCorrectStreak) || 0;
  state.homeworkSessions = Number(state.homeworkSessions) || 0;
  state.examSessions = Number(state.examSessions) || 0;
  state.triedExerciseTypes = Array.isArray(state.triedExerciseTypes) ? state.triedExerciseTypes : [];
  state.firstStudyDate = state.firstStudyDate || "";
  state.firstDayXp = Number(state.firstDayXp) || 0;
  state.activeTheme = state.activeTheme || "default";
  state.xpBoostUntil = state.xpBoostUntil || "";
  state.challenge = state.challenge || {};
  state.challenge = {
    active: Boolean(state.challenge.active),
    mode: state.challenge.mode || "",
    correct: Number(state.challenge.correct) || 0,
    total: Number(state.challenge.total) || 0,
    startedAt: Number(state.challenge.startedAt) || 0,
    endsAt: Number(state.challenge.endsAt) || 0,
    aiScore: Number(state.challenge.aiScore) || 0,
  };
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}

function initWaveBackground() {
  const canvas = $("#wave-bg");
  if (!canvas) return;
  waveState.canvas = canvas;
  waveState.ctx = canvas.getContext("2d");
  waveState.startedAt = performance.now();
  waveState.colors = (waveThemes.home || []).map(hexToRgb);
  waveState.fromColors = [...waveState.colors];
  waveState.targetColors = [...waveState.colors];
  resizeWaveCanvas();
  window.addEventListener("resize", resizeWaveCanvas);
  requestAnimationFrame(drawWaveFrame);
}

function resizeWaveCanvas() {
  if (!waveState.canvas) return;
  const ratio = window.devicePixelRatio || 1;
  waveState.width = window.innerWidth;
  waveState.height = window.innerHeight;
  waveState.canvas.width = Math.round(waveState.width * ratio);
  waveState.canvas.height = Math.round(waveState.height * ratio);
  waveState.canvas.style.width = `${waveState.width}px`;
  waveState.canvas.style.height = `${waveState.height}px`;
  waveState.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function setWaveColor(viewId) {
  const view = viewId || "home";
  document.body.dataset.view = view;
  const theme = waveThemes[view] || waveThemes.home;
  waveState.fromColors = waveState.colors.length ? waveState.colors.map((color) => ({ ...color })) : theme.map(hexToRgb);
  waveState.targetColors = theme.map(hexToRgb);
  waveState.transitionStartedAt = performance.now();
}

function drawWaveFrame(time) {
  const { ctx, width, height } = waveState;
  if (!ctx) return;
  const progress = Math.min(1, (time - waveState.transitionStartedAt) / waveState.transitionDuration);
  waveState.colors = waveState.targetColors.map((target, index) => {
    const from = waveState.fromColors[index] || target;
    return {
      r: Math.round(from.r + (target.r - from.r) * progress),
      g: Math.round(from.g + (target.g - from.g) * progress),
      b: Math.round(from.b + (target.b - from.b) * progress),
    };
  });
  ctx.clearRect(0, 0, width, height);
  const elapsed = (time - waveState.startedAt) / 1000;
  const mobileBoost = width < 640 ? 1.2 : 1;
  drawSingleWave(ctx, width, height, elapsed, 0, 0.7, 34 * mobileBoost, 0.95, 8.5);
  drawSingleWave(ctx, width, height, elapsed, 1, 0.5, 48 * mobileBoost, 1.35, 7.2);
  drawSingleWave(ctx, width, height, elapsed, 2, 0.3, 62 * mobileBoost, 1.7, 9.8);
  requestAnimationFrame(drawWaveFrame);
}

function drawSingleWave(ctx, width, height, elapsed, colorIndex, opacity, amplitude, frequency, duration) {
  const color = waveState.colors[colorIndex] || waveState.colors[0] || { r: 59, g: 15, b: 170 };
  const base = height * (0.72 + colorIndex * 0.055);
  const phase = (elapsed / duration) * Math.PI * 2;
  ctx.beginPath();
  ctx.moveTo(0, height);
  for (let x = 0; x <= width + 8; x += 8) {
    const y = base + Math.sin((x / width) * Math.PI * 2 * frequency + phase + colorIndex) * amplitude;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`;
  ctx.fill();
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function setView(view) {
  state.activeView = view;
  setWaveColor(view);
  $$(".view").forEach((el) => el.classList.remove("active"));
  $$(".nav-item").forEach((el) => el.classList.toggle("active", el.dataset.view === view));

  const target = state.profile ? $(`#view-${view}`) : $("#view-onboarding");
  target.classList.add("active");
  $("#pageTitle").textContent = viewTitle(view);
  updateGuideTip(view);
  updateStepBars();
  renderAll();
}

function viewTitle(view) {
  return {
    home: "בית",
    vocab: "אוצר מילים",
    grammar: "דקדוק",
    texts: "טקסטים",
    listening: "הבנת שמיעה",
    homework: "שיעורי בית",
    exam: "למידה למבחן",
    journey: "מסע",
    progress: "התקדמות",
  }[view] || "English Coach";
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayKey() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return date.toISOString().slice(0, 10);
}

function getXpLevel() {
  return getLevelInfo().level;
}

function getLevelInfo() {
  const thresholds = [0, 30, 70, 120, 180, 260, 360, 500, 680, 900, 1180, 1500, 1900, 2380, 2940];
  let level = 1;
  while (level < thresholds.length && state.points >= thresholds[level]) level += 1;
  const currentLevelXp = thresholds[level - 1] || 0;
  const nextLevelXp = thresholds[level] || currentLevelXp + 650;
  const current = Math.max(0, state.points - currentLevelXp);
  const needed = Math.max(1, nextLevelXp - currentLevelXp);
  return {
    level,
    current,
    needed,
    percent: Math.min(100, Math.round((current / needed) * 100)),
  };
}

function getProgressStage(percent) {
  if (percent < 20) return "התחלה";
  if (percent < 50) return "התחממות";
  if (percent < 80) return "שיפור";
  return "שליטה";
}

function isXpBoostActive() {
  return state.xpBoostUntil && new Date(state.xpBoostUntil).getTime() > Date.now();
}

function getAdaptiveLabel() {
  if (state.totalAnswers < 5) return "רגיל";
  const rate = state.correctAnswers / state.totalAnswers;
  if (rate >= 0.82) return "מתקדם";
  if (rate <= 0.45) return "קל";
  return "רגיל";
}

function isStreakAtRisk() {
  return Boolean(state.lastStudyDate && state.lastStudyDate !== todayKey() && state.lastStudyDate !== yesterdayKey());
}

function getNextLevelTip(info = getLevelInfo()) {
  const remaining = Math.max(0, info.needed - info.current);
  const correctNeeded = Math.max(1, Math.ceil(remaining / 10));
  const focus = getAdaptiveLabel() === "קל"
    ? "כדאי לענות על תרגול קל ולחזק ביטחון."
    : getAdaptiveLabel() === "מתקדם"
      ? "כדאי לקחת אתגר או לערבב זמנים כדי לקבל בונוסים."
      : "כדאי לענות נכון ברצף כדי לקבל בונוס XP.";
  return `צריך עוד ${remaining} XP לרמה הבאה · בערך ${correctNeeded} תשובות נכונות. ${focus}`;
}

function updateStreakForStudy() {
  const today = todayKey();
  if (state.lastStudyDate === today) return;
  state.streak = state.lastStudyDate === yesterdayKey() ? state.streak + 1 : 1;
  state.lastStudyDate = today;
}

function getAchievements() {
  return [
    { id: "first_xp", title: "התחלה חזקה", done: state.points >= 10 },
    { id: "ten_questions", title: "פתרת 10 שאלות", done: state.totalAnswers >= 10 },
    { id: "perfect_run", title: "5 תשובות נכונות ברצף", done: state.bestCorrectStreak >= 5 },
    { id: "level_2", title: "עלית לרמה 2", done: getXpLevel() >= 2 },
    { id: "streak_3", title: "רצף של 3 ימים", done: state.streak >= 3 },
    { id: "vocab_5", title: "אלוף מילים", done: (state.strengths.vocab || 0) >= 5 },
    { id: "grammar_5", title: "דקדוק בשליטה", done: (state.strengths.grammar || 0) >= 5 },
    { id: "coins_50", title: "אספת 50 מטבעות", done: state.coins >= 50 },
    { id: "listener", title: "אוזן חדה", done: (state.strengths.listening || 0) >= 3 },
  ];
}

function syncAchievements() {
  const earned = getAchievements().filter((item) => item.done).map((item) => item.id);
  const newEarned = earned.filter((id) => !state.achievements.includes(id));
  state.achievements = [...new Set([...state.achievements, ...earned])];
  if (newEarned.length) {
    const achievement = getAchievements().find((item) => item.id === newEarned[0]);
    showMicroFeedback(`הישג חדש: ${achievement ? achievement.title : "כל הכבוד!"}`);
  }
}

function renderGrades() {
  const select = $("#studentGrade");
  gradeLabels.forEach((label, index) => {
    const option = document.createElement("option");
    option.value = index + 1;
    option.textContent = `כיתה ${label}`;
    select.appendChild(option);
  });
}

function renderPlacement() {
  const wrap = $("#placementQuiz");
  wrap.innerHTML = "";
  placementQuestions.forEach((question, index) => {
    const block = document.createElement("div");
    block.className = "question-block soft";
    block.innerHTML = `<p class="english">${index + 1}. ${question.prompt}</p>`;
    const answers = document.createElement("div");
    answers.className = "answer-grid";
    question.answers.forEach((answer, answerIndex) => {
      const label = document.createElement("label");
      label.innerHTML = `<input type="radio" name="placement-${index}" value="${answerIndex}" /> ${answer}`;
      answers.appendChild(label);
    });
    block.appendChild(answers);
    wrap.appendChild(block);
  });
}

function finishPlacement() {
  let score = 0;
  placementQuestions.forEach((question, index) => {
    const checked = $(`input[name="placement-${index}"]:checked`);
    if (checked && Number(checked.value) === question.correct) score += 1;
  });

  const grade = Number(state.profile.grade);
  const level = score <= 1 ? "בסיסי" : score <= 3 ? "בינוני" : "מתקדם";
  state.profile.level = level;
  state.profile.levelScore = score;
  state.profile.path = grade <= 6 ? "יסודי" : grade <= 9 ? "חטיבה" : "תיכון";
  state.points += score * 10;
  save();
  showToast(`מעולה, הרמה שלך כרגע: ${level}`);
  setView("home");
}

function renderProfile() {
  if (!state.profile) {
    $("#profilePill").textContent = "אין פרופיל";
    return;
  }
  $("#profilePill").textContent = `${state.profile.name} · כיתה ${gradeLabels[state.profile.grade - 1]} · ${state.profile.level || "מבחן רמה"}`;
}

function renderHome() {
  if (!state.profile) return;
  $("#dailyTitle").textContent = `היי ${state.profile.name}, היום מתקדמים באנגלית`;
  $("#dailyText").textContent = getDailyRecommendationText();
  $$("[data-daily-focus]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.dailyFocus === state.dailyFocus);
  });
  $("#startDailyPractice").textContent = state.dailyActive ? "חזור לתרגול היומי" : "התחל תרגול יומי";
  $("#pointsStat").textContent = state.points;
  $("#levelStat").textContent = `Level ${getXpLevel()}`;
  $("#reviewStat").textContent = Object.values(state.mistakes).reduce((sum, value) => sum + value, 0);
  $("#streakStat").textContent = state.streak || 0;
  renderGameHud();
  renderNextMission();
  updateJourneyHero();
}

function getDailyRecommendationText() {
  const vocabScore = state.strengths.vocab || 0;
  const grammarScore = state.strengths.grammar || 0;
  const weaker = vocabScore <= grammarScore ? "אוצר מילים" : "דקדוק";
  const focusText = {
    balanced: `התרגול היומי ישלב אוצר מילים ודקדוק, עם קצת יותר ${weaker} כי שם כדאי להתחזק.`,
    vocab: "התרגול היומי יתחיל באוצר מילים, ואז יכניס גם שאלה קצרה בדקדוק.",
    grammar: "התרגול היומי יתחיל בדקדוק, ואז יכניס גם שאלה קצרה באוצר מילים.",
  };
  return `לפי כיתה ${gradeLabels[state.profile.grade - 1]}, ${state.profile.country}, ורמה ${state.profile.level}, ${focusText[state.dailyFocus] || focusText.balanced}`;
}

function getDailyCategory() {
  if (state.dailyFocus === "vocab") return state.dailyStep % 3 === 2 ? "grammar" : "vocab";
  if (state.dailyFocus === "grammar") return state.dailyStep % 3 === 2 ? "vocab" : "grammar";
  const vocabScore = state.strengths.vocab || 0;
  const grammarScore = state.strengths.grammar || 0;
  if (Math.abs(vocabScore - grammarScore) <= 1) return state.dailyStep % 2 === 0 ? "vocab" : "grammar";
  return vocabScore < grammarScore ? "vocab" : "grammar";
}

function renderDailyPractice() {
  const wrap = $("#dailyPractice");
  if (!wrap) return;
  state.dailyActive = true;
  const category = getDailyCategory();
  wrap.innerHTML = `
    <p class="practice-label">${category === "vocab" ? "אוצר מילים" : "דקדוק"} · תרגול יומי</p>
    <div id="dailyQuestion"></div>
  `;
  const questionWrap = $("#dailyQuestion");

  if (category === "vocab") {
    const item = getWeightedWord();
    const mode = state.dailyStep % 2 === 0 ? "meaning" : "complete";
    if (mode === "meaning") {
      renderChoice(
        questionWrap,
        `מה הפירוש של ${item.word}?`,
        shuffle([item.meaning, "להתאמן", "להצליח", "לבדוק"]),
        item.meaning,
        "vocab",
        nextDailyPractice
      );
    } else {
      renderChoice(
        questionWrap,
        item.sentence.replace("___", "_____"),
        shuffle([item.word, "because", "quickly", "lesson"]),
        item.word,
        "vocab",
        nextDailyPractice
      );
    }
    return;
  }

  const topicKeys = state.mixedGrammarTopics.filter((key) => grammarTopics[key]);
  const topicKey = topicKeys[state.dailyStep % topicKeys.length] || state.grammarTopic;
  const topic = grammarTopics[topicKey] || grammarTopics.presentSimple;
  const exercise = state.dailyStep % 2 === 0 ? topic.fill : topic.choice;
  renderChoice(
    questionWrap,
    `${topic.label}: ${exercise.q}`,
    exercise.options,
    exercise.options[exercise.a],
    "grammar",
    nextDailyPractice,
    topic.explanation
  );
}

function nextDailyPractice() {
  state.dailyStep += 1;
  state.dailyActive = true;
  save();
  renderDailyPractice();
  renderHome();
}

function openDailyPractice() {
  state.dailyActive = true;
  save();
  renderHome();
  renderDailyPractice();
  $("#dailyPractice").scrollIntoView({ behavior: "smooth", block: "center" });
}

function getWeightedWord() {
  const repeated = vocabBank.flatMap((item) => {
    const weight = 1 + (state.mistakes[item.word] || 0);
    return Array.from({ length: weight }, () => item);
  });
  return repeated[Math.floor(Math.random() * repeated.length)];
}

function renderVocab() {
  const item = getWeightedWord();
  const wrap = $("#vocabExercise");
  if (state.vocabMode === "flashcards") {
    renderFlashcard(wrap);
  }
  if (state.vocabMode === "translate") {
    const options = shuffle([item.meaning, "להתאמן", "להצליח", "לבדוק"]);
    renderChoice(wrap, `מה הפירוש של ${item.word}?`, options, item.meaning, "vocab", renderVocab);
  }
  if (state.vocabMode === "choice") {
    const options = shuffle([item.meaning, "להתכונן", "בטוח בעצמו", "לגלות"]);
    renderChoice(wrap, `Choose the correct meaning: ${item.word}`, options, item.meaning, "vocab", renderVocab);
  }
  if (state.vocabMode === "complete") {
    const options = shuffle([item.word, "because", "quickly", "lesson"]);
    renderChoice(wrap, item.sentence.replace("___", "_____"), options, item.word, "vocab", renderVocab);
  }
  if (state.vocabMode === "match") {
    const options = shuffle(vocabBank.slice(0, 4).map((word) => word.meaning));
    if (!options.includes(item.meaning)) options[0] = item.meaning;
    renderChoice(wrap, `התאם פירוש למילה ${item.word}`, shuffle(options), item.meaning, "vocab", renderVocab);
  }
  if (state.vocabMode === "error") {
    const error = sentenceErrors[Math.floor(Math.random() * sentenceErrors.length)];
    renderChoice(
      wrap,
      `מצא את הטעות במשפט: ${error.sentence}`,
      error.options,
      error.options[error.a],
      "vocab",
      renderVocab,
      error.explain
    );
  }
}

function renderFlashcard(wrap) {
  const index = state.vocabFlashcardIndex % vocabBank.length;
  const item = vocabBank[index];
  let startX = 0;
  wrap.innerHTML = `
    <div class="swipe-card" id="activeFlashcard">
      <span>כרטיס ${index + 1} מתוך ${vocabBank.length}</span>
      <strong class="english">${item.word}</strong>
      <p>${item.meaning}</p>
      <p class="english">${item.sentence.replace("___", item.word)}</p>
    </div>
    <div class="swipe-actions">
      <button class="secondary-btn" id="needReview">צריך חזרה</button>
      <button class="primary-btn" id="knowWord">ידעתי</button>
    </div>
    <p class="mini-feedback">אפשר גם להחליק ימינה אם ידעת, או שמאלה אם צריך חזרה.</p>
  `;

  const next = (known) => {
    recordAnswer("vocab", known, item.word);
    state.vocabFlashcardIndex = (state.vocabFlashcardIndex + 1) % vocabBank.length;
    save();
    setTimeout(renderVocab, 550);
  };

  $("#knowWord").addEventListener("click", () => next(true));
  $("#needReview").addEventListener("click", () => next(false));
  $("#activeFlashcard").addEventListener("touchstart", (event) => {
    startX = event.touches[0].clientX;
  });
  $("#activeFlashcard").addEventListener("touchend", (event) => {
    const delta = event.changedTouches[0].clientX - startX;
    if (Math.abs(delta) > 45) next(delta > 0);
  });
}

function renderChoice(wrap, question, options, correct, category, nextExercise, explanation = "") {
  wrap.innerHTML = `<div class="flashcard"><p class="english">${question}</p></div>`;
  const answerGrid = document.createElement("div");
  answerGrid.className = "answer-grid";
  options.forEach((option) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => {
      answerGrid.querySelectorAll("button").forEach((button) => {
        button.disabled = true;
      });
      const isCorrect = option === correct;
      btn.classList.add(isCorrect ? "correct" : "wrong");
      recordAnswer(category, isCorrect, correct);
      if (nextExercise) {
        const feedback = document.createElement("div");
        feedback.className = "question-block soft";
        feedback.textContent = isCorrect
          ? `מעולה, עוברים לתרגול הבא...${explanation ? ` ${explanation}` : ""}`
          : `התשובה הנכונה היא: ${correct}. ${explanation} עוברים לתרגול הבא...`;
        wrap.appendChild(feedback);
        setTimeout(nextExercise, 1500);
      } else if (!isCorrect || explanation) {
        const explain = document.createElement("button");
        explain.className = "secondary-btn";
        explain.textContent = "הראה לי הסבר";
        explain.addEventListener("click", () => showToast(`${isCorrect ? "נכון." : `התשובה הנכונה היא: ${correct}.`} ${explanation}`));
        wrap.appendChild(explain);
      }
    });
    answerGrid.appendChild(btn);
  });
  wrap.appendChild(answerGrid);
}

function showMicroFeedback(message) {
  const feedback = $("#microFeedback");
  if (!feedback) return showToast(message);
  feedback.textContent = message;
  feedback.classList.add("show");
  setTimeout(() => feedback.classList.remove("show"), 1800);
}

function showLevelUp(level) {
  const overlay = $("#levelUpOverlay");
  const text = $("#levelUpText");
  if (!overlay || !text) return showToast(`עלית ל-Level ${level}!`);
  const info = getLevelInfo();
  text.textContent = `Level ${level}`;
  const message = $("#levelUpMessage");
  const nextBox = $("#levelNextBox");
  if (message) message.textContent = `כל הכבוד! עברת לרמה ${level}, קיבלת התקדמות אמיתית וממשיכים קדימה.`;
  if (nextBox) nextBox.textContent = getNextLevelTip(info);
  overlay.classList.add("show");
  showToast(`כל הכבוד! עלית ל-Level ${level}`);
  setTimeout(() => overlay.classList.remove("show"), 3200);
}

function recordDailyStat(isCorrect) {
  const today = todayKey();
  let day = state.dailyStats.find((item) => item.date === today);
  if (!day) {
    day = { date: today, total: 0, correct: 0 };
    state.dailyStats.push(day);
  }
  day.total += 1;
  if (isCorrect) day.correct += 1;
  state.dailyStats = state.dailyStats.slice(-7);
}

function trackChallenge(isCorrect) {
  if (!state.challenge.active) return;
  state.challenge.total += 1;
  if (isCorrect) state.challenge.correct += 1;
  if (state.challenge.mode === "ai" && Math.random() > 0.35) state.challenge.aiScore += 1;
  const timedDone = state.challenge.mode === "timed" && Date.now() >= state.challenge.endsAt;
  const aiDone = state.challenge.mode === "ai" && (state.challenge.correct >= 5 || state.challenge.aiScore >= 5);
  if (timedDone || aiDone) finishChallenge();
}

function recordAnswer(category, isCorrect, correct) {
  const oldLevel = getXpLevel();
  state.totalAnswers += 1;
  recordDailyStat(isCorrect);

  if (isCorrect) {
    state.correctAnswers += 1;
    state.correctStreak += 1;
    state.bestCorrectStreak = Math.max(state.bestCorrectStreak, state.correctStreak);
    const streakBonus = Math.min(20, Math.floor(state.correctStreak / 3) * 5);
    const boostMultiplier = isXpBoostActive() ? 2 : 1;
    const xp = (10 + streakBonus) * boostMultiplier;
    const coins = 3 + Math.floor(streakBonus / 5);
    state.points += xp;
    trackFirstDayXp(xp);
    state.coins += coins;
    state.strengths[category] = (state.strengths[category] || 0) + 1;
    if (category === "grammar") state.grammarCorrectStreak += 1;
    if (category === "vocab" && correct) {
      state.wordsLearned = [...new Set([...state.wordsLearned, String(correct)])];
    }
    updateStreakForStudy();
    showMicroFeedback(`Correct +${xp} XP · +${coins} מטבעות · רצף ${state.correctStreak}`);
  } else {
    state.correctStreak = 0;
    if (category === "grammar") state.grammarCorrectStreak = 0;
    state.coins += 1;
    state.mistakes[correct] = (state.mistakes[correct] || 0) + 1;
    showMicroFeedback(`כמעט · +1 מטבע · התשובה: ${correct}`);
  }

  trackChallenge(isCorrect);
  trackExerciseType(category);
  updateSectionStep(category, isCorrect ? 3 : 2);
  if (isCorrect) markProgressFromCategory(category);
  syncAchievements();
  const newLevel = getXpLevel();
  if (newLevel > oldLevel) showLevelUp(newLevel);
  checkBadges();
  save();
  renderHome();
  renderProgress();
}

function renderGrammar() {
  const select = $("#grammarTopic");
  if (!select.children.length) {
    Object.entries(grammarTopics).forEach(([key, topic]) => {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = topic.label;
      select.appendChild(option);
    });
  }
  renderTensePicker();
  const activeTopicKey = getActiveGrammarTopicKey();
  select.value = activeTopicKey;
  const topic = grammarTopics[activeTopicKey];
  $("#grammarLesson").innerHTML = `
    ${state.mixedGrammar ? `<p class="practice-label">תרגול מעורב עכשיו: ${topic.label}</p>` : ""}
    <p>${topic.explanation}</p>
    <ul>${topic.examples.map((example) => `<li class="english">${example}</li>`).join("")}</ul>
  `;

  const exercise = topic[state.grammarMode];
  const wrap = $("#grammarExercise");
  if (state.grammarMode === "fix") {
    wrap.innerHTML = `
      <p class="english">${exercise.q}</p>
      <input id="grammarFixInput" placeholder="Write the correct sentence" />
      <button class="primary-btn" id="checkGrammarFix">בדוק</button>
    `;
    $("#checkGrammarFix").addEventListener("click", () => {
      const answer = $("#grammarFixInput").value.trim().toLowerCase();
      const isCorrect = answer === exercise.a.toLowerCase();
      recordAnswer("grammar", isCorrect, exercise.a);
      showToast(`התשובה הנכונה: ${exercise.a}`);
      setTimeout(renderGrammar, 1500);
    });
  } else {
    renderChoice(wrap, exercise.q, exercise.options, exercise.options[exercise.a], "grammar", renderGrammar);
  }
}

function getActiveGrammarTopicKey() {
  if (!state.mixedGrammar) return state.grammarTopic;
  const selected = state.mixedGrammarTopics.filter((key) => grammarTopics[key]);
  if (!selected.length) {
    state.mixedGrammarTopics = [state.grammarTopic];
    return state.grammarTopic;
  }
  const next = selected[Math.floor(Math.random() * selected.length)];
  state.grammarTopic = next;
  return next;
}

function renderTensePicker() {
  const panel = $("#multiTensePanel");
  const picker = $("#tensePicker");
  if (!panel || !picker) return;
  panel.hidden = !state.mixedGrammar;
  $("#toggleMixedGrammar").classList.toggle("active", state.mixedGrammar);
  $("#learnAllTenses").classList.toggle("active", state.mixedGrammar && isAllTensesSelected());
  $("#toggleMixedGrammar").textContent = state.mixedGrammar ? "כבה תרגול מעורב" : "תרגול כמה זמנים";
  picker.innerHTML = "";
  Object.entries(grammarTopics).forEach(([key, topic]) => {
    const label = document.createElement("label");
    label.className = "tense-chip";
    label.innerHTML = `
      <input type="checkbox" value="${key}" ${state.mixedGrammarTopics.includes(key) ? "checked" : ""} />
      <span>${topic.label}</span>
    `;
    label.querySelector("input").addEventListener("change", (event) => {
      if (event.target.checked) {
        state.mixedGrammarTopics = [...new Set([...state.mixedGrammarTopics, key])];
      } else {
        state.mixedGrammarTopics = state.mixedGrammarTopics.filter((topicKey) => topicKey !== key);
      }
      if (!state.mixedGrammarTopics.length) state.mixedGrammarTopics = [key];
      save();
      renderGrammar();
    });
    picker.appendChild(label);
  });
}

function selectAllGrammarTopics() {
  state.mixedGrammar = true;
  state.mixedGrammarTopics = Object.keys(grammarTopics);
  state.grammarTopic = state.mixedGrammarTopics[0];
  save();
  renderGrammar();
  showToast("כל הזמנים סומנו. התרגול יעבור ביניהם אוטומטית.");
}

function isAllTensesSelected() {
  const allTopics = Object.keys(grammarTopics);
  return allTopics.every((key) => state.mixedGrammarTopics.includes(key));
}

function renderText(textItem = generatedTexts[0]) {
  const customText = $("#customText");
  if (customText && textItem.body) customText.value = textItem.body;
  $("#readingText").innerHTML = `
    <p class="practice-label">${textItem.topic || "טקסט אישי"}</p>
    <h3 class="english">${textItem.title || "Your Text"}</h3>
    <p>${textItem.body}</p>
  `;
  const questions = textItem.questions || [
    { q: "מה המטרה המרכזית של הטקסט?", options: ["להסביר רעיון", "לתאר מתכון", "לספר בדיחה"], a: 0 },
    { q: "נכון או לא נכון: הטקסט מדבר על למידה.", options: ["נכון", "לא נכון"], a: 0 },
  ];
  const wrap = $("#textQuestions");
  wrap.innerHTML = "";
  questions.forEach((question) => {
    const block = document.createElement("div");
    block.className = "question-block soft";
    renderChoice(block, question.q, question.options, question.options[question.a], "texts", null, question.explain || "");
    wrap.appendChild(block);
  });
  const open = document.createElement("div");
  open.innerHTML = `
    <label>תשובה פתוחה: כתוב משפט אחד שמסכם את הטקסט
      <textarea id="openTextAnswer" placeholder="הסיכום שלך בעברית..."></textarea>
    </label>
    <button class="secondary-btn" id="checkOpenText">קבל פידבק</button>
  `;
  wrap.appendChild(open);
  $("#checkOpenText").addEventListener("click", () => {
    const answer = $("#openTextAnswer").value.trim();
    if (answer.length < 12) showToast("נסה להוסיף עוד פרט אחד מהטקסט.");
    else {
      recordAnswer("texts", true, "סיכום טקסט");
      state.points += 3;
      save();
      showToast("יופי של סיכום. הוספתי לך נקודות.");
      renderHome();
    }
  });
}

function renderListening() {
  const clip = listeningClips[state.listeningIndex % listeningClips.length];
  $("#listeningCard").classList.add("audio-card");
  $("#listeningCard").innerHTML = `
    <span>קטע ${state.listeningIndex + 1}</span>
    <h3>הבנת שמיעה קצרה</h3>
    <p>לחץ על השמע קטע. האפליקציה תקריא משפט באנגלית, ואז תבחר מה שמעת.</p>
    <p class="mini-feedback">אין שימוש במיקרופון או הקלטה.</p>
  `;
  renderChoice(
    $("#listeningExercise"),
    clip.question,
    clip.options,
    clip.options[clip.a],
    "listening",
    nextListeningClip,
    clip.explain
  );
}

function playListeningClip() {
  const clip = listeningClips[state.listeningIndex % listeningClips.length];
  if (!("speechSynthesis" in window)) {
    showToast("הדפדפן לא תומך בהשמעת טקסט כרגע.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(clip.text);
  utterance.lang = "en-US";
  utterance.rate = 0.88;
  window.speechSynthesis.speak(utterance);
}

function nextListeningClip() {
  state.listeningIndex = (state.listeningIndex + 1) % listeningClips.length;
  save();
  renderListening();
  playListeningClip();
}

function renderGameHud() {
  const info = getLevelInfo();
  const fill = $("#xpProgressFill");
  if (!fill) return;
  fill.style.width = `${info.percent}%`;
  $("#gameLevelTitle").textContent = `Level ${info.level}`;
  $("#gameStageText").textContent = `${getProgressStage(info.percent)} · ${state.streak ? `אתה ברצף של ${state.streak} ימים!` : "ענה על תרגיל כדי להתחיל רצף יומי."}`;
  $("#coinStat").textContent = state.coins;
  $("#xpProgressText").textContent = `${info.current} / ${info.needed} XP לרמה הבאה`;
  $("#correctStreakStat").textContent = `רצף תשובות: ${state.correctStreak}`;
  $("#adaptiveLevelStat").textContent = `קושי: ${getAdaptiveLabel()}`;
  const tip = $("#nextLevelTip");
  if (tip) tip.textContent = getNextLevelTip(info);
  const saveBtn = $("#saveStreakBtn");
  if (saveBtn) {
    saveBtn.hidden = !isStreakAtRisk();
    saveBtn.textContent = state.coins >= 25 ? "הצל רצף ב-25 מטבעות" : "צריך 25 מטבעות להצלת רצף";
    saveBtn.disabled = state.coins < 25;
  }
}

function renderVisualProgress() {
  const learned = $("#wordsLearnedStat");
  if (!learned) return;
  learned.textContent = state.wordsLearned.length;
  const success = state.totalAnswers ? Math.round((state.correctAnswers / state.totalAnswers) * 100) : 0;
  $("#successRateStat").textContent = `${success}%`;
  $("#bestStreakStat").textContent = state.bestCorrectStreak;
  const bars = $("#improvementBars");
  bars.innerHTML = "";
  const recent = state.dailyStats.length ? state.dailyStats : [{ date: todayKey(), total: 1, correct: success ? 1 : 0 }];
  recent.forEach((day) => {
    const percent = day.total ? Math.round((day.correct / day.total) * 100) : 0;
    const bar = document.createElement("div");
    bar.className = "chart-bar";
    bar.innerHTML = `<span style="height:${Math.max(8, percent)}%"></span><small>${percent}%</small>`;
    bars.appendChild(bar);
  });
}

function renderChallenge() {
  const status = $("#challengeStatus");
  if (!status) return;
  const score = $("#challengeScore");
  if (!state.challenge.active) {
    status.textContent = "בחר אתגר, ואז ענה על תרגילים רגילים. התוצאה תתעדכן בזמן אמת.";
    score.textContent = "אין אתגר פעיל";
    return;
  }
  if (state.challenge.mode === "timed") {
    const left = Math.max(0, Math.ceil((state.challenge.endsAt - Date.now()) / 1000));
    status.textContent = "אתגר נגד זמן פעיל: נסה לענות נכון כמה שיותר עד שהזמן נגמר.";
    score.textContent = `${state.challenge.correct} נכונות מתוך ${state.challenge.total} · נשארו ${left} שניות`;
    if (left <= 0) finishChallenge();
    return;
  }
  status.textContent = "אתגר נגד AI פעיל: הראשון שמגיע ל-5 תשובות נכונות מנצח.";
  score.textContent = `אתה ${state.challenge.correct} · AI ${state.challenge.aiScore}`;
}

function startChallenge(mode) {
  state.challenge = {
    active: true,
    mode,
    correct: 0,
    total: 0,
    startedAt: Date.now(),
    endsAt: mode === "timed" ? Date.now() + 60000 : 0,
    aiScore: 0,
  };
  save();
  renderChallenge();
  showToast(mode === "timed" ? "אתגר נגד זמן התחיל!" : "אתגר נגד AI התחיל!");
}

function finishChallenge() {
  if (!state.challenge.active) return;
  const won = state.challenge.mode === "timed" ? state.challenge.correct >= 4 : state.challenge.correct >= state.challenge.aiScore;
  const reward = won ? 20 : 8;
  state.coins += reward;
  state.points += won ? 25 : 10;
  showMicroFeedback(won ? `ניצחת באתגר! +${reward} מטבעות` : `סיימת אתגר וקיבלת +${reward} מטבעות`);
  state.challenge.active = false;
  save();
}

function renderShop() {
  const wallet = $("#coinWallet");
  const shop = $("#shopItems");
  if (!wallet || !shop) return;
  wallet.textContent = `${state.coins} מטבעות`;
  const items = [
    { id: "xp_boost", title: "XP כפול ל-10 דקות", cost: 40, repeat: true },
    { id: "soft_theme", title: "ערכת צבעים רכה", cost: 60 },
    { id: "streak_save", title: "כרטיס הצלת רצף", cost: 25, repeat: true },
  ];
  shop.innerHTML = "";
  items.forEach((item) => {
    const owned = state.ownedRewards.includes(item.id) && !item.repeat;
    const card = document.createElement("div");
    card.className = "shop-item";
    card.innerHTML = `
      <strong>${item.title}</strong>
      <span>${item.cost} מטבעות</span>
      <button class="secondary-btn compact-btn" data-buy="${item.id}" ${owned || state.coins < item.cost ? "disabled" : ""}>${owned ? "נרכש" : "קנה"}</button>
    `;
    shop.appendChild(card);
  });
  $$("[data-buy]").forEach((btn) => btn.addEventListener("click", () => buyReward(btn.dataset.buy)));
}

function buyReward(id) {
  const prices = { xp_boost: 40, soft_theme: 60, streak_save: 25 };
  const cost = prices[id] || 0;
  if (state.coins < cost) return showToast("אין מספיק מטבעות עדיין.");
  state.coins -= cost;
  if (id === "xp_boost") {
    state.xpBoostUntil = new Date(Date.now() + 10 * 60 * 1000).toISOString();
    showMicroFeedback("XP כפול הופעל ל-10 דקות");
  } else if (id === "streak_save") {
    state.lastStudyDate = todayKey();
    state.streak = Math.max(1, state.streak);
    showMicroFeedback("הרצף נשמר!");
  } else {
    state.ownedRewards = [...new Set([...state.ownedRewards, id])];
    state.activeTheme = id;
    showMicroFeedback("העיצוב החדש נפתח בחנות");
  }
  save();
  renderHome();
  renderProgress();
}

function isStationCompleted(id) {
  return state.completedStations.includes(id);
}

function isStationUnlocked(station) {
  if (station.id === 1) return true;
  const xpOpen = !Number.isFinite(station.xp) || state.points >= station.xp;
  const requiredOpen = !station.requires || station.requires.every((id) => isStationCompleted(id));
  return xpOpen && requiredOpen;
}

function completeStation(id) {
  if (!id || state.completedStations.includes(id)) return;
  state.completedStations.push(id);
  state.currentStation = Math.max(state.currentStation || 1, Math.min(15, id + 1));
  save();
  checkBadges();
  renderJourney();
}

function completeStations(ids) {
  ids.forEach((id) => completeStation(id));
}

function renderJourney() {
  const wrap = $("#journeyMap");
  if (!wrap) return;
  wrap.innerHTML = journeyWorlds.map((world) => `
    <article class="journey-world ${world.className}">
      <div class="journey-world-head">
        <span>${world.icon}</span>
        <div>
          <p class="eyebrow">עולם ${world.id}</p>
          <h3>${world.title}</h3>
        </div>
      </div>
      <div class="journey-path">
        ${world.stations.map((station, index) => renderJourneyStation(station, index)).join("")}
      </div>
    </article>
  `).join("");
  $$("[data-station]").forEach((btn) => btn.addEventListener("click", () => openStationPopup(Number(btn.dataset.station))));
}

function renderJourneyStation(station, index) {
  const completed = isStationCompleted(station.id);
  const unlocked = isStationUnlocked(station);
  const status = completed ? "completed" : unlocked ? "open" : "locked";
  return `
    <button class="journey-station ${status} ${index % 2 ? "offset" : ""}" type="button" data-station="${station.id}">
      <span class="station-icon">${completed ? "✓" : unlocked ? station.icon : "🔒"}</span>
      <strong>${station.id}</strong>
      <small>${station.title}</small>
    </button>
  `;
}

function openStationPopup(id) {
  const station = journeyWorlds.flatMap((world) => world.stations).find((item) => item.id === id);
  if (!station) return;
  if (!isStationUnlocked(station)) {
    const needs = station.requires ? `צריך להשלים תחנות: ${station.requires.join(", ")}` : `נפתח אחרי ${station.xp} XP`;
    showToast(`התחנה נעולה. ${needs}`);
    return;
  }
  const popup = document.createElement("div");
  popup.className = "station-popup";
  popup.innerHTML = `
    <div>
      <button class="station-close" type="button" aria-label="סגור">×</button>
      <span>${isStationCompleted(id) ? "✓" : station.icon}</span>
      <h3>${station.title}</h3>
      <p>${isStationCompleted(id) ? "התחנה הושלמה. אפשר לתרגל שוב." : "תחנה פתוחה. לחץ התחל כדי לתרגל בסקשן המתאים."}</p>
      <button class="primary-btn" id="startStation" type="button">התחל</button>
    </div>
  `;
  document.body.appendChild(popup);
  popup.querySelector(".station-close").addEventListener("click", () => popup.remove());
  popup.querySelector("#startStation").addEventListener("click", () => {
    popup.remove();
    setView(station.view);
  });
}

function renderBadges() {
  const grid = $("#badgesGrid");
  if (!grid) return;
  grid.innerHTML = badgeDefinitions.map((badge) => {
    const earned = state.earnedBadges.find((item) => item.id === badge.id);
    return `
      <article class="badge-card ${earned ? "earned" : "locked"}">
        <span>${earned ? badge.icon : "?"}</span>
        <strong>${badge.name}</strong>
        <small>${badge.desc}</small>
        <p>${earned ? `הושג: ${new Date(earned.date).toLocaleDateString("he-IL")}` : badge.tip}</p>
      </article>
    `;
  }).join("");
}

function checkBadges() {
  const newlyEarned = [];
  badgeDefinitions.forEach((badge) => {
    if (!state.earnedBadges.some((item) => item.id === badge.id) && badge.done()) {
      const earned = { id: badge.id, date: new Date().toISOString() };
      state.earnedBadges.push(earned);
      newlyEarned.push(badge);
    }
  });
  if (newlyEarned.length) {
    save();
    showBadgeToast(newlyEarned[0]);
    renderBadges();
  }
}

function showBadgeToast(badge) {
  showToast(`🏆 תג חדש: ${badge.name}!`);
  const confetti = document.createElement("div");
  confetti.className = "mini-confetti";
  confetti.innerHTML = Array.from({ length: 16 }, (_, index) => `<span style="--i:${index}"></span>`).join("");
  document.body.appendChild(confetti);
  setTimeout(() => confetti.remove(), 1400);
}

function trackExerciseType(type) {
  if (!type || state.triedExerciseTypes.includes(type)) return;
  state.triedExerciseTypes.push(type);
}

function trackFirstDayXp(xp) {
  const today = todayKey();
  if (!state.firstStudyDate) state.firstStudyDate = today;
  if (state.firstStudyDate === today) state.firstDayXp += xp;
}

function markProgressFromCategory(category) {
  if (category === "vocab") {
    if (state.points >= 0) completeStation(1);
    if (state.points >= 50) completeStation(2);
    if (state.points >= 250) completeStation(7);
  }
  if (category === "grammar") {
    if (state.points >= 100) completeStation(3);
    if (state.points >= 250) completeStation(6);
    if (state.points >= 300) completeStation(8);
    if (state.points >= 450) completeStation(12);
  }
  if (category === "texts") {
    if (state.points >= 150) completeStation(4);
    if (state.points >= 350) completeStation(9);
    if (state.points >= 550) completeStation(14);
  }
  if (category === "listening") trackExerciseType("listening");
}

function renderProgress() {
  const strengths = Object.entries(state.strengths).sort((a, b) => b[1] - a[1]);
  const mistakes = Object.entries(state.mistakes).sort((a, b) => b[1] - a[1]);
  const achievements = getAchievements();
  $("#strengthList").innerHTML = strengths.length
    ? strengths.map(([key, count]) => `<li>${labelCategory(key)} · ${count} תשובות נכונות</li>`).join("")
    : "<li>עוד מעט יהיו כאן חוזקות.</li>";
  $("#weaknessList").innerHTML = mistakes.length
    ? mistakes.map(([key, count]) => `<li>${key} · חזרה ${count} פעמים</li>`).join("")
    : "<li>אין עדיין טעויות לחזרה.</li>";
  $("#badgeList").innerHTML = achievements
    .map((item) => `<li>${item.done ? "זכית" : "נעול"} · ${item.title}</li>`)
    .join("");
  renderGameHud();
  renderVisualProgress();
  renderChallenge();
  renderShop();
  renderBadges();
}

function labelCategory(key) {
  return { vocab: "אוצר מילים", grammar: "דקדוק", texts: "טקסטים", listening: "הבנת שמיעה" }[key] || key;
}

function resetExamScore() {
  state.examScore = { correct: 0, total: 0 };
  state.examIndex = 0;
  state.examAnswered = false;
  state.examStarted = false;
  state.examSummaryRecorded = false;
  state.examFlipped = false;
  state.examSelectedLeft = "";
  state.examMatched = [];
  updateExamScoreBar();
}

function updateExamScoreBar() {
  const correct = state.examScore.correct || 0;
  const total = state.examScore.total || 0;
  const percent = total ? Math.round((correct / total) * 100) : 0;
  const ring = $("#examScoreRing");
  if (!ring) return;
  ring.textContent = `${percent}%`;
  ring.style.background = `conic-gradient(var(--green) ${percent * 3.6}deg, #e8f1fb 0deg)`;
  $("#examScoreText").textContent = `${correct} נכון מתוך ${total}`;
  $("#examScoreFill").style.width = `${percent}%`;
}

function setExamCategory(category) {
  state.examCategory = category;
  state.examStudyMode = getExamModes(category)[0].id;
  resetExamScore();
  save();
  renderExamOptions();
}

function setExamStudyMode(mode) {
  state.examStudyMode = mode;
  resetExamScore();
  save();
  renderExamOptions();
}

function getExamModes(category = state.examCategory) {
  const modes = {
    vocab: [
      { id: "flashcards", icon: "🃏", title: "כרטיסיות", desc: "הפוך מילה, בדוק אם ידעת וסמן לעצמך." },
      { id: "choice", icon: "✅", title: "אמריקאי", desc: "בחר את התרגום הנכון מתוך 4 אפשרויות." },
      { id: "fill", icon: "⌨", title: "השלמה", desc: "כתוב את המילה החסרה בתוך משפט." },
      { id: "matching", icon: "🔗", title: "התאמה", desc: "חבר מילים באנגלית לתרגום בעברית." },
    ],
    grammar: [
      { id: "choice", icon: "✅", title: "אמריקאי", desc: "בחר את צורת הפועל הנכונה." },
      { id: "fill", icon: "⌨", title: "השלמה", desc: "כתוב תשובה חופשית ובדיקה חכמה." },
      { id: "fix", icon: "🛠", title: "תיקון שגיאות", desc: "תקן משפט שגוי והבן את הכלל." },
    ],
    text: [
      { id: "choice", icon: "📋", title: "שאלות הבנה", desc: "קרא טקסט וענה על שאלות אמריקאיות." },
      { id: "truefalse", icon: "✓✗", title: "נכון / לא נכון", desc: "בדוק משפטים על הטקסט." },
      { id: "details", icon: "🔎", title: "השלמת פרטים", desc: "ענה בקצרה עם מילות מפתח." },
    ],
  };
  return modes[category] || modes.vocab;
}

function renderExamOptions() {
  const grid = $("#examModeGrid");
  if (!grid) return;
  updateExamScoreBar();
  $$(".exam-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.examCategory === state.examCategory));
  const modes = getExamModes();
  if (!modes.some((mode) => mode.id === state.examStudyMode)) state.examStudyMode = modes[0].id;
  grid.innerHTML = modes.map((mode) => `
    <button class="exam-mode-card ${state.examStudyMode === mode.id ? "active" : ""}" type="button" data-exam-mode="${mode.id}">
      <span>${mode.icon}</span>
      <strong>${mode.title}</strong>
      <small>${mode.desc}</small>
    </button>
  `).join("");
  $$("[data-exam-mode]").forEach((btn) => btn.addEventListener("click", () => setExamStudyMode(btn.dataset.examMode)));
  renderExamSetup();
  renderExamPractice();
}

function renderExamSetup() {
  const setup = $("#examSetup");
  if (!setup) return;
  if (state.examCategory === "vocab") {
    setup.innerHTML = `
      <div>
        <p class="eyebrow">Setup</p>
        <h3>הכנס מילים למבחן</h3>
        <p>כתוב מילה בכל שורה. אפשר באנגלית, עברית, או בפורמט word - פירוש. אם תשאיר ריק, האפליקציה תשתמש במילים מוכנות.</p>
      </div>
      <textarea id="examWordsInput" placeholder="ambitious&#10;enormous - עצום&#10;genuine">${state.examWords.join("\n")}</textarea>
      <button class="primary-btn" id="startExamSet" type="button">התחל תרגול</button>
    `;
  } else if (state.examCategory === "grammar") {
    setup.innerHTML = `
      <div>
        <p class="eyebrow">Setup</p>
        <h3>בחר זמן לדקדוק</h3>
        <p>בחר זמן אחד או ערבוב של כולם. בכל מצב יהיו שאלות בסדר אקראי.</p>
      </div>
      <div class="choice-row">
        <select id="examGrammarTense">
          <option value="presentSimple">Present Simple</option>
          <option value="pastSimple">Past Simple</option>
          <option value="future">Future (will)</option>
          <option value="presentPerfect">Present Perfect</option>
          <option value="mixed">ערבב את כולם</option>
        </select>
        <button class="primary-btn" id="startExamSet" type="button">התחל תרגול</button>
      </div>
    `;
    $("#examGrammarTense").value = state.examTense || "presentSimple";
  } else {
    setup.innerHTML = `
      <div>
        <p class="eyebrow">Setup</p>
        <h3>בחר טקסט לתרגול</h3>
        <p>אפשר להדביק טקסט משלך, או להשתמש בטקסט מובנה ברמת כיתה ז-י.</p>
      </div>
      <textarea id="examTextInput" placeholder="הדבק כאן טקסט באנגלית משלך..."></textarea>
      <div class="choice-row">
        <button class="secondary-btn" id="useBuiltInText" type="button">טקסט מובנה</button>
        <button class="primary-btn" id="startExamSet" type="button">התחל תרגול</button>
      </div>
    `;
    $("#useBuiltInText").addEventListener("click", () => {
      $("#examTextInput").value = defaultExamText.body;
      showToast("הטקסט המובנה הוכנס לתיבה.");
    });
  }
  $("#startExamSet").addEventListener("click", startExamSet);
}

function startExamSet() {
  resetExamScore();
  state.examStarted = true;
  if (state.examCategory === "vocab") {
    const raw = $("#examWordsInput").value.split(/\n|,/).map((word) => word.trim()).filter(Boolean);
    state.examWords = raw;
    state.examSet = shuffle(raw.length ? raw.map(parseExamWordToStudy) : defaultExamWords).slice(0, 8);
  } else if (state.examCategory === "grammar") {
    state.examTense = $("#examGrammarTense").value;
    state.examSet = shuffle(getExamGrammarQuestions(state.examTense));
  } else {
    const custom = $("#examTextInput").value.trim();
    state.examSet = [buildExamTextSet(custom)];
  }
  save();
  renderExamPractice();
  updateExamScoreBar();
}

function parseExamWordToStudy(rawWord) {
  const hebrewOnly = /[\u0590-\u05ff]/.test(rawWord) && !/[a-z]/i.test(rawWord);
  if (hebrewOnly) {
    const knownByMeaning = defaultExamWords.find((item) => item.meaning.includes(rawWord.trim()));
    if (knownByMeaning) return knownByMeaning;
    return { word: "custom word", meaning: rawWord.trim(), sentence: "This ___ is part of my exam list." };
  }
  const parsed = parseExamWord(rawWord);
  const known = defaultExamWords.find((item) => item.word.toLowerCase() === parsed.word.toLowerCase());
  return {
    word: parsed.word,
    meaning: parsed.meaning,
    sentence: known ? known.sentence : `This word is important for the exam: ___.`,
  };
}

function getExamGrammarQuestions(tense) {
  if (tense === "mixed") {
    return Object.entries(examGrammarBank).flatMap(([key, data]) => data.questions.map((q) => ({ ...q, tense: key, rule: data.rule, label: data.label })));
  }
  const topic = examGrammarBank[tense] || examGrammarBank.presentSimple;
  return topic.questions.map((q) => ({ ...q, tense, rule: topic.rule, label: topic.label }));
}

function buildExamTextSet(customText) {
  if (!customText) return defaultExamText;
  return {
    ...defaultExamText,
    title: "הטקסט שלי",
    body: customText,
    mc: [
      { q: "מה הרעיון המרכזי של הטקסט?", options: ["למידה או תרגול", "מזג אוויר בלבד", "מתכון אוכל", "חוקי משחק"], answer: "למידה או תרגול", explain: "בטקסט אישי הבדיקה היא כללית לפי הבנת הרעיון המרכזי." },
      { q: "באיזו שפה כתוב הטקסט?", options: ["English", "Hebrew", "Arabic", "French"], answer: "English", explain: "האפליקציה מתרגלת הבנת טקסט באנגלית." },
      { q: "מה כדאי לעשות אחרי קריאה?", options: ["לענות לפי פרטים מהטקסט", "לסגור את האתר", "לנחש בלי לקרוא", "למחוק את הטקסט"], answer: "לענות לפי פרטים מהטקסט", explain: "הבנת הנקרא דורשת חזרה לפרטים." },
    ],
    tf: [
      { text: "The text is used for reading practice.", answer: true, explain: "הטקסט שהדבקת משמש לתרגול הבנת הנקרא." },
      { text: "You should answer without reading.", answer: false, explain: "צריך לקרוא לפני שעונים." },
      { text: "The app checks your understanding.", answer: true, explain: "המטרה היא לבדוק הבנה." },
      { text: "There are no questions in this mode.", answer: false, explain: "יש שאלות במצב הזה." },
    ],
    open: [
      { q: "Write one important word from the text.", keywords: customText.toLowerCase().split(/\W+/).filter((word) => word.length > 4).slice(0, 6), answer: "Any important word from the text" },
      { q: "What is the text about?", keywords: customText.toLowerCase().split(/\W+/).filter((word) => word.length > 5).slice(0, 6), answer: "Use keywords from the text" },
      { q: "Write one detail you remember.", keywords: customText.toLowerCase().split(/\W+/).filter((word) => word.length > 4).slice(0, 8), answer: "A detail from the text" },
    ],
  };
}

function renderExamPractice() {
  const wrap = $("#examPractice");
  if (!wrap) return;
  if (!state.examStarted) {
    wrap.innerHTML = `
      <div class="exam-empty">
        <h3>בחר מצב ולחץ “התחל תרגול”</h3>
        <p>הציון יתאפס בכל מעבר בין קטגוריה או אופן לימוד.</p>
      </div>
    `;
    return;
  }
  if (state.examCategory === "vocab") return renderExamVocab(wrap);
  if (state.examCategory === "grammar") return renderExamGrammar(wrap);
  renderExamText(wrap);
}

function currentExamItem() {
  return state.examSet[state.examIndex];
}

function answerExam(isCorrect) {
  state.examScore.total += 1;
  if (isCorrect) {
    state.examScore.correct += 1;
    awardExamXp();
  }
  state.examAnswered = true;
  save();
  updateExamScoreBar();
}

function awardExamXp() {
  const oldLevel = getXpLevel();
  state.points += 10;
  trackFirstDayXp(10);
  state.coins += 2;
  updateStreakForStudy();
  trackExerciseType("exam");
  updateSectionStep("exam", 2);
  if (getXpLevel() > oldLevel) showLevelUp(getXpLevel());
  checkBadges();
  renderHome();
}

function renderExamSummary(wrap) {
  const correct = state.examScore.correct || 0;
  const total = state.examScore.total || 0;
  const score = total ? Math.round((correct / total) * 100) : 0;
  wrap.innerHTML = `
    <div class="exam-summary">
      <p class="eyebrow">סיכום סט</p>
      <h3>הציון שלך: ${score}%</h3>
      <p>${correct} תשובות נכונות מתוך ${total}. קיבלת ${correct * 10} XP מהתרגול הזה.</p>
      <button class="primary-btn" id="replayExamSet" type="button">שחק שוב</button>
    </div>
  `;
  if (!state.examSummaryRecorded) {
    state.examSummaryRecorded = true;
    state.examSessions += 1;
    trackExerciseType("exam");
    if (state.examCategory === "vocab") completeStation(11);
    if (state.examCategory === "grammar") completeStation(12);
    if (state.examSessions >= 1) completeStation(5);
    if (state.examSessions >= 2) completeStation(10);
    if (state.examSessions >= 3) completeStation(15);
    checkBadges();
    save();
  }
  $("#replayExamSet").addEventListener("click", startExamSet);
}

function nextExamQuestion() {
  state.examIndex += 1;
  state.examAnswered = false;
  state.examFlipped = false;
  if (state.examIndex >= state.examSet.length && state.examCategory !== "text") {
    renderExamSummary($("#examPractice"));
    save();
    return;
  }
  save();
  renderExamPractice();
}

function renderNextButton(wrap) {
  const btn = document.createElement("button");
  btn.className = "primary-btn";
  btn.textContent = "שאלה הבאה";
  btn.addEventListener("click", nextExamQuestion);
  wrap.appendChild(btn);
}

function renderExamVocab(wrap) {
  if (!state.examSet.length) return renderExamSummary(wrap);
  const item = currentExamItem();
  if (!item) return renderExamSummary(wrap);
  if (state.examStudyMode === "flashcards") {
    wrap.innerHTML = `
      <p class="practice-label">כרטיס ${state.examIndex + 1} מתוך ${state.examSet.length}</p>
      <button class="exam-flashcard ${state.examFlipped ? "flipped" : ""}" id="flipExamCard" type="button">
        <span>${state.examFlipped ? "תרגום ודוגמה" : "מילה באנגלית"}</span>
        <strong class="english">${state.examFlipped ? item.meaning : item.word}</strong>
        <p class="${state.examFlipped ? "english" : ""}">${state.examFlipped ? item.sentence.replace("___", item.word) : "לחץ כדי להפוך"}</p>
      </button>
      <div class="choice-row">
        <button class="primary-btn" id="examKnowWord" type="button" ${state.examAnswered ? "disabled" : ""}>ידעתי ✓</button>
        <button class="secondary-btn" id="examDontKnowWord" type="button" ${state.examAnswered ? "disabled" : ""}>לא ידעתי ✗</button>
      </div>
    `;
    $("#flipExamCard").addEventListener("click", () => {
      state.examFlipped = !state.examFlipped;
      save();
      renderExamPractice();
    });
    $("#examKnowWord").addEventListener("click", () => {
      answerExam(true);
      renderExamPractice();
    });
    $("#examDontKnowWord").addEventListener("click", () => {
      answerExam(false);
      renderExamPractice();
    });
    if (state.examAnswered) renderNextButton(wrap);
    return;
  }
  if (state.examStudyMode === "choice") {
    const options = shuffle([item.meaning, ...defaultExamWords.filter((word) => word.meaning !== item.meaning).slice(0, 8).map((word) => word.meaning)]).slice(0, 4);
    if (!options.includes(item.meaning)) options[0] = item.meaning;
    wrap.innerHTML = `<p class="practice-label">שאלה ${state.examIndex + 1} מתוך ${state.examSet.length}</p><div class="flashcard"><p>מה הפירוש של:</p><strong class="english">${item.word}</strong></div><div class="answer-grid" id="examAnswers"></div>`;
    renderExamChoiceButtons($("#examAnswers"), shuffle(options), item.meaning, `הפירוש של ${item.word} הוא ${item.meaning}.`);
    return;
  }
  if (state.examStudyMode === "fill") {
    wrap.innerHTML = `
      <p class="practice-label">שאלה ${state.examIndex + 1} מתוך ${state.examSet.length}</p>
      <div class="flashcard"><p class="english">${item.sentence.replace("___", "_____")}</p></div>
      <label>כתוב את המילה החסרה<input id="examFillAnswer" class="english" placeholder="Write the missing word" /></label>
      <button class="primary-btn" id="checkExamFill" type="button">בדוק</button>
      <div id="examFeedback"></div>
    `;
    $("#checkExamFill").addEventListener("click", () => {
      const answer = normalizeAnswer($("#examFillAnswer").value);
      const isCorrect = answer === normalizeAnswer(item.word);
      answerExam(isCorrect);
      $("#examFeedback").innerHTML = `<div class="exam-feedback ${isCorrect ? "correct" : "wrong"}">${isCorrect ? "נכון!" : `לא נכון. התשובה: ${item.word}`}</div>`;
      $("#checkExamFill").disabled = true;
      renderNextButton(wrap);
    });
    return;
  }
  renderExamMatching(wrap);
}

function renderExamChoiceButtons(container, options, correct, explanation) {
  options.forEach((option) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => {
      const isCorrect = option === correct;
      answerExam(isCorrect);
      container.querySelectorAll("button").forEach((button) => {
        button.disabled = true;
        if (button.textContent === correct) button.classList.add("correct");
      });
      btn.classList.add(isCorrect ? "correct" : "wrong");
      const feedback = document.createElement("div");
      feedback.className = `exam-feedback ${isCorrect ? "correct" : "wrong"}`;
      feedback.textContent = `${isCorrect ? "נכון!" : "לא נכון."} ${explanation}`;
      container.after(feedback);
      renderNextButton($("#examPractice"));
    });
    container.appendChild(btn);
  });
}

function renderExamMatching(wrap) {
  const words = state.examSet.slice(0, 6);
  const matched = new Set(state.examMatched);
  wrap.innerHTML = `
    <p class="practice-label">התאמה</p>
    <p>לחץ על מילה באנגלית ואז על התרגום המתאים. זוג נכון נעלם.</p>
    <div class="matching-board">
      <div>${shuffle(words).map((item) => `<button class="match-card english ${matched.has(item.word) ? "matched" : ""}" data-left="${item.word}">${item.word}</button>`).join("")}</div>
      <div>${shuffle(words).map((item) => `<button class="match-card ${matched.has(item.word) ? "matched" : ""}" data-right="${item.word}">${item.meaning}</button>`).join("")}</div>
    </div>
    <div id="examFeedback"></div>
  `;
  $$("[data-left]").forEach((btn) => btn.addEventListener("click", () => {
    state.examSelectedLeft = btn.dataset.left;
    save();
    $$(".match-card").forEach((card) => card.classList.remove("selected"));
    btn.classList.add("selected");
  }));
  $$("[data-right]").forEach((btn) => btn.addEventListener("click", () => {
    if (!state.examSelectedLeft || state.examMatched.includes(btn.dataset.right)) return;
    const isCorrect = state.examSelectedLeft === btn.dataset.right;
    answerExam(isCorrect);
    if (isCorrect) {
      state.examMatched.push(btn.dataset.right);
      state.examSelectedLeft = "";
      $("#examFeedback").innerHTML = `<div class="exam-feedback correct">נכון! זוג מתאים.</div>`;
      if (state.examMatched.length >= words.length) {
        save();
        renderExamSummary(wrap);
        return;
      }
    } else {
      $("#examFeedback").innerHTML = `<div class="exam-feedback wrong">לא מתאים. נסה זוג אחר.</div>`;
    }
    save();
    setTimeout(() => renderExamMatching(wrap), 650);
  }));
}

function renderExamGrammar(wrap) {
  const item = currentExamItem();
  if (!item) return renderExamSummary(wrap);
  if (state.examStudyMode === "choice") {
    wrap.innerHTML = `<p class="practice-label">${item.label} · ${state.examIndex + 1} מתוך ${state.examSet.length}</p><div class="flashcard"><p class="english">${item.prompt}</p></div><div class="answer-grid" id="examAnswers"></div>`;
    renderExamChoiceButtons($("#examAnswers"), shuffle(item.options), item.answer, item.rule);
    return;
  }
  if (state.examStudyMode === "fill") {
    wrap.innerHTML = `
      <p class="practice-label">${item.label} · ${state.examIndex + 1} מתוך ${state.examSet.length}</p>
      <div class="flashcard"><p class="english">${item.prompt}</p></div>
      <label>כתוב את צורת הפועל הנכונה<input id="examGrammarAnswer" class="english" placeholder="Your answer" /></label>
      <button class="primary-btn" id="checkExamGrammar" type="button">בדוק</button>
      <div id="examFeedback"></div>
    `;
    $("#checkExamGrammar").addEventListener("click", () => {
      const isCorrect = normalizeAnswer($("#examGrammarAnswer").value) === normalizeAnswer(item.answer);
      answerExam(isCorrect);
      $("#examFeedback").innerHTML = `<div class="exam-feedback ${isCorrect ? "correct" : "wrong"}">${isCorrect ? "נכון!" : `לא נכון. התשובה: ${item.answer}`} ${item.rule}</div>`;
      $("#checkExamGrammar").disabled = true;
      renderNextButton(wrap);
    });
    return;
  }
  wrap.innerHTML = `
    <p class="practice-label">${item.label} · ${state.examIndex + 1} מתוך ${state.examSet.length}</p>
    <div class="flashcard"><p class="english">${item.wrong}</p></div>
    <label>כתוב את המשפט הנכון<input id="examFixAnswer" class="english" placeholder="Correct sentence" /></label>
    <button class="primary-btn" id="checkExamFix" type="button">בדוק</button>
    <div id="examFeedback"></div>
  `;
  $("#checkExamFix").addEventListener("click", () => {
    const isCorrect = normalizeAnswer($("#examFixAnswer").value) === normalizeAnswer(item.fixed);
    answerExam(isCorrect);
    $("#examFeedback").innerHTML = `<div class="exam-feedback ${isCorrect ? "correct" : "wrong"}">${isCorrect ? "נכון!" : `התיקון: ${item.fixed}`} ${item.rule}</div>`;
    $("#checkExamFix").disabled = true;
    renderNextButton(wrap);
  });
}

function renderExamText(wrap) {
  const textSet = state.examSet[0] || defaultExamText;
  if (state.examStudyMode === "choice") {
    wrap.innerHTML = `
      <div class="exam-text-layout">
        <article class="reading-text"><p class="practice-label">${textSet.title}</p><p>${textSet.body}</p></article>
        <div class="exam-text-questions">${textSet.mc.map((q, index) => `<div class="question-block soft" data-text-question="${index}"><p class="english">${q.q}</p><div class="answer-grid">${q.options.map((option) => `<button class="answer-btn" data-text-mc="${index}" data-answer="${option}">${option}</button>`).join("")}</div></div>`).join("")}</div>
      </div>
    `;
    $$("[data-text-mc]").forEach((btn) => btn.addEventListener("click", () => answerTextButton(btn, textSet.mc[Number(btn.dataset.textMc)], btn.dataset.answer)));
    return;
  }
  if (state.examStudyMode === "truefalse") {
    wrap.innerHTML = `
      <div class="exam-text-layout">
        <article class="reading-text"><p class="practice-label">${textSet.title}</p><p>${textSet.body}</p></article>
        <div class="exam-text-questions">${textSet.tf.map((q, index) => `<div class="question-block soft"><p class="english">${q.text}</p><div class="choice-row"><button class="answer-btn" data-tf="${index}" data-answer="true">✓ נכון</button><button class="answer-btn" data-tf="${index}" data-answer="false">✗ לא נכון</button></div></div>`).join("")}</div>
      </div>
    `;
    $$("[data-tf]").forEach((btn) => btn.addEventListener("click", () => answerTextButton(btn, textSet.tf[Number(btn.dataset.tf)], btn.dataset.answer === "true")));
    return;
  }
  wrap.innerHTML = `
    <div class="exam-text-layout">
      <article class="reading-text"><p class="practice-label">${textSet.title}</p><p>${textSet.body}</p></article>
      <div class="exam-text-questions">${textSet.open.map((q, index) => `<div class="question-block soft"><p class="english">${q.q}</p><input class="english" id="textOpen${index}" placeholder="Short answer" /><button class="secondary-btn" data-open-check="${index}" type="button">בדוק</button><div id="openFeedback${index}"></div></div>`).join("")}</div>
    </div>
  `;
  $$("[data-open-check]").forEach((btn) => btn.addEventListener("click", () => {
    const index = Number(btn.dataset.openCheck);
    const q = textSet.open[index];
    const answer = normalizeAnswer($(`#textOpen${index}`).value);
    const isCorrect = q.keywords.some((keyword) => keyword && answer.includes(keyword.toLowerCase()));
    answerExam(isCorrect);
    $(`#openFeedback${index}`).innerHTML = `<div class="exam-feedback ${isCorrect ? "correct" : "wrong"}">${isCorrect ? "נכון!" : `כדאי לכלול: ${q.answer}`}</div>`;
    btn.disabled = true;
    if ($$("[data-open-check]:not(:disabled)").length === 0) renderExamSummary(wrap);
  }));
}

function answerTextButton(btn, question, answer) {
  const isCorrect = answer === question.answer;
  answerExam(isCorrect);
  const block = btn.closest(".question-block");
  block.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
    const value = button.dataset.answer === "true" ? true : button.dataset.answer === "false" ? false : button.dataset.answer;
    if (value === question.answer) button.classList.add("correct");
  });
  btn.classList.add(isCorrect ? "correct" : "wrong");
  const feedback = document.createElement("div");
  feedback.className = `exam-feedback ${isCorrect ? "correct" : "wrong"}`;
  feedback.textContent = `${isCorrect ? "נכון!" : "לא נכון."} ${question.explain}`;
  block.appendChild(feedback);
  if ($$(".exam-text-questions .answer-btn:not(:disabled)").length === 0) {
    setTimeout(() => renderExamSummary($("#examPractice")), 650);
  }
}

function normalizeAnswer(value) {
  return String(value || "").toLowerCase().replace(/[.?!]/g, "").replace(/\s+/g, " ").trim();
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function parseExamWord(rawWord) {
  const parts = rawWord.split(/\s[-–—:]\s|=/).map((part) => part.trim()).filter(Boolean);
  return {
    word: parts[0] || rawWord.trim(),
    meaning: parts[1] || autoTranslateWord(parts[0] || rawWord),
  };
}

function autoTranslateWord(word) {
  const clean = word.toLowerCase().replace(/[^a-z\s]/g, "").trim();
  if (!clean) return "לא זוהה תרגום";
  if (translationBank[clean]) return translationBank[clean];
  const base = clean.replace(/(ing|ed|s)$/i, "");
  if (translationBank[base]) return translationBank[base];
  return "תרגום לא נמצא עדיין";
}

function getAllJourneyStations() {
  return journeyWorlds.flatMap((world) => world.stations);
}

function getNextMissionStation() {
  const stations = getAllJourneyStations();
  return stations.find((station) => !isStationCompleted(station.id) && isStationUnlocked(station))
    || stations.find((station) => !isStationCompleted(station.id))
    || stations[stations.length - 1];
}

function renderNextMission() {
  const wrap = $("#nextMission");
  if (!wrap) return;
  const station = getNextMissionStation();
  const completed = state.completedStations.length;
  const step = Math.min(15, completed + 1);
  const pct = Math.round((completed / 15) * 100);
  const fill = wrap.querySelector(".mission-fill");
  wrap.querySelector(".mission-step").textContent = `שלב ${step} מתוך 15`;
  wrap.querySelector(".mission-title").textContent = `המשימה הבאה: ${station ? station.title : "סיימת את כל המסע"}`;
  wrap.querySelector(".mission-pct").textContent = `${pct}%`;
  if (fill) fill.style.width = `${pct}%`;
}

function updateJourneyHero() {
  const card = $("#journeyHeroCard");
  if (!card) return;
  const station = getNextMissionStation();
  const allStations = getAllJourneyStations();
  const completed = state.completedStations.length;
  const currentStep = Math.min(15, completed + 1);
  const world = journeyWorlds.find((item) => item.stations.some((worldStation) => worldStation.id === (station && station.id)))
    || journeyWorlds[0];
  const worldStations = world.stations;
  const currentIndex = Math.max(0, worldStations.findIndex((item) => item.id === (station && station.id)));
  const title = station ? station.title : "כל המסע הושלם";
  const titleEl = card.querySelector(".journey-title");
  const subEl = card.querySelector(".journey-sub");
  const xpEl = card.querySelector(".journey-xp");
  if (titleEl) titleEl.textContent = `שלב ${currentStep} — ${title}`;
  if (subEl) subEl.textContent = `עולם ${world.id} מתוך 3 · ${completed} תחנות הושלמו`;
  if (xpEl) {
    const xp = station && Number.isFinite(station.xp) ? Math.max(30, station.xp - state.points) : 50;
    xpEl.textContent = `+${Math.min(100, xp)} XP מחכים לך`;
  }

  const stationEls = card.querySelectorAll(".jp-station");
  const lineEls = card.querySelectorAll(".jp-line");
  stationEls.forEach((el, index) => {
    const item = worldStations[index] || allStations[index];
    const done = item && isStationCompleted(item.id);
    const current = index === currentIndex && station && item && item.id === station.id;
    el.className = "jp-station";
    if (done) {
      el.classList.add("done");
      el.textContent = "✓";
    } else if (current) {
      el.classList.add("current", "pulse");
      el.textContent = String(item.id);
    } else {
      el.classList.add("locked");
      el.textContent = "🔒";
    }
  });
  lineEls.forEach((el, index) => {
    const before = worldStations[index];
    const after = worldStations[index + 1];
    el.classList.toggle("done", Boolean(before && after && isStationCompleted(before.id) && (isStationCompleted(after.id) || after.id === (station && station.id))));
  });

  const labels = card.querySelectorAll(".journey-labels span");
  worldStations.forEach((item, index) => {
    const label = labels[index * 2];
    if (label) label.textContent = item.title.split(" - ")[0].replace("בוחן עולם 1", "בוחן").replace("בוחן עולם 2", "בוחן").replace("בוחן מאסטר סופי", "בוחן");
  });
}

function navigateTo(viewId) {
  const view = String(viewId || "").replace("view-", "");
  setView(view || "home");
}

function goToNextMission() {
  const station = getNextMissionStation();
  if (!station) return setView("journey");
  if (!isStationUnlocked(station)) {
    setView("journey");
    showToast("המשימה הבאה עדיין נעולה. אפשר לראות במפה מה צריך להשלים.");
    return;
  }
  setView(station.view || "journey");
}

function updateGuideTip(view = state.activeView) {
  const sign = $("#guideSign");
  if (sign) sign.textContent = guideTips[view] || "Keep going! ⭐";
}

function updateSectionStep(section, stepNumber) {
  if (!section) return;
  const key = section === "text" ? "texts" : section;
  state.sectionSteps[key] = Math.max(Number(state.sectionSteps[key]) || 1, stepNumber);
  updateStepBars();
}

function updateStepBars() {
  $$("[data-steps-for]").forEach((bar) => {
    const current = Number(state.sectionSteps[bar.dataset.stepsFor]) || 1;
    const steps = bar.querySelectorAll(".step");
    steps.forEach((step, index) => {
      const num = index + 1;
      step.classList.toggle("done", num < current);
      step.classList.toggle("active", num === current);
    });
  });
}

function startQuickTry(category = state.activeView) {
  const key = quickTryQuestions[category] ? category : "vocab";
  const banner = document.querySelector(`[data-quick-try="${key}"]`);
  const host = banner || document.querySelector(`#view-${state.activeView} .section-header`);
  if (!host) return;
  const questions = quickTryQuestions[key].slice(0, 3);
  updateSectionStep(key, 2);
  const oldPanel = document.querySelector(".quick-try-panel");
  if (oldPanel) oldPanel.remove();
  const panel = document.createElement("div");
  panel.className = "panel quick-try-panel";
  panel.innerHTML = `
    <p class="eyebrow">Quick Try</p>
    <h3>תרגיל מהיר</h3>
    ${questions.map((item, index) => `
      <div class="question-block soft" data-quick-question="${index}">
        <p class="english">${index + 1}. ${item.q}</p>
        <div class="answer-grid">
          ${item.options.map((option, optionIndex) => `<button class="answer-btn" type="button" data-quick-answer="${optionIndex}">${option}</button>`).join("")}
        </div>
      </div>
    `).join("")}
    <button class="primary-btn" id="finishQuickTry" type="button" disabled>סיים וקבל ציון</button>
  `;
  host.insertAdjacentElement("afterend", panel);
  const answers = new Map();
  panel.querySelectorAll("[data-quick-answer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const block = btn.closest("[data-quick-question]");
      const index = Number(block.dataset.quickQuestion);
      answers.set(index, Number(btn.dataset.quickAnswer));
      block.querySelectorAll("[data-quick-answer]").forEach((item) => item.classList.remove("correct", "wrong"));
      const isCorrect = answers.get(index) === questions[index].correct;
      btn.classList.add(isCorrect ? "correct" : "wrong");
      if (!isCorrect) block.querySelector(`[data-quick-answer="${questions[index].correct}"]`).classList.add("correct");
      $("#finishQuickTry").disabled = answers.size < questions.length;
    });
  });
  $("#finishQuickTry").addEventListener("click", () => {
    const oldLevel = getXpLevel();
    const correct = questions.reduce((sum, item, index) => sum + (answers.get(index) === item.correct ? 1 : 0), 0);
    state.totalAnswers += questions.length;
    state.correctAnswers += correct;
    state.points += 15;
    state.coins += correct;
    state.strengths[key] = (state.strengths[key] || 0) + correct;
    trackFirstDayXp(15);
    trackExerciseType(key);
    updateSectionStep(key, 3);
    checkBadges();
    syncAchievements();
    save();
    panel.innerHTML = `
      <p class="eyebrow">סיכום מהיר</p>
      <h3>ענית נכון על ${correct} מתוך ${questions.length}</h3>
      <p>קיבלת +15 XP על ניסיון קצר. יפה, זה בדיוק הקצב.</p>
    `;
    if (getXpLevel() > oldLevel) showLevelUp(getXpLevel());
    renderHome();
    renderProgress();
  });
}

function renderAll() {
  renderProfile();
  renderHome();
  if (state.dailyActive) renderDailyPractice();
  renderVocab();
  renderGrammar();
  renderListening();
  renderExamOptions();
  renderJourney();
  renderProgress();
  renderNextMission();
  updateJourneyHero();
  updateGuideTip();
  updateStepBars();
}

function attachEvents() {
  $$(".nav-item").forEach((btn) => btn.addEventListener("click", () => setView(btn.dataset.view)));
  $$("[data-jump]").forEach((btn) => btn.addEventListener("click", () => setView(btn.dataset.jump)));
  $$("[data-daily-focus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.dailyFocus = btn.dataset.dailyFocus;
      state.dailyStep = 0;
      save();
      renderHome();
      if (state.dailyActive) renderDailyPractice();
    });
  });
  $("#startDailyPractice").addEventListener("click", () => {
    openDailyPractice();
    showToast(state.dailyStep ? "חזרת לתרגול היומי מהמקום שהיית בו." : "התרגול היומי התחיל: גם מילים וגם דקדוק, לפי ההתקדמות שלך.");
  });
  $("#saveStreakBtn").addEventListener("click", () => buyReward("streak_save"));
  $("#startTimedChallenge").addEventListener("click", () => startChallenge("timed"));
  $("#startAiChallenge").addEventListener("click", () => startChallenge("ai"));

  $("#setupForm").addEventListener("submit", (event) => {
    event.preventDefault();
    state.profile = {
      name: $("#studentName").value.trim(),
      grade: Number($("#studentGrade").value),
      country: $("#studentCountry").value.trim(),
      interests: $("#studentInterests").value.split(",").map((item) => item.trim()).filter(Boolean),
    };
    save();
    $$(".view").forEach((el) => el.classList.remove("active"));
    $("#view-placement").classList.add("active");
    $("#pageTitle").textContent = "מבחן רמה";
    setWaveColor("placement");
  });

  $("#finishPlacement").addEventListener("click", finishPlacement);

  $$("[data-vocab-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.vocabMode = btn.dataset.vocabMode;
      $$("[data-vocab-mode]").forEach((tab) => tab.classList.toggle("active", tab === btn));
      renderVocab();
    });
  });

  $("#grammarTopic").addEventListener("change", (event) => {
    state.grammarTopic = event.target.value;
    if (!state.mixedGrammarTopics.includes(event.target.value)) {
      state.mixedGrammarTopics = [...state.mixedGrammarTopics, event.target.value];
    }
    save();
    renderGrammar();
  });

  $("#toggleMixedGrammar").addEventListener("click", () => {
    state.mixedGrammar = !state.mixedGrammar;
    if (!state.mixedGrammarTopics.length) {
      state.mixedGrammarTopics = [state.grammarTopic];
    }
    save();
    renderGrammar();
  });

  $("#learnAllTenses").addEventListener("click", selectAllGrammarTopics);
  $("#selectAllTenses").addEventListener("click", selectAllGrammarTopics);

  $$("[data-grammar-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.grammarMode = btn.dataset.grammarMode;
      $$("[data-grammar-mode]").forEach((tab) => tab.classList.toggle("active", tab.dataset.grammarMode === state.grammarMode));
      renderGrammar();
    });
  });

  $("#generateText").addEventListener("click", () => renderText(generatedTexts[Math.floor(Math.random() * generatedTexts.length)]));
  $("#generateTextTop").addEventListener("click", () => {
    renderText(generatedTexts[Math.floor(Math.random() * generatedTexts.length)]);
    showToast("נוצר אנסין חדש לפי הרמה.");
  });
  $("#focusCustomText").addEventListener("click", () => {
    $("#customText").focus();
    showToast("הדבק טקסט באנגלית ולחץ על עבוד על הטקסט שלי.");
  });
  $("#useCustomText").addEventListener("click", () => {
    const body = $("#customText").value.trim();
    if (!body) return showToast("הדבק טקסט באנגלית כדי לעבוד עליו.");
    renderText({ title: "Your Custom Text", body });
  });

  $("#focusHomework").addEventListener("click", () => $("#homeworkInput").focus());
  $("#runHomeworkHelp").addEventListener("click", () => $("#helpHomework").click());
  $("#helpHomework").addEventListener("click", () => {
    const input = $("#homeworkInput").value.trim();
    if (!input) return showToast("כתוב קודם שאלה או משפט.");
    state.homeworkSessions += 1;
    trackExerciseType("homework");
    updateSectionStep("homework", 3);
    if (state.points >= 500) completeStation(13);
    checkBadges();
    save();
    $("#homeworkAnswer").innerHTML = `
      <h3>רמז והסבר קצר</h3>
      <p>בדוק קודם את הנושא: פועל, זמן, או סדר מילים. אם יש נושא יחיד כמו he/she/it ב-Present Simple, בדרך כלל מוסיפים s לפועל.</p>
      <p class="english">Example: She plays, He goes, It works.</p>
      <button class="secondary-btn" id="showHomeworkAnswer">הראה תשובה אפשרית</button>
    `;
    $("#showHomeworkAnswer").addEventListener("click", () => showToast("בגרסה הבאה נחבר AI אמיתי שינתח את המשפט שלך בדיוק."));
  });

  $$("[data-exam-category]").forEach((btn) => btn.addEventListener("click", () => setExamCategory(btn.dataset.examCategory)));
  $("#openExamWords").addEventListener("click", () => setView("exam"));

  $("#playListeningClip").addEventListener("click", playListeningClip);
  $("#repeatListeningClip").addEventListener("click", playListeningClip);
  $("#newListeningClip").addEventListener("click", nextListeningClip);
  $("#learningGuide").addEventListener("click", () => $("#learningGuide").classList.toggle("sign-hidden"));
  $$("[data-quick-try]").forEach((banner) => {
    banner.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      startQuickTry(banner.dataset.quickTry);
    });
  });

}

function init() {
  load();
  normalizeGameState();
  initWaveBackground();
  renderGrades();
  renderPlacement();
  attachEvents();
  renderText(generatedTexts[0]);
  state.activeView = "home";
  if (state.profile && state.profile.level) setView("home");
  else if (state.profile) {
    $$(".view").forEach((el) => el.classList.remove("active"));
    $("#view-placement").classList.add("active");
    $("#pageTitle").textContent = "מבחן רמה";
    setWaveColor("placement");
  } else setView("home");
}

window.startQuickTry = startQuickTry;
window.goToNextMission = goToNextMission;
window.navigateTo = navigateTo;

init();
