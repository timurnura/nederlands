
const lessons = [{"id": 1, "icon": "👋", "title": "Begroeten", "ar": "التحيات", "desc": "Hallo zeggen, afscheid nemen en vragen hoe het gaat.", "category": ["beginner", "daily"], "words": [["Hallo", "مرحباً", "Algemene begroeting"], ["Hoi", "أهلاً", "Informeel"], ["Goedemorgen", "صباح الخير", "In de ochtend"], ["Goedemiddag", "مساء الخير", "In de namiddag"], ["Goedenavond", "مساء الخير", "In de avond"], ["Hoe gaat het?", "كيف حالك؟", "Vraag naar welzijn"], ["Het gaat goed", "أنا بخير", "Antwoord"], ["En met jou?", "وأنت؟", "Terugvragen"], ["Tot ziens", "إلى اللقاء", "Afscheid"], ["Tot morgen", "أراك غداً", "Tot de volgende dag"], ["Fijne dag", "أتمنى لك يوماً سعيداً", "Vriendelijke wens"], ["Welterusten", "تصبح على خير", "Voor het slapen"]]}, {"id": 2, "icon": "🙋", "title": "Jezelf voorstellen", "ar": "التعريف بالنفس", "desc": "Naam, herkomst, taal en persoonlijke informatie.", "category": ["beginner", "daily"], "words": [["Ik heet Omar", "اسمي عمر", "Je naam"], ["Mijn naam is Omar", "اسمي عمر", "Alternatieve vorm"], ["Hoe heet jij?", "ما اسمك؟", "Naam vragen"], ["Ik kom uit Palestina", "أنا من فلسطين", "Herkomst"], ["Ik kom uit Gaza", "أنا من غزة", "Herkomst"], ["Ik woon in België", "أنا أعيش في بلجيكا", "Woonplaats"], ["Waar woon je?", "أين تسكن؟", "Woonplaats vragen"], ["Ik spreek Arabisch", "أنا أتحدث العربية", "Taal"], ["Ik leer Nederlands", "أنا أتعلم الهولندية", "Taal leren"], ["Ik ben vijfentwintig jaar", "عمري خمسة وعشرون عاماً", "Leeftijd"], ["Hoe oud ben je?", "كم عمرك؟", "Leeftijd vragen"], ["Aangenaam", "تشرفت بمعرفتك", "Kennismaking"]]}, {"id": 3, "icon": "🔤", "title": "Basiswoorden", "ar": "كلمات أساسية", "desc": "De meest gebruikte kleine woorden om zinnen te begrijpen.", "category": ["beginner"], "words": [["Ja", "نعم", ""], ["Nee", "لا", ""], ["Misschien", "ربما", ""], ["Alsjeblieft", "من فضلك", ""], ["Dank je wel", "شكراً لك", ""], ["Graag gedaan", "على الرحب والسعة", ""], ["Sorry", "آسف", ""], ["Geen probleem", "لا مشكلة", ""], ["Goed", "جيد", ""], ["Slecht", "سيئ", ""], ["Veel", "كثير", ""], ["Weinig", "قليل", ""], ["Hier", "هنا", ""], ["Daar", "هناك", ""], ["Nu", "الآن", ""], ["Later", "لاحقاً", ""]]}, {"id": 4, "icon": "🔢", "title": "Cijfers & tijd", "ar": "الأرقام والوقت", "desc": "Tellen, kloklezen, dagen en afspraken begrijpen.", "category": ["beginner", "daily"], "words": [["Eén", "واحد", ""], ["Twee", "اثنان", ""], ["Drie", "ثلاثة", ""], ["Vier", "أربعة", ""], ["Vijf", "خمسة", ""], ["Tien", "عشرة", ""], ["Twintig", "عشرون", ""], ["Honderd", "مئة", ""], ["Hoe laat is het?", "كم الساعة؟", ""], ["Het is drie uur", "الساعة الثالثة", ""], ["Vandaag", "اليوم", ""], ["Morgen", "غداً", ""], ["Gisteren", "أمس", ""], ["Maandag", "الاثنين", ""], ["Vrijdag", "الجمعة", ""], ["Weekend", "عطلة نهاية الأسبوع", ""]]}, {"id": 5, "icon": "🏠", "title": "Thuis & familie", "ar": "البيت والعائلة", "desc": "Familieleden, kamers en gewone dingen in huis.", "category": ["beginner"], "words": [["Familie", "العائلة", ""], ["Vader", "الأب", ""], ["Moeder", "الأم", ""], ["Broer", "الأخ", ""], ["Zus", "الأخت", ""], ["Zoon", "الابن", ""], ["Dochter", "الابنة", ""], ["Man", "الزوج / الرجل", ""], ["Vrouw", "الزوجة / المرأة", ""], ["Huis", "البيت", ""], ["Kamer", "الغرفة", ""], ["Keuken", "المطبخ", ""], ["Badkamer", "الحمام", ""], ["Slaapkamer", "غرفة النوم", ""], ["Tafel", "الطاولة", ""], ["Stoel", "الكرسي", ""]]}, {"id": 6, "icon": "🍽️", "title": "Eten & drinken", "ar": "الطعام والشراب", "desc": "Bestellen, boodschappen en woorden voor eten en drinken.", "category": ["daily"], "words": [["Water", "ماء", ""], ["Brood", "خبز", ""], ["Melk", "حليب", ""], ["Koffie", "قهوة", ""], ["Thee", "شاي", ""], ["Rijst", "أرز", ""], ["Kip", "دجاج", ""], ["Vlees", "لحم", ""], ["Groenten", "خضروات", ""], ["Fruit", "فواكه", ""], ["Ik heb honger", "أنا جائع", ""], ["Ik heb dorst", "أنا عطشان", ""], ["Ik wil graag koffie", "أريد قهوة من فضلك", ""], ["Mag ik de rekening?", "هل يمكنني الحصول على الفاتورة؟", ""], ["Het is lekker", "إنه لذيذ", ""], ["Zonder suiker, alstublieft", "بدون سكر، من فضلك", ""]]}, {"id": 7, "icon": "🛒", "title": "Winkelen", "ar": "التسوق", "desc": "Prijzen, kleding, maten en betalen.", "category": ["daily"], "words": [["Hoeveel kost dit?", "كم سعر هذا؟", ""], ["Dat is te duur", "هذا غالٍ جداً", ""], ["Heeft u een kleinere maat?", "هل لديك مقاس أصغر؟", ""], ["Heeft u een grotere maat?", "هل لديك مقاس أكبر؟", ""], ["Ik wil dit graag", "أريد هذا من فضلك", ""], ["Ik kijk alleen even", "أنا فقط أنظر", ""], ["Kan ik met kaart betalen?", "هل يمكنني الدفع بالبطاقة؟", ""], ["Contant", "نقداً", ""], ["Korting", "خصم", ""], ["Bonnetje", "إيصال", ""], ["Open", "مفتوح", ""], ["Gesloten", "مغلق", ""]]}, {"id": 8, "icon": "🚌", "title": "Onderweg", "ar": "في الطريق", "desc": "De weg vragen en openbaar vervoer gebruiken.", "category": ["daily", "important"], "words": [["Waar is het station?", "أين المحطة؟", ""], ["Waar is de bushalte?", "أين موقف الحافلة؟", ""], ["Links", "يسار", ""], ["Rechts", "يمين", ""], ["Rechtdoor", "إلى الأمام", ""], ["Dichtbij", "قريب", ""], ["Ver weg", "بعيد", ""], ["Bus", "الحافلة", ""], ["Trein", "القطار", ""], ["Tram", "الترام", ""], ["Ticket", "تذكرة", ""], ["Ik wil naar Antwerpen", "أريد الذهاب إلى أنتويرب", ""], ["Welke bus moet ik nemen?", "أي حافلة يجب أن أستقل؟", ""], ["Waar moet ik uitstappen?", "أين يجب أن أنزل؟", ""]]}, {"id": 9, "icon": "🏥", "title": "Dokter & gezondheid", "ar": "الطبيب والصحة", "desc": "Uitleggen wat er pijn doet en hulp vragen.", "category": ["important", "daily"], "words": [["Ik voel me niet goed", "لا أشعر أنني بخير", ""], ["Ik ben ziek", "أنا مريض", ""], ["Ik heb pijn", "لدي ألم", ""], ["Mijn hoofd doet pijn", "رأسي يؤلمني", ""], ["Mijn buik doet pijn", "بطني يؤلمني", ""], ["Ik heb koorts", "لدي حمى", ""], ["Ik ben duizelig", "أشعر بالدوار", ""], ["Ik heb een afspraak", "لدي موعد", ""], ["Dokter", "طبيب", ""], ["Apotheek", "صيدلية", ""], ["Medicijn", "دواء", ""], ["Allergie", "حساسية", ""], ["Ik heb hulp nodig", "أحتاج إلى مساعدة", ""], ["Bel een ambulance", "اتصل بسيارة إسعاف", ""]]}, {"id": 10, "icon": "💼", "title": "Werk", "ar": "العمل", "desc": "Gesprekken op het werk, planning en eenvoudige instructies.", "category": ["daily", "important"], "words": [["Werk", "عمل", ""], ["Collega", "زميل", ""], ["Baas", "مدير", ""], ["Vergadering", "اجتماع", ""], ["Pauze", "استراحة", ""], ["Ik begin om acht uur", "أبدأ الساعة الثامنة", ""], ["Ik ben klaar", "لقد انتهيت", ""], ["Ik begrijp de opdracht", "أفهم المهمة", ""], ["Kunt u dit uitleggen?", "هل يمكنك شرح هذا؟", ""], ["Ik ben morgen afwezig", "سأكون غائباً غداً", ""], ["Ik kom iets later", "سأتأخر قليلاً", ""], ["Wat moet ik doen?", "ماذا يجب أن أفعل؟", ""]]}, {"id": 11, "icon": "🏛️", "title": "Gemeente & administratie", "ar": "البلدية والإدارة", "desc": "Formulieren, documenten en afspraken bij officiële diensten.", "category": ["important"], "words": [["Gemeente", "البلدية", ""], ["Afspraak", "موعد", ""], ["Formulier", "استمارة", ""], ["Document", "وثيقة", ""], ["Paspoort", "جواز سفر", ""], ["Identiteitskaart", "بطاقة هوية", ""], ["Adres", "عنوان", ""], ["Handtekening", "توقيع", ""], ["Ik heb een afspraak", "لدي موعد", ""], ["Welke documenten heb ik nodig?", "ما الوثائق التي أحتاجها؟", ""], ["Waar moet ik tekenen?", "أين يجب أن أوقّع؟", ""], ["Kunt u mij helpen met dit formulier?", "هل يمكنك مساعدتي في هذه الاستمارة؟", ""]]}, {"id": 12, "icon": "🏫", "title": "School & Nederlands", "ar": "المدرسة واللغة الهولندية", "desc": "Leren, les volgen en om uitleg vragen.", "category": ["beginner", "daily"], "words": [["School", "مدرسة", ""], ["Les", "درس", ""], ["Leraar", "معلّم", ""], ["Student", "طالب", ""], ["Boek", "كتاب", ""], ["Pen", "قلم", ""], ["Huiswerk", "واجب منزلي", ""], ["Vraag", "سؤال", ""], ["Antwoord", "إجابة", ""], ["Ik begrijp het niet", "أنا لا أفهم", ""], ["Kunt u dat herhalen?", "هل يمكنك تكرار ذلك؟", ""], ["Wat betekent dit?", "ماذا يعني هذا؟", ""], ["Hoe schrijf je dat?", "كيف تكتب ذلك؟", ""], ["Hoe spreek je dat uit?", "كيف تنطق ذلك؟", ""]]}, {"id": 13, "icon": "🌦️", "title": "Weer & kleding", "ar": "الطقس والملابس", "desc": "Praten over het weer en kleding kiezen.", "category": ["daily"], "words": [["Het regent", "إنها تمطر", ""], ["De zon schijnt", "الشمس مشرقة", ""], ["Het is koud", "الجو بارد", ""], ["Het is warm", "الجو دافئ", ""], ["Wind", "رياح", ""], ["Jas", "معطف", ""], ["Broek", "بنطال", ""], ["Trui", "سترة", ""], ["Schoenen", "أحذية", ""], ["Paraplu", "مظلة", ""], ["Ik heb het koud", "أشعر بالبرد", ""], ["Ik heb het warm", "أشعر بالحر", ""]]}, {"id": 14, "icon": "❤️", "title": "Gevoelens & sociaal", "ar": "المشاعر والحياة الاجتماعية", "desc": "Vertellen hoe je je voelt en eenvoudige sociale gesprekken.", "category": ["daily"], "words": [["Blij", "سعيد", ""], ["Verdrietig", "حزين", ""], ["Moe", "متعب", ""], ["Boos", "غاضب", ""], ["Bang", "خائف", ""], ["Rustig", "هادئ", ""], ["Ik ben blij", "أنا سعيد", ""], ["Ik ben moe", "أنا متعب", ""], ["Geen zorgen", "لا تقلق", ""], ["Gefeliciteerd", "مبروك", ""], ["Veel succes", "بالتوفيق", ""], ["Welkom", "أهلاً وسهلاً", ""]]}, {"id": 15, "icon": "💬", "title": "Handige zinnen", "ar": "جمل مفيدة", "desc": "Zinnen die je direct kunt gebruiken als Nederlands nog moeilijk is.", "category": ["beginner", "daily", "important"], "words": [["Ik begrijp het niet", "أنا لا أفهم", ""], ["Kunt u dat herhalen?", "هل يمكنك تكرار ذلك؟", ""], ["Kunt u langzamer praten?", "هل يمكنك التحدث ببطء؟", ""], ["Wat betekent dat?", "ماذا يعني ذلك؟", ""], ["Kunt u mij helpen?", "هل يمكنك مساعدتي؟", ""], ["Ik spreek nog niet goed Nederlands", "أنا لا أتحدث الهولندية جيداً بعد", ""], ["Kunt u het opschrijven?", "هل يمكنك كتابته؟", ""], ["Een moment, alstublieft", "لحظة من فضلك", ""], ["Ik weet het niet", "أنا لا أعرف", ""], ["Ik ben het vergeten", "لقد نسيت", ""], ["Dat begrijp ik", "أفهم ذلك", ""], ["Nog een keer, alstublieft", "مرة أخرى، من فضلك", ""], ["Is dat correct?", "هل هذا صحيح؟", ""], ["Dank u voor uw geduld", "شكراً لصبرك", ""]]}];
const flashWords = [["☀️", "zon", "الشمس"], ["💧", "water", "ماء"], ["🍞", "brood", "خبز"], ["🏠", "huis", "بيت"], ["🚲", "fiets", "دراجة"], ["📚", "boek", "كتاب"], ["❤️", "liefde", "حب"], ["👨‍👩‍👧", "familie", "عائلة"], ["🚌", "bus", "حافلة"], ["☕", "koffie", "قهوة"], ["🧥", "jas", "معطف"], ["💼", "werk", "عمل"]];
const phrasePool = [["Hoe gaat het met je?", "كيف حالك؟"], ["Ik leer Nederlands.", "أنا أتعلم الهولندية."], ["Kunt u mij helpen?", "هل يمكنك مساعدتي؟"], ["Waar is de bushalte?", "أين موقف الحافلة؟"], ["Ik begrijp het nog niet.", "أنا لا أفهم بعد."], ["Dank je wel voor je hulp.", "شكراً لك على مساعدتك."], ["Kunt u iets langzamer praten?", "هل يمكنك التحدث ببطء أكثر؟"], ["Wat betekent dit woord?", "ماذا تعني هذه الكلمة؟"], ["Ik wil graag een afspraak maken.", "أود تحديد موعد."], ["Welke documenten heb ik nodig?", "ما الوثائق التي أحتاجها؟"], ["Ik kom uit Gaza.", "أنا من غزة."], ["Ik spreek Arabisch en ik leer Nederlands.", "أتحدث العربية وأتعلم الهولندية."]];

