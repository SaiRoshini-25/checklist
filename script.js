// Load saved data from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let subjects = JSON.parse(localStorage.getItem("subjects")) || [];
let projects = JSON.parse(localStorage.getItem("projects")) || [];
let notes = JSON.parse(localStorage.getItem("notes")) || [];
let dsaProblems = JSON.parse(localStorage.getItem("dsaProblems")) || [];
let careerApps = JSON.parse(localStorage.getItem("careerApps")) || [];
let gameStatsDefaults = {
    rpsWins: 0,
    rpsLosses: 0,
    rpsDraws: 0,
    guessBest: null,
    tttWins: 0,
    tttLosses: 0,
    tttDraws: 0
};
let gameStats = {
    ...gameStatsDefaults,
    ...(JSON.parse(localStorage.getItem("gameStats")) || {})
};
let coreTracker = JSON.parse(localStorage.getItem("coreTracker")) || {
    os: false,
    dbms: false,
    cn: false,
    oop: false,
    aptitude: false
};
let sudokuUser = JSON.parse(localStorage.getItem("sudokuUser")) || Array(81).fill("");

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("subjects", JSON.stringify(subjects));
    localStorage.setItem("projects", JSON.stringify(projects));
    localStorage.setItem("notes", JSON.stringify(notes));
    localStorage.setItem("dsaProblems", JSON.stringify(dsaProblems));
    localStorage.setItem("careerApps", JSON.stringify(careerApps));
    localStorage.setItem("gameStats", JSON.stringify(gameStats));
    localStorage.setItem("coreTracker", JSON.stringify(coreTracker));
    localStorage.setItem("sudokuUser", JSON.stringify(sudokuUser));
}

function addTask() {
    let input = document.getElementById("taskInput");
    if (!input) return;
    let task = input.value.trim();
    if (task === "") return;
    tasks.push(task);
    input.value = "";
    save();
    render();
}

function addSubject() {
    let input = document.getElementById("subjectInput");
    if (!input) return;
    let subject = input.value.trim();
    if (subject === "") return;
    subjects.push(subject);
    input.value = "";
    save();
    render();
}

function addProject() {
    let input = document.getElementById("projectInput");
    if (!input) return;
    let project = input.value.trim();
    if (project === "") return;
    projects.push(project);
    input.value = "";
    save();
    render();
}

function addNote() {
    let noteTitle = document.getElementById("noteTitle");
    let noteContent = document.getElementById("noteContent");
    if (!noteTitle || !noteContent) return;

    let title = noteTitle.value.trim();
    let content = noteContent.value.trim();
    if (title === "" && content === "") return;

    notes.push({
        title: title || "Untitled Note",
        content
    });

    noteTitle.value = "";
    noteContent.value = "";
    save();
    render();
}

function addDSAProblem() {
    let problemNameLink = document.getElementById("problemNameLink");
    let problemTopic = document.getElementById("problemTopic");
    let problemDifficulty = document.getElementById("problemDifficulty");
    let problemStatus = document.getElementById("problemStatus");
    let problemInsight = document.getElementById("problemInsight");
    let problemTime = document.getElementById("problemTime");
    let problemSpace = document.getElementById("problemSpace");
    let problemMistakes = document.getElementById("problemMistakes");

    if (!problemNameLink || !problemTopic || !problemDifficulty || !problemStatus) return;

    let name = problemNameLink.value.trim();
    let topic = problemTopic.value.trim();
    let difficulty = problemDifficulty.value;
    let status = problemStatus.value;
    let insight = problemInsight ? problemInsight.value.trim() : "";
    let time = problemTime ? problemTime.value.trim() : "";
    let space = problemSpace ? problemSpace.value.trim() : "";
    let mistakes = problemMistakes ? problemMistakes.value.trim() : "";

    // Keep fields optional, but avoid fully empty saves.
    let hasAnyValue =
        name !== "" ||
        topic !== "" ||
        difficulty !== "" ||
        status !== "" ||
        insight !== "" ||
        time !== "" ||
        space !== "" ||
        mistakes !== "";
    if (!hasAnyValue) return;

    dsaProblems.push({
        problemNameLink: name,
        problemTopic: topic,
        problemDifficulty: difficulty,
        problemStatus: status,
        problemInsight: insight,
        problemTime: time,
        problemSpace: space,
        problemMistakes: mistakes
    });

    problemNameLink.value = "";
    problemTopic.value = "";
    problemDifficulty.value = "";
    problemStatus.value = "";
    if (problemInsight) problemInsight.value = "";
    if (problemTime) problemTime.value = "";
    if (problemSpace) problemSpace.value = "";
    if (problemMistakes) problemMistakes.value = "";
    save();
    render();
}

