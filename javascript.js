




window.addEventListener('DOMContentLoaded', () => { 
    const spaceBg = document.getElementById('space-bg');
    if (!spaceBg) return;

    // توليد 80 نجمة متوهجة ومتحركة
    for (let i = 0; i < 80; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        const size = Math.random() * 3.5 + 2;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.animationDuration = `${Math.random() * 2 + 1.5}s`;
        star.style.animationDelay = `${Math.random() * 2}s`;
        spaceBg.appendChild(star);
    }

    // توليد 5 شهب سريعة
    for (let j = 0; j < 5; j++) {
        const meteor = document.createElement('div');
        meteor.classList.add('shooting-star');
        meteor.style.top = `${Math.random() * 50 + 10}%`;
        meteor.style.left = `${Math.random() * 40 + 55}%`;
        meteor.style.animationDuration = `${Math.random() * 1.5 + 2.5}s`;
        meteor.style.animationDelay = `${j * 1.4}s`;
        spaceBg.appendChild(meteor);
    }
});




window.addEventListener('DOMContentLoaded', () => {
    const rocket = document.getElementById('delivery-rocket');
    if (rocket) {
        setTimeout(() => {
            rocket.style.display = 'none';
        }, 2000);
    }
});


let studentName = "";
let studentAge = "";
let studentGrade = "";
let userAvatarUrl = "https://flaticon.com"; // صورة رائد فضاء افتراضية

// 1. دالة فحص الخانات الثلاث لفتح أو قفل الزر
function checkProfileInputs() {
    const name = document.getElementById('studentName').value.trim();
    const age = document.getElementById('studentAge').value.trim();
    const grade = document.getElementById('studentGrade').value.trim();
    const btn = document.getElementById('profileBtn');

    if (name !== "" && age !== "" && grade !== "") {
        btn.disabled = false; // فتح الزر
        btn.innerText = `Launch SpaceTour, ${name} 🚀`;
    } else {
        btn.disabled = true; // قفل الزر
        btn.innerText = "Please fill all fields 🌟";
    }
}

// 2. دالة اختيار الصورة الشخصية (اختياري)
const avatarInput = document.getElementById('avatarUpload');
if (avatarInput) {
    avatarInput.addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (file) {
            userAvatarUrl = URL.createObjectURL(file);
            document.querySelector('.avatar-upload-btn').innerText = "✅ Photo Selected!";
        }
    });
}

function handlePhotoSelect(event) {
    const file = event.target.files[0]; // قراءة أول صورة اختارها المستخدم
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        userAvatarUrl = e.target.result; // تحديث رابط الصورة بالصورة المختارة
        document.getElementById('cardAvatar').src = userAvatarUrl; // وضعها داخل البطاقة

        const label = document.getElementById('avatarLabel');
        if (label) label.innerText = "✅ Photo Added!";
    };
    reader.readAsDataURL(file);
}

// 3. دالة الانتقال عند الضغط على زر الانطلاق
const profileBtn = document.getElementById('profileBtn');
if (profileBtn) {
    profileBtn.addEventListener('click', function() {
        studentName = document.getElementById('studentName').value.trim();
        studentAge = document.getElementById('studentAge').value.trim();
        studentGrade = document.getElementById('studentGrade').value.trim();

        // إخفاء شاشة الدخول استعداداً لعرض بطاقة الهوية وشاشة المواد
        document.getElementById('welcome-screen').style.display = 'none';
        alert(`🎉 Welcome aboard SpaceTour, ${studentName}! Ready to add your subjects!`);
    });
}

// ==========================================
// 1. توليد النجوم المتوهجة المتحركة والشهب السريعة
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    const spaceBg = document.getElementById('space-bg');
    if (!spaceBg) return;

    // توليد 80 نجمة متوهجة ومتحركة
    for (let i = 0; i < 80; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        const size = Math.random() * 3.5 + 2;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.animationDuration = `${Math.random() * 2 + 1.5}s`;
        star.style.animationDelay = `${Math.random() * 2}s`;
        spaceBg.appendChild(star);
    }

    // توليد 5 شهب سريعة
    for (let j = 0; j < 5; j++) {
        const meteor = document.createElement('div');
        meteor.classList.add('shooting-star');
        meteor.style.top = `${Math.random() * 50 + 10}%`;
        meteor.style.left = `${Math.random() * 40 + 55}%`;
        meteor.style.animationDuration = `${Math.random() * 1.5 + 2.5}s`;
        meteor.style.animationDelay = `${j * 1.4}s`;
        spaceBg.appendChild(meteor);
    }
});

// ==========================================
// 2. صوت محرك الصاروخ الفضائي ولهب النار (Web Audio)
// ==========================================

        
// ==========================================
// 1. توليد النجوم المتوهجة المتحركة والشهب السريعة
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    const spaceBg = document.getElementById('space-bg');
    if (!spaceBg) return;

    // توليد 80 نجمة متوهجة ومتحركة
    for (let i = 0; i < 80; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        const size = Math.random() * 3.5 + 2;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.animationDuration = `${Math.random() * 2 + 1.5}s`;
        star.style.animationDelay = `${Math.random() * 2}s`;
        spaceBg.appendChild(star);
    }

    // توليد 5 شهب سريعة
    for (let j = 0; j < 5; j++) {
        const meteor = document.createElement('div');
        meteor.classList.add('shooting-star');
        meteor.style.top = `${Math.random() * 50 + 10}%`;
        meteor.style.left = `${Math.random() * 40 + 55}%`;
        meteor.style.animationDuration = `${Math.random() * 1.5 + 2.5}s`;
        meteor.style.animationDelay = `${j * 1.4}s`;
        spaceBg.appendChild(meteor);
    }
});

function checkProfileInputs() {
    const name = document.getElementById('studentName').value.trim();
    const age = document.getElementById('studentAge').value.trim();
    const grade = document.getElementById('studentGrade').value.trim();
    const btn = document.getElementById('profileBtn');

    if (name !== "" && age !== "" && grade !== "") {
        btn.disabled = false;
        btn.innerText = `Create My Star Card, ${name} 🚀`;
    } else {
        btn.disabled = true;
        btn.innerText = "Please fill all fields 🌟";
    }
}


const APP_CONFIG = {
    isDesignMode: false, // true = إيقاف localStorage أثناء التصميم | false = تفعيله عند الانتهاء
    storageKey: "spaceTour_userProfile_v1"
};

const ProfileStorage = {
    save(data) {
        if (!APP_CONFIG.isDesignMode) localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(data));
    },
    load() {
        if (APP_CONFIG.isDesignMode) return null;
        const saved = localStorage.getItem(APP_CONFIG.storageKey);
        return saved ? JSON.parse(saved) : null;
    }
};

const whatsAppDefaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 24 24'><rect width='24' height='24' fill='%2364748b'/><path fill='%23e2e8f0' d='M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2.5c-3.34 0-10 1.67-10 5V22h20v-2.5c0-3.33-6.66-5-10-5z'/></svg>";
let userAvatarUrl4 = whatsAppDefaultAvatar;
let subjects = [];

window.addEventListener('DOMContentLoaded', () => {
    const existingUser = ProfileStorage.load();
    if (existingUser) {
        studentName = existingUser.name;
        document.getElementById('welcome-screen').style.display = 'none';
        document.getElementById('subjectsTitle').innerText = `Welcome back, ${studentName}!`;
        document.getElementById('subjects-screen').style.display = 'block';
    }
});

function playSpaceBanner(icon, titleText, callbackAfterBanner) {
    const banner = document.getElementById('transition-banner');
    const bar = document.getElementById('warpProgressBar');
    document.getElementById('warpIcon').innerText = icon;
    document.getElementById('warpTitle').innerText = titleText;
    bar.style.width = "0%";
    banner.style.display = "flex";
    setTimeout(() => { bar.style.width = "100%"; }, 50);
    setTimeout(() => { banner.style.display = "none"; callbackAfterBanner(); }, 1250);
}

function openHoloPass() {
    studentName = document.getElementById('studentName').value.trim();
    const age = document.getElementById('studentAge').value.trim();
    const grade = document.getElementById('studentGrade').value.trim();

    ProfileStorage.save({ name: studentName, age: age, grade: grade });

    document.getElementById('cardAvatar').src = userAvatarUrl;
    document.getElementById('cardName').innerText = studentName;
    document.getElementById('cardAge').innerText = `${age} Years`;
    document.getElementById('cardGrade').innerText = grade;

    document.getElementById('welcome-screen').style.display = 'none';
    playSpaceBanner("🛸", `Issuing Galactic Pass for ${studentName}...`, () => {
        document.getElementById('persona-screen').style.display = 'flex';
    });
}

