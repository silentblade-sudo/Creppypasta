// База данных историй
const stories = [
    {
        id: 1,
        title: "Прокси",
        date: "Неизвестная дата",
        preview: "Ты становишься Прокси не по своей воле. Голос в голове, приказы, которым невозможно сопротивляться...",
        fullText: "Оно приходит ночью. Сначала просто шепот, который можно списать на ветер. Потом — четкие приказы. Ты должен служить. Ты должен выполнять. И ты не можешь сопротивляться, потому что Оно всегда найдет способ напомнить о себе. Самые опасные Прокси — те, кто уже не помнит, что когда-то были людьми. Они просто инструменты. Просто тени. Просто ничто."
    },
    {
        id: 2,
        title: "Слендермен",
        date: "2009",
        preview: "Высокий человек в черном костюме. Ни лица, ни эмоций. Только щупальца и дети, которые исчезают...",
        fullText: "Его нельзя сфотографировать — на всех снимках только размытый силуэт. Его нельзя запомнить — через минуту ты уже не уверен, видел ли ты его вообще. Но дети помнят. Они чувствуют его приближение. Они знают, что когда он приходит — никто не может помочь. Оператор, высокий человек, слендермен — у него много имен. Но суть одна: он забирает детей, и никто не знает зачем."
    },
    {
        id: 3,
        title: "Джефф Убийца",
        date: "2008",
        preview: "Мальчик, который слишком сильно хотел нравиться людям. Теперь у него нет губ, но есть нож...",
        fullText: "Он просто хотел быть красивым. Хотел, чтобы его заметили. Но после операции что-то пошло не так. Боль, безумие, жажда крови — вот что осталось внутри. Теперь он бродит по ночам, ищет тех, кто спит. Улыбается своей страшной улыбкой без губ. И когда ты проснешься, может быть уже поздно."
    },
    {
        id: 4,
        title: "Лавлейс",
        date: "2010",
        preview: "Она была обычной девушкой. Пока не вошла в ту дверь. Теперь она служит Ему.",
        fullText: "Лавлейс всегда была любопытной. Слишком любопытной. Она хотела узнать правду о прокси, хотела понять, как они становятся такими. Она нашла дверь, за которой была Тень. И Тень нашла её. Теперь она служит, как и все мы. Она ведёт дневник, записывает каждую ночь, каждую жертву. И ждёт, когда придёт её очередь."
    },
    {
        id: 5,
        title: "Бен Утонувший",
        date: "2010",
        preview: "Ты играешь в старую версию Zelda? Будь осторожен. Бен уже ждёт тебя.",
        fullText: "Картридж с игрой нашли в озере вместе с телом мальчика. Кто-то решил поиграть. Сначала всё нормально — обычная игра. Потом появляется сообщение: 'Ты тоже утонешь'. И персонаж начинает двигаться сам. Он смотрит на тебя. Ждёт. А через три дня... через три дня ты встретишь Бена лично."
    }
];

// Персонажи
const characters = [
    {
        name: "Слендермен",
        role: "Высокий человек",
        emoji: "👔",
        desc: "Существо без лица, похищающее людей. Носит чёрный костюм и имеет щупальца."
    },
    {
        name: "Джефф",
        role: "Убийца с улыбкой",
        emoji: "🔪",
        desc: "Психопат с разрезанным ртом. Убивает тех, кто спит."
    },
    {
        name: "Лавлейс",
        role: "Прокси",
        emoji: "📓",
        desc: "Слуга Слендермена, ведёт дневник жертв."
    },
    {
        name: "Бен",
        role: "Утонувший",
        emoji: "🎮",
        desc: "Призрак мальчика, живущий в игре. Ждёт новых жертв."
    },
    {
        name: "Художник",
        role: "Безумный творец",
        emoji: "🎨",
        desc: "Рисует жертв до того, как они исчезнут. Никогда не ошибается."
    },
    {
        name: "Маска",
        role: "Носитель",
        emoji: "🎭",
        desc: "Носит маску, под которой ничего нет. Или есть что-то страшное."
    }
];

// Галерея (заглушки)
const gallery = [
    { title: "Тень в лесу", emoji: "🌲" },
    { title: "Улыбка Джеффа", emoji: "😀" },
    { title: "Дом с призраками", emoji: "🏚️" },
    { title: "Кровавый след", emoji: "🩸" },
    { title: "Глаза в темноте", emoji: "👀" },
    { title: "Прокси зовёт", emoji: "🗣️" },
    { title: "Ритуал", emoji: "🕯️" },
    { title: "Последняя запись", emoji: "📼" }
];

// Загрузка историй
function loadStories() {
    const grid = document.getElementById('stories-grid');
    grid.innerHTML = stories.map(story => `
        <div class="story-card" onclick="openStory(${story.id})">
            <h3>${story.title}</h3>
            <div class="date">📅 ${story.date}</div>
            <div class="preview">${story.preview}</div>
            <div class="read-more">✧ читать дальше ✧</div>
        </div>
    `).join('');
}

// Загрузка персонажей
function loadCharacters() {
    const grid = document.getElementById('characters-grid');
    grid.innerHTML = characters.map(char => `
        <div class="character-card">
            <div class="character-avatar">${char.emoji}</div>
            <h3>${char.name}</h3>
            <div class="role">${char.role}</div>
            <p>${char.desc}</p>
        </div>
    `).join('');
}

