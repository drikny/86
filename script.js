// =========================================================
// ЛОГИКА ДЛЯ ГЛАВНОЙ СТРАНИЦЫ (index.html)
// =========================================================
const terminal = document.getElementById('terminal');

if (terminal) {
    const DOSSIERS = {
        lena: {
            img: 'assets/lena.jpg',
            callsign: 'HANDLER ONE // MILIZÉ',
            name: 'Владилена Милизе',
            role: 'Куратор эскадрильи «Спирхед»',
            unit: 'Штаб-квартира Республики Сан-Магнолия',
            mark: 'Серебряный колорат (Альба)',
            bio: 'Молодой майор армии Республики, отказавшаяся считать восемьдесят шестых «беспилотными дронами». Поддерживает прямую голосовую связь с бойцами через систему Para-RAID.'
        },
        shin: {
            img: 'assets/shin.jpg',
            callsign: 'UNDERTAKER // NOUZEN',
            name: 'Шин Нодзэн',
            role: 'Командир эскадрильи «Спирхед»',
            unit: 'M1A4 Juggernaut (Личная метка: Безголовый жнец)',
            mark: 'Оникс / Пироп',
            bio: 'Хладнокровный ветеран передовой, способный слышать «голоса» призраков Легиона. Несёт на себе память о всех павших товарищах.'
        },
        raiden: {
            img: 'assets/raiden.jpg',
            callsign: 'WEHRWOLF // SHUGA',
            name: 'Райден Шуга',
            role: 'Заместитель командира',
            unit: 'M1A4 Juggernaut (Личная метка: Оборотень)',
            mark: 'Оникс / Железо',
            bio: 'Надёжная опора Шина и голос разума в отряде. Берёт на себя организацию быта эскадрильи и прикрывает командира в самых тяжёлых рейдах.'
        },
        theo: {
            img: 'assets/theo.jpg',
            callsign: 'LAUGHING FOX // RIKKA',
            name: 'Тео Рикка',
            role: 'Пилот разведки и ближнего боя',
            unit: 'M1A4 Juggernaut (Личная метка: Смеющийся лис)',
            mark: 'Нефрит',
            bio: 'Острый на язык и наблюдательный боец, увлекающийся рисованием. Разрабатывает личные тактические эмблемы для машин всей эскадрильи.'
        },
        anju: {
            img: 'assets/anju.jpg',
            callsign: 'SNOW WITCH // EMMA',
            name: 'Анджу Эмма',
            role: 'Огневая поддержка',
            unit: 'M1A4 Juggernaut (Личная метка: Снежная ведьма)',
            mark: 'Селенит / Адуляр',
            bio: 'Мягкая в повседневной жизни, но беспощадная в бою — использует модифицированный Джаггернаут с ракетными установками.'
        },
        kurena: {
            img: 'assets/kurena.jpg',
            callsign: 'GUNSLINGER // KUKUMILA',
            name: 'Курена Кукумила',
            role: 'Снайпер эскадрильи',
            unit: 'M1A4 Juggernaut (Личная метка: Стрелок)',
            mark: 'Оникс / Топаз',
            bio: 'Обладает феноменальной точностью стрельбы на сверхдальних дистанциях. Предана Шину и остро переживает появление нового куратора.'
        }
    };

    const RAID_LOGS = [
        {
            sender: 'HANDLER ONE // MILIZÉ',
            quote: '«Я не забуду о вас. Даже если вы уйдёте за горизонт, я буду помнить каждого».'
        },
        {
            sender: 'UNDERTAKER // NOUZEN',
            quote: '«Мы не просим нас спасать. Просто не отворачивайся и досмотри до конца».'
        },
        {
            sender: 'WEHRWOLF // SHUGA',
            quote: '«Если уж нам суждено сдохнуть на этом поле боя, мы хотя бы сами выберем, как именно».'
        },
        {
            sender: 'LAUGHING FOX // RIKKA',
            quote: '«Не стройте из себя святых за стенами. Вы такие же люди, как и мы».'
        },
        {
            sender: 'SNOW WITCH // EMMA',
            quote: '«Пока мы прикрываем друг другу спины, ни один призрак до нас не доберётся».'
        }
    ];

    const commsSenderEl = document.getElementById('commsSender');
    const commsQuoteEl = document.getElementById('commsQuote');
    const nextQuoteBtn = document.getElementById('nextQuoteBtn');

    // Функция эффекта дешифровки текста при смене частоты
    function scrambleText(element, finalText) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*';
        let iteration = 0;
        clearInterval(element.scrambleTimer);

        element.scrambleTimer = setInterval(() => {
            element.textContent = finalText
                .split('')
                .map((letter, index) => {
                    if (letter === ' ') return ' ';
                    if (index < iteration) return finalText[index];
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');

            if (iteration >= finalText.length) {
                clearInterval(element.scrambleTimer);
            }
            iteration += 1 / 2; // Скорость расшифровки
        }, 22);
    }

    let currentLogIndex = 0;
    nextQuoteBtn.addEventListener('click', () => {
        currentLogIndex = (currentLogIndex + 1) % RAID_LOGS.length;
        const log = RAID_LOGS[currentLogIndex];

        scrambleText(commsSenderEl, log.sender);
        commsQuoteEl.textContent = log.quote;
    });

    const dialog = document.getElementById('dossierDialog');
    const dialogCallsign = document.getElementById('dialogCallsign');
    const dialogBody = document.getElementById('dialogBody');
    const closeDialogBtn = document.getElementById('closeDialogBtn');
    const focusButtons = document.querySelectorAll('[data-focus]');
    const mechaNameEl = document.getElementById('mechaName');
    const nextMechaBtn = document.getElementById('nextMechaBtn');

    terminal.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-character]');
        if (!trigger) return;

        const data = DOSSIERS[trigger.dataset.character];
        if (!data) return;

        dialogCallsign.textContent = data.callsign;
        dialogCallsign.textContent = data.callsign;
        dialogBody.innerHTML = `
      <div class="dossier-layout">
        <img src="${data.img}" alt="${data.name}" class="dossier-portrait">
        <div class="dossier-details">
          <h3>${data.name}</h3>
          <p class="dossier-role">${data.role}</p>
          <ul class="dossier-specs">
            <li><strong>Машина:</strong> ${data.unit}</li>
            <li><strong>Происхождение:</strong> ${data.mark}</li>
          </ul>
          <p class="dossier-bio">${data.bio}</p>
        </div>
      </div>
    `;
        // Переключаем палитру модального окна в зависимости от фракции персонажа
        dialog.dataset.faction = trigger.dataset.character === 'lena' ? 'republic' : 'sector86';

        dialog.showModal();
    });

    closeDialogBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
    });

    focusButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            focusButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            terminal.classList.remove('focus-republic', 'focus-sector86');

            const mode = btn.dataset.focus;
            if (mode === 'republic') terminal.classList.add('focus-republic');
            if (mode === 'sector86') terminal.classList.add('focus-sector86');
        });
    });
}