function tiltCard(event, card) {
    const rect = card.getBoundingClientRect();
    const rotateX = (((event.clientY - rect.top) / rect.height) - 0.5) * -18;
    const rotateY = (((event.clientX - rect.left) / rect.width) - 0.5) * 18;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

function resetCard(card) { card.style.transform = `rotateX(0deg) rotateY(0deg)`; }


function vanishAiGradually() {
    const overlay = document.getElementById('ai-overlay');
    if (!overlay || overlay.style.display === 'none') return;

    // 1. تفعيل فلتر التلاشي التدريجي
    overlay.classList.add('ai-vanish-gradually');

    // 2. إغلاق الطبقة تماماً بعد انتهاء التلاشي (بعد 0.9 ثانية)
    setTimeout(() => {
        overlay.style.display = 'none';
        overlay.classList.remove('ai-vanish-gradually');
    }, 900);
}

function transitionToSubjects() {
    document.getElementById('persona-screen').style.display = 'none';

    playSpaceBanner("🚀", "Preparing Your Study Orbit...", () => {
        document.getElementById('subjectsTitle').innerText = `Plan Your SpaceTour, ${studentName}`;
        document.getElementById('subjects-screen').style.display = 'block';

        const overlay = document.getElementById('ai-overlay');
        const message = `Welcome to our program ${studentName}, here your SpaceTour will start!`;
        document.getElementById('aiText').innerText = `"${message}"`;
        
        overlay.classList.remove('ai-vanish-gradually');
        overlay.style.display = 'flex';

        // مؤقت أمان يبدأ التلاشي التدريجي بعد 3.5 ثوانٍ في جميع الأحوال
        let autoVanish = setTimeout(() => {
            vanishAiGradually();
        }, 3500);

        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const speech = new SpeechSynthesisUtterance(message);
            speech.pitch = 1.2;
            speech.onend = () => {
                clearTimeout(autoVanish);
                vanishAiGradually();
            };
            window.speechSynthesis.speak(speech);
        }
    });
}

function quickAddSubject(subjectName) {
    if (!subjects.includes(subjectName)) { subjects.push(subjectName); renderSubjects(); }
}

function addSubject() {
    const inp = document.getElementById('subjectInput');
    if (!inp.value.trim()) return;
    subjects.push(inp.value.trim());
    inp.value = "";
    renderSubjects();
}

function renderSubjects() {
    const list = document.getElementById('subjectsList');
    list.innerHTML = subjects.map((subj, idx) => {
        const lower = subj.toLowerCase();
        let icon = lower.includes("math") ? "🧮" : lower.includes("sci") ? "🔬" : lower.includes("eng") ? "📖" : lower.includes("hist") ? "🌍" : "📘";
        return `<li class="mission-item"><span>${icon} ${subj}</span><button type="button" class="remove-subj-btn" onclick="subjects.splice(${idx}, 1); renderSubjects();">✖</button></li>`;
    }).join('');

    const btn = document.getElementById('startMissionBtn');
    btn.disabled = subjects.length === 0;
    btn.innerText = subjects.length > 0 ? `Launch Study Orbit (${subjects.length}) 🚀` : "Add at least 1 subject 🌱";
}


function speakAsGirlAI(textToSpeak, onFinishCallback) {
    if (!('speechSynthesis' in window)) {
        setTimeout(onFinishCallback, 3500);
        return;
    }

    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(textToSpeak);

    // البحث عن أفضل صوت أنثوي متوفر في الجهاز/المتصفح
    const setFemaleVoice = () => {
        const voices = window.speechSynthesis.getVoices();
        const girlVoice = voices.find(v =>
            /female|woman|girl|zira|samantha|victoria|karen|moira|tessa|aria|jenny|natasha|google uk english female|google us english/i.test(v.name)
        );
        if (girlVoice) {
            speech.voice = girlVoice;
        }
        speech.pitch = 1.25; // نبرة صوت أنثوية ناعمة ومشرقة
        speech.rate = 0.96;  // سرعة واضحة ومريحة
        speech.onend = onFinishCallback;
        speech.onerror = () => setTimeout(onFinishCallback, 3500);
        window.speechSynthesis.speak(speech);
    };

    // بعض المتصفحات تحمل الأصوات بعد جزء من الثانية
    if (window.speechSynthesis.getVoices().length > 0) {
        setFemaleVoice();
    } else {
        window.speechSynthesis.onvoiceschanged = setFemaleVoice;
    }
}

function vanishAiGradually() {
    const overlay = document.getElementById('ai-overlay');
    if (!overlay || overlay.style.display === 'none') return;

    // 1. بدء الذوبان التدريجي بالفلتر والشفافية
    overlay.classList.add('ai-vanish-gradually');

    // 2. بعد انتهاء حركة التلاشي (900ms) نغلق الطبقة تماماً ونعيد ضبطها
    setTimeout(() => {
        overlay.style.display = 'none';
        overlay.classList.remove('ai-vanish-gradually');
    }, 900);
}

let songTimer = null;
let songCtx = null;

function toggleSpaceSong() {
    const btn = document.getElementById('musicBtn');

    if (songTimer) {
        clearInterval(songTimer);
        songTimer = null;
        btn.innerText = "🔇 Music Off";
        return;
    }

    if (!songCtx) songCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (songCtx.state === 'suspended') songCtx.resume();

    // نغمات سلم فضائي هادئ ومريح للأذن (C5, E5, G5, B5, D6, G5, E5, B4)
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66, 783.99, 659.25, 493.88];
    let step = 0;

    btn.innerText = "🎵 Music On";

    songTimer = setInterval(() => {
        const osc = songCtx.createOscillator();
        const gain = songCtx.createGain();

        osc.type = 'sine'; // أنعم موجة صوتية للأذن
        osc.frequency.value = notes[step % notes.length];

        // تلاشي ناعم لكل نغمة كأنها قطرة ندى أو بيانو هادئ
        gain.gain.setValueAtTime(0.04, songCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, songCtx.currentTime + 1.4);

        osc.connect(gain);
        gain.connect(songCtx.destination);

        osc.start();
        osc.stop(songCtx.currentTime + 1.45);
        step++;
    }, 900); // نغمة هادئة كل 0.9 ثانية
}


let currentSubjectIndex = 0;
let subjectTimerInterval = null;
let remainingSeconds = 15 * 60; // 15 دقيقة لكل مادة

// 1. بدء رحلة المذاكرة
function startMission() {
    if (subjects.length === 0) return;
    currentSubjectIndex = 0;
    document.getElementById('subjects-screen').style.display = 'none';

    playSpaceBanner("🚀", "Entering Study Orbit...", () => {
        document.getElementById('study-screen').style.display = 'block';
        loadSubjectWorkspace();
    });
}

// 2. تحميل المادة وضبط 4 مربعات للرياضيات أو 3 لباقي المواد + بدء المؤقت
function loadSubjectWorkspace() {
    const subj = subjects[currentSubjectIndex];
    const isMath = subj.toLowerCase().includes('math');

    document.getElementById('studyProgressBadge').innerText = `SUBJECT ${currentSubjectIndex + 1} OF ${subjects.length}`;
    document.getElementById('currentSubjectHeading').innerText = `${isMath ? '🧮' : '📘'} ${subj}`;

    const grid = document.getElementById('studyGrid');
    const calcTile = document.getElementById('mathCalcTile');

    if (isMath) {
        calcTile.style.display = 'flex';
        grid.className = 'study-grid-4';
        calcClear();
    } else {
        calcTile.style.display = 'none';
        grid.className = 'study-grid-3';
    }

    startFifteenMinuteTimer();

    document.getElementById('studyAiInput').value = "";
document.getElementById('studyAiReply').innerText = `✨ NOVA: Ready to help with ${subj}! Ask me for a hint anytime.`;
}