// Загрузка галереи
function loadGallery() {
    const grid = document.getElementById('gallery-grid');
    grid.innerHTML = gallery.map(item => `
        <div class="gallery-item">
            <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:80px;background:#2a1a1a;">
                ${item.emoji}
            </div>
            <div class="caption">${item.title}</div>
        </div>
    `).join('');
}

// Дневник Прокси
let diaryEntries = JSON.parse(localStorage.getItem('creepyDiary')) || [];

function loadDiary() {
    const entriesDiv = document.getElementById('diary-entries');
    if (diaryEntries.length === 0) {
        entriesDiv.innerHTML = '<div class="diary-entry">📭 Пока нет записей. Стань первым, кто оставит след...</div>';
        return;
    }
    
    entriesDiv.innerHTML = diaryEntries.slice().reverse().map(entry => `
        <div class="diary-entry">
            <div class="entry-date">${new Date(entry.date).toLocaleString('ru-RU')}</div>
            <h3 style="color: var(--blood);">${entry.title}</h3>
            <p>${entry.content}</p>
        </div>
    `).join('');
}

document.getElementById('diaryForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('entryTitle').value;
    const content = document.getElementById('entryContent').value;
    
    diaryEntries.push({
        title,
        content,
        date: Date.now()
    });
    
    localStorage.setItem('creepyDiary', JSON.stringify(diaryEntries));
    
    document.getElementById('entryTitle').value = '';
    document.getElementById('entryContent').value = '';
    
    loadDiary();
    playWhisper();
});

// Открытие истории
function openStory(id) {
    const story = stories.find(s => s.id === id);
    document.getElementById('modalTitle').textContent = story.title;
    document.getElementById('modalText').textContent = story.fullText;
    document.getElementById('storyModal').classList.add('show');
}

function closeModal() {
    document.getElementById('storyModal').classList.remove('show');
}

// ПЕРЕКЛЮЧЕНИЕ СЕКЦИЙ — исправлено!
function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    
    switch(section) {
        case 'stories':
            document.getElementById('stories-section').style.display = 'block';
            break;
        case 'diary':
            document.getElementById('diary-section').style.display = 'block';
            loadDiary(); // обновляем, если нужно
            break;
        case 'characters':
            document.getElementById('characters-section').style.display = 'block';
            break;
        case 'gallery':
            document.getElementById('gallery-section').style.display = 'block';
            break;
        case 'rituals':
            document.getElementById('rituals-section').style.display = 'block';
            break;
        case 'new persona':   // ← теперь обрабатываем "Новые персонажи"
            document.getElementById('persona').style.display = 'block';
            loadNewPersonas(); // загружаем свежие данные
            break;
        default: break;
    }
}

// Ритуал
let victimCount = parseInt(localStorage.getItem('victimCount')) || 0;
document.getElementById('victimCount').textContent = victimCount;

function performRitual() {
    victimCount++;
    localStorage.setItem('victimCount', victimCount);
    document.getElementById('victimCount').textContent = victimCount;
    
    const messages = [
        "Ты слышишь шёпот...",
        "Кто-то смотрит на тебя...",
        "Тень приближается...",
        "Прокси уже в твоей комнате...",
        "Оно выбрало тебя..."
    ];
    
    alert(messages[Math.floor(Math.random() * messages.length)]);
    playLaugh();
}

// НОВЫЕ ПЕРСОНАЖИ — добавляем сюда!
const newPersonas = [
    {
        name: "Silent Blade",
        role: "Новый лидер новой Крипипасты",
        emoji: "",
        desc: "Он находит тех, кто не хочет жить и гаснет. После его присутствия ты забывашь, кем был раньше и становишься сильнее."
    },
    {
        name: "Liora",
        role: "Прокси разведчик",
        emoji: "",
        desc: "Она находит приступников которым не спрятаться."
    },
    {
        name: "Ари",
        role: "Боевая единица",
        emoji: "",
        desc: "Если он-а положит на вас глаз, забудьте о счастливой и спокойной жизни. Он-а уже стоит за вашей спиной."
    },
    {
        name: "Веда",
        role: "Хранительца знания",
        emoji: "",
        desc: "Её знание это лучшее оружие. Вам ничего не спрятать, она уже знает правду."
    }
];

// ЗАГРУЗКА НОВЫХ ПЕРСОНАЖЕЙ
function loadNewPersonas() {
    const container = document.getElementById('new-persona');
    if (!container) return;
    container.innerHTML = newPersonas.map(person => `
        <div class="character-card">
            <div class="character-avatar">${person.emoji}</div>
            <h3>${person.name}</h3>
            <div class="role">${person.role}</div>
            <p>${person.desc}</p>
        </div>
    `).join('');
}

// Звуковые эффекты (заглушки)
function playLaugh() {
    alert('👻 *зловещий смех* 👻');
}

function playWhisper() {
    alert('✧ *шёпот в темноте* ✧');
}

// Закрытие модального окна по клику вне
window.onclick = function(event) {
    const modal = document.getElementById('storyModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Инициализация
loadStories();
loadCharacters();
loadGallery();
loadDiary();
loadNewPersonas();    // ← загружаем новых персонажей при старте

// Показываем первую секцию
showSection('stories');