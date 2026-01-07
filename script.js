const now = new Date();
const year = now.getFullYear();
const month = now.getMonth();
const today = now.getDate();

const monthNames = [
    "Janeiro","Fevereiro","Março","Abril","Maio","Junho",
    "Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"
];

const daysInMonth = new Date(year, month + 1, 0).getDate();

document.getElementById("monthTitle").textContent =
    `🌙 ${monthNames[month]} ${year}`;

const habits = [
    { name: "Acordar às 5:00h", emoji: "⏰" },
    { name: "Fazer caminhada", emoji: "🚶‍♂️" },
    { name: "Café da manhã", emoji: "☕" },
    { name: "Obrigações", emoji: "📋" },
    { name: "Leitura", emoji: "📖" },
    { name: "Almoço", emoji: "🍽️" },
    { name: "Estudar", emoji: "🧠" },
    { name: "Academia", emoji: "🏋️‍♂️" },
    { name: "Estudar", emoji: "💻" },
    { name: "Dormir às 23:00h", emoji: "🌙" }
];

const tableHead = document.querySelector("#habitTable thead tr");
const tableBody = document.querySelector("#habitTable tbody");
const chartBars = document.getElementById("chartBars");

// Cabeçalho
for (let d = 1; d <= daysInMonth; d++) {
    const th = document.createElement("th");
    th.textContent = d;
    tableHead.appendChild(th);
}

// Tabela
habits.forEach((habit, h) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.className = "habit-name";
    nameCell.innerHTML = `<span>${habit.emoji}</span>${habit.name}`;
    row.appendChild(nameCell);

    for (let d = 1; d <= daysInMonth; d++) {
        const cell = document.createElement("td");
        const cb = document.createElement("input");
        cb.type = "checkbox";

        const key = `h${h}d${d}`;
        cb.checked = localStorage.getItem(key) === "true";

        cb.onchange = () => {
            localStorage.setItem(key, cb.checked);
            updateAll();
        };

        cell.appendChild(cb);
        row.appendChild(cell);
    }

    tableBody.appendChild(row);
});

// Progresso
function updateProgress() {
    let done = 0;
    const total = habits.length * daysInMonth;

    habits.forEach((_, h) => {
        for (let d = 1; d <= daysInMonth; d++) {
            if (localStorage.getItem(`h${h}d${d}`) === "true") done++;
        }
    });

    document.getElementById("progressText").textContent =
        Math.round((done / total) * 100) + "%";
}

// Streak
function updateStreak() {
    let streak = 0;

    for (let d = today; d >= 1; d--) {
        let full = true;
        for (let h = 0; h < habits.length; h++) {
            if (localStorage.getItem(`h${h}d${d}`) !== "true") {
                full = false;
                break;
            }
        }
        if (full) streak++;
        else break;
    }

    document.getElementById("streakText").textContent = `${streak} dias`;
}

// Gráfico
function updateChart() {
    chartBars.innerHTML = "";

    for (let d = 1; d <= daysInMonth; d++) {
        let count = 0;
        habits.forEach((_, h) => {
            if (localStorage.getItem(`h${h}d${d}`) === "true") count++;
        });

        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = `${(count / habits.length) * 100}%`;
        chartBars.appendChild(bar);
    }
}

function updateAll() {
    updateProgress();
    updateStreak();
    updateChart();
}

// Marcar tudo hoje
document.getElementById("markDayBtn").onclick = () => {
    habits.forEach((_, h) => {
        localStorage.setItem(`h${h}d${today}`, true);
    });
    location.reload();
};

// Reset
document.getElementById("resetBtn").onclick = () => {
    if (confirm("Resetar todo o mês?")) {
        habits.forEach((_, h) => {
            for (let d = 1; d <= daysInMonth; d++) {
                localStorage.removeItem(`h${h}d${d}`);
            }
        });
        location.reload();
    }
};

updateAll();