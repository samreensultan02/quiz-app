// ----------------- Firebase Config -----------------
var firebaseConfig = {
  apiKey: "AIzaSyDKmGBTodEIqf0Xx7NzRtSU-ACQrub4HNA",
  authDomain: "quiz-app-5f291.firebaseapp.com",
  databaseURL: "https://quiz-app-5f291-default-rtdb.firebaseio.com/",
  projectId: "quiz-app-5f291",
  storageBucket: "quiz-app-5f291.firebasestorage.app",
  messagingSenderId: "296091475931",
  appId: "1:296091475931:web:d2930dd29eee28cd6851fe"
};
firebase.initializeApp(firebaseConfig);
var database = firebase.database();

// ----------------- Quiz Questions -----------------
var questions = [
  {
    question: "Q1: HTML Stands for?",
    option1: "Hyper Text Markup Language",
    option2: "Hyper Tech Markup Language",
    option3: "Hyper Touch Markup Language",
    corrAnswer: "Hyper Text Markup Language"
  },
  {
    question: "Q2: CSS Stands for?",
    option1: "Cascoding Style Sheets",
    option2: "Cascading Style Sheets",
    option3: "Cascating Style Sheets",
    corrAnswer: "Cascading Style Sheets"
  },
  {
    question: "Q3: Which tag is used for most large heading?",
    option1: "<h6>",
    option2: "<h2>",
    option3: "<h1>",
    corrAnswer: "<h1>"
  },
  {
    question: "Q4: Which tag is used to make element unique?",
    option1: "id",
    option2: "class",
    option3: "label",
    corrAnswer: "id"
  },
  {
    question: "Q5: Any element assigned with id, can be selected in CSS by?",
    option1: "by # tag",
    option2: "by @ tag",
    option3: "by & tag",
    corrAnswer: "by # tag"
  },
  {
    question: "Q6: CSS can be used with ______ methods?",
    option1: "8",
    option2: "3",
    option3: "4",
    corrAnswer: "3"
  },
  {
    question: "Q7: In JS variable types are?",
    option1: "6",
    option2: "3",
    option3: "8",
    corrAnswer: "8"
  },
  {
    question: "Q8: In array we can use key name and value?",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "False"
  },
  {
    question: "Q9: toFixed() is used to define length of decimal?",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "True"
  },
  {
    question: "Q10: push() method is used to add element in the start of array?",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "False"
  }
];

// ----------------- DOM Elements -----------------
var quesElement = document.getElementById("ques");
var opt1 = document.getElementById("option1");
var opt2 = document.getElementById("option2");
var opt3 = document.getElementById("option3");
var nextBtn = document.getElementById("btn");

var index = 0;
var score = 0;
var totalMin = 2;
var totalSec = 0;

// ----------------- Show Question -----------------
function showQuestion() {
  if (index < questions.length) {
    var q = questions[index];
    quesElement.innerText = q.question;
    opt1.innerText = q.option1;
    opt2.innerText = q.option2;
    opt3.innerText = q.option3;
  }
}
showQuestion();

// ----------------- Timer -----------------
function startTimer() {
  var timeElement = document.getElementById("time");
  var timer = setInterval(function () {
    if (totalMin === 0 && totalSec === 0) {
      clearInterval(timer);
      endQuiz();
    } else {
      if (totalSec === 0) {
        totalMin--;
        totalSec = 59;
      } else {
        totalSec--;
      }
    }

    var formattedSec = totalSec < 10 ? "0" + totalSec : totalSec;
    var formattedMin = totalMin < 10 ? "0" + totalMin : totalMin;
    timeElement.innerText = formattedMin + ":" + formattedSec;
  }, 1000);
}
startTimer();

// ----------------- Next Question -----------------
function next() {
  var allInputs = document.getElementsByTagName("input");
  var userAnswer = "";

  for (var i = 0; i < allInputs.length; i++) {
    if (allInputs[i].checked) {
      var userSelectedValue = allInputs[i].value;
      var selectedOption = questions[index]["option" + userSelectedValue];
      var correctOption = questions[index]["corrAnswer"];
      if (selectedOption === correctOption) {
        score++;
      }
      userAnswer = selectedOption;
      allInputs[i].checked = false;
    }
  }

  // Save current question result to Firebase
  firebase.database().ref("quizResults").push({
    question: questions[index].question,
    selectedAnswer: userAnswer || "No Answer",
    correctAnswer: questions[index].corrAnswer,
    timestamp: new Date().toISOString()
  });

  index++;
  nextBtn.disabled = true;

  if (index >= questions.length) {
    // Save total score
    firebase.database().ref("quizResults").push({
      totalScore: score,
      totalQuestions: questions.length,
      completedAt: new Date().toISOString()
    });
    endQuiz();
  } else {
    showQuestion();
  }
}

// ----------------- End Quiz -----------------
function endQuiz() {
  Swal.fire({
    title: "Quiz Completed!",
    text: "Your score: " + score + " / " + questions.length,
    icon: "success",
  });
}

// ----------------- Enable Next Button -----------------
function tigger() {
  nextBtn.disabled = false;
}