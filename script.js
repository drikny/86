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
    const allSlides = Array.from(document.querySelectorAll('.hangar-slide'));
    const filterButtons = document.querySelectorAll('[data-filter]');
    const prevBtn = document.getElementById('prevSlideBtn');
    const nextBtn = document.getElementById('nextSlideBtn');
    const counterEl = document.getElementById('slideCounter');

    let visibleSlides = [...allSlides];
    let activeSlide = 0;

    function showSlide(index) {
        if (!visibleSlides.length) return;

        activeSlide = (index + visibleSlides.length) % visibleSlides.length;
        const targetSlide = visibleSlides[activeSlide];

        allSlides.forEach((slide) => {
            slide.classList.toggle('active', slide === targetSlide);
        });

        // Меняем акцентную подсветку сцены под фракцию текущего меха
        hangarStage.dataset.faction = targetSlide.dataset.faction;

        // Обновляем счётчик под количество машин в текущей выборке
        const currentFormatted = String(activeSlide + 1).padStart(2, '0');
        const totalFormatted = String(visibleSlides.length).padStart(2, '0');
        counterEl.textContent = `${currentFormatted} / ${totalFormatted}`;

        // Если в фракции только 1 машина (Сан-Магнолия), отключаем кнопки перелистывания
        const isSingle = visibleSlides.length <= 1;
        prevBtn.disabled = isSingle;
        nextBtn.disabled = isSingle;
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            visibleSlides = filter === 'all'
                ? [...allSlides]
                : allSlides.filter((slide) => slide.dataset.faction === filter);

            showSlide(0);
        });
    });

    prevBtn.addEventListener('click', () => {
        if (visibleSlides.length > 1) showSlide(activeSlide - 1);
    });

    nextBtn.addEventListener('click', () => {
        if (visibleSlides.length > 1) showSlide(activeSlide + 1);
    });

    document.addEventListener('keydown', (e) => {
        if (visibleSlides.length <= 1) return;
        if (e.key === 'ArrowRight') showSlide(activeSlide + 1);
        if (e.key === 'ArrowLeft') showSlide(activeSlide - 1);
    });

    showSlide(0);
}

// =========================================================
// ЛОГИКА ДЛЯ СТРАНИЦЫ МЕДИА И ЭДИТОВ (media.html)
// =========================================================
const mediaStage = document.getElementById('mediaStage');

