const questions = [
    {
        question: "اولین چیزی که با دیدن من باید بگی چیه؟ 😌",
        answers: [
            "سلام",
            "عه چه آدم جذابی 😎",
            "چرا اینقدر خفنی؟ 😂",
            "همه موارد بالا"
        ],
        correct: 3
    },
    {
        question: "اگه بگم بریم کافه، بهترین جواب چیه؟ ☕",
        answers: [
            "نه",
            "بذار یه وقت دیگه",
            "آره بریم 😍",
            "نمی‌دونم"
        ],
        correct: 2
    },
    {
        question: "به نظرت این سایت برای چی ساخته شده؟ 🤔",
        answers: [
            "تمرین HTML",
            "یه شوخی بامزه",
            "درخواست دیت",
            "همه موارد 😂"
        ],
        correct: 3
    },
    {
        question: "بهترین رنگ دنیا؟ 🎨",
        answers: [
            "آبی",
            "صورتی",
            "مشکی",
            "رنگی که تو دوست داری 😌"
        ],
        correct: 3
    },
    {
        question: "آخرین سوال... آماده‌ای؟ ❤️",
        answers: [
            "آره",
            "صددرصد",
            "بزن بریم",
            "همه موارد"
        ],
        correct: 3
    }
];

const funnyMessages = [
    "🤨 مطمئنی؟",
    "😂 اوه اوه...",
    "😎 بد نبود...",
    "❤️ هنوز امید هست...",
    "😏 جالب شد...",
    "🔥 داری خوب پیش میری...",
    "🥹 این یکی سخت بود..."
];

let current = 0;
let score = 0;

const home = document.querySelector(".home");
const quiz = document.querySelector(".quiz");
const result = document.querySelector(".result");

const questionEl = document.querySelector(".question");
const answersEl = document.querySelector(".answers");
const counter = document.querySelector(".counter");
const bar = document.querySelector(".bar");
const message = document.querySelector(".message");

function startGame() {

    home.style.display = "none";
    quiz.style.display = "block";

    renderQuestion();

}

function renderQuestion() {

    const q = questions[current];

    counter.innerHTML = `سوال ${current + 1} از ${questions.length}`;

    bar.style.width = ((current + 1) / questions.length) * 100 + "%";

    questionEl.innerHTML = q.question;

    answersEl.innerHTML = "";

    message.innerHTML = "";

    q.answers.forEach((answer, index) => {

        const btn = document.createElement("button");

        btn.className = "answer";

        btn.innerHTML = answer;

        btn.onclick = () => choose(index);

        answersEl.appendChild(btn);

    });

}

function choose(index) {

    const q = questions[current];

    if (index === q.correct) {

        score++;

        message.innerHTML = "✅ درست جواب دادی.";

    } else {

        message.innerHTML = "❌ اوپس... این یکی اشتباه بود 😂";

    }

    setTimeout(() => {

        current++;

        if (current < questions.length) {

            message.innerHTML = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];

            setTimeout(renderQuestion, 400);

        } else {

            showResult();

        }

    }, 900);

}

function showResult() {

    quiz.style.display = "none";

    result.style.display = "block";

    document.querySelector(".score").innerHTML = `امتیاز تو: ${score} از ${questions.length}`;

    let text = "";

    if (score === questions.length) {

        text = `
عههههه 😳<br><br>

همه سوالارو درست جواب دادی!<br>

انتظار نداشتم اینقدر زرنگ باشی 😂❤️<br><br>

ولی هنوزم دوست دارم یه شانس بهم بدی...
`;

    } else if (score >= 3) {

        text = `
بد نبود! 😌❤️<br><br>

به نظر میاد یه چیزایی ازم میدونی...<br>

حالا نظرت درباره یه دیت چیه؟ ☕
`;

    } else {

        text = `
خب مشخصه هنوز باید بیشتر منو بشناسی 😂<br><br>

به نظرم بهترین راهش یه دیت دوستانه‌ست 😌❤️
`;

    }

    document.querySelector(".finalText").innerHTML = text;

}

const popup = document.querySelector(".popup");
const popupText = document.getElementById("popupText");

document.querySelector(".yes").onclick = () => {

    popup.style.display = "flex";

    popupText.innerHTML = `
🥹❤️<br><br>

یعنی قبول کردی؟<br>

قول میدم خوش بگذره ☕🍰
`;

    confetti();

};