// 3. مؤقت الـ 15 دقيقة التنازلي
function startFifteenMinuteTimer() {
    clearInterval(subjectTimerInterval);
    remainingSeconds = 15 * 60; // 15 دقيقة = 900 ثانية
    updateTimerUI();

    subjectTimerInterval = setInterval(() => {
        remainingSeconds--;
        updateTimerUI();

        if (remainingSeconds <= 0) {
            clearInterval(subjectTimerInterval);
            document.getElementById('timeout-banner').style.display = 'flex';
        }
    }, 1000);
}

function updateTimerUI() {
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    const display = document.getElementById('timerDisplay');
    display.innerText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    if (remainingSeconds <= 60) {
        display.classList.add('warning');
    } else {
        display.classList.remove('warning');
    }
}

function addExtraTime() {
    document.getElementById('timeout-banner').style.display = 'none';
    remainingSeconds = 5 * 60;
    updateTimerUI();
    subjectTimerInterval = setInterval(() => {
        remainingSeconds--;
        updateTimerUI();
        if (remainingSeconds <= 0) {
            clearInterval(subjectTimerInterval);
            document.getElementById('timeout-banner').style.display = 'flex';
        }
    }, 1000);
}

function closeTimeoutAndNext() {
    document.getElementById('timeout-banner').style.display = 'none';
    goToNextSubjectOrFinish();
}

// 4. عند الضغط على Finish: إيقاف المؤقت وفتح نافذة تصوير الواجب
function openHomeworkCheckModal() {
    clearInterval(subjectTimerInterval);
    document.getElementById('hwPreviewBox').style.display = 'none';
    document.getElementById('hwPhotoInput').value = "";
    document.getElementById('hw-check-modal').style.display = 'flex';
}

function handleHomeworkPhoto(event) {
    const file = event.target.files;
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('hwPreviewImg').src = e.target.result;
        document.getElementById('hwPreviewBox').style.display = 'block';
    };
    reader.readAsDataURL(file);
}

// عند الضغط على زر X أو بعد تصوير الواجب: الانتقال للمادة التالية
function skipPhotoAndNext() {
    document.getElementById('hw-check-modal').style.display = 'none';
    goToNextSubjectOrFinish();
}

const NEW_GALAXY_PLANETS = [
    {
        name: "Emerald Crystal Planet 💚",
        bg: "radial-gradient(circle at 30% 30%, #a7f3d0, #059669 55%, #022c22 95%)",
        glow: "0 0 45px #10b981, inset -20px -20px 30px rgba(0,0,0,0.6)",
        wisdom: "“Success is the sum of small efforts, repeated day in and day out.” 🌟"
    },
    {
        name: "Solar Gold Planet ☀️",
        bg: "radial-gradient(circle at 35% 35%, #fef08a, #f59e0b 50%, #78350f 95%)",
        glow: "0 0 50px #f59e0b, inset -20px -20px 30px rgba(0,0,0,0.6)",
        wisdom: "“The expert in anything was once a beginner who never gave up.” 🚀"
    },
    {
        name: "Crimson Lava Planet 🔥",
        bg: "radial-gradient(circle at 30% 30%, #fca5a5, #dc2626 55%, #450a0a 95%)",
        glow: "0 0 50px #ef4444, inset -20px -20px 30px rgba(0,0,0,0.6)",
        wisdom: "“Your focus determines your reality—keep shining beyond the stars!” 🔥"
    },
    {
        name: "Diamond Aura Planet 💎",
        bg: "radial-gradient(circle at 30% 30%, #ffffff, #f472b6 45%, #831843 95%)",
        glow: "0 0 55px #ec4899, inset -20px -20px 30px rgba(0,0,0,0.6)",
        wisdom: "“Dream big, work hard, and you will conquer every galaxy!” 💎"
    }
];

let planetTurnIndex = Number(localStorage.getItem('spaceTour_planetTurn')) || 0;
let activePlanetData = NEW_GALAXY_PLANETS[0];
let isPlanetOpened = false;

function goToNextSubjectOrFinish() {
    document.getElementById('miniCoreWisdom').style.display = 'none';
    if (currentSubjectIndex < subjects.length - 1) {
        currentSubjectIndex++;
        loadSubjectWorkspace();
    } else {
        document.getElementById('study-screen').style.display = 'none';

        const currentIndex = planetTurnIndex % NEW_GALAXY_PLANETS.length;
        activePlanetData = NEW_GALAXY_PLANETS[currentIndex];
        planetTurnIndex++;
        localStorage.setItem('spaceTour_planetTurn', planetTurnIndex);
        isPlanetOpened = false;

        const left = document.getElementById('planetLeftHalf');
        const right = document.getElementById('planetRightHalf');

        // رسم الكوكب وتلوينه وتقسيمه إلى نصفين مباشرةً
        left.style.background = activePlanetData.bg;
        left.style.boxShadow = activePlanetData.glow;
        left.style.clipPath = "polygon(0 0, 52% 0, 45% 32%, 55% 66%, 48% 100%, 0 100%)";
        left.style.transform = "translateX(0) rotate(0deg)";
        left.style.opacity = "1";

        right.style.background = activePlanetData.bg;
        right.style.boxShadow = activePlanetData.glow;
        right.style.clipPath = "polygon(52% 0, 100% 0, 100% 100%, 48% 100%, 55% 66%, 45% 32%)";
        right.style.transform = "translateX(0) rotate(0deg)";
        right.style.opacity = "1";

        document.getElementById('planetProgressBadge').innerText = `🌌 DISCOVERED PLANET #${planetTurnIndex}`;
        document.getElementById('congratsTitle').innerText = `Awesome Job, ${studentName || 'Explorer'}!`;
        document.getElementById('activePlanetTitle').innerText = activePlanetData.name;
        document.getElementById('planets-screen').style.display = 'block';
    }
}

function playEggCrackSound() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();

    [0, 0.18, 0.34, 0.48].forEach((offset, idx) => {
        const bufferSize = ctx.sampleRate * 0.045;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1800 + (idx * 400);
        filter.Q.value = 3.5;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.95, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + offset + 0.045);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start(ctx.currentTime + offset);
    });
}

function crackAndOpenPlanet() {
    if (isPlanetOpened) return;
    isPlanetOpened = true;

    const box = document.getElementById('breakablePlanetBox');
    const left = document.getElementById('planetLeftHalf');
    const right = document.getElementById('planetRightHalf');

    if (box) box.style.animation = "planetShake 0.1s infinite linear";
    if (typeof playEggCrackSound === "function") playEggCrackSound();

    setTimeout(() => {
        if (box) box.style.animation = "none";
        if (left) { left.style.transform = "translateX(-65px) rotate(-16deg)"; left.style.opacity = "1"; }
        if (right) { right.style.transform = "translateX(65px) rotate(16deg)"; right.style.opacity = "1"; }

        if (typeof playWisdomRevealSound === "function") playWisdomRevealSound();

        const quote = (activePlanetData && activePlanetData.wisdom)
            ? activePlanetData.wisdom
            : "“Success is the sum of small efforts, repeated day in and day out.” 🌟";

        // إنشاء شاشة الحكمة برمجياً فوراً لضمان ظهورها 100%
        let overlay = document.getElementById('dynamic-wisdom-screen');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'dynamic-wisdom-screen';
            document.body.appendChild(overlay);
        }

        overlay.style.cssText = `
            position: fixed; inset: 0; z-index: 99999;
            background: rgba(9, 10, 15, 0.94);
            backdrop-filter: blur(14px);
            display: flex; flex-direction: column;
            justify-content: center; align-items: center;
            padding: 30px; text-align: center; cursor: pointer;
            transition: background 1.3s ease, backdrop-filter 1.3s ease;
        `;

        overlay.innerHTML = `
            <div style="background: rgba(0,255,204,0.18); border: 1.5px solid #00ffcc; color: #00ffcc; font-size: 13px; font-weight: 800; padding: 6px 18px; border-radius: 999px; margin-bottom: 18px;">
                ✨ COSMIC WISDOM UNLOCKED ✨
            </div>
            <h1 style="font-size: 2.3rem; font-weight: 900; color: #ffffff; text-shadow: 0 0 25px #00f2fe, 0 0 40px #ffd166; max-width: 720px; line-height: 1.4; margin-bottom: 20px;">
                ${quote}
            </h1>
            <p style="color: #cbd5e1; font-size: 14px;">Tap anywhere to continue 🪐</p>
        `;

        // تحويل الخلفية لشفافة بعد ظهور الحكمة الكبيرة
        setTimeout(() => {
            overlay.style.background = "rgba(9, 10, 15, 0.25)";
            overlay.style.backdropFilter = "blur(3px)";
        }, 700);

        // عند الضغط: إغلاق الحكمة الكبيرة وإظهارها بخط صغير بين نصفي الكوكب المكسور
        overlay.onclick = () => {
            overlay.style.display = "none";
            const hint = document.getElementById('planetTapHint');
            if (hint) hint.innerText = "💥 Planet Cracked & Wisdom Claimed!";
            const mini = document.getElementById('miniCoreWisdom');
            if (mini) { mini.innerText = quote; mini.style.display = "block"; }
        };
    }, 650);
}