const allWords = lessons.flatMap(l => l.words.map(w => ({nl:w[0], ar:w[1], note:w[2], lesson:l.title, icon:l.icon})));
let completed = JSON.parse(localStorage.getItem("nlCompleted") || "[]");
let soundOn = localStorage.getItem("nlSound") !== "off";
let xp = Number(localStorage.getItem("nlXP") || 0);
let learnedWords = Number(localStorage.getItem("nlLearnedWords") || 0);
let libraryLimit = 24;
let currentQuiz = 0, quizScore = 0, answered = false, quizData = [];

function speak(text){
  if(!soundOn) return showToast("Geluid staat uit");
  if(!("speechSynthesis" in window)) return showToast("Uitspraak wordt niet ondersteund op dit toestel.");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "nl-NL";
  u.rate = .82;
  u.pitch = 1;
  const voices = speechSynthesis.getVoices();
  const dutch = voices.find(v => v.lang.toLowerCase().startsWith("nl"));
  if(dutch) u.voice = dutch;
  speechSynthesis.speak(u);
}

function showToast(text){
  const t = document.getElementById("toast");
  t.textContent = text;
  t.classList.add("show");
  clearTimeout(window.__toast);
  window.__toast = setTimeout(() => t.classList.remove("show"), 2200);
}