if (mediaStage) {
    const EDITS = [
        {
            title: 'Undertaker // Spearhead',
            track: 'Avid',
            artist: 'SawanoHiroyuki[nZk]:mizuki',
            tag: '04:10 | ED 01',
            src: 'assets/edits/edit1.mp4'
        },
        {
            title: '3 Minutes 29 Seconds',
            track: '3-bun 29-byou',
            artist: 'Hitorie',
            tag: '03:29 | OP 01',
            src: 'assets/edits/edit2.mp4'
        },
        {
            title: 'Borderline // Morpho',
            track: 'Kyoukaisen',
            artist: 'amazarashi',
            tag: '01:30 | OP 02',
            src: 'assets/edits/edit3.mp4'
        },
        {
            title: 'Hands Up to the Sky',
            track: 'Hands Up to the Sky',
            artist: 'SawanoHiroyuki[nZk]:Laco',
            tag: '03:22 | ED 02',
            src: 'assets/edits/edit4.mp4'
        },
        {
            title: 'Outside the Wall',
            track: 'Voices of the Chord',
            artist: 'Hiroyuki Sawano',
            tag: '03:49 | OST',
            src: 'assets/edits/edit5.mp4'
        },
        {
            title: 'The Answer // Reborn',
            track: 'THE ANSWER',
            artist: 'Hiroyuki Sawano',
            tag: '03:48 | OST',
            src: 'assets/edits/edit6.mp4'
        },
        {
            title: 'Alchemilla // Giad',
            track: 'Alchemilla',
            artist: 'Regal Lily',
            tag: '01:30 | ED 03',
            src: 'assets/edits/edit7.mp4'
        },
        {
            title: 'Handler One // Finale',
            track: 'LilaS',
            artist: 'SawanoHiroyuki[nZk]:Honoka Takahashi',
            tag: '04:23 | FINAL',
            src: 'assets/edits/edit8.mp4'
        }
    ];

    const video = document.getElementById('editVideo');
    const viewport = document.getElementById('cinemaViewport');
    const editCounter = document.getElementById('editCounter');
    const editTag = document.getElementById('editTag');
    const editTitle = document.getElementById('editTitle');
    const trackTitle = document.getElementById('trackTitle');
    const trackArtist = document.getElementById('trackArtist');
    const audioStatus = document.getElementById('audioStatus');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const prevTrackBtn = document.getElementById('prevTrackBtn');
    const nextTrackBtn = document.getElementById('nextTrackBtn');
    const seekBar = document.getElementById('seekBar');
    const currentTimeEl = document.getElementById('currentTime');
    const totalTimeEl = document.getElementById('totalTime');
    const muteBtn = document.getElementById('muteBtn');
    const volumeBar = document.getElementById('volumeBar');
    const volumeValue = document.getElementById('volumeValue');
    const playlistEl = document.getElementById('playlist');
    const canvas = document.getElementById('audioVisualizer');
    const ctx = canvas.getContext('2d');

    let currentEdit = 0;
    let audioCtx = null;
    let analyser = null;
    let dataArray = null;

    function resizeCanvas() {
        canvas.width = canvas.clientWidth * window.devicePixelRatio;
        canvas.height = canvas.clientHeight * window.devicePixelRatio;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function formatTime(sec) {
        if (!Number.isFinite(sec)) return '00:00';
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    // --- УПРАВЛЕНИЕ ГРОМКОСТЬЮ ---
    let savedVolume = Number(localStorage.getItem('86-terminal-volume'));
    if (!Number.isFinite(savedVolume) || savedVolume < 0 || savedVolume > 1) {
        savedVolume = 0.8;
    }
    let lastNonZeroVolume = savedVolume > 0 ? savedVolume : 0.8;

    function applyVolume(vol) {
        video.volume = vol;
        video.muted = vol === 0;
        volumeBar.value = vol;
        volumeValue.textContent = `${Math.round(vol * 100)}%`;

        if (vol === 0) {
            muteBtn.textContent = 'MUTE';
            muteBtn.classList.add('is-muted');
        } else {
            lastNonZeroVolume = vol;
            muteBtn.textContent = 'VOL';
            muteBtn.classList.remove('is-muted');
        }
        localStorage.setItem('86-terminal-volume', String(vol));
    }

    applyVolume(savedVolume);

    volumeBar.addEventListener('input', () => {
        applyVolume(Number(volumeBar.value));
    });

    muteBtn.addEventListener('click', () => {
        if (video.muted || video.volume === 0) {
            applyVolume(lastNonZeroVolume);
        } else {
            applyVolume(0);
        }
    });

    // --- ПЛЕЙЛИСТ ---
    EDITS.forEach((item, i) => {
        const li = document.createElement('li');
        li.className = 'playlist-item' + (i === 0 ? ' active' : '');
        li.innerHTML = `<strong>${String(i + 1).padStart(2, '0')} // ${item.track}</strong><span>${item.tag}</span>`;
        li.addEventListener('click', () => loadEdit(i, true));
        playlistEl.appendChild(li);
    });

    function loadEdit(index, autoPlay = false) {
        currentEdit = (index + EDITS.length) % EDITS.length;
        const item = EDITS[currentEdit];

        video.src = item.src;
        editTitle.textContent = item.title;
        editTag.textContent = `${item.tag} // ${item.track.toUpperCase()}`;
        editCounter.textContent = `EDIT ${String(currentEdit + 1).padStart(2, '0')} / ${String(EDITS.length).padStart(2, '0')}`;
        trackTitle.textContent = item.track;
        trackArtist.textContent = item.artist;

        seekBar.value = 0;
        currentTimeEl.textContent = '00:00';
        totalTimeEl.textContent = '00:00';
        audioStatus.textContent = 'READY';
        viewport.classList.remove('is-playing');
        playPauseBtn.textContent = '▶ PLAY';
        playPauseBtn.classList.remove('is-playing');

        playlistEl.querySelectorAll('.playlist-item').forEach((el, i) => {
            el.classList.toggle('active', i === currentEdit);
        });

        if (autoPlay) playVideo();
    }

    function initAudioEngine() {
        if (audioCtx) return;
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const source = audioCtx.createMediaElementSource(video);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128;
        source.connect(analyser);
        analyser.connect(audioCtx.destination);
        dataArray = new Uint8Array(analyser.frequencyBinCount);
    }

    async function playVideo() {
        initAudioEngine();
        if (audioCtx.state === 'suspended') {
            await audioCtx.resume();
        }
        try {
            await video.play();
            viewport.classList.add('is-playing');
            playPauseBtn.textContent = '❚❚ PAUSE';
            playPauseBtn.classList.add('is-playing');
            audioStatus.textContent = 'SYNC ACTIVE';
        } catch {
            audioStatus.textContent = 'NO VIDEO FILE';
        }
    }

    function pauseVideo() {
        video.pause();
        viewport.classList.remove('is-playing');
        playPauseBtn.textContent = '▶ PLAY';
        playPauseBtn.classList.remove('is-playing');
        audioStatus.textContent = 'PAUSED';
    }

    function togglePlay() {
        if (video.paused) playVideo();
        else pauseVideo();
    }

    playPauseBtn.addEventListener('click', togglePlay);
    video.addEventListener('click', togglePlay);

    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'INPUT') {
            e.preventDefault();
            togglePlay();
        }
    });

    prevTrackBtn.addEventListener('click', () => loadEdit(currentEdit - 1, !video.paused));
    nextTrackBtn.addEventListener('click', () => loadEdit(currentEdit + 1, !video.paused));

    video.addEventListener('loadedmetadata', () => {
        totalTimeEl.textContent = formatTime(video.duration);
    });

    video.addEventListener('timeupdate', () => {
        if (!video.duration) return;
        currentTimeEl.textContent = formatTime(video.currentTime);
        seekBar.value = (video.currentTime / video.duration) * 100;
    });

    video.addEventListener('ended', () => loadEdit(currentEdit + 1, true));

    video.addEventListener('error', () => {
        audioStatus.textContent = 'FILE NOT FOUND';
        viewport.classList.remove('is-playing');
        playPauseBtn.textContent = '▶ PLAY';
        playPauseBtn.classList.remove('is-playing');
    });

    seekBar.addEventListener('input', () => {
        if (!video.duration) return;
        video.currentTime = (seekBar.value / 100) * video.duration;
    });

    // --- ВИЗУАЛИЗАТОР С ПЛАВНОЙ ИНЕРЦИЕЙ СПАДА ---
    const barCount = 36;
    const smoothedValues = new Float32Array(barCount).fill(8);

    function drawVisualizer() {
        requestAnimationFrame(drawVisualizer);

        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        const gap = 4 * window.devicePixelRatio;
        const barWidth = (w - gap * (barCount - 1)) / barCount;

        if (analyser && !video.paused) {
            analyser.getByteFrequencyData(dataArray);
        }

        for (let i = 0; i < barCount; i++) {
            const target = analyser && !video.paused ? dataArray[i] : 8;

            // Быстрая атака (0.25) при старте и ударах, плавный спад (0.08) при затухании
            const smoothFactor = target > smoothedValues[i] ? 0.25 : 0.08;
            smoothedValues[i] += (target - smoothedValues[i]) * smoothFactor;

            const value = smoothedValues[i];
            const barHeight = Math.max(4 * window.devicePixelRatio, (value / 255) * h);
            const x = i * (barWidth + gap);
            const y = h - barHeight;

            ctx.fillStyle = value > 170 ? '#fb7185' : '#e11d48';
            ctx.fillRect(x, y, barWidth, barHeight);
        }
    }

    loadEdit(0, false);
    drawVisualizer();
}

// =========================================================
// БЛОКИРОВКА ПОВТОРНОГО ПЕРЕХОДА НА АКТИВНУЮ ВКЛАДКУ
// =========================================================
document.addEventListener('click', (e) => {
  const navLink = e.target.closest('.hud-bottom .nav-node');
  if (!navLink) return;

  const normalizePath = (path) => (path.endsWith('/') ? `${path}index.html` : path);
  const currentPath = normalizePath(window.location.pathname);
  const targetPath = normalizePath(new URL(navLink.href).pathname);

  if (navLink.classList.contains('active') || currentPath === targetPath) {
    e.preventDefault();
  }
});