(function() {
    const oldCrack = window.playEggCrackSound;
    window.playEggCrackSound = function() {
        if (typeof oldCrack === "function") oldCrack();
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === 'suspended') ctx.resume();
        const t = ctx.currentTime + 0.65;
        [261.63, 329.63, 392.00, 523.25].forEach((f, i) => {
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'triangle';
            o.frequency.setValueAtTime(f, t + i * 0.14);
            g.gain.setValueAtTime(0.6, t + i * 0.14);
            g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.14 + 1.4);
            o.connect(g); g.connect(ctx.destination);
            o.start(t + i * 0.14); o.stop(t + i * 0.14 + 1.45);
        });
    };
})();

const oldRestart = window.restartNewMission;
window.restartNewMission = function() {
    if (typeof oldRestart === "function") oldRestart();

    const count = Number(localStorage.getItem('spaceTour_planetTurn')) || 0;
    const counterBadge = document.getElementById('missionPlanetCounter');
    if (counterBadge) counterBadge.innerText = `🪐 Planets Discovered: ${count} / 4`;

    const title = document.getElementById('subjectsTitle');
    if (title) title.innerText = `🚀 Mission #${count + 1}: Plan Your Next Orbit, ${studentName || 'Explorer'}!`;
};


function restartNewMission() {
    // 1. تفريغ قائمة المواد القديمة
    subjects = [];
    if (typeof renderSubjects === "function") renderSubjects();

    // 2. إخفاء شاشة الكوكب المكسور وإظهار صفحة اختيار المواد
    const planetsScreen = document.getElementById('planets-screen');
    const subjectsScreen = document.getElementById('subjects-screen');
    if (planetsScreen) planetsScreen.style.display = 'none';
    if (subjectsScreen) subjectsScreen.style.display = 'block';

    // 3. تحديث العنوان وعدّاد الكواكب المكتشفة للمهمة الجديدة
    const count = Number(localStorage.getItem('spaceTour_planetTurn')) || 0;
    const counterBadge = document.getElementById('missionPlanetCounter');
    if (counterBadge) counterBadge.innerText = `🪐 Planets Discovered: ${count} / 4`;

    const title = document.getElementById('subjectsTitle');
    if (title) title.innerText = `🚀 Mission #${count + 1}: Plan Your Next Orbit, ${studentName || 'Explorer'}!`;
}

function finishAndRestSession() {
    document.getElementById('planets-screen').style.display = 'none';

    // 1. ستارة الليل الفضائية (انتقال فريد مختلف عن البانر!)
    const nightCurtain = document.createElement('div');
    nightCurtain.style.cssText = `
        position: fixed; inset: 0; z-index: 99999;
        background: radial-gradient(circle at center, #1e1b4b, #020617);
        display: flex; flex-direction: column;
        justify-content: center; align-items: center;
        opacity: 0; transition: opacity 0.6s ease;
    `;
    nightCurtain.innerHTML = `
        <div style="font-size: 65px; animation: floatMoon 2s infinite alternate;">🌙✨</div>
        <h3 style="color: #a5b4fc; margin-top: 12px; letter-spacing: 2px;">ENTERING REST ORBIT...</h3>
    `;
    document.body.appendChild(nightCurtain);

    // إظهار ستارة الليل بنعومة
    setTimeout(() => { nightCurtain.style.opacity = "1"; }, 20);

    // بعد 1.3 ثانية: تجهيز شاشة الراحة وتلاشي الستارة
    setTimeout(() => {
        let restBox = document.getElementById('dynamic-rest-screen');
        if (!restBox) {
            restBox = document.createElement('div');
            restBox.id = 'dynamic-rest-screen';
            document.querySelector('.app-content').appendChild(restBox);
        }

        restBox.style.cssText = "padding: 32px 22px; text-align: center; animation: fadeInSmooth 0.6s ease;";
        restBox.innerHTML = `
            <div style="font-size: 64px; margin-bottom: 12px;">🧑‍🚀💤</div>
            <h2 style="color: #a5b4fc; font-size: 1.6rem; margin-bottom: 8px;">
                Sweet Cosmic Rest, ${studentName || 'Explorer'}!
            </h2>
            <p style="color: #cbd5e1; font-size: 14px; max-width: 340px; margin: 0 auto 22px; line-height: 1.5;">
                Your spaceship lights are dimmed. Rest well and return whenever you're ready for a new mission! 🌙✨
            </p>
            <button type="button" onclick="returnToSubjectsFromRest()" class="compact-restart-btn">
                Back to Subjects 📚
            </button>
        `;
        restBox.style.display = 'block';

        // تلاشي الستارة الليلية
        nightCurtain.style.opacity = "0";
        setTimeout(() => nightCurtain.remove(), 600);
    }, 1300);
}

function returnToSubjectsFromRest() {
    const restBox = document.getElementById('dynamic-rest-screen');
    if (restBox) restBox.style.display = 'none';
    restartNewMission();
}

document.addEventListener('click', function(e) {
    const btn = e.target.closest('#mathCalcTile .calc-buttons-grid button');
    if (!btn) return;

    const screen = document.getElementById('calcScreen');
    if (!screen) return;

    const key = btn.innerText.trim();
    const current = (screen.innerText || screen.value || "0").trim();

    if (key === 'C') {
        screen.innerText = "0";
        screen.value = "0";
    } else if (key === '=') {
        try {
            const mathExpr = current.replace(/×/g, '*').replace(/÷/g, '/');
            const result = String(Function('return (' + mathExpr + ')')());
            screen.innerText = result;
            screen.value = result;
        } catch {
            screen.innerText = "Error";
            screen.value = "Error";
        }
    } else {
        const nextVal = (current === "0" || current === "Error") ? key : current + key;
        screen.innerText = nextVal;
        screen.value = nextVal;
    }
});

window.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('unity-splash-screen');
    if (splash) {
        setTimeout(() => {
            splash.style.opacity = "0";
            setTimeout(() => {
                splash.style.display = "none";
            }, 800);
        }, 2200); // تبقى ظاهرة 2.2 ثانية ثم تتلاشى بنعومة
    }
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}

const myProgramMusic = new Audio('nastelbom-space-galaxy-universe-music-357376.mp3'); 
myProgramMusic.loop = true;
myProgramMusic.volume = 0.4;

function toggleSpaceSong() { // (أو اسم الدالة المربوطة بزرارك في HTML)
    const btn = document.getElementById('musicBtn'); // (أو id زرارك)
    if (myProgramMusic.paused) {
        myProgramMusic.play();
        if (btn) btn.innerText = "🎵 Music: ON";
    } else {
        myProgramMusic.pause();
        if (btn) btn.innerText = "🔇 Music: OFF";
    }
}

(function() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // 1. خلفية زرقاء داكنة بحواف مستديرة (Border Radius)
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.roundRect(0, 0, 512, 512, 115);
    ctx.fill();

    // إطار سماوي متوهج
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#00f2fe';
    ctx.stroke();

    // 2. رسم الصاروخ الفضائي في المنتصف
    ctx.font = '260px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🚀', 256, 265);

    // 3. تحويل الرسمة لأيقونة رسمية للتطبيق في المتصفح وعند التحميل
    const iconDataUrl = canvas.toDataURL('image/png');
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
    }
    link.href = iconDataUrl;
})();