function addXP(amount){
  xp += amount;
  localStorage.setItem("nlXP", xp);
  document.getElementById("xpTop").textContent = xp + " XP";
  document.getElementById("xpCount").textContent = xp + " XP";
}

function renderLessons(filter="all"){
  const grid = document.getElementById("lessonGrid");
  const filtered = lessons.filter(l => filter==="all" || l.category.includes(filter));
  grid.innerHTML = filtered.map(l => `
    <article class="lesson-card reveal visible" data-lesson="${l.id}">
      <div class="lesson-shine"></div>
      <span class="lesson-icon">${l.icon}</span>
      <span class="num">${String(l.id).padStart(2,"0")}</span>
      <h3>${l.title}</h3>
      <p class="arabic-title" dir="rtl">${l.ar}</p>
      <p class="desc">${l.desc}</p>
      <div class="lesson-tags">
        ${l.category.map(c => `<span>${c==="beginner"?"basis":c==="daily"?"dagelijks":"belangrijk"}</span>`).join("")}
      </div>
      <div class="lesson-foot">
        <span class="${completed.includes(l.id) ? 'done-badge':''}">${completed.includes(l.id) ? '✓ Voltooid' : `${l.words.length} woorden & zinnen`}</span>
        <button class="open-lesson" onclick="openLesson(${l.id})" aria-label="Open les">→</button>
      </div>
    </article>`).join("");
  attachTilt();
}

