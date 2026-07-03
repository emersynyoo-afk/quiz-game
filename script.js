// ==========================================
// QUIZ GAME
// Part 1 - Setup & Screen Management
// ==========================================

// ---------- Screens ----------

const loginScreen = document.getElementById("login-screen");
const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const loadingScreen = document.getElementById("loading-screen");

// ---------- Login ----------

const usernameInput = document.getElementById("username");
const continueBtn = document.getElementById("continueBtn");
const welcomeText = document.getElementById("welcomeText");

// ---------- Quiz ----------

const difficultyLabel = document.getElementById("difficultyLabel");
const scoreLabel = document.getElementById("scoreLabel");
const timerLabel = document.getElementById("timerLabel");

const questionText = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answer");

const feedback = document.getElementById("feedback");
const progress = document.getElementById("progress");

// ---------- Result ----------

const finalScore = document.getElementById("finalScore");
const playAgain = document.getElementById("playAgain");

// ---------- Difficulty Buttons ----------

const difficultyButtons =
    document.querySelectorAll(".difficulty");

// ==========================================
// Variables
// ==========================================

let username = "";

let selectedDifficulty = "";

let questions = [];

let currentQuestions = [];

let currentQuestion = 0;

let score = 0;

let timer = 15;

let timerInterval = null;

const builtInQuestions = [
    {
        number: "1",
        difficulty: "Easy",
        topic: "Math",
        type: "Multiple Choice",
        question: "What is 2 + 2?",
        choices: ["3", "4", "5", "6"],
        answer: "4",
        points: 10
    },
    {
        number: "2",
        difficulty: "Easy",
        topic: "Science",
        type: "Multiple Choice",
        question: "What planet do we live on?",
        choices: ["Mars", "Earth", "Venus", "Jupiter"],
        answer: "Earth",
        points: 10
    },
    {
        number: "3",
        difficulty: "Easy",
        topic: "General",
        type: "Multiple Choice",
        question: "How many days are in a week?",
        choices: ["5", "6", "7", "8"],
        answer: "7",
        points: 10
    },
    {
        number: "4",
        difficulty: "Easy",
        topic: "Geography",
        type: "Multiple Choice",
        question: "What is the capital of France?",
        choices: ["Berlin", "Paris", "Rome", "Madrid"],
        answer: "Paris",
        points: 10
    },
    {
        number: "5",
        difficulty: "Medium",
        topic: "History",
        type: "Multiple Choice",
        question: "Who was the first President of the United States?",
        choices: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"],
        answer: "George Washington",
        points: 15
    },
    {
        number: "6",
        difficulty: "Medium",
        topic: "General",
        type: "Multiple Choice",
        question: "Which language runs in the browser?",
        choices: ["Python", "Java", "JavaScript", "C++"],
        answer: "JavaScript",
        points: 15
    },
    {
        number: "7",
        difficulty: "Medium",
        topic: "Science",
        type: "Multiple Choice",
        question: "What gas do plants need for photosynthesis?",
        choices: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        answer: "Carbon Dioxide",
        points: 15
    },
    {
        number: "8",
        difficulty: "Hard",
        topic: "Math",
        type: "Multiple Choice",
        question: "What is 12 ÷ 3?",
        choices: ["2", "3", "4", "6"],
        answer: "4",
        points: 20
    },
    {
        number: "9",
        difficulty: "Hard",
        topic: "History",
        type: "Multiple Choice",
        question: "In which year did World War II end?",
        choices: ["1943", "1945", "1947", "1950"],
        answer: "1945",
        points: 20
    },
    {
        number: "10",
        difficulty: "Hard",
        topic: "Science",
        type: "Multiple Choice",
        question: "What is the chemical symbol for water?",
        choices: ["O2", "H2O", "CO2", "NaCl"],
        answer: "H2O",
        points: 20
    }
];

// ==========================================
// Screen Function
// ==========================================

function showScreen(screen){

    loginScreen.classList.remove("active");
    homeScreen.classList.remove("active");
    quizScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    loadingScreen.classList.remove("active");

    screen.classList.add("active");

}

// ==========================================
// Reset Quiz
// ==========================================

function resetQuiz(){

    currentQuestion = 0;

    score = 0;

    timer = 15;

    scoreLabel.textContent = "0";

    feedback.textContent = "";

    clearInterval(timerInterval);

}

// ==========================================
// Continue Button
// ==========================================

continueBtn.addEventListener("click", () => {

    username = usernameInput.value.trim();

    if(username === ""){

        alert("Please enter a username.");

        return;

    }

    welcomeText.textContent =
        `Welcome, ${username}!`;

    showScreen(homeScreen);

});

// ==========================================
// Press Enter
// ==========================================

usernameInput.addEventListener("keydown", e=>{

    if(e.key==="Enter"){

        continueBtn.click();

    }

});