function addCareerApp() {
    let companyInput = document.getElementById("companyInput");
    let roleInput = document.getElementById("roleInput");
    let appStatusInput = document.getElementById("appStatusInput");
    let appDateInput = document.getElementById("appDateInput");
    let appNoteInput = document.getElementById("appNoteInput");
    if (!companyInput || !roleInput || !appStatusInput || !appDateInput || !appNoteInput) return;

    let company = companyInput.value.trim();
    let role = roleInput.value.trim();
    if (company === "" || role === "") return;

    careerApps.push({
        company,
        role,
        status: appStatusInput.value,
        date: appDateInput.value || "-",
        note: appNoteInput.value.trim() || "-"
    });

    companyInput.value = "";
    roleInput.value = "";
    appDateInput.value = "";
    appNoteInput.value = "";
    save();
    render();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    save();
    render();
}

function deleteSubject(index) {
    subjects.splice(index, 1);
    save();
    render();
}

function deleteProject(index) {
    projects.splice(index, 1);
    save();
    render();
}

function deleteNote(index) {
    notes.splice(index, 1);
    save();
    render();
}

function deleteDSAProblem(index) {
    dsaProblems.splice(index, 1);
    save();
    render();
}

function deleteCareerApp(index) {
    careerApps.splice(index, 1);
    save();
    render();
}

function toggleCoreTopic(key) {
    if (!(key in coreTracker)) return;
    coreTracker[key] = !coreTracker[key];
    save();
    render();
}

let guessTarget = Math.floor(Math.random() * 100) + 1;
let guessAttempts = 0;
let tttBoard = Array(9).fill("");
let tttGameOver = false;
let tttResultText = "Your turn (X).";
let sudokuPuzzle = [
    5, 3, 0, 0, 7, 0, 0, 0, 0,
    6, 0, 0, 1, 9, 5, 0, 0, 0,
    0, 9, 8, 0, 0, 0, 0, 6, 0,
    8, 0, 0, 0, 6, 0, 0, 0, 3,
    4, 0, 0, 8, 0, 3, 0, 0, 1,
    7, 0, 0, 0, 2, 0, 0, 0, 6,
    0, 6, 0, 0, 0, 0, 2, 8, 0,
    0, 0, 0, 4, 1, 9, 0, 0, 5,
    0, 0, 0, 0, 8, 0, 0, 7, 9
];
let sudokuSolution = [
    5, 3, 4, 6, 7, 8, 9, 1, 2,
    6, 7, 2, 1, 9, 5, 3, 4, 8,
    1, 9, 8, 3, 4, 2, 5, 6, 7,
    8, 5, 9, 7, 6, 1, 4, 2, 3,
    4, 2, 6, 8, 5, 3, 7, 9, 1,
    7, 1, 3, 9, 2, 4, 8, 5, 6,
    9, 6, 1, 5, 3, 7, 2, 8, 4,
    2, 8, 7, 4, 1, 9, 6, 3, 5,
    3, 4, 5, 2, 8, 6, 1, 7, 9
];

function playRPS(userChoice) {
    let options = ["Rock", "Paper", "Scissors"];
    let computerChoice = options[Math.floor(Math.random() * options.length)];
    let result = "";

    if (userChoice === computerChoice) {
        result = "Draw";
        gameStats.rpsDraws += 1;
    } else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {
        result = "You win";
        gameStats.rpsWins += 1;
    } else {
        result = "You lose";
        gameStats.rpsLosses += 1;
    }

    let rpsResult = document.getElementById("rpsResult");
    if (rpsResult) {
        rpsResult.innerText =
            "You: " + userChoice + " | Computer: " + computerChoice + " | " + result;
    }

    save();
    render();
}