window.openLesson = function(id){
  const l = lessons.find(x => x.id===id);
  document.getElementById("modalContent").innerHTML = `
    <div class="modal-head">
      <span class="section-kicker">LES ${String(l.id).padStart(2,"0")}</span>
      <h2>${l.icon} ${l.title}</h2>
      <p class="modal-ar-title" dir="rtl">${l.ar}</p>
      <p class="modal-desc">${l.desc}</p>
      <div class="modal-summary"><span>🔊 Tik op een luidspreker</span><span>${l.words.length} items</span></div>
    </div>
    <div class="word-list">
      ${l.words.map((w,i) => `<div class="word-row" style="--delay:${i*18}ms">
        <div class="nl"><strong>${w[0]}</strong><small>${w[2] || "Nederlands"}</small></div>
        <button class="small-audio" onclick='speak(${JSON.stringify(w[0])})'>🔊</button>
        <div class="arword" dir="rtl"><strong>${w[1]}</strong><small>العربية</small></div>
      </div>`).join("")}
    </div>
    <button class="primary-btn modal-done" onclick="completeLesson(${id})">${completed.includes(id) ? "✓ Les voltooid" : "Markeer als voltooid + 50 XP"}</button>
  `;
  const m = document.getElementById("lessonModal");
  m.classList.add("open");
  m.setAttribute("aria-hidden","false");
  document.body.classList.add("modal-open");
};

