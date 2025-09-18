// Application State
const appState = {
    currentUser: null,
    currentLevel: 1,
    currentLesson: 0,
    userProgress: {
        xp: 0,
        streak: 0,
        achievements: [],
        completedLevels: [],
        completedLessons: []
    },
    isLoggedIn: false
};

// Estonian Learning Data with Native Audio
const learningData = {
    levels: [
        {
            id: 1,
            title: "Letters & Sounds",
            description: "Learn the Estonian alphabet with native pronunciation",
            icon: "🔤",
            color: "bg-blue-500",
            challenges: [
                {
                    type: "letter-match",
                    title: "Match Letters to Sounds",
                    description: "Connect Estonian letters with their pronunciation"
                },
                {
                    type: "word-build",
                    title: "Build Your First Words",
                    description: "Construct simple Estonian words from letters"
                }
            ],
            lessons: [
                {
                    type: "alphabet",
                    title: "Estonian Alphabet - Official Letters",
                    content: [
                        {estonian: "A", pronunciation: "ah", example: "auto (car)", audio: "a.mp3"},
                        {estonian: "B", pronunciation: "bee", example: "banaan (banana)", audio: "b.mp3"},
                        {estonian: "D", pronunciation: "dee", example: "daam (lady)", audio: "d.mp3"},
                        {estonian: "E", pronunciation: "eh", example: "ema (mother)", audio: "e.mp3"},
                        {estonian: "G", pronunciation: "gee", example: "grill (grill)", audio: "g.mp3"},
                        {estonian: "H", pronunciation: "hah", example: "hea (good)", audio: "h.mp3"},
                        {estonian: "I", pronunciation: "ee", example: "isa (father)", audio: "i.mp3"},
                        {estonian: "J", pronunciation: "yot", example: "jah (yes)", audio: "j.mp3"},
                        {estonian: "K", pronunciation: "kah", example: "kodu (home)", audio: "k.mp3"},
                        {estonian: "L", pronunciation: "ell", example: "laps (child)", audio: "l.mp3"},
                        {estonian: "M", pronunciation: "emm", example: "maja (house)", audio: "m.mp3"},
                        {estonian: "N", pronunciation: "enn", example: "naine (woman)", audio: "n.mp3"},
                        {estonian: "O", pronunciation: "oh", example: "oma (own)", audio: "o.mp3"},
                        {estonian: "P", pronunciation: "pee", example: "pere (family)", audio: "p.mp3"},
                        {estonian: "R", pronunciation: "err", example: "riis (rice)", audio: "r.mp3"},
                        {estonian: "S", pronunciation: "ess", example: "sool (salt)", audio: "s.mp3"},
                        {estonian: "T", pronunciation: "tee", example: "tere (hello)", audio: "t.mp3"},
                        {estonian: "U", pronunciation: "uu", example: "uus (new)", audio: "u.mp3"},
                        {estonian: "V", pronunciation: "vee", example: "vesi (water)", audio: "v.mp3"},
                        {estonian: "Õ", pronunciation: "õ", example: "õun (apple)", audio: "õ.mp3"},
                        {estonian: "Ä", pronunciation: "ä", example: "äri (business)", audio: "ä.mp3"},
                        {estonian: "Ö", pronunciation: "ö", example: "öö (night)", audio: "ö.mp3"},
                        {estonian: "Ü", pronunciation: "ü", example: "üks (one)", audio: "ü.mp3"}
                    ]
                },
                {
                    type: "alphabet",
                    title: "Foreign Letters in Estonian",
                    content: [
                        {estonian: "F", pronunciation: "eff", example: "foto (photo)", audio: "f.mp3"},
                        {estonian: "Š", pronunciation: "shh", example: "šokolaad (chocolate)", audio: "š.mp3"},
                        {estonian: "Z", pronunciation: "tsett", example: "zoo (zoo)", audio: "z.mp3"},
                        {estonian: "Ž", pronunciation: "zhee", example: "žanr (genre)", audio: "ž.mp3"}
                    ]
                },
                {
                    type: "words",
                    title: "First Words",
                    content: [
                        {estonian: "tere", english: "hello", audio: "tere.mp3"},
                        {estonian: "aitäh", english: "thank you", audio: "aitäh.mp3"},
                        {estonian: "jah", english: "yes", audio: "jah.mp3"},
                        {estonian: "ei", english: "no", audio: "ei.mp3"}
                    ]
                }
            ]
        },
        {
            id: 2,
            title: "Everyday Words",
            description: "Essential vocabulary for daily life",
            icon: "🏠",
            color: "bg-green-500",
            challenges: [
                {
                    type: "word-match",
                    title: "Home & Family Quiz",
                    description: "Match Estonian words with their meanings"
                },
                {
                    type: "listening",
                    title: "Listen & Choose",
                    description: "Identify words by their pronunciation"
                },
                {
                    type: "fill-blank",
                    title: "Complete the Sentence",
                    description: "Fill in missing words about home and family"
                }
            ],
            lessons: [
                {
                    type: "words",
                    title: "Home & Family",
                    content: [
                        {estonian: "maja", english: "house", audio: "maja.mp3"},
                        {estonian: "pere", english: "family", audio: "pere.mp3"},
                        {estonian: "ema", english: "mother", audio: "ema.mp3"},
                        {estonian: "isa", english: "father", audio: "isa.mp3"},
                        {estonian: "laps", english: "child", audio: "laps.mp3"}
                    ]
                },
                {
                    type: "words",
                    title: "Food & Drink",
                    content: [
                        {estonian: "õun", english: "apple", audio: "õun.mp3"},
                        {estonian: "vesi", english: "water", audio: "vesi.mp3"},
                        {estonian: "leib", english: "bread", audio: "leib.mp3"},
                        {estonian: "piim", english: "milk", audio: "piim.mp3"},
                        {estonian: "kohv", english: "coffee", audio: "kohv.mp3"}
                    ]
                }
            ]
        },
        {
            id: 3,
            title: "Daily Sentences",
            description: "Common phrases and expressions",
            icon: "💬",
            color: "bg-purple-500",
            challenges: [
                {
                    type: "sentence-order",
                    title: "Sentence Builder",
                    description: "Arrange words to form correct Estonian sentences"
                },
                {
                    type: "conversation",
                    title: "Quick Responses",
                    description: "Choose the right response in conversations"
                },
                {
                    type: "pronunciation",
                    title: "Pronunciation Practice",
                    description: "Practice saying common phrases correctly"
                }
            ],
            lessons: [
                {
                    type: "sentences",
                    title: "Greetings & Politeness",
                    content: [
                        {estonian: "Kuidas sul läheb?", english: "How are you?", audio: "kuidas_sul_läheb.mp3"},
                        {estonian: "Mul on hea.", english: "I'm good.", audio: "mul_on_hea.mp3"},
                        {estonian: "Vabandage.", english: "Excuse me.", audio: "vabandage.mp3"},
                        {estonian: "Palun.", english: "Please.", audio: "palun.mp3"}
                    ]
                }
            ]
        },
        {
            id: 4,
            title: "Mini Dialogues",
            description: "Practice conversations",
            icon: "🗣️",
            color: "bg-orange-500",
            challenges: [
                {
                    type: "dialogue-complete",
                    title: "Complete the Dialogue",
                    description: "Fill in missing parts of conversations"
                },
                {
                    type: "role-play",
                    title: "Role Play",
                    description: "Practice both sides of a conversation"
                },
                {
                    type: "context-match",
                    title: "Context Matching",
                    description: "Match responses to appropriate situations"
                }
            ],
            lessons: [
                {
                    type: "dialogue",
                    title: "Meeting Someone",
                    content: [
                        {speaker: "A", estonian: "Tere! Mina olen Mari.", english: "Hello! I am Mari.", audio: "tere_mina_olen_mari.mp3"},
                        {speaker: "B", estonian: "Tere! Mina olen Jaan.", english: "Hello! I am Jaan.", audio: "tere_mina_olen_jaan.mp3"},
                        {speaker: "A", estonian: "Meeldiv tutvuda!", english: "Nice to meet you!", audio: "meeldiv_tutvuda.mp3"}
                    ]
                }
            ]
        },
        {
            id: 5,
            title: "Supermarket & Shopping",
            description: "Essential vocabulary for shopping and groceries",
            icon: "🛒",
            color: "bg-red-500",
            challenges: [
                {
                    type: "shopping-game",
                    title: "Shopping List Challenge",
                    description: "Complete your shopping list in Estonian"
                },
                {
                    type: "speed-round",
                    title: "Speed Translation",
                    description: "Quick-fire translation challenges"
                },
                {
                    type: "memory-game",
                    title: "Memory Match",
                    description: "Match pairs of Estonian and English words"
                }
            ],
            lessons: [
                {
                    type: "words",
                    title: "Grocery Essentials",
                    content: [
                        {estonian: "pood", english: "shop", audio: "pood.mp3"},
                        {estonian: "kott", english: "bag", audio: "kott.mp3"},
                        {estonian: "ostukorv", english: "shopping basket", audio: "ostukorv.mp3"},
                        {estonian: "kassas", english: "at checkout", audio: "kassas.mp3"}
                    ]
                },
                {
                    type: "words",
                    title: "Fresh Foods",
                    content: [
                        {estonian: "õun", english: "apple", audio: "õun.mp3"},
                        {estonian: "banaan", english: "banana", audio: "banaan.mp3"},
                        {estonian: "kartul", english: "potato", audio: "kartul.mp3"},
                        {estonian: "porgand", english: "carrot", audio: "porgand.mp3"},
                        {estonian: "sibul", english: "onion", audio: "sibul.mp3"}
                    ]
                },
                {
                    type: "words",
                    title: "Pantry Items",
                    content: [
                        {estonian: "jahu", english: "flour", audio: "jahu.mp3"},
                        {estonian: "suhkur", english: "sugar", audio: "suhkur.mp3"},
                        {estonian: "sool", english: "salt", audio: "sool.mp3"},
                        {estonian: "riis", english: "rice", audio: "riis.mp3"},
                        {estonian: "pasta", english: "pasta", audio: "pasta.mp3"},
                        {estonian: "õli", english: "oil", audio: "õli.mp3"}
                    ]
                }
            ]
        },
        {
            id: 6,
            title: "Family & Home",
            description: "Learn about family members and home vocabulary",
            icon: "🏠",
            color: "bg-purple-500",
            challenges: [
                {
                    type: "family-tree",
                    title: "Family Tree Challenge",
                    description: "Build a family tree with Estonian words"
                },
                {
                    type: "room-match",
                    title: "Home Tour",
                    description: "Match items to the correct rooms"
                },
                {
                    type: "memory-game",
                    title: "Family Memory",
                    description: "Match family members and household items"
                }
            ],
            lessons: [
                {
                    type: "words",
                    title: "Family Members",
                    content: [
                        {estonian: "pere", english: "family", audio: "pere.mp3"},
                        {estonian: "ema", english: "mother", audio: "ema.mp3"},
                        {estonian: "isa", english: "father", audio: "isa.mp3"},
                        {estonian: "õde", english: "sister", audio: "õde.mp3"},
                        {estonian: "vend", english: "brother", audio: "vend.mp3"},
                        {estonian: "vanaema", english: "grandmother", audio: "vanaema.mp3"}
                    ]
                },
                {
                    type: "words",
                    title: "Home & Rooms",
                    content: [
                        {estonian: "kodu", english: "home", audio: "kodu.mp3"},
                        {estonian: "tuba", english: "room", audio: "tuba.mp3"},
                        {estonian: "köök", english: "kitchen", audio: "köök.mp3"},
                        {estonian: "magamistuba", english: "bedroom", audio: "magamistuba.mp3"},
                        {estonian: "vannituba", english: "bathroom", audio: "vannituba.mp3"}
                    ]
                },
                {
                    type: "words",
                    title: "Household Items",
                    content: [
                        {estonian: "tool", english: "chair", audio: "tool.mp3"},
                        {estonian: "laud", english: "table", audio: "laud.mp3"},
                        {estonian: "voodi", english: "bed", audio: "voodi.mp3"},
                        {estonian: "televiisor", english: "TV", audio: "televiisor.mp3"},
                        {estonian: "külmkapp", english: "refrigerator", audio: "külmkapp.mp3"}
                    ]
                }
            ]
        },
        {
            id: 7,
            title: "Numbers & Time",
            description: "Master Estonian numbers and time expressions",
            icon: "📚",
            color: "bg-indigo-500",
            challenges: [
                {
                    type: "number-game",
                    title: "Number Challenge",
                    description: "Practice Estonian numbers with fun games"
                },
                {
                    type: "time-challenge",
                    title: "What Time Is It?",
                    description: "Learn to tell time in Estonian"
                },
                {
                    type: "memory-game",
                    title: "Number Memory",
                    description: "Match numbers with their Estonian names"
                }
            ],
            lessons: [
                {
                    type: "words",
                    title: "Numbers 1-10",
                    content: [
                        {estonian: "üks", english: "one", audio: "üks.mp3"},
                        {estonian: "kaks", english: "two", audio: "kaks.mp3"},
                        {estonian: "kolm", english: "three", audio: "kolm.mp3"},
                        {estonian: "neli", english: "four", audio: "neli.mp3"},
                        {estonian: "viis", english: "five", audio: "viis.mp3"},
                        {estonian: "kuus", english: "six", audio: "kuus.mp3"},
                        {estonian: "seitse", english: "seven", audio: "seitse.mp3"},
                        {estonian: "kaheksa", english: "eight", audio: "kaheksa.mp3"},
                        {estonian: "üheksa", english: "nine", audio: "üheksa.mp3"},
                        {estonian: "kümme", english: "ten", audio: "kümme.mp3"}
                    ]
                }
            ]
        }
    ]
};

