/* ===== العناصر ===== */
const intro = document.getElementById("intro");
const game = document.getElementById("game");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const resultEl = document.getElementById("result");
const resultTitle = document.getElementById("result-title");
const resultText = document.getElementById("result-text");

/* ===== بيانات الأسئلة ===== */
const questions = [
  {
    q: "انتشر ترند سلبي فجأة… وش أول خطوة تسويها؟",
    a: [
      { text: "أتأكد من المصدر", type: "هادئ" },
      { text: "أشرحه للناس", type: "تحليلي" },
      { text: "أعيد صياغته إبداعيًا", type: "مبدع" },
      { text: "أراقب الأثر", type: "استراتيجي" }
    ]
  },
  {
    q: "أكثر شيء يشدك بالمحتوى؟",
    a: [
      { text: "الفكرة", type: "مبدع" },
      { text: "الرسالة", type: "هادئ" },
      { text: "الأرقام", type: "تحليلي" },
      { text: "التوقيت", type: "استراتيجي" }
    ]
  },
  {
    q: "لو بتبدأ محتوى جديد، أول شيء تفكر فيه؟",
    a: [
      { text: "القيمة", type: "هادئ" },
      { text: "الجمهور", type: "استراتيجي" },
      { text: "الأسلوب", type: "مبدع" },
      { text: "التحليل", type: "تحليلي" }
    ]
  },
  {
    q: "وش تحب أكثر بالإعلام؟",
    a: [
      { text: "التأثير", type: "مبدع" },
      { text: "الوضوح", type: "هادئ" },
      { text: "البيانات", type: "تحليلي" },
      { text: "إدارة الصورة", type: "استراتيجي" }
    ]
  },
  {
    q: "كيف تحب يكون حضورك؟",
    a: [
      { text: "هادئ وواثق", type: "هادئ" },
      { text: "مبتكر", type: "مبدع" },
      { text: "مدروس", type: "تحليلي" },
      { text: "مؤثر", type: "استراتيجي" }
    ]
  }
];

/* ===== متغيرات ===== */
let currentIndex = 0;
let score = {};

/* ===== بداية اللعبة ===== */
game.classList.add("hidden");
resultEl.classList.add("hidden");

function startGame() {
  intro.classList.add("hidden");
  game.classList.remove("hidden");
  loadQuestion();
}

/* ===== تحميل السؤال ===== */
function loadQuestion() {
  questionEl.textContent = questions[currentIndex].q;
  answersEl.innerHTML = "";

  questions[currentIndex].a.forEach(answer => {
    const btn = document.createElement("button");
    btn.textContent = answer.text;

    btn.addEventListener("click", () => {
      selectAnswer(answer.type);
    });

    answersEl.appendChild(btn);
  });
}

/* ===== اختيار إجابة ===== */
function selectAnswer(type) {
  score[type] = (score[type] || 0) + 1;
  currentIndex++;

  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

/* ===== عرض النتيجة ===== */
function showResult() {
  game.classList.add("hidden");
  resultEl.classList.remove("hidden");

  const finalType = Object.keys(score).reduce((a, b) =>
    score[a] > score[b] ? a : b
  );

  const titles = {
    "هادئ": "صانع التأثير الهادئ",
    "مبدع": "المبدع الإعلامي",
    "تحليلي": "المحلل الإعلامي",
    "استراتيجي": "المخطط الإعلامي"
  };

  resultTitle.textContent = `أنت: ${titles[finalType]}`;

  resultText.innerHTML = `
    مكانك الطبيعي لصناعة الأثر هو
    <strong>مبادرة أُسُس الإعلامية</strong>.
    <br><br>
    شاركنا نتيجتك على هاشتاق
    <br>
    <span class="hashtag">#أنا_أساس</span>
  `;
}