window.openPlanetCreator = function() {openPlanetCreator
    let modal = document.getElementById('planet-creator-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'planet-creator-modal';
        document.body.appendChild(modal);
    }

    modal.style.cssText = `
        position: fixed; inset: 0; z-index: 999999;
        background: radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%);
        display: flex; flex-direction: column; align-items: center;
        justify-content: space-between; padding: 16px; overflow-y: auto;
    `;

    let currentPlanetTitle = "";
    let hasDrawnAnything = false;

    modal.innerHTML = `
        <!-- الشريط العلوي: زر My Planets في الأعلى + زر الإغلاق -->
        <div style="width: 100%; max-width: 540px; display: flex; justify-content: space-between; align-items: center; z-index: 5;">
            <button type="button" onclick="openMyPlanetsGallery()" style="
                width: auto; padding: 9px 18px; border-radius: 999px;
                background: linear-gradient(135deg, #ffd166, #f59e0b); color: #090d16;
                font-weight: 800; font-size: 13px; border: none; cursor: pointer;
                box-shadow: 0 4px 15px rgba(255, 209, 102, 0.4);
            ">
                🪐 My Planets (<span id="myPlanetsCountBadge">${getSavedPlanetsList().length}</span>)
            </button>

            <button type="button" onclick="document.getElementById('planet-creator-modal').style.display='none'" style="
                width: 36px; height: 36px; border-radius: 50%;
                background: #ef4444; color: #fff; border: none; font-weight: bold; cursor: pointer;
            ">✖</button>
        </div>

        <!-- منطقة السبورة البيضاء (Whiteboard) + زر Name + الاسم تحت الكوكب -->
        <div id="whiteboardStageArea" style="display: flex; flex-direction: column; align-items: center; margin: 10px 0; position: relative;">
            <div style="
                background: #ffffff; border-radius: 24px; padding: 12px;
                box-shadow: 0 15px 40px rgba(0, 0, 0, 0.75), 0 0 25px rgba(0, 242, 254, 0.35);
                border: 4px solid #cbd5e1; position: relative;
            ">
                <canvas id="planetWhiteboardCanvas" width="300" height="300" style="
                    display: block; border-radius: 18px; cursor: crosshair; touch-action: none; background: #ffffff;
                "></canvas>
            </div>

            <!-- زر Name الجميل يظهر تحت الكوكب بعد البدء بالرسم -->
            <button type="button" id="namePlanetMagicBtn" onclick="openSmallNameInputBox(event)" style="
                display: none; margin-top: 14px; width: auto; padding: 10px 28px;
                border-radius: 999px; background: linear-gradient(135deg, #00f2fe, #6d28d9);
                color: #ffffff; font-weight: 800; font-size: 14px; border: 2px solid #ffffff;
                box-shadow: 0 8px 20px rgba(0, 242, 254, 0.45); cursor: pointer;
                animation: fadeInSmooth 0.4s ease;
            ">
                ✨ Name
            </button>

            <!-- الصندوق الصغير للكتابة (يختفي عند الضغط على الشاشة) -->
            <div id="smallPlanetNameBox" onclick="event.stopPropagation()" style="
                display: none; margin-top: 12px; background: rgba(15, 23, 42, 0.95);
                border: 2px solid #ffd166; border-radius: 16px; padding: 10px 14px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.6); text-align: center;
            ">
                <input type="text" id="planetNameTextField" placeholder="Write planet name..." style="
                    width: 210px; padding: 8px 12px; border-radius: 10px; border: 1.5px solid #00f2fe;
                    background: #ffffff; color: #0f172a; font-weight: 700; text-align: center; font-size: 14px;
                ">
                <div style="font-size: 11px; color: #ffd166; margin-top: 5px;">
                    👆 Tap anywhere on the screen when finished!
                </div>
            </div>

            <!-- اسم الكوكب النهائي يبقى ظاهراً تحت الكوكب -->
            <div id="finalPlanetNameDisplay" style="
                display: none; margin-top: 12px; font-family: 'Orbitron', sans-serif;
                font-size: 1.35rem; font-weight: 800; color: #ffd166;
                text-shadow: 0 0 15px rgba(255, 209, 102, 0.7); letter-spacing: 1px;
            "></div>
        </div>

        <!-- صندوق الأدوات الخشبي البني في الأسفل (Brown Tools Box) -->
        <div onclick="event.stopPropagation()" style="
            width: 100%; max-width: 540px;
            background: linear-gradient(180deg, #854d27 0%, #5c3317 55%, #3e200c 100%);
            border: 3px solid #a16207; border-radius: 22px 22px 14px 14px;
            padding: 14px 16px; box-shadow: 0 -6px 25px rgba(0,0,0,0.7), inset 0 2px 6px rgba(255,255,255,0.2);
        ">
            <div style="font-size: 11px; color: #fde68a; font-weight: 800; letter-spacing: 1.5px; margin-bottom: 10px; text-align: center;">
                🧰 WOODEN ART TOOLBOX • COLORS & BRUSHES
            </div>

            <!-- صف الألوان -->
            <div style="display: flex; justify-content: center; gap: 9px; flex-wrap: wrap; margin-bottom: 12px;">
                ${['#0284c7', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#facc15', '#1e293b'].map(col => `
                    <button type="button" onclick="setDrawColor('${col}')" style="
                        width: 32px; height: 32px; border-radius: 50%; background: ${col};
                        border: 2.5px solid #fef3c7; cursor: pointer; box-shadow: 0 3px 6px rgba(0,0,0,0.4);
                    "></button>
                `).join('')}
            </div>

            <!-- صف الفرش والممحاة والمسح -->
            <div style="display: flex; justify-content: center; gap: 8px; flex-wrap: wrap;">
                <button type="button" onclick="setBrushSize(4)" style="width:auto; padding:7px 12px; border-radius:10px; background:#fef3c7; color:#451a03; font-weight:800; font-size:12px; border:none; cursor:pointer;">🖌️ Thin</button>
                <button type="button" onclick="setBrushSize(10)" style="width:auto; padding:7px 12px; border-radius:10px; background:#fef3c7; color:#451a03; font-weight:800; font-size:12px; border:none; cursor:pointer;">🖌️ Medium</button>
                <button type="button" onclick="setBrushSize(20)" style="width:auto; padding:7px 12px; border-radius:10px; background:#fef3c7; color:#451a03; font-weight:800; font-size:12px; border:none; cursor:pointer;">🖌️ Thick</button>
                <button type="button" onclick="setDrawColor('#ffffff')" style="width:auto; padding:7px 12px; border-radius:10px; background:#f8fafc; color:#0f172a; font-weight:800; font-size:12px; border:none; cursor:pointer;">🧽 Eraser</button>
                <button type="button" onclick="resetWhiteboardPlanet()" style="width:auto; padding:7px 12px; border-radius:10px; background:#dc2626; color:#ffffff; font-weight:800; font-size:12px; border:none; cursor:pointer;">🗑️ Clear</button>
            </div>
        </div>
    `;

    // إعداد الرسم على السبورة البيضاء
    const canvas = document.getElementById('planetWhiteboardCanvas');
    const ctx = canvas.getContext('2d');
    let painting = false;
    let brushColor = '#0284c7';
    let brushSize = 10;

    function drawPlanetGuideCircle() {
        ctx.save();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.arc(150, 150, 105, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }
    drawPlanetGuideCircle();

    function getCoords(e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches.clientX : e.clientX;
        const clientY = e.touches ? e.touches.clientY : e.clientY;
        return { x: clientX - rect.left, y: clientY - rect.top };
    }

    function startStroke(e) {
        painting = true;
        hasDrawnAnything = true;
        // إظهار زر Name الجميل تحت الكوكب بمجرد بدء الرسم
        if (!currentPlanetTitle) {
            document.getElementById('namePlanetMagicBtn').style.display = 'inline-block';
        }
        const pos = getCoords(e);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
    }

    function moveStroke(e) {
        if (!painting) return;
        e.preventDefault();
        const pos = getCoords(e);
        ctx.lineWidth = brushSize;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = brushColor;
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    }

    function endStroke() {
        painting = false;
        ctx.closePath();
    }

    canvas.addEventListener('mousedown', startStroke);
    canvas.addEventListener('mousemove', moveStroke);
    window.addEventListener('mouseup', endStroke);

    canvas.addEventListener('touchstart', startStroke, { passive: false });
    canvas.addEventListener('touchmove', moveStroke, { passive: false });
    window.addEventListener('touchend', endStroke);

    window.setDrawColor = (c) => { brushColor = c; };
    window.setBrushSize = (s) => { brushSize = s; };
    window.resetWhiteboardPlanet = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawPlanetGuideCircle();
        hasDrawnAnything = false;
        currentPlanetTitle = "";
        document.getElementById('namePlanetMagicBtn').style.display = 'none';
        document.getElementById('smallPlanetNameBox').style.display = 'none';
        document.getElementById('finalPlanetNameDisplay').style.display = 'none';
    };

    // فتح الصندوق الصغير للكتابة عند الضغط على زر Name
    window.openSmallNameInputBox = (e) => {
        e.stopPropagation();
        document.getElementById('namePlanetMagicBtn').style.display = 'none';
        const box = document.getElementById('smallPlanetNameBox');
        box.style.display = 'block';
        const inp = document.getElementById('planetNameTextField');
        inp.value = currentPlanetTitle;
        inp.focus();
    };

    // عند الضغط على الشاشة: يختفي صندوق الكتابة ويبقى الاسم تحت الكوكب ويُحفظ في My Planets!
    modal.onclick = () => {
        const box = document.getElementById('smallPlanetNameBox');
        if (box && box.style.display === 'block') {
            const typedName = document.getElementById('planetNameTextField').value.trim();
            box.style.display = 'none';

            if (typedName !== "") {
                currentPlanetTitle = typedName;
                const label = document.getElementById('finalPlanetNameDisplay');
                label.innerText = `🪐 ${currentPlanetTitle}`;
                label.style.display = 'block';

                // حفظ الرسمة والاسم تلقائياً في My Planets
                saveDrawnPlanetToGallery(currentPlanetTitle, canvas.toDataURL('image/png'));
            } else {
                document.getElementById('namePlanetMagicBtn').style.display = 'inline-block';
            }
        }
    };
};