// Initialize App
function initApp() {
    loadUserData();
    if (appState.isLoggedIn) {
        showPage('dashboard');
        updateDashboard();
    } else {
        showPage('landing');
    }
}

// Page Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Authentication Functions
function handleSignup(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const userData = {
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
        joinDate: new Date().toISOString(),
        progress: {
            xp: 0,
            streak: 0,
            achievements: [],
            completedLevels: [],
            completedLessons: []
        }
    };
    
    // Save user data (in real app, this would be sent to server)
    localStorage.setItem('keeloUser', JSON.stringify(userData));
    appState.currentUser = userData;
    appState.isLoggedIn = true;
    appState.userProgress = userData.progress;
    
    showAchievement("Welcome to Keelo! 🎉", "Account created successfully");
    showPage('dashboard');
    updateDashboard();
}

function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = formData.get('email');
    
    // In real app, this would authenticate with server
    const savedUser = localStorage.getItem('keeloUser');
    if (savedUser) {
        appState.currentUser = JSON.parse(savedUser);
        appState.isLoggedIn = true;
        appState.userProgress = appState.currentUser.progress;
        
        showPage('dashboard');
        updateDashboard();
    } else {
        alert('User not found. Please sign up first.');
    }
}

function handleForgotPassword(event) {
    event.preventDefault();
    showAchievement("Reset link sent! 📧", "Check your email for instructions");
    setTimeout(() => showPage('login'), 2000);
}

function logout() {
    appState.currentUser = null;
    appState.isLoggedIn = false;
    appState.userProgress = {
        xp: 0,
        streak: 0,
        achievements: [],
        completedLevels: [],
        completedLessons: []
    };
    showPage('landing');
}

// Dashboard Functions
function updateDashboard() {
    if (!appState.currentUser) return;
    
    document.getElementById('user-name').textContent = appState.currentUser.name;
    document.getElementById('user-xp').textContent = appState.userProgress.xp;
    document.getElementById('current-level').textContent = appState.currentLevel;
    document.getElementById('daily-streak').textContent = appState.userProgress.streak;
    document.getElementById('total-xp').textContent = appState.userProgress.xp;
    document.getElementById('achievements-count').textContent = appState.userProgress.achievements.length;
    
    // Update progress bar
    const totalLevels = learningData.levels.length;
    const completedLevels = appState.userProgress.completedLevels.length;
    const progressPercent = Math.round((completedLevels / totalLevels) * 100);
    
    document.getElementById('progress-bar').style.width = progressPercent + '%';
    document.getElementById('progress-percentage').textContent = progressPercent + '%';
    
    // Update next lesson
    const nextLevel = learningData.levels.find(level => !appState.userProgress.completedLevels.includes(level.id));
    if (nextLevel) {
        document.getElementById('next-lesson').textContent = `Level ${nextLevel.id} - ${nextLevel.title}`;
    }
    
    updateAchievementsList();
    updateLevelsGrid();
}