function submitGuess() {
    let guessInput = document.getElementById("guessInput");
    let guessResult = document.getElementById("guessResult");
    if (!guessInput || !guessResult) return;

    let value = Number(guessInput.value);
    if (!value || value < 1 || value > 100) {
        guessResult.innerText = "Enter a number between 1 and 100.";
        return;
    }

    guessAttempts += 1;

    if (value === guessTarget) {
        guessResult.innerText = "Correct in " + guessAttempts + " attempt(s).";
        if (gameStats.guessBest === null || guessAttempts < gameStats.guessBest) {
            gameStats.guessBest = guessAttempts;
        }
        save();
    } else if (value < guessTarget) {
        guessResult.innerText = "Too low. Try higher.";
    } else {
        guessResult.innerText = "Too high. Try lower.";
    }

    guessInput.value = "";
    render();
}

function resetGuessGame() {
    guessTarget = Math.floor(Math.random() * 100) + 1;
    guessAttempts = 0;
    let guessResult = document.getElementById("guessResult");
    if (guessResult) guessResult.innerText = "New number generated. Start guessing.";
    render();
}

function renderSudoku() {
    let sudokuGrid = document.getElementById("sudokuGrid");
    if (!sudokuGrid) return;

    sudokuGrid.innerHTML = "";
    for (let i = 0; i < 81; i++) {
        let fixedValue = sudokuPuzzle[i];
        let cell = document.createElement("div");
        cell.className = "sudoku-cell";

        if (fixedValue !== 0) {
            cell.className += " fixed";
            cell.innerText = fixedValue;
        } else {
            let input = document.createElement("input");
            input.className = "sudoku-input";
            input.maxLength = 1;
            input.value = sudokuUser[i] || "";
            input.oninput = function () {
                let cleaned = input.value.replace(/[^1-9]/g, "").slice(0, 1);
                input.value = cleaned;
                sudokuUser[i] = cleaned;
                save();
            };
            cell.appendChild(input);
        }
        sudokuGrid.appendChild(cell);
    }
}

function checkSudoku() {
    let correct = 0;
    let totalEditable = 0;
    let filled = 0;
    for (let i = 0; i < 81; i++) {
        if (sudokuPuzzle[i] === 0) {
            totalEditable += 1;
            let value = Number(sudokuUser[i] || 0);
            if (value !== 0) filled += 1;
            if (value === sudokuSolution[i]) correct += 1;
        }
    }
    let sudokuResult = document.getElementById("sudokuResult");
    if (!sudokuResult) return;

    if (filled === 0) {
        sudokuResult.innerText = "Fill some cells first.";
    } else if (correct === totalEditable && filled === totalEditable) {
        sudokuResult.innerText = "Perfect. Sudoku solved.";
    } else {
        sudokuResult.innerText = "Correct cells: " + correct + " / " + totalEditable;
    }
}

function resetSudoku() {
    sudokuUser = Array(81).fill("");
    save();
    renderSudoku();
    let sudokuResult = document.getElementById("sudokuResult");
    if (sudokuResult) sudokuResult.innerText = "Sudoku reset.";
}

function revealSudoku() {
    for (let i = 0; i < 81; i++) {
        if (sudokuPuzzle[i] === 0) sudokuUser[i] = String(sudokuSolution[i]);
    }
    save();
    renderSudoku();
    let sudokuResult = document.getElementById("sudokuResult");
    if (sudokuResult) sudokuResult.innerText = "Solution revealed.";
}

function getTTTWinner(board) {
    let lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    for (let line of lines) {
        let [a, b, c] = line;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
    }
    return null;
}

function renderTTT() {
    let tttBoardEl = document.getElementById("tttBoard");
    if (!tttBoardEl) return;

    tttBoardEl.innerHTML = "";
    for (let i = 0; i < 9; i++) {
        let btn = document.createElement("button");
        btn.className = "ttt-cell";
        btn.innerText = tttBoard[i];
        btn.disabled = tttGameOver || tttBoard[i] !== "";
        btn.onclick = function () {
            playTTT(i);
        };
        tttBoardEl.appendChild(btn);
    }

    let tttResult = document.getElementById("tttResult");
    if (tttResult) tttResult.innerText = tttResultText;
}

