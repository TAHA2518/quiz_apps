
var firebaseConfig = {
  apiKey: "AIzaSyD5k-8I357iG6nTNSQz2KNC7GZlDhhnfLU",
  authDomain: "quizapplication-7d0eb.firebaseapp.com",
  databaseURL: "https://quizapplication-7d0eb-default-rtdb.firebaseio.com",
  projectId: "quizapplication-7d0eb",
  storageBucket: "quizapplication-7d0eb.firebasestorage.app",
  messagingSenderId: "159248927277",
  appId: "1:159248927277:web:26eb13270fe403b68b06a4",
  measurementId: "G-T3MG7K7DWB"
};

firebase.initializeApp(firebaseConfig);
var db = firebase.database();

var questions = [
  {
    question: "Q1: HTML Stands for?",
    option1: "Hyper Text Markup Language",
    option2: "Hyper Tech Markup Language",
    option3: "Hyper Touch Markup Language",
    corrAnswer: "Hyper Text Markup Language",
  },
  {
    question: "CSS Stands for",
    option1: "Cascoding Style Sheets",
    option2: "Cascading Style Sheets",
    option3: "Cascating Style Sheets",
    corrAnswer: "Cascading Style Sheets",
  },
  {
    question: "Which tag is used for most large heading",
    option1: "<h6>",
    option2: "<h2>",
    option3: "<h1>",
    corrAnswer: "<h1>",
  },
  {
    question: "Which tag is used to make element unique ",
    option1: "id",
    option2: "class",
    option3: "label",
    corrAnswer: "id",
  },
  {
    question: "Any element assigned with id, can be get in css ",
    option1: "by # tag",
    option2: "by @ tag",
    option3: "by & tag",
    corrAnswer: "by # tag",
  },
  {
    question: "CSS can be used with ______ methods ",
    option1: "8",
    option2: "3",
    option3: "4",
    corrAnswer: "3",
  },
  {
    question: "In JS variable types are ____________ ",
    option1: "6",
    option2: "3",
    option3: "8",
    corrAnswer: "8",
  },
  {
    question: "In array we can use key name and value ",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "False",
  },
  {
    question: "toFixed() is used to define length of decimal ",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "True",
  },
  {
    question: "push() method is used to add element in the start of array ",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "False",
  },
];

var quesElement = document.getElementById("ques");
var option1 = document.getElementById("opt1");
var option2 = document.getElementById("opt2");
var option3 = document.getElementById("opt3");
var nextBtn = document.getElementById("btn");

var index = 0;
var score = 0;
var min = 1;
var sec = 59;

var userId = "user_" + Math.floor(Math.random() * 1000000);

function timer() {
  var pElement = document.getElementById("time");
  pElement.innerHTML = min + ":" + sec;
  sec--;

  if (sec < 0) {
    min--;
    sec = 59;

    if (min < 0) {
      min = 1;
      sec = 59;
      nextQuestion();
    }
  }
}

setInterval(timer, 1000);

function nextQuestion() {
  var inputs = document.getElementsByTagName("input");
  var userSelectedValue;

  min = 1;
  sec = 59;
  timer();

  for (var i = 0; i < inputs.length; i++) {
    if (inputs[i].checked) {
      userSelectedValue = inputs[i].value;
      inputs[i].checked = false;

      var chosenOption = questions[index - 1]["option" + userSelectedValue];
      var correctAnswer = questions[index - 1]["corrAnswer"];

      db.ref("quizResponses/" + userId + "/answers").push({
        question: questions[index - 1].question,
        selected: chosenOption,
        correctAnswer: correctAnswer,
        isCorrect: chosenOption === correctAnswer
      });

      if (chosenOption === correctAnswer) {
        score++;
      }

      nextBtn.disabled = true;
    }
  }

  if (index >= questions.length) {
    var percentage = ((score / questions.length) * 100).toFixed(2);

    db.ref("quizResponses/" + userId + "/result").set({
      totalQuestions: questions.length,
      correctAnswers: score,
      percentage: percentage + "%",
      date: new Date().toLocaleString()
    });

    if (percentage <= 30.0) {
      Swal.fire({
        icon: "error",
        title: "Need Improvement",
        text: percentage + "%",
      });
    } else if (percentage <= 60.0) {
      Swal.fire({
        icon: "success",
        title: "Good Performance",
        text: percentage + "%",
      });
    } else {
      Swal.fire({
        icon: "success",
        title: "Excellent",
        text: percentage + "%",
      });
    }
  } else {
    quesElement.innerText = questions[index].question;
    option1.innerText = questions[index].option1;
    option2.innerText = questions[index].option2;
    option3.innerText = questions[index].option3;
    index++;
  }
}

function trigger() {
  nextBtn.disabled = false;
}

nextQuestion();
