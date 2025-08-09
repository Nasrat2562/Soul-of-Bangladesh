// Quiz Variables
let currentQuestionIndex = 0;
let score = 0;
let selectedQuestions = [];
let userAnswers = [];

// DOM Elements
const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const nextButton = document.getElementById('next-btn');
const resultElement = document.getElementById('result');

// Initialize Quiz
function initQuiz() {
  try {
    // Select 5 random questions
    selectedQuestions = getRandomQuestions(5);
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = Array(selectedQuestions.length).fill(null);
    
    resultElement.innerHTML = '';
    nextButton.classList.add('hidden');
    
    showQuestion();
  } catch (error) {
    console.error('Quiz initialization failed:', error);
    resultElement.innerHTML = '<p>কুইজ লোড করতে সমস্যা হয়েছে। পরে আবার চেষ্টা করুন।</p>';
  }
}

// Get random questions
function getRandomQuestions(count) {
  if (!quizQuestions || quizQuestions.length === 0) {
    throw new Error('No questions available');
  }
  
  // Fisher-Yates shuffle algorithm
  const shuffled = [...quizQuestions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

// Show current question with accessibility improvements
function showQuestion() {
  const currentQuestion = selectedQuestions[currentQuestionIndex];
  questionElement.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
  questionElement.setAttribute('aria-live', 'polite');
  
  optionsElement.innerHTML = '';
  
  currentQuestion.options.forEach((option, index) => {
    const li = document.createElement('li');
    li.textContent = option;
    li.setAttribute('role', 'button');
    li.setAttribute('tabindex', '0');
    
    if (userAnswers[currentQuestionIndex] !== null) {
      if (index === currentQuestion.answer) {
        li.classList.add('correct');
        li.setAttribute('aria-label', `${option} - সঠিক উত্তর`);
      } else if (index === userAnswers[currentQuestionIndex] && index !== currentQuestion.answer) {
        li.classList.add('wrong');
        li.setAttribute('aria-label', `${option} - ভুল উত্তর`);
      }
    } else {
      li.addEventListener('click', () => selectAnswer(index));
      li.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectAnswer(index);
        }
      });
    }
    
    optionsElement.appendChild(li);
  });
}

// Handle answer selection
function selectAnswer(selectedIndex) {
  const currentQuestion = selectedQuestions[currentQuestionIndex];
  userAnswers[currentQuestionIndex] = selectedIndex;
  
  const options = optionsElement.querySelectorAll('li');
  options.forEach((option, index) => {
    option.style.pointerEvents = 'none';
    option.setAttribute('aria-disabled', 'true');
    
    if (index === selectedIndex) {
      option.classList.add('selected');
    }
    
    if (index === currentQuestion.answer) {
      option.classList.add('correct');
    }
    
    if (index === selectedIndex && index !== currentQuestion.answer) {
      option.classList.add('wrong');
    }
  });
  
  if (selectedIndex === currentQuestion.answer) {
    score++;
  }
  
  nextButton.classList.remove('hidden');
  nextButton.focus();
}

// Next button click handler
nextButton.addEventListener('click', () => {
  currentQuestionIndex++;
  
  if (currentQuestionIndex < selectedQuestions.length) {
    nextButton.classList.add('hidden');
    showQuestion();
  } else {
    showResult();
  }
});

// Show final result with improved email validation
function showResult() {
  let resultHTML = `
    <h3>কুইজ সম্পন্ন!</h3>
    <p>আপনার স্কোর: ${score} / ${selectedQuestions.length}</p>
    <h4>প্রশ্ন পর্যালোচনা:</h4>
  `;
  
  selectedQuestions.forEach((question, index) => {
    const userAnswerIndex = userAnswers[index];
    const isCorrect = userAnswerIndex === question.answer;
    
    resultHTML += `
      <div class="question-review ${isCorrect ? 'correct-review' : 'wrong-review'}">
        <p><strong>প্রশ্ন ${index + 1}:</strong> ${question.question}</p>
        <p>আপনার উত্তর: ${question.options[userAnswerIndex]}</p>
        ${!isCorrect ? `<p>সঠিক উত্তর: ${question.options[question.answer]}</p>` : ''}
      </div>
    `;
  });
  
  resultElement.innerHTML = resultHTML;
  questionElement.textContent = '';
  optionsElement.innerHTML = '';
  nextButton.classList.add('hidden');
}