document.querySelector(".close").onclick = () => {

    popup.style.display = "none";

};

const noBtn = document.querySelector(".no");

function moveButton() {

    const area = document.querySelector(".buttons");

    const maxX = area.clientWidth - noBtn.offsetWidth;

    const maxY = 120;

    const x = Math.random() * maxX;

    const y = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

}

noBtn.addEventListener("mouseenter", moveButton);
noBtn.addEventListener("touchstart", moveButton);

noBtn.addEventListener("click", () => {

    popup.style.display = "flex";

    popupText.innerHTML = `
😂😂😂<br><br>

فکر کردی به همین راحتیا میشه دکمه رد رو گرفت؟<br><br>

شوخی کردم 😌<br>
تصمیم آخر کاملاً با خودته ❤️
`;

});

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (12 + Math.random() * 28) + "px";

    heart.style.animationDuration = (6 + Math.random() * 8) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 15000);

}

setInterval(createHeart, 350);

function confetti() {

    for (let i = 0; i < 120; i++) {

        const piece = document.createElement("div");

        piece.style.position = "fixed";
        piece.style.width = "8px";
        piece.style.height = "8px";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-20px";
        piece.style.borderRadius = "50%";
        piece.style.pointerEvents = "none";
        piece.style.background = `hsl(${Math.random() * 360},90%,60%)`;
        piece.style.zIndex = "999";

        document.body.appendChild(piece);

        const duration = 2500 + Math.random() * 1500;

        piece.animate([
            {
                transform: "translateY(0) rotate(0deg)"
            },
            {
                transform: `translate(${(Math.random() - .5) * 300}px,110vh) rotate(${720 + Math.random() * 720}deg)`
            }
        ], {
            duration: duration,
            easing: "cubic-bezier(.2,.8,.2,1)"
        });

        setTimeout(() => piece.remove(), duration);

    }

}
// =======================
// افکت تایپ شدن متن
// =======================

const originalRender = renderQuestion;

renderQuestion = function () {

    const q = questions[current];

    counter.innerHTML = `سوال ${current + 1} از ${questions.length}`;

    bar.style.width = ((current + 1) / questions.length) * 100 + "%";

    answersEl.innerHTML = "";

    message.innerHTML = "";

    questionEl.innerHTML = "";

    let i = 0;

    const typing = setInterval(() => {

        questionEl.innerHTML += q.question.charAt(i);

        i++;

        if (i >= q.question.length) {

            clearInterval(typing);

            q.answers.forEach((answer, index) => {

                const btn = document.createElement("button");

                btn.className = "answer";

                btn.style.opacity = 0;

                btn.innerHTML = answer;

                btn.onclick = () => choose(index);

                answersEl.appendChild(btn);

                setTimeout(() => {

                    btn.style.transition = ".35s";
                    btn.style.opacity = 1;

                }, index * 120);

            });

        }

    }, 35);

};

// =======================
// تغییر رنگ پس زمینه
// =======================

const gradients = [

    "linear-gradient(135deg,#0f172a,#020617)",

    "linear-gradient(135deg,#1e1b4b,#020617)",

    "linear-gradient(135deg,#0b132b,#111827)",

    "linear-gradient(135deg,#111827,#1f2937)",

    "linear-gradient(135deg,#041c32,#000814)"

];

let bg = 0;

setInterval(() => {

    bg++;

    document.body.style.background = gradients[bg % gradients.length];

}, 7000);

// =======================
// افکت موس
// =======================

document.addEventListener("mousemove", e => {

    const glow = document.createElement("div");

    glow.style.position = "fixed";
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
    glow.style.width = "10px";
    glow.style.height = "10px";
    glow.style.borderRadius = "50%";
    glow.style.background = "#00d4ff";
    glow.style.pointerEvents = "none";
    glow.style.opacity = ".6";
    glow.style.filter = "blur(2px)";
    glow.style.zIndex = "999";

    document.body.appendChild(glow);

    glow.animate([
        { transform: "scale(1)", opacity: .7 },
        { transform: "scale(5)", opacity: 0 }
    ], {
        duration: 700
    });

    setTimeout(() => glow.remove(), 700);

});


// <!-- ----------------------------https://github.com/im-mahan----------------------------------- -->