// ==========================================
// Difficulty Buttons
// ==========================================

difficultyButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        selectedDifficulty =
            button.dataset.difficulty;

        difficultyLabel.textContent =
            selectedDifficulty;

        resetQuiz();

        showScreen(loadingScreen);

        // Part 2 will load the CSV
        loadQuestions();

    });

});

// ==========================================
// Play Again
// ==========================================

playAgain.addEventListener("click",()=>{

    showScreen(homeScreen);

});

// ==========================================
// Placeholder Functions
// (Implemented in later parts)
// ==========================================

function loadQuestions(){}

function startQuiz(){}

function displayQuestion(){}

function nextQuestion(){}

function checkAnswer(){}

function finishQuiz(){}

// ==========================================
// Part 2 - Load CSV
// ==========================================

function loadQuestions(){

    try{

        questions = builtInQuestions.map(question => ({ ...question }));

        const matchingQuestions = questions.filter(question =>

            question.difficulty.toLowerCase() ===
            selectedDifficulty.toLowerCase()

        );

        const otherQuestions = questions.filter(question =>

            question.difficulty.toLowerCase() !==
            selectedDifficulty.toLowerCase()

        );

        currentQuestions = [...matchingQuestions, ...otherQuestions]
            .slice(0, 10);

        shuffle(currentQuestions);

        if(currentQuestions.length === 0){

            alert("No questions found!");

            showScreen(homeScreen);

            return;

        }

        startQuiz();

    }

    catch(error){

        console.error(error);

        alert("Unable to load questions.");

        showScreen(homeScreen);

    }

}

// ==========================================
// Parse CSV
// ==========================================

function parseCSV(csv){

    const lines = csv.trim().split("\n");

    const headers = lines[0].split(",");

    const data = [];

    for(let i=1;i<lines.length;i++){

        const row = splitCSV(lines[i]);

        if(row.length < headers.length)
            continue;

        data.push({

            number: row[0],

            difficulty: row[1],

            topic: row[2],

            type: row[3],

            question: row[4],

            choices: row[5]
                .split(",")
                .map(choice=>choice.trim()),

            answer: row[6].trim(),

            points: Number(row[7])

        });

    }

    return data;

}

// ==========================================
// Handles commas inside quotes
// ==========================================

function splitCSV(line){

    const result=[];

    let current="";

    let insideQuotes=false;

    for(let i=0;i<line.length;i++){

        const char=line[i];

        if(char === '"'){

            insideQuotes=!insideQuotes;

            continue;

        }

        if(char === "," && !insideQuotes){

            result.push(current);

            current="";

        }

        else{

            current+=char;

        }

    }

    result.push(current);

    return result;

}

// ==========================================
// Shuffle Questions
// ==========================================

function shuffle(array){

    for(let i=array.length-1;i>0;i--){

        const j=Math.floor(Math.random()*(i+1));

        [array[i],array[j]]=
        [array[j],array[i]];

    }

}
// ==========================================
// Part 3 - Quiz Logic
// ==========================================

function startQuiz(){

    currentQuestion = 0;

    score = 0;

    scoreLabel.textContent = score;

    showScreen(quizScreen);

    displayQuestion();

}

// ==========================================
// Display Question
// ==========================================

function displayQuestion(){

    clearInterval(timerInterval);

    feedback.textContent = "";

    timer = 15;

    timerLabel.textContent = timer;

    timerLabel.className = "safe";

    const q = currentQuestions[currentQuestion];

    progress.textContent =
        `Question ${currentQuestion + 1} of ${currentQuestions.length}`;

    questionText.textContent = q.question;

    answerButtons.forEach((button,index)=>{

        button.disabled = false;

        button.classList.remove("correct");
        button.classList.remove("wrong");

        button.textContent = q.choices[index] || "";

        button.onclick = () =>{

            checkAnswer(index);

        };

    });

    startTimer();

}

// ==========================================
// Timer
// ==========================================

function startTimer(){

    timerInterval = setInterval(()=>{

        timer--;

        timerLabel.textContent = timer;

        if(timer <= 10){

            timerLabel.className = "warning";

        }

        if(timer <= 5){

            timerLabel.className = "danger";

        }

        if(timer <= 0){

            clearInterval(timerInterval);

            timeoutQuestion();

        }

    },1000);

}

// ==========================================
// Time Ran Out
// ==========================================

function timeoutQuestion(){

    answerButtons.forEach(button=>{

        button.disabled = true;

    });

    feedback.textContent =

        "⏰ Time's Up!";

    feedback.className = "wrongText";

    const correctAnswer =
        currentQuestions[currentQuestion].answer;

    answerButtons.forEach(button=>{

        if(button.textContent.trim() === correctAnswer){

            button.classList.add("correct");

        }

    });

    setTimeout(nextQuestion,1500);

}
// ==========================================
// Part 4 - Answer Checking & Quiz Flow
// ==========================================

