// State Management
const state = {
    currentTopic: null,
    score: 0,
    usedQuestions: [], // Indices of questions already asked in this session
    currentQuestion: null,
    isGameOver: false
};

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    topics: document.getElementById('topic-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

const buttons = {
    start: document.getElementById('start-btn'),
    retry: document.getElementById('retry-btn'),
    home: document.getElementById('home-btn'),
    changeTopic: document.getElementById('change-topic-btn')
};

const ui = {
    topicsGrid: document.getElementById('topics-grid'),
    topicDisplay: document.getElementById('current-topic-display'),
    scoreDisplay: document.getElementById('current-score'),
    questionText: document.getElementById('question-text'),
    optionsGrid: document.getElementById('options-grid'),
    finalScore: document.getElementById('final-score'),
    resultTitle: document.getElementById('result-title')
};

// Topics Configuration
const topics = [
    { id: 'history', name: 'History', icon: '📜' },
    { id: 'geography', name: 'Geography', icon: '🌍' },
    { id: 'science', name: 'Science', icon: '🔬' },
    { id: 'technology', name: 'Technology', icon: '💻' },
    { id: 'numbers', name: 'Numbers', icon: '🔢' },
    { id: 'datascience', name: 'Data Science', icon: '📊' },
    { id: 'biology', name: 'Biology', icon: '🧬' },
    { id: 'politics', name: 'Politics', icon: '🏛️' },
    { id: 'computers', name: 'Computers', icon: '🖥️' },
    { id: 'sports', name: 'Sports', icon: '⚽' },
    { id: 'music', name: 'Music', icon: '🎵' },
    { id: 'socialmedia', name: 'Social Media', icon: '📱' }
];

// Initialization
function init() {
    renderTopics();
    setupEventListeners();
}

function setupEventListeners() {
    buttons.start.addEventListener('click', () => switchScreen('topics'));
    buttons.retry.addEventListener('click', restartGame);
    buttons.home.addEventListener('click', goHome);
    buttons.changeTopic.addEventListener('click', () => switchScreen('topics'));
}

function renderTopics() {
    ui.topicsGrid.innerHTML = '';
    topics.forEach(topic => {
        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.id = topic.id; // Store ID for easy access
        card.innerHTML = `
            <span class="topic-icon">${topic.icon}</span>
            <div class="topic-name">${topic.name}</div>
        `;

        // Click behavior: if active, start game. If not, scroll to it.
        card.addEventListener('click', (e) => {
            if (card.classList.contains('active')) {
                startGame(topic.id);
            } else {
                card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
        });

        ui.topicsGrid.appendChild(card);
    });

    // Initialize carousel behavior
    setupCarousel();
}

function setupCarousel() {
    const grid = ui.topicsGrid;

    // Function to update active state based on scroll position
    const updateActiveItem = () => {
        const center = grid.scrollLeft + (grid.offsetWidth / 2);
        const cards = document.querySelectorAll('.topic-card');

        let closestCard = null;
        let minDistance = Infinity;

        cards.forEach(card => {
            const cardCenter = card.offsetLeft + (card.offsetWidth / 2);
            const distance = Math.abs(center - cardCenter);

            if (distance < minDistance) {
                minDistance = distance;
                closestCard = card;
            }
        });

        cards.forEach(card => card.classList.remove('active'));
        if (closestCard) {
            closestCard.classList.add('active');
        }
    };

    // Listen for scroll
    grid.addEventListener('scroll', () => {
        window.requestAnimationFrame(updateActiveItem);
    });

    // Initial update
    setTimeout(updateActiveItem, 100);
}

// Navigation
function switchScreen(screenName) {
    // Hide all screens
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden'); // Ensure display:none is applied after transition if needed, but for simplicity we toggle active
        // For smooth transition we might want to wait, but for now instant switch logic with CSS fade
        setTimeout(() => {
            if (!screen.classList.contains('active')) screen.style.display = 'none';
        }, 300);
    });

    // Show target screen
    const target = screens[screenName];
    target.style.display = 'flex';
    // Small delay to allow display:flex to apply before opacity transition
    setTimeout(() => {
        target.classList.remove('hidden');
        target.classList.add('active');
    }, 10);
}

// Game Logic
function startGame(topicId) {
    state.currentTopic = topicId;
    state.score = 0;
    state.usedQuestions = [];
    state.isGameOver = false;

    // Update UI
    const topicName = topics.find(t => t.id === topicId).name;
    ui.topicDisplay.textContent = topicName;
    ui.scoreDisplay.textContent = 0;

    switchScreen('quiz');
    loadNextQuestion();
}

function loadNextQuestion() {
    const topicQuestions = questionsData[state.currentTopic];

    // Check if we ran out of questions (optional win condition, though user asked for "always new")
    // For "always new", we try to pick one not in usedQuestions.
    // If all used, we can reset usedQuestions or show a "You beat the topic!" screen.
    // Let's reset if full to keep it infinite-ish, or just end. 
    // User said "wrong answer tells you your score", implying survival mode.

    const availableIndices = topicQuestions.map((_, i) => i).filter(i => !state.usedQuestions.includes(i));

    if (availableIndices.length === 0) {
        // Win condition - answered all available questions for this topic
        endGame(true);
        return;
    }

    const randomIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    state.usedQuestions.push(randomIndex);
    state.currentQuestion = topicQuestions[randomIndex];

    renderQuestion(state.currentQuestion);
}

function renderQuestion(question) {
    ui.questionText.textContent = question.q;
    ui.optionsGrid.innerHTML = '';

    question.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.addEventListener('click', () => handleAnswer(index, btn));
        ui.optionsGrid.appendChild(btn);
    });
}

function handleAnswer(selectedIndex, btnElement) {
    if (state.isGameOver) return; // Prevent multiple clicks

    const correctIndex = state.currentQuestion.answer;
    const isCorrect = selectedIndex === correctIndex;

    // Disable all buttons
    const allOptions = ui.optionsGrid.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        btnElement.classList.add('correct');
        state.score++;
        ui.scoreDisplay.textContent = state.score;

        // Wait then next question
        setTimeout(() => {
            loadNextQuestion();
        }, 1000);
    } else {
        btnElement.classList.add('wrong');
        // Highlight correct answer
        allOptions[correctIndex].classList.add('correct');
        state.isGameOver = true;

        // Wait then game over
        setTimeout(() => {
            endGame(false);
        }, 1500);
    }
}

function endGame(isWin) {
    ui.finalScore.textContent = state.score;
    ui.resultTitle.textContent = isWin ? "Topic Mastered!" : "Game Over";
    switchScreen('result');
}

function restartGame() {
    startGame(state.currentTopic);
}

function goHome() {
    switchScreen('start');
}

// Start App
init();