// === دوال حفظ وعرض الكواكب في My Planets ===
function getSavedPlanetsList() {
    return JSON.parse(localStorage.getItem('spaceTour_drawnPlanets')) || [];
}

function saveDrawnPlanetToGallery(name, imageDataUrl) {
    const list = getSavedPlanetsList();
    // تحديث الكوكب إذا كان بنفس الاسم أو إضافته ككوكب جديد
    const existingIdx = list.findIndex(p => p.name === name);
    if (existingIdx >= 0) {
        list[existingIdx].img = imageDataUrl;
    } else {
        list.push({ name: name, img: imageDataUrl });
        if (typeof addStarPoints === "function") addStarPoints(15);
    }
    localStorage.setItem('spaceTour_drawnPlanets', JSON.stringify(list));
    const badge = document.getElementById('myPlanetsCountBadge');
    if (badge) badge.innerText = list.length;
}

window.openMyPlanetsGallery = function() {
    const list = getSavedPlanetsList();
    let gal = document.getElementById('my-planets-gallery-modal');
    if (!gal) {
        gal = document.createElement('div');
        gal.id = 'my-planets-gallery-modal';
        document.body.appendChild(gal);
    }

    gal.style.cssText = `
        position: fixed; inset: 0; z-index: 1000000;
        background: radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%);
        padding: 24px 18px; overflow-y: auto; text-align: center;
    `;

    const cardsHTML = list.length === 0
        ? `<p style="color: #cbd5e1; margin-top: 40px;">No planets drawn yet! Draw a planet on the whiteboard and name it first 🎨🪐</p>`
        : `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px; max-width: 720px; margin: 20px auto;">
            ${list.map(p => `
                <div style="background: rgba(15, 23, 42, 0.85); border: 2px solid #00f2fe; border-radius: 20px; padding: 12px; box-shadow: 0 8px 20px rgba(0,0,0,0.6);">
                    <img src="${p.img}" style="width: 115px; height: 115px; border-radius: 50%; background: #ffffff; object-fit: cover; border: 2px solid #ffd166;">
                    <h4 style="color: #ffd166; font-size: 14px; margin: 10px 0 0;">🪐 ${p.name}</h4>
                </div>
            `).join('')}
           </div>`;

    gal.innerHTML = `
        <div style="max-width: 720px; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <h2 style="color: #00f2fe; margin: 0;">🪐 My Planets Gallery</h2>
                <button type="button" onclick="document.getElementById('my-planets-gallery-modal').style.display='none'" style="
                    width: auto; padding: 8px 16px; border-radius: 999px; background: #ef4444; color: #fff; border: none; font-weight: bold; cursor: pointer;
                ">⬅️ Back to Whiteboard</button>
            </div>
            ${cardsHTML}
        </div>
    `;
};

// ربط زر شاشة الراحة ليفتح السبورة وصندوق الأدوات البني مباشرةً
const restHook = window.finishAndRestSession;
window.finishAndRestSession1 = function() {
    if (typeof restHook === "function") restHook();
    setTimeout(() => {
        const restBox = document.getElementById('dynamic-rest-screen');
        if (restBox) {
            const topBtn = restBox.querySelector('button');
            if (topBtn) {
                topBtn.innerHTML = "🎨 Create Your Own Planet (Whiteboard)";
                topBtn.onclick = () => window.openPlanetCreator();
            }
        }
    }, 1350);

    
};


function goBackToSubjectsPage() {
    const restBox = document.getElementById('dynamic-rest-screen');
    if (restBox) {
        restBox.style.display = 'none';
    }
    restartNewMission();
}








function finishAndRestSession() {
    const planetsScreen = document.getElementById('planets-screen');
    if (planetsScreen) planetsScreen.style.display = 'none';

    // تشغيل نفق السفر بسرعة الضوء 3D بدلاً من شاشة القمر والنجمة القديمة!
    if (typeof window.trigger3DWarpJump === "function") {
        window.trigger3DWarpJump("COSMIC REST STATION");

          
        
    }

    // إظهار شاشة الراحة بعد انتهاء نفق سرعة الضوء مباشرةً (2.2 ثانية)
    setTimeout(() => {
        let restBox = document.getElementById('dynamic-rest-screen');
        if (!restBox) {
            restBox = document.createElement('div');
            restBox.id = 'dynamic-rest-screen';
            document.querySelector('.app-content').appendChild(restBox);
        }

        restBox.style.cssText = "padding: 26px 20px; text-align: center; animation: fadeInSmooth 0.6s ease;";
        restBox.innerHTML = `
            <!-- زر مرسم الكواكب في الأعلى -->
            <button type="button" onclick="returnToSubjectsFromRest2()" style="
                width: 100%; padding: 12px 16px; margin-bottom: 20px;
                background: linear-gradient(135deg, rgba(255, 209, 102, 0.2), rgba(0, 242, 254, 0.2));
                border: 1.5px solid #ffd166; color: #ffd166;
                font-size: 13.5px; font-weight: 800; border-radius: 16px; cursor: pointer;
                box-shadow: 0 0 18px rgba(255, 209, 102, 0.25);
            ">
                🎨 Create Your Own Planet
            </button>

            <div style="font-size: 60px; margin-bottom: 10px;">🧑‍🚀💤</div>
            <h2 style="color: #a5b4fc; font-size: 1.5rem; margin-bottom: 8px;">
                Sweet Cosmic Rest, ${studentName || 'Explorer'}!
            </h2>
            <p style="color: #cbd5e1; font-size: 13.5px; max-width: 340px; margin: 0 auto 20px; line-height: 1.5;">
                Your spaceship lights are dimmed. Rest peacefully, or paint your own planet above! 🌙✨
            </p>

            <!-- زر العودة للمواد في الأسفل -->
            <button type="button" onclick="navigateFromRestToSubjectsClean()" class="compact-restart-btn">
                Back to Subjects 📚
            </button>
        `;
        restBox.style.display = 'block';
    }, 2200);
}
// 2. دالة العودة لصفحة المواد من شاشة الراحة
function navigateFromRestToSubjectsClean() {
    const restBox = document.getElementById('dynamic-rest-screen');
    if (restBox) restBox.style.display = 'none';

    const planetsScreen = document.getElementById('planets-screen');
    if (planetsScreen) planetsScreen.style.display = 'none';

    subjects = [];
    const list = document.getElementById('subjectsList');
    if (list) list.innerHTML = "";

    const startBtn = document.getElementById('startMissionBtn');
    if (startBtn) {
        startBtn.disabled = true;
        startBtn.innerText = "Add at least 1 subject 🌱";
    }

    const subjectsScreen = document.getElementById('subjects-screen');
    if (subjectsScreen) subjectsScreen.style.display = 'block';
}