function updateLevelsGrid() {
    const levelsGrid = document.getElementById('levels-grid');
    if (!levelsGrid) return;
    
    levelsGrid.innerHTML = learningData.levels.map(level => {
        const isCompleted = appState.userProgress.completedLevels.includes(level.id);
        const isUnlocked = level.id === 1 || appState.userProgress.completedLevels.includes(level.id - 1);
        const isCurrent = level.id === appState.currentLevel;
        
        return `
            <div class="level-card ${isCompleted ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''} 
                        bg-white rounded-xl p-6 shadow-sm border border-gray-200 card-hover cursor-pointer"
                 onclick="${isUnlocked ? `selectLevel(${level.id})` : ''}">
                
                <div class="flex items-center justify-between mb-4">
                    <div class="w-12 h-12 ${level.color} rounded-full flex items-center justify-center text-white text-xl">
                        ${level.icon}
                    </div>
                    <div class="text-right">
                        ${isCompleted ? '<div class="text-green-500 text-2xl">✅</div>' : 
                          !isUnlocked ? '<div class="text-gray-400 text-2xl">🔒</div>' :
                          isCurrent ? '<div class="text-blue-500 text-2xl">▶️</div>' : ''}
                    </div>
                </div>
                
                <h3 class="text-lg font-bold text-gray-900 mb-2">
                    Level ${level.id}: ${level.title}
                </h3>
                <p class="text-sm text-gray-600 mb-4">${level.description}</p>
                
                <div class="space-y-2">
                    <div class="flex items-center justify-between text-xs text-gray-500">
                        <span>Lessons: ${level.lessons.length}</span>
                        <span>Challenges: ${level.challenges.length}</span>
                    </div>
                    
                    ${isUnlocked ? `
                        <div class="flex space-x-2">
                            <button onclick="event.stopPropagation(); startLevel(${level.id})" 
                                    class="flex-1 ${level.color} text-white px-3 py-2 rounded-lg text-xs font-medium hover:opacity-90">
                                ${isCompleted ? 'Review' : isCurrent ? 'Continue' : 'Start'}
                            </button>
                            <button onclick="event.stopPropagation(); showChallenges(${level.id})" 
                                    class="flex-1 bg-gray-500 text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-gray-600">
                                Challenges
                            </button>
                        </div>
                    ` : `
                        <div class="text-center text-xs text-gray-400 py-2">
                            Complete Level ${level.id - 1} to unlock
                        </div>
                    `}
                </div>
            </div>
        `;
    }).join('');
}

function updateAchievementsList() {
    const achievementsList = document.getElementById('achievements-list');
    if (appState.userProgress.achievements.length === 0) {
        achievementsList.innerHTML = `
            <div class="text-gray-500 text-center py-8">
                Start learning to unlock achievements! 🏆
            </div>
        `;
    } else {
        achievementsList.innerHTML = appState.userProgress.achievements.map(achievement => `
            <div class="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                <div class="text-2xl">${achievement.icon}</div>
                <div>
                    <div class="font-medium text-gray-900">${achievement.title}</div>
                    <div class="text-sm text-gray-600">${achievement.description}</div>
                </div>
                <div class="ml-auto text-xs text-gray-500">${achievement.date}</div>
            </div>
        `).join('');
    }
}

function continueLearning() {
    const nextLevel = learningData.levels.find(level => !appState.userProgress.completedLevels.includes(level.id));
    if (nextLevel) {
        appState.currentLevel = nextLevel.id;
        appState.currentLesson = 0;
        startLearning();
    }
}

function selectLevel(levelId) {
    appState.currentLevel = levelId;
    appState.currentLesson = 0;
    startLearning();
}

function startLevel(levelId) {
    appState.currentLevel = levelId;
    appState.currentLesson = 0;
    startLearning();
}

function showChallenges(levelId) {
    const level = learningData.levels.find(l => l.id === levelId);
    if (!level) return;
    
    showPage('learning');
    loadChallengeMenu(level);
}