// Initialize quiz when page loads
document.addEventListener('DOMContentLoaded', initQuiz);

// Add your quiz questions here
const quizQuestions = [
      {
        question: "টোল শিক্ষা ব্যবস্থা প্রধানত কোন ভাষায় শিক্ষা দিত?",
        options: ["সংস্কৃত", "আরবি", "ফার্সি", "ইংরেজি"],
        answer: 0
      },
      {
        question: "মক্তব শিক্ষার প্রধান উদ্দেশ্য কী ছিল?",
        options: ["কোরআন শিক্ষা", "গণিত শিক্ষা", "ইতিহাস শিক্ষা", "বিজ্ঞান শিক্ষা"],
        answer: 0
      },
      {
        question: "বাংলাদেশে প্রথম আয়ুর্বেদিক মেডিকেল কলেজ কোনটি?",
        options: ["ঢাকা আয়ুর্বেদিক মেডিকেল কলেজ", "চট্টগ্রাম আয়ুর্বেদিক মেডিকেল কলেজ", 
                 "খুলনা আয়ুর্বেদিক মেডিকেল কলেজ", "রাজশাহী আয়ুর্বেদিক মেডিকেল কলেজ"],
        answer: 0
      },
            {
        question: "টোল শিক্ষা ব্যবস্থা প্রধানত কোন ভাষায় শিক্ষা দিত?",
        options: ["সংস্কৃত", "আরবি", "ফার্সি", "ইংরেজি"],
        answer: 0
      },
      {
        question: "মক্তব শিক্ষার প্রধান উদ্দেশ্য কী ছিল?",
        options: ["কোরআন শিক্ষা", "গণিত শিক্ষা", "ইতিহাস শিক্ষা", "বিজ্ঞান শিক্ষা"],
        answer: 0
      },
      {
        question: "পাঠশালায় প্রধানত কারা শিক্ষা গ্রহণ করত?",
        options: ["শুধু ছাত্ররা", "শুধু ছাত্রীরা", "ছাত্র-ছাত্রী উভয়ই", "শুধু বয়স্করা"],
        answer: 2
      },
      {
        question: "মাদ্রাসা শিক্ষায় কোন বিষয়টি অন্তর্ভুক্ত ছিল না?",
        options: ["ইসলামিক আইন", "জ্যোতির্বিদ্যা", "চিকিৎসা বিজ্ঞান", "নৃতত্ত্ব"],
        answer: 3
      },
      {
        question: "লোক শিক্ষার প্রধান মাধ্যম কী ছিল?",
        options: ["পাঠ্যবই", "গান ও গল্প", "অনলাইন ক্লাস", "পত্রিকা"],
        answer: 1
      },
      {
        question: "বাংলা বর্ণমালায় স্বরবর্ণ কয়টি?",
        options: ["৯টি", "১১টি", "১৫টি", "৭টি"],
        answer: 1
      },
      {
        question: "গারো সম্প্রদায়ের ভাষা কোন ভাষা পরিবারের অন্তর্গত?",
        options: ["ইন্দো-ইউরোপীয়", "সিনো-তিব্বতি", "দ্রাবিড়", "আফ্রো-এশিয়াটিক"],
        answer: 1
      },
      {
        question: "মারমা বর্ণমালা কোন লিপি থেকে উদ্ভূত?",
        options: ["দেবনাগরী", "ব্রাহ্মী", "বর্মী", "গ্রীক"],
        answer: 2
      },
      {
        question: "বাংলাদেশে প্রথম প্রাথমিক শিক্ষা জাতীয়করণ করেন কে?",
        options: ["বঙ্গবন্ধু শেখ মুজিবুর রহমান", "জিয়াউর রহমান", "হুসেইন মুহাম্মদ এরশাদ", "খন্দকার মোশতাক আহমেদ"],
        answer: 0
      },
      {
        question: "শান্তিনিকেতন কোথায় অবস্থিত?",
        options: ["ঢাকায়", "কলকাতায়", "বোলপুরে", "খুলনায়"],
        answer: 2
      },
      {
        question: "কাজী নজরুল ইসলামকে কী উপাধি দেওয়া হয়?",
        options: ["বিদ্রোহী কবি", "রোমান্টিক কবি", "প্রকৃতির কবি", "দার্শনিক কবি"],
        answer: 0
      },
      {
        question: "ড. মুহম্মদ শহীদুল্লাহর প্রধান অবদান কোন ক্ষেত্রে?",
        options: ["গণিত", "ভাষাবিজ্ঞান", "রসায়ন", "চিকিৎসা বিজ্ঞান"],
        answer: 1
      },
      {
        question: "বেগম রোকেয়া প্রধানত কী জন্য পরিচিত?",
        options: ["নারী শিক্ষা", "কৃষি উন্নয়ন", "শিল্প বিপ্লব", "রাজনৈতিক আন্দোলন"],
        answer: 0
      },
      {
        question: "স্যার জগদীশ চন্দ্র বসু কী আবিষ্কার করেন?",
        options: ["রেডিও", "ক্রেস্কোগ্রাফ", "টেলিভিশন", "কম্পিউটার"],
        answer: 1
      },
      {
        question: "ড. কুদরাত-এ-খুদা কোন কমিশনের চেয়ারম্যান ছিলেন?",
        options: ["শিক্ষা কমিশন", "স্বাস্থ্য কমিশন", "কৃষি কমিশন", "শিল্প কমিশন"],
        answer: 0
      },
      {
        question: "আহ্ছানউল্লা ইঞ্জিনিয়ারিং কলেজ কোথায় অবস্থিত?",
        options: ["ঢাকায়", "চট্টগ্রামে", "খুলনায়", "রাজশাহীতে"],
        answer: 0
      },
      {
        question: "টোল শিক্ষায় প্রধানত কোন ধর্মের শিক্ষা দেওয়া হত?",
        options: ["হিন্দু ধর্ম", "ইসলাম ধর্ম", "বৌদ্ধ ধর্ম", "খ্রিস্টান ধর্ম"],
        answer: 0
      },
      {
        question: "মক্তব সাধারণত কোথায় অবস্থিত থাকত?",
        options: ["মন্দিরে", "মসজিদে", "গির্জায়", "পাঠাগারে"],
        answer: 1
      },
      {
        question: "পাঠশালায় প্রধানত কোন বয়সের শিক্ষার্থীরা পড়ত?",
        options: ["শিশুরা", "কিশোররা", "যুবকরা", "বয়স্করা"],
        answer: 0
      },
      {
        question: "মাদ্রাসা শিক্ষায় কোন বিষয়টি অন্তর্ভুক্ত ছিল?",
        options: ["হাদিস", "উপনিষদ", "বেদ", "পুরাণ"],
        answer: 0
      },
      {
        question: "লোক শিক্ষার মাধ্যমে প্রধানত কী শেখানো হত?",
        options: ["প্রযুক্তি", "সাংস্কৃতিক মূল্যবোধ", "বিদেশি ভাষা", "আধুনিক বিজ্ঞান"],
        answer: 1
      },
      {
        question: "বাংলা বর্ণমালায় ব্যঞ্জনবর্ণ কয়টি?",
        options: ["৩২টি", "৩৯টি", "৪২টি", "৩৫টি"],
        answer: 1
      },
      {
        question: "গারো ভাষা লিখতে কোন বর্ণমালা ব্যবহার করা হয়?",
        options: ["ল্যাটিন", "আরবি", "সিরিলিক", "চীনা"],
        answer: 0
      },
      {
        question: "মারমা ভাষার লিপি কোন দিক থেকে লেখা হয়?",
        options: ["ডান থেকে বাম", "বাম থেকে ডান", "উপর থেকে নিচ", "নিচ থেকে উপর"],
        answer: 1
      },
      {
        question: "বাংলাদেশের সংবিধান প্রথম কোন ভাষায় লেখা হয়?",
        options: ["ইংরেজি", "বাংলা", "উর্দু", "আরবি"],
        answer: 1
      },
      // Add 25 more questions following the same pattern
      {
        question: "বাংলাদেশে প্রথম বিশ্ববিদ্যালয় কোনটি?",
        options: ["ঢাকা বিশ্ববিদ্যালয়", "রাজশাহী বিশ্ববিদ্যালয়", "চট্টগ্রাম বিশ্ববিদ্যালয়", "জাহাঙ্গীরনগর বিশ্ববিদ্যালয়"],
        answer: 0
      },
      {
        question: "বাংলা সাহিত্যের প্রথম মহিলা কবি কে?",
        options: ["বেগম রোকেয়া", "সুফিয়া কামাল", "চন্দ্রাবতী", "মহাদেবী বর্মা"],
        answer: 2
      }
    ];