// 3. دالة مرسم الكواكب (السبورة البيضاء + صندوق الأدوات البني + زر Name + الحفظ في My Planets)
function returnToSubjectsFromRest2() {
    let modal = document.getElementById('planet-creator-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'planet-creator-modal';
        document.body.appendChild(modal);
    }

    modal.style.cssText = `
        position: fixed; inset: 0; z-index: 999999;
        background: radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%);
        display: flex; flex-direction: column; align-items: center;
        justify-content: space-between; padding: 16px; overflow-y: auto;
    `;

    let savedTitle = "";

    modal.innerHTML = `
        <!-- الشريط العلوي: زر My Planets في الأعلى + زر الإغلاق -->
        <div style="width: 100%; max-width: 520px; display: flex; justify-content: space-between; align-items: center;">
            <button type="button" onclick="openMyPlanetsGallery()" style="
                width: auto; padding: 9px 18px; border-radius: 999px;
                background: linear-gradient(135deg, #ffd166, #f59e0b); color: #090d16;
                font-weight: 800; font-size: 13px; border: none; cursor: pointer;
                box-shadow: 0 4px 15px rgba(255, 209, 102, 0.4);
            ">
                🪐 My Planets (<span id="myPlanetsCountBadge">${getSavedPlanetsList().length}</span>)
            </button>

            <button type="button" onclick="document.getElementById('planet-creator-modal').style.display='none'" style="
                width: 36px; height: 36px; border-radius: 50%;
                background: #ef4444; color: #fff; border: none; font-weight: bold; cursor: pointer;
            ">✖</button>
        </div>

        <!-- السبورة البيضاء + زر Name + الاسم تحت الكوكب -->
        <div style="display: flex; flex-direction: column; align-items: center; margin: 10px 0;">
            <div style="
                background: #ffffff; border-radius: 24px; padding: 12px;
                box-shadow: 0 15px 40px rgba(0, 0, 0, 0.75), 0 0 25px rgba(0, 242, 254, 0.35);
                border: 4px solid #cbd5e1;
            ">
                <canvas id="planetWhiteboardCanvas" width="300" height="300" style="
                    display: block; border-radius: 18px; cursor: crosshair; touch-action: none; background: #ffffff;
                "></canvas>
            </div>

            <!-- زر Name يظهر تحت الكوكب بعد الرسم -->
            <button type="button" id="namePlanetMagicBtn" onclick="openSmallNameInputBox(event)" style="
                display: none; margin-top: 14px; width: auto; padding: 10px 28px;
                border-radius: 999px; background: linear-gradient(135deg, #00f2fe, #6d28d9);
                color: #ffffff; font-weight: 800; font-size: 14px; border: 2px solid #ffffff;
                box-shadow: 0 8px 20px rgba(0, 242, 254, 0.45); cursor: pointer;
            ">
                ✨ Name
            </button>

            <!-- الصندوق الصغير للكتابة (يختفي عند الضغط على الشاشة) -->
            <div id="smallPlanetNameBox" onclick="event.stopPropagation()" style="
                display: none; margin-top: 12px; background: rgba(15, 23, 42, 0.95);
                border: 2px solid #ffd166; border-radius: 16px; padding: 10px 14px; text-align: center;
            ">
                <input type="text" id="planetNameTextField" placeholder="Write planet name..." style="
                    width: 210px; padding: 8px 12px; border-radius: 10px; border: 1.5px solid #00f2fe;
                    background: #ffffff; color: #0f172a; font-weight: 700; text-align: center; font-size: 14px;
                ">
                <div style="font-size: 11px; color: #ffd166; margin-top: 5px;">
                    👆 Tap anywhere on the screen to save!
                </div>
            </div>

            <!-- اسم الكوكب النهائي يبقى تحت الكوكب -->
            <div id="finalPlanetNameDisplay" style="
                display: none; margin-top: 12px; font-family: 'Orbitron', sans-serif;
                font-size: 1.35rem; font-weight: 800; color: #ffd166;
                text-shadow: 0 0 15px rgba(255, 209, 102, 0.7);
            "></div>
        </div>

        <!-- صندوق الأدوات الخشبي البني في الأسفل -->
        <div onclick="event.stopPropagation()" style="
            width: 100%; max-width: 520px;
            background: linear-gradient(180deg, #854d27 0%, #5c3317 55%, #3e200c 100%);
            border: 3px solid #a16207; border-radius: 22px 22px 14px 14px;
            padding: 14px 16px; box-shadow: 0 -6px 25px rgba(0,0,0,0.7);
        ">
            <div style="font-size: 11px; color: #fde68a; font-weight: 800; letter-spacing: 1.5px; margin-bottom: 10px; text-align: center;">
                🧰 WOODEN ART TOOLBOX • COLORS & BRUSHES
            </div>

            <!-- الألوان -->
            <div style="display: flex; justify-content: center; gap: 9px; flex-wrap: wrap; margin-bottom: 12px;">
                ${['#0284c7', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#facc15', '#1e293b'].map(col => `
                    <button type="button" onclick="setDrawColor('${col}')" style="
                        width: 32px; height: 32px; border-radius: 50%; background: ${col};
                        border: 2.5px solid #fef3c7; cursor: pointer;
                    "></button>
                `).join('')}
            </div>

            <!-- الفرش والممحاة والمسح -->
            <div style="display: flex; justify-content: center; gap: 8px; flex-wrap: wrap;">
                <button type="button" onclick="setBrushSize(4)" style="width:auto; padding:7px 12px; border-radius:10px; background:#fef3c7; color:#451a03; font-weight:800; font-size:12px; border:none; cursor:pointer;">🖌️ Thin</button>
                <button type="button" onclick="setBrushSize(10)" style="width:auto; padding:7px 12px; border-radius:10px; background:#fef3c7; color:#451a03; font-weight:800; font-size:12px; border:none; cursor:pointer;">🖌️ Medium</button>
                <button type="button" onclick="setBrushSize(20)" style="width:auto; padding:7px 12px; border-radius:10px; background:#fef3c7; color:#451a03; font-weight:800; font-size:12px; border:none; cursor:pointer;">🖌️ Thick</button>
                <button type="button" onclick="setDrawColor('#ffffff')" style="width:auto; padding:7px 12px; border-radius:10px; background:#f8fafc; color:#0f172a; font-weight:800; font-size:12px; border:none; cursor:pointer;">🧽 Eraser</button>
                <button type="button" onclick="resetWhiteboardPlanet()" style="width:auto; padding:7px 12px; border-radius:10px; background:#dc2626; color:#ffffff; font-weight:800; font-size:12px; border:none; cursor:pointer;">🗑️ Clear</button>
            </div>
        </div>
    `;

    const canvas = document.getElementById('planetWhiteboardCanvas');
    const ctx = canvas.getContext('2d');
    let painting = false;
    let brushColor = '#0284c7';
    let brushSize = 10;

    function drawGuideCircle() {
        ctx.save();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.arc(150, 150, 105, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
    }
    drawGuideCircle();

    function getPos(e) {
        const r = canvas.getBoundingClientRect();
        const cx = e.touches ? e.touches.clientX : e.clientX;
        const cy = e.touches ? e.touches.clientY : e.clientY;
        return { x: cx - r.left, y: cy - r.top };
    }

    function onStart(e) {
        painting = true;
        if (!savedTitle) document.getElementById('namePlanetMagicBtn').style.display = 'inline-block';
        const p = getPos(e);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
    }

    function onMove(e) {
        if (!painting) return;
        e.preventDefault();
        const p = getPos(e);
        ctx.lineWidth = brushSize;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = brushColor;
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
    }

    function onEnd() {
        painting = false;
        ctx.closePath();
    }

    canvas.addEventListener('mousedown', onStart);
    canvas.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);
    canvas.addEventListener('touchstart', onStart, { passive: false });
    canvas.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onEnd);

    window.setDrawColor = (c) => { brushColor = c; };
    window.setBrushSize = (s) => { brushSize = s; };
    window.resetWhiteboardPlanet = () => {
        ctx.clearRect(0, 0, 300, 300);
        drawGuideCircle();
        savedTitle = "";
        document.getElementById('namePlanetMagicBtn').style.display = 'none';
        document.getElementById('smallPlanetNameBox').style.display = 'none';
        document.getElementById('finalPlanetNameDisplay').style.display = 'none';
    };

    window.openSmallNameInputBox = (e) => {
        e.stopPropagation();
        document.getElementById('namePlanetMagicBtn').style.display = 'none';
        const box = document.getElementById('smallPlanetNameBox');
        box.style.display = 'block';
        const inp = document.getElementById('planetNameTextField');
        inp.value = savedTitle;
        inp.focus();
    };

    modal.onclick = () => {
        const box = document.getElementById('smallPlanetNameBox');
        if (box && box.style.display === 'block') {
            const val = document.getElementById('planetNameTextField').value.trim();
            box.style.display = 'none';
            if (val !== "") {
                savedTitle = val;
                const lbl = document.getElementById('finalPlanetNameDisplay');
                lbl.innerText = `🪐 ${savedTitle}`;
                lbl.style.display = 'block';
                saveDrawnPlanetToGallery(savedTitle, canvas.toDataURL('image/png'));
            } else {
                document.getElementById('namePlanetMagicBtn').style.display = 'inline-block';
            }
        }
    };
}