function loadChallengeMenu(level) {
    document.getElementById('lesson-title').textContent = `Level ${level.id} - Challenges`;
    document.getElementById('lesson-progress').textContent = `${level.challenges.length} Challenges`;
    document.getElementById('learning-xp').textContent = appState.userProgress.xp;
    document.getElementById('lesson-progress-bar').style.width = '100%';
    
    const contentContainer = document.getElementById('learning-content');
    contentContainer.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <div class="flex items-center justify-between mb-6">
                <div>
                    <h2 class="text-2xl font-bold text-gray-900">${level.title} Challenges</h2>
                    <p class="text-gray-600">Test your knowledge with these interactive challenges</p>
                </div>
                <div class="w-16 h-16 ${level.color} rounded-full flex items-center justify-center text-white text-2xl">
                    ${level.icon}
                </div>
            </div>
            
            <div class="grid gap-6 mb-8">
                ${level.challenges.map((challenge, index) => `
                    <div class="challenge-card bg-gray-50 rounded-lg p-6 cursor-pointer hover:bg-gray-100 transition-colors"
                         onclick="startSpecificChallenge(${level.id}, ${index})">
                        <div class="flex items-center justify-between">
                            <div class="flex-1">
                                <h3 class="text-lg font-semibold text-gray-900 mb-2">${challenge.title}</h3>
                                <p class="text-gray-600 text-sm">${challenge.description}</p>
                            </div>
                            <div class="ml-4">
                                <div class="w-12 h-12 ${level.color} rounded-full flex items-center justify-center text-white">
                                    ${getChallengeIcon(challenge.type)}
                                </div>
                            </div>
                        </div>
                        <div class="mt-4 flex items-center justify-between">
                            <div class="text-xs text-gray-500">
                                Type: ${challenge.type.replace('-', ' ').toUpperCase()}
                            </div>
                            <div class="text-xs font-medium text-blue-600">
                                +50 XP
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="text-center">
                <button onclick="startLevel(${level.id})" class="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 mr-4">
                    Back to Lessons
                </button>
                <button onclick="startRandomChallenge(${level.id})" class="${level.color} text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90">
                    Random Challenge
                </button>
            </div>
        </div>
    `;
}

function getChallengeIcon(type) {
    const icons = {
        'letter-match': '🔤',
        'word-build': '🔨',
        'word-match': '🎯',
        'listening': '👂',
        'fill-blank': '📝',
        'sentence-order': '🔄',
        'conversation': '��',
        'pronunciation': '🗣️',
        'dialogue-complete': '✏️',
        'role-play': '🎭',
        'context-match': '🎪',
        'number-game': '🔢',
        'speed-round': '⚡',
        'memory-game': '🧠',
        'shopping-game': '🛒',
        'family-tree': '👨‍👩‍👧‍👦',
        'room-match': '🏠',
        'time-challenge': '⏰'
    };
    return icons[type] || '🎮';
}

function startSpecificChallenge(levelId, challengeIndex) {
    const level = learningData.levels.find(l => l.id === levelId);
    const challenge = level.challenges[challengeIndex];
    
    loadSpecificChallenge(level, challenge);
}

function startRandomChallenge(levelId) {
    const level = learningData.levels.find(l => l.id === levelId);
    const randomChallenge = level.challenges[Math.floor(Math.random() * level.challenges.length)];
    
    loadSpecificChallenge(level, randomChallenge);
}

// Learning Functions
function startLearning() {
    showPage('learning');
    loadLesson();
}

function loadLesson() {
    const level = learningData.levels.find(l => l.id === appState.currentLevel);
    if (!level) return;
    
    const lesson = level.lessons[appState.currentLesson];
    if (!lesson) return;
    
    // Update lesson info
    document.getElementById('lesson-title').textContent = `Level ${level.id} - ${lesson.title}`;
    document.getElementById('lesson-progress').textContent = `${appState.currentLesson + 1}/${level.lessons.length}`;
    document.getElementById('learning-xp').textContent = appState.userProgress.xp;
    
    // Update progress bar
    const progressPercent = ((appState.currentLesson + 1) / level.lessons.length) * 100;
    document.getElementById('lesson-progress-bar').style.width = progressPercent + '%';
    
    // Load lesson content
    const contentContainer = document.getElementById('learning-content');
    
    switch(lesson.type) {
        case 'alphabet':
            loadAlphabetLesson(lesson, contentContainer);
            break;
        case 'words':
            loadWordsLesson(lesson, contentContainer);
            break;
        case 'sentences':
            loadSentencesLesson(lesson, contentContainer);
            break;
        case 'dialogue':
            loadDialogueLesson(lesson, contentContainer);
            break;
    }
}

function loadAlphabetLesson(lesson, container) {
    container.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">${lesson.title}</h2>
            <p class="text-gray-600 mb-8">Click on each letter to hear the native Estonian pronunciation</p>
            
            <div class="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                ${lesson.content.map(item => `
                    <div class="word-card bg-gray-50 rounded-lg p-6 text-center" onclick="playEstonianAudio('${item.estonian}')">
                        <div class="text-4xl font-bold text-blue-600 mb-3">${item.estonian}</div>
                        <div class="text-sm text-gray-600 mb-2">[${item.pronunciation}]</div>
                        <div class="text-xs text-gray-500">${item.example}</div>
                        <button class="audio-btn mt-3 w-10 h-10 keelo-accent text-white rounded-full flex items-center justify-center mx-auto">
                            🔊
                        </button>
                    </div>
                `).join('')}
            </div>
            
            <div class="text-center">
                <button onclick="completeLesson()" class="keelo-accent text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90">
                    Complete Lesson
                </button>
            </div>
        </div>
    `;
}

function loadWordsLesson(lesson, container) {
    container.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">${lesson.title}</h2>
            <p class="text-gray-600 mb-8">Learn these essential Estonian words with native pronunciation</p>
            
            <div class="space-y-4 mb-8">
                ${lesson.content.map(item => `
                    <div class="word-card bg-gray-50 rounded-lg p-6 flex items-center justify-between" onclick="playEstonianAudio('${item.estonian}')">
                        <div class="flex-1">
                            <div class="text-2xl font-bold text-blue-600 mb-1">${item.estonian}</div>
                            <div class="text-lg text-gray-700">${item.english}</div>
                        </div>
                        <button class="audio-btn w-12 h-12 keelo-accent text-white rounded-full flex items-center justify-center">
                            🔊
                        </button>
                    </div>
                `).join('')}
            </div>
            
            <div class="text-center">
                <button onclick="startChallenge()" class="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 mr-4">
                    Practice Words
                </button>
                <button onclick="completeLesson()" class="keelo-accent text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90">
                    Complete Lesson
                </button>
            </div>
        </div>
    `;
}

function loadSentencesLesson(lesson, container) {
    container.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">${lesson.title}</h2>
            <p class="text-gray-600 mb-8">Practice common Estonian phrases and sentences</p>
            
            <div class="space-y-6 mb-8">
                ${lesson.content.map(item => `
                    <div class="word-card bg-gray-50 rounded-lg p-6" onclick="playEstonianAudio('${item.estonian}')">
                        <div class="flex items-start justify-between mb-4">
                            <div class="flex-1">
                                <div class="text-xl font-bold text-blue-600 mb-2">${item.estonian}</div>
                                <div class="text-lg text-gray-700">${item.english}</div>
                            </div>
                            <button class="audio-btn w-12 h-12 keelo-accent text-white rounded-full flex items-center justify-center">
                                🔊
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="text-center">
                <button onclick="completeLesson()" class="keelo-accent text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90">
                    Complete Lesson
                </button>
            </div>
        </div>
    `;
}

function loadDialogueLesson(lesson, container) {
    container.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">${lesson.title}</h2>
            <p class="text-gray-600 mb-8">Listen to this conversation and practice the dialogue</p>
            
            <div class="bg-gray-50 rounded-lg p-6 mb-8">
                <div class="space-y-6">
                    ${lesson.content.map((item, index) => `
                        <div class="flex ${item.speaker === 'A' ? 'justify-end' : 'justify-start'}">
                            <div class="max-w-sm">
                                <div class="flex items-center mb-2 ${item.speaker === 'A' ? 'justify-end' : 'justify-start'}">
                                    <div class="w-8 h-8 rounded-full ${item.speaker === 'A' ? 'bg-blue-500' : 'bg-gray-400'} flex items-center justify-center text-white text-sm font-bold">
                                        ${item.speaker}
                                    </div>
                                    <span class="ml-2 text-sm font-medium text-gray-700">
                                        ${item.speaker === 'A' ? 'You' : 'Other Person'}
                                    </span>
                                </div>
                                <div class="p-4 rounded-lg ${item.speaker === 'A' ? 'bg-blue-500 text-white' : 'bg-white border border-gray-200'} cursor-pointer hover:shadow-md transition-shadow"
                                     onclick="playEstonianAudio('${item.estonian}')">
                                    <div class="font-semibold text-lg mb-2">${item.estonian}</div>
                                    <div class="text-sm ${item.speaker === 'A' ? 'text-blue-100' : 'text-gray-600'} mb-3">${item.english}</div>
                                    <div class="flex items-center justify-between">
                                        <button class="audio-btn flex items-center space-x-1 text-xs ${item.speaker === 'A' ? 'text-blue-200 hover:text-white' : 'text-gray-500 hover:text-gray-700'} transition-colors">
                                            <span>🔊</span>
                                            <span>Play Audio</span>
                                        </button>
                                        <div class="text-xs ${item.speaker === 'A' ? 'text-blue-200' : 'text-gray-400'}">
                                            Click to hear
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="mt-6 text-center">
                    <button onclick="playFullDialogue(${JSON.stringify(lesson.content).replace(/"/g, '&quot;')})" 
                            class="bg-green-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-600 mr-4">
                        🎵 Play Full Dialogue
                    </button>
                    <button onclick="startDialoguePractice(${JSON.stringify(lesson.content).replace(/"/g, '&quot;')})" 
                            class="bg-purple-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-600">
                        🎭 Practice Mode
                    </button>
                </div>
            </div>
            
            <div class="text-center">
                <button onclick="completeLesson()" class="keelo-accent text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90">
                    Complete Lesson
                </button>
            </div>
        </div>
    `;
}

function startChallenge() {
    const level = learningData.levels.find(l => l.id === appState.currentLevel);
    const lesson = level.lessons[appState.currentLesson];
    
    // Create a simple matching challenge
    const shuffledContent = [...lesson.content].sort(() => Math.random() - 0.5).slice(0, 4);
    
    document.getElementById('learning-content').innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Practice Challenge</h2>
            <p class="text-gray-600 mb-8">Match the Estonian words with their English meanings</p>
            
            <div class="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                    <h3 class="font-semibold text-gray-700 mb-4">Estonian</h3>
                    <div class="space-y-3">
                        ${shuffledContent.map((item, index) => `
                            <div class="challenge-card p-4 bg-gray-50 rounded-lg cursor-pointer" 
                                 onclick="selectEstonian('${item.estonian}', ${index})">
                                ${item.estonian}
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div>
                    <h3 class="font-semibold text-gray-700 mb-4">English</h3>
                    <div class="space-y-3">
                        ${shuffledContent.sort(() => Math.random() - 0.5).map((item, index) => `
                            <div class="challenge-card p-4 bg-gray-50 rounded-lg cursor-pointer" 
                                 onclick="selectEnglish('${item.english}', '${item.estonian}', ${index})">
                                ${item.english}
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <div class="text-center">
                <button onclick="loadLesson()" class="bg-gray-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600 mr-4">
                    Back to Lesson
                </button>
                <button onclick="completeLesson()" class="keelo-accent text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90">
                    Complete Lesson
                </button>
            </div>
        </div>
    `;
}

// Challenge Functions
let selectedEstonian = null;
let selectedEnglish = null;
let matches = 0;

function selectEstonian(word, index) {
    // Remove previous selection
    document.querySelectorAll('.challenge-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    selectedEstonian = word;
    event.target.classList.add('selected');
    checkMatch();
}

function selectEnglish(english, estonian, index) {
    selectedEnglish = {english, estonian};
    event.target.classList.add('selected');
    checkMatch();
}

function checkMatch() {
    if (selectedEstonian && selectedEnglish) {
        if (selectedEstonian === selectedEnglish.estonian) {
            // Correct match
            document.querySelectorAll('.selected').forEach(card => {
                card.classList.remove('selected');
                card.classList.add('correct');
                card.onclick = null;
            });
            matches++;
            awardXP(25);
            
            if (matches === 4) {
                showAchievement("Perfect! 🎉", "All matches completed!");
            }
        } else {
            // Incorrect match
            document.querySelectorAll('.selected').forEach(card => {
                card.classList.add('incorrect');
                setTimeout(() => {
                    card.classList.remove('selected', 'incorrect');
                }, 1000);
            });
        }
        
        selectedEstonian = null;
        selectedEnglish = null;
    }
}

function completeLesson() {
    const level = learningData.levels.find(l => l.id === appState.currentLevel);
    
    // Award XP
    awardXP(100);
    
    // Mark lesson as completed
    const lessonId = `${appState.currentLevel}-${appState.currentLesson}`;
    if (!appState.userProgress.completedLessons.includes(lessonId)) {
        appState.userProgress.completedLessons.push(lessonId);
    }
    
    // Check if level is completed
    if (appState.currentLesson >= level.lessons.length - 1) {
        // Level completed
        if (!appState.userProgress.completedLevels.includes(appState.currentLevel)) {
            appState.userProgress.completedLevels.push(appState.currentLevel);
            awardXP(200);
            showAchievement("Level Complete! 🏆", `You completed Level ${appState.currentLevel}!`);
            
            // Add achievement
            appState.userProgress.achievements.push({
                title: `Level ${appState.currentLevel} Master`,
                description: `Completed Level ${appState.currentLevel} - ${level.title}`,
                icon: "🏆",
                date: new Date().toLocaleDateString()
            });
        }
        
        // Move to next level or back to dashboard
        if (appState.currentLevel < learningData.levels.length) {
            appState.currentLevel++;
            appState.currentLesson = 0;
            setTimeout(() => {
                loadLesson();
            }, 2000);
        } else {
            showAchievement("Congratulations! 🎊", "You've completed all levels!");
            setTimeout(() => {
                showPage('dashboard');
                updateDashboard();
            }, 3000);
        }
    } else {
        // Move to next lesson
        appState.currentLesson++;
        setTimeout(() => {
            loadLesson();
        }, 1000);
    }
    
    saveUserData();
}

// Audio Functions
function playEstonianAudio(text) {
    // Add visual feedback
    const audioButtons = document.querySelectorAll('.audio-btn');
    audioButtons.forEach(btn => btn.classList.remove('playing'));
    event.target.closest('.audio-btn')?.classList.add('playing');
    
    // Enhanced Estonian pronunciation with better voice selection
    if ('speechSynthesis' in window) {
        // Wait for voices to load
        const loadVoices = () => {
            const voices = speechSynthesis.getVoices();
            
            // Priority order for Estonian-like pronunciation
            const voicePriority = [
                'et-EE', 'et', // Estonian
                'fi-FI', 'fi', // Finnish (closest to Estonian)
                'lv-LV', 'lv', // Latvian (Baltic)
                'lt-LT', 'lt', // Lithuanian (Baltic)
                'de-DE', 'de', // German (good for pronunciation)
                'sv-SE', 'sv', // Swedish (Nordic)
                'no-NO', 'no', // Norwegian (Nordic)
                'da-DK', 'da'  // Danish (Nordic)
            ];
            
            let selectedVoice = null;
            
            // Find the best available voice
            for (const priority of voicePriority) {
                selectedVoice = voices.find(voice => 
                    voice.lang.toLowerCase().includes(priority.toLowerCase()) ||
                    voice.name.toLowerCase().includes(priority.toLowerCase())
                );
                if (selectedVoice) break;
            }
            
            // Fallback to any European voice
            if (!selectedVoice) {
                selectedVoice = voices.find(voice => 
                    voice.lang.includes('en-GB') || 
                    voice.lang.includes('en-AU') ||
                    voice.name.toLowerCase().includes('european')
                );
            }
            
            const utterance = new SpeechSynthesisUtterance(text);
            
            if (selectedVoice) {
                utterance.voice = selectedVoice;
            }
            
            // Optimize for Estonian pronunciation
            utterance.rate = 0.7; // Slower for clarity
            utterance.pitch = 1.1; // Slightly higher pitch
            utterance.volume = 0.9;
            
            // Estonian-specific pronunciation adjustments
            let adjustedText = text;
            
            // Common Estonian pronunciation mappings
            const estonianMappings = {
                'õ': 'uh', // Estonian õ sound
                'ä': 'ae', // Estonian ä sound
                'ö': 'oe', // Estonian ö sound
                'ü': 'ue', // Estonian ü sound
                'tere': 'teh-reh',
                'aitäh': 'ah-ee-taeh',
                'kuidas': 'koo-ee-dahs',
                'läheb': 'lae-heb',
                'vabandage': 'vah-bahn-dah-geh',
                'tutvuda': 'toot-voo-dah',
                'meeldiv': 'meel-div'
            };
            
            // Apply pronunciation mappings
            for (const [estonian, phonetic] of Object.entries(estonianMappings)) {
                if (adjustedText.toLowerCase().includes(estonian)) {
                    adjustedText = adjustedText.toLowerCase().replace(estonian, phonetic);
                }
            }
            
            utterance.text = adjustedText;
            
            utterance.onend = () => {
                event.target.closest('.audio-btn')?.classList.remove('playing');
            };
            
            utterance.onerror = () => {
                event.target.closest('.audio-btn')?.classList.remove('playing');
                showAudioFeedback(`Audio not available for: "${text}"`);
            };
            
            speechSynthesis.speak(utterance);
        };
        
        // Load voices if not already loaded
        if (speechSynthesis.getVoices().length === 0) {
            speechSynthesis.addEventListener('voiceschanged', loadVoices, { once: true });
        } else {
            loadVoices();
        }
    }
    
    // Show audio feedback
    showAudioFeedback(text);
}

function showAudioFeedback(text) {
    const feedback = document.createElement('div');
    feedback.className = 'fixed top-20 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm z-50 achievement-popup';
    feedback.innerHTML = `
        <div class="flex items-center space-x-2">
            <span class="animate-pulse">🔊</span>
            <span>Playing: "${text}"</span>
        </div>
    `;
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        if (document.body.contains(feedback)) {
            document.body.removeChild(feedback);
        }
    }, 2000);
}