window.speak = speak;
window.completeLesson = function(id){
  if(!completed.includes(id)){
    completed.push(id);
    localStorage.setItem("nlCompleted", JSON.stringify(completed));
    addXP(50);
    showToast("Les voltooid! +50 XP 🎉");
  }
  updateProgress();
  renderLessons(document.querySelector(".pill.active")?.dataset.filter || "all");
  openLesson(id);
};

function closeModal(){
  document.getElementById("lessonModal").classList.remove("open");
  document.getElementById("lessonModal").setAttribute("aria-hidden","true");
  document.body.classList.remove("modal-open");
}
document.querySelectorAll("[data-close-modal]").forEach(x => x.addEventListener("click",closeModal));
document.addEventListener("keydown", e => { if(e.key==="Escape") closeModal(); });

function renderTopics(){
  const topics = lessons.slice(0,10);
  document.getElementById("topicStrip").innerHTML = topics.map(t => `
    <button class="topic-card" onclick="openLesson(${t.id})">
      <span>${t.icon}</span><strong>${t.title}</strong><small dir="rtl">${t.ar}</small>
    </button>`).join("");
}

function renderFlashcards(){
  const area = document.getElementById("flashcards");
  area.innerHTML = flashWords.map(w => `
    <div class="flashcard" tabindex="0">
      <div class="flash-inner">
        <div class="flash-front">
          <button class="card-audio" aria-label="Luister" data-word="${w[1]}">🔊</button>
          <span class="emoji">${w[0]}</span><h3>${w[1]}</h3><p>Tik voor vertaling</p>
        </div>
        <div class="flash-back" dir="rtl"><span class="emoji">${w[0]}</span><h3>${w[2]}</h3><p>اضغط للعودة</p></div>
      </div>
    </div>`).join("");
  area.querySelectorAll(".flashcard").forEach(card => {
    card.addEventListener("click", e => {
      if(e.target.closest(".card-audio")) return;
      const was = card.classList.contains("flipped");
      card.classList.toggle("flipped");
      if(!was){
        learnedWords++;
        localStorage.setItem("nlLearnedWords", learnedWords);
        updateGoal();
      }
    });
    card.addEventListener("keydown", e => { if(e.key==="Enter") card.classList.toggle("flipped"); });
  });
  area.querySelectorAll(".card-audio").forEach(b => b.addEventListener("click", () => speak(b.dataset.word)));
}

