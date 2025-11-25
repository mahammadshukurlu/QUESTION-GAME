var startButton = document.querySelector(".start-button");
// Start button click event listener
startButton.addEventListener("click", function () {
  var isReady = confirm("Oyuna başlamağa hazırsınızmı?");
  if (isReady) {
    startQuiz();
  } else {
    alert("Siz hazırsınızsa, başlamaq üçün düyməni basın.");
  }
});
// Quiz questions array
const questions = [
  {
    question: "Sual 1: Norveçin paytaxtı hansıdır?",
    options: ["a) Oslo", "b) Stokholm", "c) Kopenhagen", "d) Helsinki"],
    correctAnswer: "Oslo",
    wrongMessage: "Yanlış cavab! Düzgün cavab Oslo-dur.",
  },
  {
    question: "Sual 2: Hansı planet Qırmızı Planet kimi tanınır?",
    options: ["a) Yer", "b) Mars", "c) Yupiter", "d) Venera"],
    correctAnswer: "Mars",
    wrongMessage: "Yanlış cavab! Düzgün cavab Mars-dir.",
  },
  {
    question: "Sual 3: Günəş sistemində ən böyük planet hansıdır?",
    options: ["a) Saturn", "b) Yupiter", "c) Uran", "d) Neptun"],
    correctAnswer: "Yupiter",
    wrongMessage: "Yanlış cavab! Düzgün cavab Yupiter-dir.",
  },
  {
    question: "Sual 4: Çin hansı qitədə yerləşir?",
    options: ["a) Avropa", "b) Asiya", "c) Afrika", "d) Cənubi Amerika"],
    correctAnswer: "Asiya",
    wrongMessage: "Yanlış cavab! Düzgün cavab Asiya-dir.",
  },
  {
    question: "Sual 5: Ən böyük okean hansıdır?",
    options: ["a) Atlantik", "b) Hind", "c) Sakit", "d) Arktik"],
    correctAnswer: "Sakit",
    wrongMessage: "Yanlış cavab! Düzgün cavab Sakit-dir.",
  },
  {
    question: "Sual 6: Hansı ölkə ən böyük əraziyə malikdir?",
    options: ["a) Kanada", "b) Rusiya", "c) Çin", "d) ABŞ"],
    correctAnswer: "Rusiya",
    wrongMessage: "Yanlış cavab! Düzgün cavab Rusiya-dir.",
  },
  {
    question: "Sual 7: Dünyanın ən dərin gölü hansıdır?",
    options: ["a) Baykal", "b) Tanganika", "c) Kaspian", "d) Viktoriya"],
    correctAnswer: "Baykal",
    wrongMessage: "Yanlış cavab! Düzgün cavab Baykal-dır.",
  },
  {
    question: "Sual 8: Hansı ölkə ən çox əhalisi olan ölkədir?",
    options: ["a) Hindistan", "b) ABŞ", "c) Çin", "d) İndoneziya"],
    correctAnswer: "Hindistan",
    wrongMessage: "Yanlış cavab! Düzgün cavab Hindistan-dır.",
  },
  {
    question: "Sual 9: Dünyanın ən uzun çayı hansıdır?",
    options: ["a) Nil", "b) Amazon", "c) Yangtze", "d) Mississippi"],
    correctAnswer: "Nil",
    wrongMessage: "Yanlış cavab! Düzgün cavab Nil-dir.",
  },
  {
    question: "Sual 10: Ən çox piramidalara sahib ölkə hansıdır?",
    options: ["a) Meksika", "b) Sudan", "c) Misir", "d) Peru"],
    correctAnswer: "Sudan",
    wrongMessage: "Yanlış cavab! Düzgün cavab Sudan-dır.",
  },
];

// Quiz state variables
let currentIndex = 0;
let score = 0;

function startQuiz() {
  currentIndex = 0;
  score = 0;
  showQuestion();
}
// Function to display questions and handle answers
function showQuestion() {
  if (currentIndex >= questions.length) {
    showResults();
    return;
  }
  // Display current question
  var questionObj = questions[currentIndex];
  var userAnswer = prompt(
    questionObj.question + "\n" + questionObj.options.join("\n")
  );

  if (!userAnswer) {
    alert(questionObj.wrongMessage);
    currentIndex++;
    showQuestion();
    return;
  }

  // İstifadəçinin cavabını təmizlə və kiçik hərfə çevir
  var userAnswerClean = userAnswer.trim().toLowerCase();
  var correctAnswerLower = questionObj.correctAnswer.toLowerCase();

  // Options array-dan düzgün cavabı tap
  var correctOption = questionObj.options.find(function (option) {
    return option.toLowerCase().includes(correctAnswerLower);
  });

  // Variant hərfini çıxar (məsələn: "b) Yupiter" -> "b")
  var correctLetter = correctOption ? correctOption.charAt(0) : "";

  // Yoxla: istifadəçi ya cavab adını, ya da variant hərfini yazdı
  if (
    userAnswerClean === correctAnswerLower ||
    userAnswerClean === correctLetter
  ) {
    alert("Düzgün cavab!");
    score++;
  } else {
    alert(questionObj.wrongMessage);
  }

  currentIndex++;
  showQuestion();
}

// Function to display final results
function showResults() {
  if (score === questions.length) {
    alert("🎉 Təbriklər! Bütün suallara düzgün cavab verdiniz! 🏆");
  } else if (score >= questions.length / 2) {
    alert(
      "👍 Yaxşı iş! Sizin nəticəniz: " +
        score +
        " / " +
        questions.length +
        " ✅"
    );
  } else {
    alert(
      "💪 Daha çox çalışın! Sizin nəticəniz: " +
        score +
        " / " +
        questions.length +
        " 📚"
    );
  }
  alert(
    "🎮 Oyun bitdi! Sizin nəticəniz: " +
      score +
      " / " +
      questions.length +
      " 🎯"
  );
}
// End of script.js