// Gamification Functions
function awardXP(amount) {
    appState.userProgress.xp += amount;
    
    // Show floating XP
    const xpElement = document.createElement('div');
    xpElement.className = 'fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-green-500 z-50 floating-xp';
    xpElement.textContent = `+${amount} XP`;
    document.body.appendChild(xpElement);
    
    setTimeout(() => {
        if (document.body.contains(xpElement)) {
            document.body.removeChild(xpElement);
        }
    }, 2000);
    
    // Update XP displays
    document.getElementById('user-xp').textContent = appState.userProgress.xp;
    document.getElementById('learning-xp').textContent = appState.userProgress.xp;
    document.getElementById('total-xp').textContent = appState.userProgress.xp;
    
    saveUserData();
}

function showAchievement(title, description) {
    const achievement = document.createElement('div');
    achievement.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 achievement-popup max-w-sm';
    achievement.innerHTML = `
        <div class="flex items-start space-x-3">
            <div class="text-2xl">🏆</div>
            <div>
                <div class="font-semibold">${title}</div>
                <div class="text-sm opacity-90">${description}</div>
            </div>
        </div>
    `;
    document.body.appendChild(achievement);
    
    setTimeout(() => {
        if (document.body.contains(achievement)) {
            document.body.removeChild(achievement);
        }
    }, 4000);
}

// Data Persistence
function saveUserData() {
    if (appState.currentUser) {
        appState.currentUser.progress = appState.userProgress;
        localStorage.setItem('keeloUser', JSON.stringify(appState.currentUser));
    }
}

function loadUserData() {
    const savedUser = localStorage.getItem('keeloUser');
    if (savedUser) {
        appState.currentUser = JSON.parse(savedUser);
        appState.isLoggedIn = true;
        appState.userProgress = appState.currentUser.progress;
        
        // Update daily streak (simplified)
        const today = new Date().toDateString();
        const lastVisit = localStorage.getItem('keeloLastVisit');
        if (lastVisit !== today) {
            appState.userProgress.streak++;
            localStorage.setItem('keeloLastVisit', today);
            saveUserData();
        }
    }
}

function loadSpecificChallenge(level, challenge) {
    const contentContainer = document.getElementById('learning-content');
    
    switch(challenge.type) {
        case 'letter-match':
            loadLetterMatchChallenge(level, challenge, contentContainer);
            break;
        case 'word-match':
            loadWordMatchChallenge(level, challenge, contentContainer);
            break;
        case 'listening':
            loadListeningChallenge(level, challenge, contentContainer);
            break;
        case 'fill-blank':
            loadFillBlankChallenge(level, challenge, contentContainer);
            break;
        case 'sentence-order':
            loadSentenceOrderChallenge(level, challenge, contentContainer);
            break;
        case 'number-game':
            loadNumberGameChallenge(level, challenge, contentContainer);
            break;
        case 'memory-game':
            loadMemoryGameChallenge(level, challenge, contentContainer);
            break;
        default:
            loadGenericChallenge(level, challenge, contentContainer);
    }
}