function playTTT(index) {
    if (tttGameOver || tttBoard[index] !== "") return;

    tttBoard[index] = "X";
    let winner = getTTTWinner(tttBoard);
    if (winner === "X") {
        tttResultText = "You win.";
        tttGameOver = true;
        gameStats.tttWins += 1;
        save();
        render();
        return;
    }

    if (!tttBoard.includes("")) {
        tttResultText = "Draw.";
        tttGameOver = true;
        gameStats.tttDraws += 1;
        save();
        render();
        return;
    }

    let empty = [];
    for (let i = 0; i < 9; i++) {
        if (tttBoard[i] === "") empty.push(i);
    }
    let computerMove = empty[Math.floor(Math.random() * empty.length)];
    tttBoard[computerMove] = "O";

    winner = getTTTWinner(tttBoard);
    if (winner === "O") {
        tttResultText = "Computer wins.";
        tttGameOver = true;
        gameStats.tttLosses += 1;
    } else if (!tttBoard.includes("")) {
        tttResultText = "Draw.";
        tttGameOver = true;
        gameStats.tttDraws += 1;
    } else {
        tttResultText = "Your turn (X).";
    }

    save();
    render();
}

function resetTTT() {
    tttBoard = Array(9).fill("");
    tttGameOver = false;
    tttResultText = "Your turn (X).";
    renderTTT();
}

function renderSimpleList(listId, data, deleteFnName) {
    let list = document.getElementById(listId);
    if (!list) return;
    list.innerHTML = "";

    data.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = item + " <button onclick='" + deleteFnName + "(" + index + ")'>Delete</button>";
        list.appendChild(li);
    });
}