// =========================================================
// ЛОГИКА ДЛЯ СТРАНИЦЫ АНГАРА (arsenal.html)
// =========================================================
const hangarStage = document.getElementById('hangarStage');

if (hangarStage) {
    const slides = document.querySelectorAll('.hangar-slide');
    const prevBtn = document.getElementById('prevSlideBtn');
    const nextBtn = document.getElementById('nextSlideBtn');
    const counterEl = document.getElementById('slideCounter');
    let activeSlide = 0;

    function showSlide(index) {
        // Зацикливаем индекс в обе стороны (работает и для отрицательных чисел)
        activeSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === activeSlide);
        });

        // Передаём фракцию текущего меха в родительский контейнер для смены подсветки
        const faction = slides[activeSlide].dataset.faction;
        hangarStage.dataset.faction = faction;

        // Форматируем счётчик с ведущим нулём: 01 / 03
        const currentFormatted = String(activeSlide + 1).padStart(2, '0');
        const totalFormatted = String(slides.length).padStart(2, '0');
        counterEl.textContent = `${currentFormatted} / ${totalFormatted}`;
    }

    prevBtn.addEventListener('click', () => showSlide(activeSlide - 1));
    nextBtn.addEventListener('click', () => showSlide(activeSlide + 1));

    // Бонус: переключение слайдов стрелками с клавиатуры
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') showSlide(activeSlide + 1);
        if (e.key === 'ArrowLeft') showSlide(activeSlide - 1);
    });
}