function renderLibrary(query=""){
  const q = query.trim().toLowerCase();
  const data = q ? allWords.filter(w => w.nl.toLowerCase().includes(q) || w.ar.includes(query.trim()) || w.lesson.toLowerCase().includes(q)) : allWords;
  const shown = data.slice(0, libraryLimit);
  document.getElementById("wordLibrary").innerHTML = shown.length ? shown.map(w => `
    <article class="library-word">
      <div class="lib-icon">${w.icon}</div>
      <div class="lib-main"><strong>${w.nl}</strong><span dir="rtl">${w.ar}</span><small>${w.lesson}</small></div>
      <button onclick='speak(${JSON.stringify(w.nl)})' aria-label="Luister naar ${w.nl}">🔊</button>
    </article>`).join("") : `<div class="empty-state">Geen woorden gevonden · لم يتم العثور على كلمات</div>`;
  document.getElementById("showMoreWords").style.display = (!q && libraryLimit < allWords.length) ? "" : "none";
}

function updateProgress(){
  const pct = Math.round((completed.length / lessons.length) * 100);
  document.getElementById("progressRing").style.setProperty("--progress", pct);
  document.getElementById("progressPercent").textContent = pct + "%";
  updateGoal();
}
function updateGoal(){
  const lessonTask = completed.length > 0 ? 1 : 0;
  const wordTask = learnedWords >= 5 ? 1 : 0;
  const tasks = lessonTask + wordTask;
  document.getElementById("goalBar").style.width = (tasks/2*100) + "%";
  document.getElementById("goalText").textContent = `${tasks} / 2 taken`;
}