function loadLetterMatchChallenge(level, challenge, container) {
    const letters = level.lessons[0]?.content?.slice(0, 6) || [];
    const shuffledLetters = [...letters].sort(() => Math.random() - 0.5);
    const shuffledPronunciations = [...letters].sort(() => Math.random() - 0.5);
    
    container.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-2">${challenge.title}</h2>
            <p class="text-gray-600 mb-8">${challenge.description}</p>
            
            <div class="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                    <h3 class="font-semibold text-gray-700 mb-4">Estonian Letters</h3>
                    <div class="grid grid-cols-2 gap-3">
                        ${shuffledLetters.map((item, index) => `
                            <div class="challenge-card p-4 bg-gray-50 rounded-lg cursor-pointer text-center text-2xl font-bold" 
                                 onclick="selectLetter('${item.estonian}', ${index})">
                                ${item.estonian}
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div>
                    <h3 class="font-semibold text-gray-700 mb-4">Pronunciations</h3>
                    <div class="grid grid-cols-2 gap-3">
                        ${shuffledPronunciations.map((item, index) => `
                            <div class="challenge-card p-4 bg-gray-50 rounded-lg cursor-pointer text-center" 
                                 onclick="selectPronunciation('${item.pronunciation}', '${item.estonian}', ${index})">
                                [${item.pronunciation}]
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <div class="text-center">
                <button onclick="showChallenges(${level.id})" class="bg-gray-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600 mr-4">
                    Back to Challenges
                </button>
                <button onclick="resetChallenge()" class="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600">
                    Reset
                </button>
            </div>
        </div>
    `;
}

function loadWordMatchChallenge(level, challenge, container) {
    const words = level.lessons.flatMap(lesson => lesson.content).slice(0, 6);
    const shuffledEstonian = [...words].sort(() => Math.random() - 0.5);
    const shuffledEnglish = [...words].sort(() => Math.random() - 0.5);
    
    container.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-2">${challenge.title}</h2>
            <p class="text-gray-600 mb-8">${challenge.description}</p>
            
            <div class="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                    <h3 class="font-semibold text-gray-700 mb-4">Estonian Words</h3>
                    <div class="space-y-3">
                        ${shuffledEstonian.map((item, index) => `
                            <div class="challenge-card p-4 bg-gray-50 rounded-lg cursor-pointer flex items-center justify-between" 
                                 onclick="selectEstonianWord('${item.estonian}', ${index})">
                                <span class="font-medium">${item.estonian}</span>
                                <button class="audio-btn w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs"
                                        onclick="event.stopPropagation(); playEstonianAudio('${item.estonian}')">
                                    🔊
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div>
                    <h3 class="font-semibold text-gray-700 mb-4">English Meanings</h3>
                    <div class="space-y-3">
                        ${shuffledEnglish.map((item, index) => `
                            <div class="challenge-card p-4 bg-gray-50 rounded-lg cursor-pointer" 
                                 onclick="selectEnglishWord('${item.english}', '${item.estonian}', ${index})">
                                ${item.english}
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <div class="text-center">
                <button onclick="showChallenges(${level.id})" class="bg-gray-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600 mr-4">
                    Back to Challenges
                </button>
                <button onclick="resetChallenge()" class="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600">
                    Reset
                </button>
            </div>
        </div>
    `;
}

function loadListeningChallenge(level, challenge, container) {
    const words = level.lessons.flatMap(lesson => lesson.content).slice(0, 4);
    const currentWord = words[Math.floor(Math.random() * words.length)];
    const options = [currentWord, ...words.filter(w => w !== currentWord).slice(0, 3)].sort(() => Math.random() - 0.5);
    
    container.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-2">${challenge.title}</h2>
            <p class="text-gray-600 mb-8">${challenge.description}</p>
            
            <div class="text-center mb-8">
                <div class="mb-6">
                    <button onclick="playEstonianAudio('${currentWord.estonian}')" 
                            class="w-24 h-24 bg-blue-500 text-white rounded-full flex items-center justify-center text-4xl hover:bg-blue-600 mx-auto">
                        🔊
                    </button>
                    <p class="text-gray-600 mt-4">Click to hear the word</p>
                </div>
                
                <div class="grid grid-cols-2 gap-4 max-w-md mx-auto">
                    ${options.map((option, index) => `
                        <button class="challenge-card p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100" 
                                onclick="checkListeningAnswer('${option.estonian}', '${currentWord.estonian}', ${index})">
                            ${option.english}
                        </button>
                    `).join('')}
                </div>
            </div>
            
            <div class="text-center">
                <button onclick="showChallenges(${level.id})" class="bg-gray-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600 mr-4">
                    Back to Challenges
                </button>
                <button onclick="loadListeningChallenge(${JSON.stringify(level).replace(/"/g, '&quot;')}, ${JSON.stringify(challenge).replace(/"/g, '&quot;')}, document.getElementById('learning-content'))" 
                        class="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600">
                    Next Word
                </button>
            </div>
        </div>
    `;
}

function loadMemoryGameChallenge(level, challenge, container) {
    const words = level.lessons.flatMap(lesson => lesson.content).slice(0, 6);
    const cards = [...words.map(w => ({type: 'estonian', text: w.estonian, match: w.english})),
                  ...words.map(w => ({type: 'english', text: w.english, match: w.estonian}))];
    const shuffledCards = cards.sort(() => Math.random() - 0.5);
    
    container.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-2">${challenge.title}</h2>
            <p class="text-gray-600 mb-8">${challenge.description}</p>
            
            <div class="grid grid-cols-3 md:grid-cols-4 gap-4 mb-8" id="memory-grid">
                ${shuffledCards.map((card, index) => `
                    <div class="memory-card w-full h-20 bg-blue-500 rounded-lg cursor-pointer flex items-center justify-center text-white font-medium relative"
                         onclick="flipCard(${index})" data-card='${JSON.stringify(card)}'>
                        <div class="card-front absolute inset-0 flex items-center justify-center bg-blue-500 rounded-lg">
                            ?
                        </div>
                        <div class="card-back absolute inset-0 flex items-center justify-center bg-white text-gray-900 rounded-lg border-2 border-blue-500 opacity-0">
                            ${card.text}
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="text-center">
                <div class="mb-4">
                    <span class="text-lg font-semibold">Matches: <span id="match-count">0</span>/${words.length}</span>
                </div>
                <button onclick="showChallenges(${level.id})" class="bg-gray-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600 mr-4">
                    Back to Challenges
                </button>
                <button onclick="resetMemoryGame()" class="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600">
                    Reset Game
                </button>
            </div>
        </div>
    `;
}

function loadNumberGameChallenge(level, challenge, container) {
    const numbers = [
        {estonian: 'üks', english: 'one', number: 1},
        {estonian: 'kaks', english: 'two', number: 2},
        {estonian: 'kolm', english: 'three', number: 3},
        {estonian: 'neli', english: 'four', number: 4},
        {estonian: 'viis', english: 'five', number: 5},
        {estonian: 'kuus', english: 'six', number: 6}
    ];
    
    const randomNumber = numbers[Math.floor(Math.random() * numbers.length)];
    const options = [randomNumber, ...numbers.filter(n => n !== randomNumber).slice(0, 3)].sort(() => Math.random() - 0.5);
    
    container.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-2">${challenge.title}</h2>
            <p class="text-gray-600 mb-8">${challenge.description}</p>
            
            <div class="text-center mb-8">
                <div class="mb-6">
                    <div class="text-8xl font-bold text-blue-600 mb-4">${randomNumber.number}</div>
                    <p class="text-gray-600">What is this number in Estonian?</p>
                </div>
                
                <div class="grid grid-cols-2 gap-4 max-w-md mx-auto">
                    ${options.map((option, index) => `
                        <button class="challenge-card p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 flex items-center justify-between" 
                                onclick="checkNumberAnswer('${option.estonian}', '${randomNumber.estonian}', ${index})">
                            <span class="font-medium">${option.estonian}</span>
                            <button class="audio-btn w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs"
                                    onclick="event.stopPropagation(); playEstonianAudio('${option.estonian}')">
                                🔊
                            </button>
                        </button>
                    `).join('')}
                </div>
            </div>
            
            <div class="text-center">
                <button onclick="showChallenges(${level.id})" class="bg-gray-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600 mr-4">
                    Back to Challenges
                </button>
                <button onclick="loadNumberGameChallenge(${JSON.stringify(level).replace(/"/g, '&quot;')}, ${JSON.stringify(challenge).replace(/"/g, '&quot;')}, document.getElementById('learning-content'))" 
                        class="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600">
                    Next Number
                </button>
            </div>
        </div>
    `;
}

function loadFillBlankChallenge(level, challenge, container) {
    const sentences = [
        {estonian: "Tere, mina olen ___.", english: "Hello, I am ___.", blank: "Mari", options: ["Mari", "kodu", "auto", "raamat"]},
        {estonian: "Mul on ___ ema.", english: "I have a ___ mother.", blank: "hea", options: ["hea", "suur", "väike", "ilus"]},
        {estonian: "See on minu ___.", english: "This is my ___.", blank: "maja", options: ["maja", "auto", "koer", "raamat"]}
    ];
    
    const randomSentence = sentences[Math.floor(Math.random() * sentences.length)];
    const shuffledOptions = [...randomSentence.options].sort(() => Math.random() - 0.5);
    
    container.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-2">${challenge.title}</h2>
            <p class="text-gray-600 mb-8">${challenge.description}</p>
            
            <div class="text-center mb-8">
                <div class="mb-6">
                    <div class="text-2xl font-bold text-blue-600 mb-2">${randomSentence.estonian}</div>
                    <div class="text-lg text-gray-600">${randomSentence.english}</div>
                </div>
                
                <div class="grid grid-cols-2 gap-4 max-w-md mx-auto">
                    ${shuffledOptions.map((option, index) => `
                        <button class="challenge-card p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100" 
                                onclick="checkFillBlankAnswer('${option}', '${randomSentence.blank}', ${index})">
                            ${option}
                        </button>
                    `).join('')}
                </div>
            </div>
            
            <div class="text-center">
                <button onclick="showChallenges(${level.id})" class="bg-gray-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600 mr-4">
                    Back to Challenges
                </button>
                <button onclick="loadFillBlankChallenge(${JSON.stringify(level).replace(/"/g, '&quot;')}, ${JSON.stringify(challenge).replace(/"/g, '&quot;')}, document.getElementById('learning-content'))" 
                        class="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600">
                    Next Sentence
                </button>
            </div>
        </div>
    `;
}

function loadSentenceOrderChallenge(level, challenge, container) {
    const sentences = [
        {words: ["Tere", "hommikust"], correct: "Tere hommikust", english: "Good morning"},
        {words: ["Kuidas", "sul", "läheb"], correct: "Kuidas sul läheb", english: "How are you"},
        {words: ["Mul", "on", "hea"], correct: "Mul on hea", english: "I am good"},
        {words: ["Meeldiv", "tutvuda"], correct: "Meeldiv tutvuda", english: "Nice to meet you"}
    ];
    
    const randomSentence = sentences[Math.floor(Math.random() * sentences.length)];
    const shuffledWords = [...randomSentence.words].sort(() => Math.random() - 0.5);
    
    container.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-2">${challenge.title}</h2>
            <p class="text-gray-600 mb-8">${challenge.description}</p>
            
            <div class="text-center mb-8">
                <div class="mb-6">
                    <div class="text-lg text-gray-600 mb-4">Arrange these words to say: "${randomSentence.english}"</div>
                    <div id="sentence-builder" class="min-h-16 bg-gray-100 rounded-lg p-4 mb-4 flex flex-wrap gap-2 justify-center items-center">
                        <span class="text-gray-500">Drop words here...</span>
                    </div>
                </div>
                
                <div class="flex flex-wrap gap-3 justify-center" id="word-bank">
                    ${shuffledWords.map((word, index) => `
                        <button class="word-tile px-4 py-2 bg-blue-500 text-white rounded-lg cursor-pointer hover:bg-blue-600" 
                                onclick="addWordToSentence('${word}', ${index})" data-word="${word}">
                            ${word}
                        </button>
                    `).join('')}
                </div>
                
                <div class="mt-6">
                    <button onclick="checkSentenceOrder('${randomSentence.correct}')" 
                            class="bg-green-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-600 mr-4">
                        Check Answer
                    </button>
                    <button onclick="clearSentence()" 
                            class="bg-gray-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600">
                        Clear
                    </button>
                </div>
            </div>
            
            <div class="text-center">
                <button onclick="showChallenges(${level.id})" class="bg-gray-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600 mr-4">
                    Back to Challenges
                </button>
                <button onclick="loadSentenceOrderChallenge(${JSON.stringify(level).replace(/"/g, '&quot;')}, ${JSON.stringify(challenge).replace(/"/g, '&quot;')}, document.getElementById('learning-content'))" 
                        class="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600">
                    Next Sentence
                </button>
            </div>
        </div>
    `;
}

function loadGenericChallenge(level, challenge, container) {
    switch(challenge.type) {
        case 'word-build':
            loadWordBuildChallenge(level, challenge, container);
            break;
        case 'role-play':
            loadRolePlayChallenge(level, challenge, container);
            break;
        case 'time-challenge':
            loadTimeChallenge(level, challenge, container);
            break;
        default:
            container.innerHTML = `
                <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
                    <h2 class="text-2xl font-bold text-gray-900 mb-2">${challenge.title}</h2>
                    <p class="text-gray-600 mb-8">${challenge.description}</p>
                    
                    <div class="text-center py-12">
                        <div class="text-6xl mb-4">${getChallengeIcon(challenge.type)}</div>
                        <h3 class="text-xl font-semibold text-gray-900 mb-2">Challenge Coming Soon!</h3>
                        <p class="text-gray-600 mb-8">This challenge type is being developed. Try other challenges for now!</p>
                        
                        <button onclick="showChallenges(${level.id})" class="keelo-accent text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90">
                            Back to Challenges
                        </button>
                    </div>
                </div>
            `;
    }
}

// Challenge interaction functions
let challengeState = {
    selectedLetter: null,
    selectedWord: null,
    matches: 0,
    flippedCards: [],
    matchedPairs: []
};

function selectLetter(letter, index) {
    challengeState.selectedLetter = letter;
    document.querySelectorAll('.challenge-card').forEach(card => card.classList.remove('selected'));
    event.target.classList.add('selected');
}

function selectPronunciation(pronunciation, correctLetter, index) {
    if (challengeState.selectedLetter === correctLetter) {
        event.target.classList.add('correct');
        document.querySelector(`[onclick*="selectLetter('${correctLetter}'"]`).classList.add('correct');
        awardXP(25);
        challengeState.matches++;
    } else {
        event.target.classList.add('incorrect');
        setTimeout(() => {
            event.target.classList.remove('incorrect');
            document.querySelectorAll('.selected').forEach(el => el.classList.remove('selected'));
        }, 1000);
    }
    challengeState.selectedLetter = null;
}

function selectEstonianWord(word, index) {
    challengeState.selectedWord = word;
    document.querySelectorAll('.challenge-card').forEach(card => card.classList.remove('selected'));
    event.target.classList.add('selected');
}

function selectEnglishWord(english, estonian, index) {
    if (challengeState.selectedWord === estonian) {
        event.target.classList.add('correct');
        document.querySelector(`[onclick*="selectEstonianWord('${estonian}'"]`).classList.add('correct');
        awardXP(25);
        challengeState.matches++;
    } else {
        event.target.classList.add('incorrect');
        setTimeout(() => {
            event.target.classList.remove('incorrect');
            document.querySelectorAll('.selected').forEach(el => el.classList.remove('selected'));
        }, 1000);
    }
    challengeState.selectedWord = null;
}

function checkListeningAnswer(selected, correct, index) {
    if (selected === correct) {
        event.target.classList.add('correct');
        awardXP(50);
        showAchievement("Correct! 🎉", "Great listening skills!");
    } else {
        event.target.classList.add('incorrect');
        setTimeout(() => {
            event.target.classList.remove('incorrect');
        }, 1000);
    }
}

function flipCard(index) {
    const card = event.target.closest('.memory-card');
    const cardData = JSON.parse(card.dataset.card);
    
    if (challengeState.flippedCards.length < 2 && !challengeState.flippedCards.includes(index)) {
        // Flip the card
        card.querySelector('.card-front').style.opacity = '0';
        card.querySelector('.card-back').style.opacity = '1';
        challengeState.flippedCards.push(index);
        
        if (challengeState.flippedCards.length === 2) {
            setTimeout(checkMemoryMatch, 1000);
        }
    }
}

function checkMemoryMatch() {
    const cards = document.querySelectorAll('.memory-card');
    const [first, second] = challengeState.flippedCards;
    const firstCard = JSON.parse(cards[first].dataset.card);
    const secondCard = JSON.parse(cards[second].dataset.card);
    
    if (firstCard.text === secondCard.match || secondCard.text === firstCard.match) {
        // Match found
        cards[first].classList.add('matched');
        cards[second].classList.add('matched');
        challengeState.matchedPairs.push(first, second);
        challengeState.matches++;
        document.getElementById('match-count').textContent = challengeState.matches;
        awardXP(50);
        
        if (challengeState.matches === 6) {
            showAchievement("Memory Master! 🧠", "All pairs matched!");
        }
    } else {
        // No match, flip back
        cards[first].querySelector('.card-front').style.opacity = '1';
        cards[first].querySelector('.card-back').style.opacity = '0';
        cards[second].querySelector('.card-front').style.opacity = '1';
        cards[second].querySelector('.card-back').style.opacity = '0';
    }
    
    challengeState.flippedCards = [];
}

function resetChallenge() {
    challengeState = {
        selectedLetter: null,
        selectedWord: null,
        matches: 0,
        flippedCards: [],
        matchedPairs: []
    };
    document.querySelectorAll('.challenge-card').forEach(card => {
        card.classList.remove('selected', 'correct', 'incorrect');
    });
}

function resetMemoryGame() {
    challengeState.matches = 0;
    challengeState.flippedCards = [];
    challengeState.matchedPairs = [];
    document.getElementById('match-count').textContent = '0';
    
    document.querySelectorAll('.memory-card').forEach(card => {
        card.classList.remove('matched');
        card.querySelector('.card-front').style.opacity = '1';
        card.querySelector('.card-back').style.opacity = '0';
    });
}

function checkNumberAnswer(selected, correct, index) {
    if (selected === correct) {
        event.target.classList.add('correct');
        awardXP(50);
        showAchievement("Correct! 🎉", `${selected} is right!`);
        playEstonianAudio(selected);
    } else {
        event.target.classList.add('incorrect');
        setTimeout(() => {
            event.target.classList.remove('incorrect');
        }, 1000);
    }
}

function checkFillBlankAnswer(selected, correct, index) {
    if (selected === correct) {
        event.target.classList.add('correct');
        awardXP(50);
        showAchievement("Perfect! ✅", "You filled in the blank correctly!");
    } else {
        event.target.classList.add('incorrect');
        setTimeout(() => {
            event.target.classList.remove('incorrect');
        }, 1000);
    }
}

// Sentence building functions
let sentenceWords = [];

function addWordToSentence(word, index) {
    const wordTile = event.target;
    const sentenceBuilder = document.getElementById('sentence-builder');
    
    // Remove word from bank
    wordTile.style.display = 'none';
    
    // Add to sentence
    sentenceWords.push(word);
    
    // Update sentence display
    if (sentenceWords.length === 1) {
        sentenceBuilder.innerHTML = '';
    }
    
    const wordElement = document.createElement('span');
    wordElement.className = 'px-3 py-1 bg-blue-100 text-blue-800 rounded-lg mr-2';
    wordElement.textContent = word;
    wordElement.onclick = () => removeWordFromSentence(word, wordElement, wordTile);
    sentenceBuilder.appendChild(wordElement);
}

function removeWordFromSentence(word, wordElement, originalTile) {
    // Remove from sentence array
    const index = sentenceWords.indexOf(word);
    if (index > -1) {
        sentenceWords.splice(index, 1);
    }
    
    // Remove visual element
    wordElement.remove();
    
    // Show original tile again
    originalTile.style.display = 'block';
    
    // Update sentence display
    if (sentenceWords.length === 0) {
        document.getElementById('sentence-builder').innerHTML = '<span class="text-gray-500">Drop words here...</span>';
    }
}

function checkSentenceOrder(correct) {
    const userSentence = sentenceWords.join(' ');
    
    if (userSentence === correct) {
        awardXP(75);
        showAchievement("Excellent! 🎯", "Perfect sentence construction!");
        playEstonianAudio(correct);
        
        // Highlight correct sentence
        document.getElementById('sentence-builder').classList.add('bg-green-100');
        setTimeout(() => {
            document.getElementById('sentence-builder').classList.remove('bg-green-100');
        }, 2000);
    } else {
        showAchievement("Try again! 🤔", `Correct order: "${correct}"`);
        
        // Highlight incorrect sentence
        document.getElementById('sentence-builder').classList.add('bg-red-100');
        setTimeout(() => {
            document.getElementById('sentence-builder').classList.remove('bg-red-100');
        }, 2000);
    }
}

function clearSentence() {
    // Reset sentence array
    sentenceWords = [];
    
    // Reset sentence builder display
    document.getElementById('sentence-builder').innerHTML = '<span class="text-gray-500">Drop words here...</span>';
    
    // Show all word tiles again
    document.querySelectorAll('.word-tile').forEach(tile => {
        tile.style.display = 'block';
    });
}

// Dialogue helper functions
function playFullDialogue(dialogueContent) {
    let currentIndex = 0;
    
    function playNext() {
        if (currentIndex < dialogueContent.length) {
            const item = dialogueContent[currentIndex];
            playEstonianAudio(item.estonian);
            currentIndex++;
            
            // Wait 3 seconds before playing next line
            setTimeout(playNext, 3000);
        } else {
            showAchievement("Dialogue Complete! 🎵", "You listened to the full conversation!");
        }
    }
    
    playNext();
}

function startDialoguePractice(dialogueContent) {
    // Create practice mode interface
    const container = document.getElementById('learning-content');
    
    container.innerHTML = `
        <div class="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Dialogue Practice Mode</h2>
            <p class="text-gray-600 mb-8">Practice the conversation by choosing the correct responses</p>
            
            <div class="bg-gray-50 rounded-lg p-6 mb-8" id="practice-dialogue">
                <div class="text-center text-gray-500 py-8">
                    Click "Start Practice" to begin the conversation
                </div>
            </div>
            
            <div class="text-center space-x-4">
                <button onclick="beginDialoguePractice(${JSON.stringify(dialogueContent).replace(/"/g, '&quot;')})" 
                        class="bg-green-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-600">
                    Start Practice
                </button>
                <button onclick="loadLesson()" 
                        class="bg-gray-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600">
                    Back to Lesson
                </button>
            </div>
        </div>
    `;
}

function beginDialoguePractice(dialogueContent) {
    let currentStep = 0;
    const practiceContainer = document.getElementById('practice-dialogue');
    
    function showNextStep() {
        if (currentStep >= dialogueContent.length) {
            practiceContainer.innerHTML = `
                <div class="text-center py-8">
                    <div class="text-4xl mb-4">🎉</div>
                    <h3 class="text-xl font-bold text-green-600 mb-2">Practice Complete!</h3>
                    <p class="text-gray-600">You've successfully practiced the entire dialogue!</p>
                </div>
            `;
            awardXP(150);
            showAchievement("Practice Master! 🎭", "Completed dialogue practice!");
            return;
        }
        
        const currentLine = dialogueContent[currentStep];
        
        if (currentLine.speaker === 'A') {
            // User's turn - show options
            const otherOptions = dialogueContent.filter(line => line.speaker === 'A' && line !== currentLine).slice(0, 2);
            const allOptions = [currentLine, ...otherOptions].sort(() => Math.random() - 0.5);
            
            practiceContainer.innerHTML = `
                <div class="space-y-4">
                    <div class="text-center mb-6">
                        <div class="text-lg font-semibold text-gray-700 mb-2">Your turn to speak:</div>
                        <div class="text-sm text-gray-500">Choose the correct response</div>
                    </div>
                    
                    <div class="space-y-3">
                        ${allOptions.map((option, index) => `
                            <button class="w-full p-4 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200"
                                    onclick="selectPracticeOption('${option.estonian}', '${currentLine.estonian}', ${currentStep})">
                                <div class="font-medium text-blue-800">${option.estonian}</div>
                                <div class="text-sm text-blue-600">${option.english}</div>
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
        } else {
            // Other person's turn - just show their line
            practiceContainer.innerHTML = `
                <div class="space-y-4">
                    <div class="flex justify-start">
                        <div class="max-w-sm">
                            <div class="flex items-center mb-2">
                                <div class="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center text-white text-sm font-bold">
                                    ${currentLine.speaker}
                                </div>
                                <span class="ml-2 text-sm font-medium text-gray-700">Other Person</span>
                            </div>
                            <div class="p-4 rounded-lg bg-white border border-gray-200">
                                <div class="font-semibold text-lg mb-2">${currentLine.estonian}</div>
                                <div class="text-sm text-gray-600 mb-3">${currentLine.english}</div>
                                <button class="audio-btn text-xs text-gray-500 hover:text-gray-700" 
                                        onclick="playEstonianAudio('${currentLine.estonian}')">
                                    🔊 Play Audio
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="text-center mt-6">
                        <button onclick="nextPracticeStep(${currentStep + 1})" 
                                class="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600">
                            Continue →
                        </button>
                    </div>
                </div>
            `;
            
            // Auto-play the audio
            setTimeout(() => playEstonianAudio(currentLine.estonian), 500);
        }
    }
    
    window.nextPracticeStep = function(step) {
        currentStep = step;
        showNextStep();
    };
    
    window.selectPracticeOption = function(selected, correct, step) {
        if (selected === correct) {
            awardXP(25);
            playEstonianAudio(selected);
            
            // Show correct feedback
            practiceContainer.innerHTML = `
                <div class="text-center py-8">
                    <div class="text-4xl mb-4">✅</div>
                    <h3 class="text-xl font-bold text-green-600 mb-2">Correct!</h3>
                    <p class="text-gray-600 mb-4">"${selected}" is the right response!</p>
                    <button onclick="nextPracticeStep(${step + 1})" 
                            class="bg-green-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-600">
                        Continue →
                    </button>
                </div>
            `;
        } else {
            // Show incorrect feedback
            practiceContainer.innerHTML = `
                <div class="text-center py-8">
                    <div class="text-4xl mb-4">❌</div>
                    <h3 class="text-xl font-bold text-red-600 mb-2">Try Again!</h3>
                    <p class="text-gray-600 mb-4">The correct response is: "${correct}"</p>
                    <button onclick="nextPracticeStep(${step})" 
                            class="bg-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600">
                        Try Again
                    </button>
                </div>
            `;
        }
    };
    
    showNextStep();
}

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', initApp);