function render() {
    renderSimpleList("taskList", tasks, "deleteTask");
    renderSimpleList("subjectList", subjects, "deleteSubject");
    renderSimpleList("projectList", projects, "deleteProject");

    let dsaProblemList = document.getElementById("dsaProblemList");
    if (dsaProblemList) {
        dsaProblemList.innerHTML = "";
        dsaProblems.forEach((entry, index) => {
            let card = document.createElement("div");
            card.className = "entry-card";
            card.innerHTML =
                "<h3>" + entry.problemNameLink + "</h3>" +
                "<p><strong>Topic/Pattern:</strong> " + entry.problemTopic + "</p>" +
                "<p><strong>Difficulty:</strong> " + (entry.problemDifficulty || "-") + " | <strong>Status:</strong> " + (entry.problemStatus || "-") + "</p>" +
                "<p><strong>Key Insight/Approach:</strong> " + (entry.problemInsight || "-") + "</p>" +
                "<p><strong>Complexity:</strong> Time: " + (entry.problemTime || "-") + ", Space: " + (entry.problemSpace || "-") + "</p>" +
                "<p><strong>Key Mistakes:</strong> " + (entry.problemMistakes || "-") + "</p>" +
                "<button onclick='deleteDSAProblem(" + index + ")'>Delete</button>";
            dsaProblemList.appendChild(card);
        });
    }

    let dsaProgressList = document.getElementById("dsaProgressList");
    if (dsaProgressList) {
        dsaProgressList.innerHTML = "";
        dsaProblems.forEach((entry) => {
            let card = document.createElement("div");
            card.className = "entry-card";
            card.innerHTML =
                "<h3>" + (entry.problemNameLink || "Untitled DSA Entry") + "</h3>" +
                "<p><strong>Topic/Pattern:</strong> " + entry.problemTopic + "</p>" +
                "<p><strong>Difficulty:</strong> " + (entry.problemDifficulty || "-") + " | <strong>Status:</strong> " + (entry.problemStatus || "-") + "</p>" +
                "<p><strong>Key Insight/Approach:</strong> " + (entry.problemInsight || "-") + "</p>" +
                "<p><strong>Complexity:</strong> Time: " + (entry.problemTime || "-") + ", Space: " + (entry.problemSpace || "-") + "</p>" +
                "<p><strong>Key Mistakes:</strong> " + (entry.problemMistakes || "-") + "</p>";
            dsaProgressList.appendChild(card);
        });
    }

    let noteList = document.getElementById("noteList");
    if (noteList) {
        noteList.innerHTML = "";
        notes.forEach((entry, index) => {
            let card = document.createElement("div");
            card.className = "entry-card";
            card.innerHTML =
                "<h3>" + entry.title + "</h3>" +
                "<p>" + (entry.content || "-") + "</p>" +
                "<button onclick='deleteNote(" + index + ")'>Delete</button>";
            noteList.appendChild(card);
        });
    }

    let careerAppList = document.getElementById("careerAppList");
    if (careerAppList) {
        careerAppList.innerHTML = "";
        careerApps.forEach((entry, index) => {
            let card = document.createElement("div");
            card.className = "entry-card";
            card.innerHTML =
                "<h3>" + entry.company + " - " + entry.role + "</h3>" +
                "<p><strong>Status:</strong> " + entry.status + "</p>" +
                "<p><strong>Date:</strong> " + entry.date + "</p>" +
                "<p><strong>Note:</strong> " + entry.note + "</p>" +
                "<button onclick='deleteCareerApp(" + index + ")'>Delete</button>";
            careerAppList.appendChild(card);
        });
    }

    let coreTrackerBox = document.getElementById("coreTracker");
    if (coreTrackerBox) {
        let labels = [
            ["os", "Operating Systems"],
            ["dbms", "DBMS"],
            ["cn", "Computer Networks"],
            ["oop", "OOP"],
            ["aptitude", "Aptitude"]
        ];
        coreTrackerBox.innerHTML = labels.map((item) => {
            let key = item[0];
            let label = item[1];
            let checked = coreTracker[key] ? "checked" : "";
            return "<p><label><input type='checkbox' " + checked + " onchange=\"toggleCoreTopic('" + key + "')\"> " + label + "</label></p>";
        }).join("");
    }

    let rpsWins = document.getElementById("rpsWins");
    let rpsLosses = document.getElementById("rpsLosses");
    let rpsDraws = document.getElementById("rpsDraws");
    let guessAttemptsEl = document.getElementById("guessAttempts");
    let guessBest = document.getElementById("guessBest");
    if (rpsWins) rpsWins.innerText = gameStats.rpsWins;
    if (rpsLosses) rpsLosses.innerText = gameStats.rpsLosses;
    if (rpsDraws) rpsDraws.innerText = gameStats.rpsDraws;
    if (guessAttemptsEl) guessAttemptsEl.innerText = guessAttempts;
    if (guessBest) guessBest.innerText = gameStats.guessBest === null ? "-" : gameStats.guessBest;
    let tttWins = document.getElementById("tttWins");
    let tttLosses = document.getElementById("tttLosses");
    let tttDraws = document.getElementById("tttDraws");
    if (tttWins) tttWins.innerText = gameStats.tttWins;
    if (tttLosses) tttLosses.innerText = gameStats.tttLosses;
    if (tttDraws) tttDraws.innerText = gameStats.tttDraws;

    renderSudoku();
    renderTTT();

    updateProgress();
}

function updateProgress() {
    let dsaCount = dsaProblems.length;
    let total = tasks.length + dsaCount + subjects.length + projects.length + notes.length + careerApps.length;

    let progressText = document.getElementById("progressText");
    if (progressText) {
        progressText.innerText =
            "Tasks: " + tasks.length +
            " | DSA Entries: " + dsaCount +
            " | Subjects Studied: " + subjects.length +
            " | Projects: " + projects.length +
            " | Notes: " + notes.length +
            " | Applications: " + careerApps.length +
            " | Total Entries: " + total;
    }

    let statTasks = document.getElementById("statTasks");
    let statDsa = document.getElementById("statDsa");
    let statSubjects = document.getElementById("statSubjects");
    let statProjects = document.getElementById("statProjects");
    let statNotes = document.getElementById("statNotes");
    let statApps = document.getElementById("statApps");
    let statTotal = document.getElementById("statTotal");

    if (statTasks) statTasks.innerText = tasks.length;
    if (statDsa) statDsa.innerText = dsaCount;
    if (statSubjects) statSubjects.innerText = subjects.length;
    if (statProjects) statProjects.innerText = projects.length;
    if (statNotes) statNotes.innerText = notes.length;
    if (statApps) statApps.innerText = careerApps.length;
    if (statTotal) statTotal.innerText = total;
}

render();