function checkAnswer(selectedIndex){

    clearInterval(timerInterval);

    const question =
        currentQuestions[currentQuestion];

    const selectedAnswer =
        question.choices[selectedIndex];

    const correctAnswer =
        question.answer;

    answerButtons.forEach(button=>{

        button.disabled = true;

    });

    if(selectedAnswer.trim() === correctAnswer.trim()){

        score += question.points;

        scoreLabel.textContent = score;

        scoreLabel.classList.add("pop");

        setTimeout(()=>{

            scoreLabel.classList.remove("pop");

        },300);

        feedback.textContent = "✅ Correct!";

        feedback.className = "correctText";

        answerButtons[selectedIndex]
            .classList.add("correct");

    }

    else{

        feedback.textContent = "❌ Incorrect!";

        feedback.className = "wrongText";

        answerButtons[selectedIndex]
            .classList.add("wrong");

        answerButtons.forEach(button=>{

            if(button.textContent.trim() === correctAnswer){

                button.classList.add("correct");

            }

        });

    }

    setTimeout(nextQuestion,1500);

}

// ==========================================
// Next Question
// ==========================================

function nextQuestion(){

    currentQuestion++;

    if(currentQuestion >= currentQuestions.length){

        finishQuiz();

        return;

    }

    displayQuestion();

}

// ==========================================
// Finish Quiz
// ==========================================

function finishQuiz(){

    clearInterval(timerInterval);

    showScreen(resultScreen);

    const totalPoints =
        currentQuestions.reduce((sum,q)=>

            sum + Number(q.points),

        0);

    finalScore.innerHTML =

        `
        <h2>${username}</h2>

        <p>You scored</p>

        <h1>${score}</h1>

        <p>out of ${totalPoints} points</p>
        `;

}

// ==========================================
// Utility
// ==========================================

function disableAnswers(){

    answerButtons.forEach(button=>{

        button.disabled = true;

    });

}

function enableAnswers(){

    answerButtons.forEach(button=>{

        button.disabled = false;

        button.classList.remove("correct");
        button.classList.remove("wrong");

    });

}
// ==========================================
// Part 5 - Finishing Touches
// ==========================================

// ---------- Shuffle Answer Choices ----------

function shuffleChoices(question){

    const correct = question.answer;

    const choices = [...question.choices];

    for(let i = choices.length - 1; i > 0; i--){

        const j = Math.floor(Math.random() * (i + 1));

        [choices[i], choices[j]] =
        [choices[j], choices[i]];

    }

    question.choices = choices;

    question.answer = correct;

}

// ---------- Keyboard Controls ----------

document.addEventListener("keydown",e=>{

    if(!quizScreen.classList.contains("active"))
        return;

    if(e.key==="1")
        answerButtons[0].click();

    if(e.key==="2")
        answerButtons[1].click();

    if(e.key==="3")
        answerButtons[2].click();

    if(e.key==="4")
        answerButtons[3].click();

    if(e.key.toLowerCase()==="a")
        answerButtons[0].click();

    if(e.key.toLowerCase()==="b")
        answerButtons[1].click();

    if(e.key.toLowerCase()==="c")
        answerButtons[2].click();

    if(e.key.toLowerCase()==="d")
        answerButtons[3].click();

});

// ---------- Restart Quiz ----------

playAgain.addEventListener("click",()=>{

    clearInterval(timerInterval);

    currentQuestion = 0;

    score = 0;

    timer = 15;

    scoreLabel.textContent = 0;

    usernameInput.value = "";

    showScreen(homeScreen);

});

// ---------- Prevent Double Clicking ----------

answerButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        answerButtons.forEach(btn=>{

            btn.disabled = true;

        });

    });

});

// ---------- Update Progress Bar ----------

function updateProgressBar(){

    const bar =
        document.getElementById("progressBar");

    if(!bar)
        return;

    const percent =

        ((currentQuestion+1)/
        currentQuestions.length)*100;

    bar.style.width = percent+"%";

}

// ---------- Save High Score ----------

function saveHighScore(){

    const previous =
        localStorage.getItem("highScore");

    if(previous===null || score>Number(previous)){

        localStorage.setItem(

            "highScore",

            score

        );

    }

}

// ---------- Display High Score ----------

function showHighScore(){

    const high =

        localStorage.getItem("highScore") || 0;

    console.log(

        "High Score:",

        high

    );

}

// ---------- Improve Finish Screen ----------

const oldFinishQuiz = finishQuiz;

finishQuiz = function(){

    saveHighScore();

    oldFinishQuiz();

    showHighScore();

};

// ---------- Call Progress Bar ----------

const oldDisplayQuestion = displayQuestion;

displayQuestion = function(){

    oldDisplayQuestion();

    updateProgressBar();

};

console.log("Quiz Game Ready!");