function setStreak(){
  const today = new Date().toISOString().slice(0,10);
  const last = localStorage.getItem("nlLastVisit");
  let streak = Number(localStorage.getItem("nlStreak") || 0);
  if(!last) streak = 1;
  else if(last !== today){
    const d = (new Date(today) - new Date(last))/86400000;
    streak = d===1 ? streak+1 : 1;
  }
  localStorage.setItem("nlLastVisit",today);
  localStorage.setItem("nlStreak",streak);
  const txt = streak + " " + (streak===1 ? "dag" : "dagen");
  document.getElementById("streakCount").textContent = txt;
  document.getElementById("streakTop").textContent = "🔥 " + txt;
}

function shuffle(arr){ return [...arr].sort(() => Math.random()-.5); }
function makeQuiz(){
  const pool = shuffle(allWords).slice(0,8);
  quizData = pool.map(item => {
    const wrong = shuffle(allWords.filter(w => w.ar !== item.ar)).slice(0,3).map(w => w.ar);
    return {q:item.nl, a:item.ar, opts:shuffle([item.ar,...wrong])};
  });
  currentQuiz=0; quizScore=0; renderQuiz();
}
function renderQuiz(){
  answered=false;
  const q=quizData[currentQuiz];
  document.getElementById("quizCounter").textContent=`Vraag ${currentQuiz+1} van ${quizData.length}`;
  document.getElementById("quizBar").style.width=`${((currentQuiz+1)/quizData.length)*100}%`;
  document.getElementById("quizWord").textContent=q.q;
  document.getElementById("quizFeedback").textContent="";
  document.getElementById("nextQuestion").classList.add("hidden");
  document.getElementById("restartQuiz").classList.add("hidden");
  document.getElementById("answers").innerHTML=q.opts.map(o=>`<button class="answer" dir="rtl">${o}</button>`).join("");
  document.querySelectorAll(".answer").forEach(b=>b.addEventListener("click",()=>answerQuiz(b,b.textContent)));
}
function answerQuiz(btn,choice){
  if(answered) return;
  answered=true;
  const q=quizData[currentQuiz];
  document.querySelectorAll(".answer").forEach(b => { if(b.textContent===q.a) b.classList.add("correct"); });
  if(choice===q.a){
    quizScore++;
    document.getElementById("quizFeedback").textContent="✓ Goed gedaan! أحسنت";
  } else {
    btn.classList.add("wrong");
    document.getElementById("quizFeedback").textContent="Bijna! Het groene antwoord is juist.";
  }
  document.getElementById("liveScore").textContent = quizScore + " punten";
  if(currentQuiz < quizData.length-1) document.getElementById("nextQuestion").classList.remove("hidden");
  else {
    const best=Math.max(Number(localStorage.getItem("nlBestQuiz")||0),quizScore);
    localStorage.setItem("nlBestQuiz",best);
    document.getElementById("bestScore").textContent=`${best} / ${quizData.length}`;
    document.getElementById("quizFeedback").textContent=`Klaar! Je score: ${quizScore}/${quizData.length} 🎉`;
    document.getElementById("restartQuiz").classList.remove("hidden");
    if(quizScore >= 5){ addXP(25); showToast("Quiz voltooid! +25 XP ✦"); }
  }
}

