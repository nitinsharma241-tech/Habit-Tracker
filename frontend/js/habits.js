let habits = JSON.parse(localStorage.getItem('habitProData')) || [];

// 1. Dynamic Quotes Data
const quotes = [
    "Discipline is doing what needs to be done, even if you don't want to do it.",
    "Your habits define your future.",
    "Don't stop until you're proud.",
    "Small steps every day lead to big results.",
    "Consistency is the key to success.",
    "The secret of your future is hidden in your daily routine."
];

// 2. Quote Display Function
function displayQuote() {
    const quoteElement = document.querySelector('header p'); 
    if(quoteElement) {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        // Thoda styling ke saath quote dikhayenge
        quoteElement.innerHTML = `<i class="fa-solid fa-quote-left" style="font-size:0.8rem; color:var(--accent);"></i> ${randomQuote}`;
    }
}

// 3. Automatic Daily Reset Logic (Subah uthte hi checkboxes khali milenge)
function checkDailyReset() {
    const todayStr = new Date().toDateString();
    let updated = false;

    habits = habits.map(h => {
        // Agar store ki gayi date aaj ki date se alag hai, toh check un-tick kar do
        if (h.lastDate !== todayStr && h.completedToday === true) {
            h.completedToday = false;
            updated = true;
        }
        return h;
    });

    if (updated) saveAndReload();
}

function addNewHabit() {
    const input = document.getElementById('habitInput');
    const name = input.value.trim();
    if (!name) return;

    const newHabit = {
        id: Date.now(),
        name: name,
        streak: 0,
        completedToday: false,
        lastDate: "",
        weekLog: [false, false, false, false, false, false, false]
    };

    habits.push(newHabit);
    saveAndReload();
    input.value = '';
}

function toggleStatus(id) {
    const today = new Date();
    const dayIdx = today.getDay();
    const dateStr = today.toDateString();

    habits = habits.map(h => {
        if (h.id === id) {
            h.completedToday = !h.completedToday;
            // Streak logic
            h.streak = h.completedToday ? (h.streak + 1) : Math.max(0, h.streak - 1);
            h.weekLog[dayIdx] = h.completedToday;
            h.lastDate = h.completedToday ? dateStr : "";
            if(h.completedToday) triggerConfetti();
        }
        return h;
    });
    saveAndReload();
}

function deleteRitual(id) {
    if(confirm("Delete this habit?")) {
        habits = habits.filter(h => h.id !== id);
        saveAndReload();
    }
}

function saveAndReload() {
    localStorage.setItem('habitProData', JSON.stringify(habits));
    renderRituals();
    if (typeof updateGraph === 'function') updateGraph();
}
function updateProgressBar() {
    const progressFill = document.getElementById('progressBar');
    const percentText = document.getElementById('progressPercent');
    const statusText = document.getElementById('progressStatus');

    if (!progressFill || habits.length === 0) {
        if(percentText) percentText.innerText = "0%";
        if(progressFill) progressFill.style.width = "0%";
        return;
    }

    // Total possible tasks in a week (Habits * 7 days)
    const totalPossible = habits.length * 7;
    // Current completed tasks
    const totalDone = habits.reduce((acc, h) => acc + h.weekLog.filter(x => x).length, 0);
    
    // Percentage calculation
    const percentage = Math.round((totalDone / totalPossible) * 100);

    // UI Update
    progressFill.style.width = `${percentage}%`;
    percentText.innerText = `${percentage}%`;

    // Status Message logic
    if (percentage === 0) statusText.innerText = "Let's get started! Complete your first task today.";
    else if (percentage < 30) statusText.innerText = "Good start! Keep the momentum going.";
    else if (percentage < 70) statusText.innerText = "You're doing great! More than halfway there.";
    else if (percentage < 100) statusText.innerText = "Almost a perfect week! Finish strong.";
    else statusText.innerText = "Incredible! 100% Consistency achieved. 🏆";
}


function saveAndReload() {
    localStorage.setItem('habitProData', JSON.stringify(habits));
    renderRituals();
    updateProgressBar(); 
    if (typeof updateGraph === 'function') updateGraph();
}


document.addEventListener('DOMContentLoaded', () => {
    checkDailyReset();
    renderRituals();
    displayQuote();
    updateProgressBar(); 
});

function renderRituals() {
    const container = document.getElementById('habitsContainer');
    if(!container) return;
    container.innerHTML = '';

    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const today = new Date().getDay();

    habits.forEach(h => {
        let bubbles = days.map((d, i) => 
            `<div class="day-b ${h.weekLog[i] ? 'done' : ''} ${i === today ? 'today' : ''}">${d}</div>`
        ).join('');

        const row = document.createElement('div');
        row.className = 'habit-row';
        row.innerHTML = `
            <div>
                <span style="font-weight:600; font-size:1.1rem">${h.name}</span>
                <div class="week-strip">${bubbles}</div>
            </div>
            <div style="display:flex; align-items:center; gap:20px;">
                <span style="color:var(--accent); font-weight:bold;">🔥 ${h.streak}</span>
                <button onclick="toggleStatus(${h.id})" class="check-circ ${h.completedToday ? 'active' : ''}">
                    <i class="fa-solid fa-check"></i>
                </button>
                <button onclick="deleteRitual(${h.id})" style="background:none; border:none; color:#f85149; cursor:pointer;"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        container.appendChild(row);
    });
}

function triggerConfetti() {
    if (typeof confetti === 'function') {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#8b5cf6', '#06b6d4'] });
    }
}


// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    checkDailyReset(); 
    renderRituals();   
    displayQuote();    
});