// 4. دوال حفظ وعرض الكواكب في معرض My Planets
function getSavedPlanetsList() {
    return JSON.parse(localStorage.getItem('spaceTour_drawnPlanets')) || [];
}

function saveDrawnPlanetToGallery(name, imgUrl) {
    const list = getSavedPlanetsList();
    const idx = list.findIndex(p => p.name === name);
    if (idx >= 0) list[idx].img = imgUrl;
    else list.push({ name: name, img: imgUrl });
    localStorage.setItem('spaceTour_drawnPlanets', JSON.stringify(list));
    const badge = document.getElementById('myPlanetsCountBadge');
    if (badge) badge.innerText = list.length;
}

function openMyPlanetsGallery() {
    const list = getSavedPlanetsList();
    let gal = document.getElementById('my-planets-gallery-modal');
    if (!gal) {
        gal = document.createElement('div');
        gal.id = 'my-planets-gallery-modal';
        document.body.appendChild(gal);
    }

    gal.style.cssText = `
        position: fixed; inset: 0; z-index: 1000000;
        background: radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%);
        padding: 24px 18px; overflow-y: auto; text-align: center;
    `;

    const cards = list.length === 0
        ? `<p style="color: #cbd5e1; margin-top: 40px;">No planets saved yet! Draw one on the whiteboard and name it 🎨🪐</p>`
        : `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px; max-width: 720px; margin: 20px auto;">
            ${list.map(p => `
                <div style="background: rgba(15, 23, 42, 0.85); border: 2px solid #00f2fe; border-radius: 20px; padding: 12px;">
                    <img src="${p.img}" style="width: 115px; height: 115px; border-radius: 50%; background: #ffffff; object-fit: cover; border: 2px solid #ffd166;">
                    <h4 style="color: #ffd166; font-size: 14px; margin: 10px 0 0;">🪐 ${p.name}</h4>
                </div>
            `).join('')}
           </div>`;

    gal.innerHTML = `
        <div style="max-width: 720px; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <h2 style="color: #00f2fe; margin: 0;">🪐 My Planets</h2>
                <button type="button" onclick="document.getElementById('my-planets-gallery-modal').style.display='none'" style="
                    width: auto; padding: 8px 16px; border-radius: 999px; background: #ef4444; color: #fff; border: none; font-weight: bold; cursor: pointer;
                ">⬅️ Back</button>
            </div>
            ${cards}
        </div>
    `;
}


window.trigger3DWarpJump = function(destinationText = "NEXT GALAXY") {
    let warpOverlay = document.getElementById('warp-speed-3d-overlay');
    if (!warpOverlay) {
        warpOverlay = document.createElement('div');
        warpOverlay.id = 'warp-speed-3d-overlay';
        document.body.appendChild(warpOverlay);
    }

    warpOverlay.style.cssText = `
        position: fixed; inset: 0; z-index: 9999999;
        background: #02040a; display: flex; justify-content: center;
        align-items: center; overflow: hidden; opacity: 1; transition: opacity 0.5s ease;
    `;

    warpOverlay.innerHTML = `
        <canvas id="warp3DCanvas" style="position: absolute; inset: 0; width: 100%; height: 100%;"></canvas>
        <div style="position: relative; z-index: 5; text-align: center; pointer-events: none;">
            <div style="font-size: 54px; margin-bottom: 8px; animation: pulse 0.4s infinite alternate;">🚀</div>
            <h2 style="color: #00f2fe; font-family: 'Orbitron', sans-serif; font-size: 1.8rem; letter-spacing: 3px; text-shadow: 0 0 25px #00f2fe; margin: 0;">
                WARP SPEED 9.9x
            </h2>
            <p style="color: #ffd166; font-weight: 800; font-size: 13px; letter-spacing: 2px; margin-top: 8px;">
                JUMPING TO ${destinationText.toUpperCase()}...
            </p>
        </div>
    `;

    // 1. توليد صوت محرك الفضاء (Sci-Fi Warp Sound) برمجياً بدون ملفات خارجية
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(65, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(520, audioCtx.currentTime + 1.8);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 2.1);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 2.1);
    } catch (e) {}

    // 2. رسم نفق النجوم ثلاثي الأبعاد
    const canvas = document.getElementById('warp3DCanvas');
    const ctx = canvas.getContext('2d');
    const w = canvas.width = window.innerWidth;
    const h = canvas.height = window.innerHeight;
    const cx = w / 2;
    const cy = h / 2;

    const starColors = ['#ffffff', '#00f2fe', '#ffd166', '#a855f7', '#38bdf8'];
    const stars = Array.from({ length: 260 }, () => ({
        x: (Math.random() - 0.5) * w * 2,
        y: (Math.random() - 0.5) * h * 2,
        z: Math.random() * w,
        pz: 0,
        color: starColors[Math.floor(Math.random() * starColors.length)]
    }));

    let running = true;
    const speed = 38;

    function drawWarpFrame() {
        if (!running) return;
        ctx.fillStyle = 'rgba(2, 4, 10, 0.35)';
        ctx.fillRect(0, 0, w, h);

        for (let s of stars) {
            s.pz = s.z;
            s.z -= speed;
            if (s.z <= 1) {
                s.x = (Math.random() - 0.5) * w * 2;
                s.y = (Math.random() - 0.5) * h * 2;
                s.z = w;
                s.pz = s.z;
            }

            const sx = (s.x / s.z) * cx + cx;
            const sy = (s.y / s.z) * cy + cy;
            const px = (s.x / s.pz) * cx + cx;
            const py = (s.y / s.pz) * cy + cy;

            ctx.strokeStyle = s.color;
            ctx.lineWidth = Math.max(1, (1 - s.z / w) * 4.5);
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(sx, sy);
            ctx.stroke();
        }
        requestAnimationFrame(drawWarpFrame);
    }
    drawWarpFrame();

    // إغلاق النفق بنعومة بعد 2.2 ثانية
    setTimeout(() => {
        warpOverlay.style.opacity = '0';
        setTimeout(() => {
            running = false;
            warpOverlay.style.display = 'none';
        }, 500);
    }, 2200);
};

// ربط نفق سرعة الضوء تلقائياً عند الانطلاق للمذاكرة وعند الانتقال للكوكب التالي!
const origLaunch = window.launchSpaceMission;
if (typeof origLaunch === 'function') {
    window.launchSpaceMission = function() {
        window.trigger3DWarpJump("STUDY ORBIT");
        setTimeout(() => origLaunch(), 600);
    };
}

const origNextPlanet = window.goToNextPlanet;
if (typeof origNextPlanet === 'function') {
    window.goToNextPlanet = function() {
        window.trigger3DWarpJump("NEXT PLANET");
        setTimeout(() => origNextPlanet(), 600);
    };
}


(function autoReplaceMoonWithWarp() {
    const watcher = new MutationObserver(() => {
        document.querySelectorAll('div, h3').forEach(el => {
            if (el.textContent && el.textContent.includes('ENTERING REST ORBIT')) {
                const moonCurtain = el.closest('div[style*="fixed"]') || el.parentElement;
                if (moonCurtain && !moonCurtain.dataset.warped) {
                    moonCurtain.dataset.warped = "true";
                    moonCurtain.style.display = 'none'; // إخفاء القمر والنجمة فوراً
                    if (typeof window.trigger3DWarpJump === "function") {
                        window.trigger3DWarpJump("COSMIC REST STATION"); // تشغيل نفق سرعة الضوء مكانه!
                    }
                }
            }
        });
    });
    watcher.observe(document.body, { childList: true, subtree: true });
})();