function attachTilt(){
  if(window.matchMedia("(pointer:fine)").matches){
    document.querySelectorAll(".lesson-card").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r=card.getBoundingClientRect();
        const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
        card.style.transform=`perspective(800px) rotateX(${-y*3}deg) rotateY(${x*4}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => card.style.transform="");
    });
  }
}

document.getElementById("nextQuestion").addEventListener("click",()=>{currentQuiz++;renderQuiz();});
document.getElementById("restartQuiz").addEventListener("click",makeQuiz);
document.getElementById("quizListen").addEventListener("click",()=>speak(quizData[currentQuiz].q));
document.getElementById("bestScore").textContent=`${Number(localStorage.getItem("nlBestQuiz")||0)} / 8`;

document.querySelectorAll("[data-speak]").forEach(b=>b.addEventListener("click",()=>speak(b.dataset.speak)));
document.querySelectorAll("[data-scroll]").forEach(b=>b.addEventListener("click",()=>document.querySelector(b.dataset.scroll).scrollIntoView({behavior:"smooth"})));
document.querySelectorAll(".pill").forEach(p=>p.addEventListener("click",()=>{
  document.querySelectorAll(".pill").forEach(x=>x.classList.remove("active"));
  p.classList.add("active"); renderLessons(p.dataset.filter);
}));
document.getElementById("soundToggle").addEventListener("click",e=>{
  soundOn=!soundOn; localStorage.setItem("nlSound",soundOn?"on":"off");
  e.currentTarget.querySelector("span").textContent=soundOn?"🔊":"🔇";
  showToast(soundOn?"Geluid aan":"Geluid uit");
});
document.getElementById("soundToggle").querySelector("span").textContent=soundOn?"🔊":"🔇";
document.getElementById("dailyWordBtn").addEventListener("click",()=>{
  const w=allWords[Math.floor(Math.random()*allWords.length)];
  speak(w.nl); showToast(`${w.nl} · ${w.ar}`);
});
document.getElementById("speakPhraseBtn").addEventListener("click",()=>speak(document.getElementById("dailyPhraseNl").textContent));
document.getElementById("newPhraseBtn").addEventListener("click",()=>{
  const p=phrasePool[Math.floor(Math.random()*phrasePool.length)];
  document.getElementById("dailyPhraseNl").textContent=p[0];
  document.getElementById("dailyPhraseAr").textContent=p[1];
});
document.getElementById("shuffleCards").addEventListener("click",()=>{
  flashWords.sort(()=>Math.random()-.5); renderFlashcards(); showToast("Kaarten geschud");
});
document.getElementById("wordSearch").addEventListener("input",e=>{ libraryLimit=50; renderLibrary(e.target.value); });
document.getElementById("clearSearch").addEventListener("click",()=>{
  document.getElementById("wordSearch").value=""; libraryLimit=24; renderLibrary();
});
document.getElementById("showMoreWords").addEventListener("click",()=>{libraryLimit+=24;renderLibrary();});

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.08});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const sections=[...document.querySelectorAll("main section[id]")];
window.addEventListener("scroll",()=>{
  let current="home";
  sections.forEach(s=>{if(scrollY>=s.offsetTop-180)current=s.id});
  document.querySelectorAll(".mobile-nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+current));
},{passive:true});

if(window.matchMedia("(pointer:fine)").matches){
  const glow=document.getElementById("cursorGlow");
  window.addEventListener("pointermove",e=>{
    glow.style.transform=`translate(${e.clientX-180}px,${e.clientY-180}px)`;
  },{passive:true});
}

document.querySelectorAll(".magnetic").forEach(btn=>{
  if(window.matchMedia("(pointer:fine)").matches){
    btn.addEventListener("mousemove",e=>{
      const r=btn.getBoundingClientRect();
      btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.05}px,${(e.clientY-r.top-r.height/2)*.08}px) translateY(-2px)`;
    });
    btn.addEventListener("mouseleave",()=>btn.style.transform="");
  }
});

document.getElementById("xpTop").textContent=xp+" XP";
document.getElementById("xpCount").textContent=xp+" XP";
renderLessons(); renderTopics(); renderFlashcards(); renderLibrary(); updateProgress(); setStreak(); makeQuiz();
