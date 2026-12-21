/**
 * ============================================================
 *  LÓGICA INTERACTIVA — PÁGINA DE CUMPLEAÑOS BAJO LA AURORA
 * ============================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof CONFIG === "undefined") return;

  // Referencias principales
  const introScreen = document.getElementById("intro-screen");
  const starTrigger = document.getElementById("star-trigger");
  const mainContent = document.getElementById("main-content");
  const floatingMusicBtn = document.getElementById("floating-music-btn");

  // ------------------------------------------------------------
  // 1. POBLAR TEXTOS E IMÁGENES DESDE CONFIG.JS
  // ------------------------------------------------------------
  document.title = `${CONFIG.fechaCumpleanos} · Para ${CONFIG.destinataria}`;

  setText("intro-badge", CONFIG.apertura.etiqueta);
  setText("intro-title", CONFIG.apertura.titulo);
  setText("intro-subtitle", CONFIG.apertura.subtitulo);

  setText("hero-eyebrow", CONFIG.portada.etiqueta);
  setText("hero-title", CONFIG.portada.titulo);
  setText("hero-subtitle", CONFIG.portada.subtitulo);
  setImg("hero-photo", CONFIG.portada.foto);

  setText("music-eyebrow", CONFIG.cancion.etiqueta);
  setText("music-section-title", CONFIG.cancion.tituloSeccion);
  setText("music-name", CONFIG.cancion.nombreCancion);
  setText("music-artist", CONFIG.cancion.artista);
  setImg("music-cover", CONFIG.cancion.portada);

  const spotifyLink = document.getElementById("spotify-link");
  if (CONFIG.cancion.spotifyUrl) {
    spotifyLink.href = CONFIG.cancion.spotifyUrl;
  } else {
    spotifyLink.classList.add("hidden");
  }

  setText("gallery-eyebrow", CONFIG.galeria.etiqueta);
  setText("gallery-title", CONFIG.galeria.titulo);

  setText("letter-eyebrow", CONFIG.carta.etiqueta);
  setText("letter-greeting", CONFIG.carta.saludo);
  setText("letter-closing", CONFIG.carta.despedida);
  setText("letter-signature", CONFIG.carta.firma);

  const letterBody = document.getElementById("letter-body");
  CONFIG.carta.parrafos.forEach((texto, idx) => {
    const p = document.createElement("p");
    p.className = "stagger-item";
    p.style.setProperty("--stagger-delay", `${idx * 110}ms`);
    p.textContent = texto;
    letterBody.appendChild(p);
  });

  setText("timeline-eyebrow", CONFIG.lineaTiempo.etiqueta);
  setText("timeline-title", CONFIG.lineaTiempo.titulo);
  setText("days-label", CONFIG.etiquetaContador);
  setText("days-subtitle", CONFIG.subtituloContador);
  setText("days-origin", CONFIG.lugarInicio);

  setText("voice-eyebrow", CONFIG.notaVoz.etiqueta);
  setText("voice-author", CONFIG.notaVoz.autor);
  setText("voice-subtitle", CONFIG.notaVoz.subtitulo);

  setText("capri-eyebrow", CONFIG.capricornio.etiqueta);
  setText("capri-title", CONFIG.capricornio.titulo);
  setText("capri-symbol", CONFIG.capricornio.simbolo);
  setText("capri-description", CONFIG.capricornio.descripcion);

  setImg("closing-photo", CONFIG.cierre.foto);
  setText("closing-quote", `“${CONFIG.cierre.frase}”`);
  setText("closing-subtitle", CONFIG.cierre.subtitulo);
  setText("closing-signature", CONFIG.cierre.firma);

  // ------------------------------------------------------------
  // 2. GALERÍA DESLIZABLE
  // ------------------------------------------------------------
  const galleryTrack = document.getElementById("gallery-track");
  const galleryDots = document.getElementById("gallery-dots");
  const galleryCounter = document.getElementById("gallery-counter");
  const galleryPrev = document.getElementById("gallery-prev");
  const galleryNext = document.getElementById("gallery-next");
  let currentSlide = 0;

  CONFIG.galeria.fotos.forEach((foto, idx) => {
    const slide = document.createElement("figure");
    slide.className = "gallery-slide";
    slide.innerHTML = `
      <img src="${foto.url}" alt="${escapeHtml(foto.pie || `Foto ${idx + 1}`)}" loading="lazy" />
      ${foto.pie ? `<figcaption class="gallery-caption">${escapeHtml(foto.pie)}</figcaption>` : ""}
    `;
    galleryTrack.appendChild(slide);

    const dot = document.createElement("span");
    dot.className = `gallery-dot ${idx === 0 ? "active" : ""}`;
    galleryDots.appendChild(dot);
  });

  function updateGalleryIndicator(index) {
    const total = CONFIG.galeria.fotos.length;
    currentSlide = Math.max(0, Math.min(total - 1, index));
    galleryCounter.textContent = `${currentSlide + 1} / ${total}`;
    const dots = galleryDots.querySelectorAll(".gallery-dot");
    dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  }

  function goToSlide(index) {
    const total = CONFIG.galeria.fotos.length;
    const target = (index + total) % total;
    const slideWidth = galleryTrack.clientWidth + 14;
    galleryTrack.scrollTo({ left: target * slideWidth, behavior: "smooth" });
    updateGalleryIndicator(target);
  }

  galleryTrack.addEventListener(
    "scroll",
    () => {
      const slideWidth = galleryTrack.clientWidth + 14;
      if (slideWidth <= 0) return;
      const idx = Math.round(galleryTrack.scrollLeft / slideWidth);
      if (idx !== currentSlide) updateGalleryIndicator(idx);
    },
    { passive: true }
  );

  galleryPrev.addEventListener("click", () => goToSlide(currentSlide - 1));
  galleryNext.addEventListener("click", () => goToSlide(currentSlide + 1));
  updateGalleryIndicator(0);

  // ------------------------------------------------------------
  // 3. CONTADOR DE DÍAS + LÍNEA DEL TIEMPO EN CONSTELACIÓN
  // ------------------------------------------------------------
  const targetDays = calculateDaysSince(CONFIG.fechaInicio);
  const daysCounterEl = document.getElementById("days-counter");
  let counterAnimated = false;

  const timelineContainer = document.getElementById("constellation-timeline");
  CONFIG.lineaTiempo.hitos.forEach((hito, idx) => {
    const item = document.createElement("article");
    item.className = "glass-card timeline-item stagger-slide";
    item.style.setProperty("--stagger-delay", `${idx * 120}ms`);
    item.innerHTML = `
      <span class="timeline-node" aria-hidden="true"></span>
      <div class="timeline-top">
        <img class="timeline-thumb" src="${hito.foto}" alt="${escapeHtml(hito.titulo)}" loading="lazy" />
        <div>
          <div class="timeline-date">${escapeHtml(hito.fecha)}</div>
          <h3 class="timeline-title">${escapeHtml(hito.titulo)}</h3>
        </div>
      </div>
      <p class="timeline-desc">${escapeHtml(hito.descripcion)}</p>
    `;
    timelineContainer.appendChild(item);
  });

  // ------------------------------------------------------------
  // 4. REPRODUCTOR DE CANCIÓN (MP3 REAL O AMBIENTE ESPACIAL DEMO)
  // ------------------------------------------------------------
  const musicPlayBtn = document.getElementById("music-play-btn");
  const musicProgressBar = document.getElementById("music-progress-bar");
  const musicProgressFill = document.getElementById("music-progress-fill");
  const musicCurrentEl = document.getElementById("music-current-time");
  const musicDurationEl = document.getElementById("music-duration");
  const musicDemoNote = document.getElementById("music-demo-note");

  const hasRealSong = Boolean(CONFIG.cancion.audioUrl && CONFIG.cancion.audioUrl.trim());
  const songAudio = hasRealSong ? new Audio(CONFIG.cancion.audioUrl) : null;
  if (songAudio) {
    songAudio.loop = true;
    songAudio.preload = "metadata";
  } else {
    musicDemoNote.classList.remove("hidden");
  }

  let musicPlaying = false;
  let demoSongTime = 0;
  let demoSongTimer = null;
  const demoSongDuration = CONFIG.cancion.duracionDemoSegundos || 180;
  musicDurationEl.textContent = formatTime(demoSongDuration);

  // Sintetizador ambiental suave para vista previa si no hay MP3 todavía
  const ambientSynth = createAmbientSpaceSynth();

  function setMusicUI(playing) {
    musicPlaying = playing;
    musicPlayBtn.querySelector(".icon-play").classList.toggle("hidden", playing);
    musicPlayBtn.querySelector(".icon-pause").classList.toggle("hidden", !playing);
    floatingMusicBtn.classList.toggle("is-playing", playing);
    document.getElementById("floating-music-label").textContent = playing ? "Sonando" : "Música";
  }

  function playMusic() {
    // Pausar nota de voz si está sonando
    if (voicePlaying) pauseVoice();

    if (songAudio) {
      songAudio.play().catch(() => {});
    } else {
      ambientSynth.start();
      clearInterval(demoSongTimer);
      demoSongTimer = setInterval(() => {
        demoSongTime = (demoSongTime + 0.25) % demoSongDuration;
        updateMusicProgress(demoSongTime, demoSongDuration);
      }, 250);
    }
    setMusicUI(true);
  }

  function pauseMusic() {
    if (songAudio) {
      songAudio.pause();
    } else {
      ambientSynth.stop();
      clearInterval(demoSongTimer);
    }
    setMusicUI(false);
  }

  function toggleMusic() {
    if (musicPlaying) pauseMusic();
    else playMusic();
  }

  function updateMusicProgress(current, duration) {
    const pct = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
    musicProgressFill.style.width = `${pct}%`;
    musicCurrentEl.textContent = formatTime(current);
    musicDurationEl.textContent = formatTime(duration);
  }

  if (songAudio) {
    songAudio.addEventListener("loadedmetadata", () => {
      musicDurationEl.textContent = formatTime(songAudio.duration);
    });
    songAudio.addEventListener("timeupdate", () => {
      updateMusicProgress(songAudio.currentTime, songAudio.duration || 1);
    });
  }

  musicPlayBtn.addEventListener("click", toggleMusic);
  floatingMusicBtn.addEventListener("click", toggleMusic);

  musicProgressBar.addEventListener("click", (e) => {
    const rect = musicProgressBar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (songAudio && songAudio.duration) {
      songAudio.currentTime = ratio * songAudio.duration;
    } else {
      demoSongTime = ratio * demoSongDuration;
      updateMusicProgress(demoSongTime, demoSongDuration);
    }
  });

  // ------------------------------------------------------------
  // 5. NOTA DE VOZ CON ONDA LUMINOSA DE AURORA
  // ------------------------------------------------------------
  const voicePlayBtn = document.getElementById("voice-play-btn");
  const voiceWaveform = document.getElementById("voice-waveform");
  const voiceTimeEl = document.getElementById("voice-time");
  const voiceDemoNote = document.getElementById("voice-demo-note");

  const hasRealVoice = Boolean(CONFIG.notaVoz.audioUrl && CONFIG.notaVoz.audioUrl.trim());
  const voiceAudio = hasRealVoice ? new Audio(CONFIG.notaVoz.audioUrl) : null;
  if (!hasRealVoice) {
    voiceDemoNote.classList.remove("hidden");
  }

  // Generar 36 barras orgánicas
  const BAR_COUNT = 36;
  const waveHeights = [
    24, 38, 52, 42, 74, 88, 60, 48, 92, 76, 54, 40,
    68, 95, 82, 58, 44, 72, 98, 84, 62, 46, 78, 90,
    64, 42, 56, 86, 70, 50, 38, 66, 54, 40, 32, 22,
  ];
  const waveBars = [];

  for (let i = 0; i < BAR_COUNT; i++) {
    const bar = document.createElement("span");
    bar.className = "wave-bar";
    bar.style.height = `${waveHeights[i % waveHeights.length]}%`;
    bar.style.animationDelay = `${(i % 7) * 0.09}s`;
    voiceWaveform.appendChild(bar);
    waveBars.push(bar);
  }

  let voicePlaying = false;
  let demoVoiceTime = 0;
  let demoVoiceTimer = null;
  const demoVoiceDuration = CONFIG.notaVoz.duracionDemoSegundos || 18;
  voiceTimeEl.textContent = formatTime(demoVoiceDuration);

  function updateVoiceWave(current, duration) {
    const ratio = duration > 0 ? Math.min(1, current / duration) : 0;
    const activeBars = Math.round(ratio * BAR_COUNT);
    waveBars.forEach((bar, i) => {
      bar.classList.toggle("is-played", i < activeBars);
    });
    voiceTimeEl.textContent = formatTime(current);
  }

  function setVoiceUI(playing) {
    voicePlaying = playing;
    voicePlayBtn.querySelector(".icon-play").classList.toggle("hidden", playing);
    voicePlayBtn.querySelector(".icon-pause").classList.toggle("hidden", !playing);
    voiceWaveform.classList.toggle("is-playing", playing);
  }

  function playVoice() {
    if (musicPlaying) pauseMusic();

    if (voiceAudio) {
      voiceAudio.play().catch(() => {});
    } else {
      if (demoVoiceTime >= demoVoiceDuration) demoVoiceTime = 0;
      clearInterval(demoVoiceTimer);
      demoVoiceTimer = setInterval(() => {
        demoVoiceTime += 0.15;
        if (demoVoiceTime >= demoVoiceDuration) {
          demoVoiceTime = demoVoiceDuration;
          updateVoiceWave(demoVoiceTime, demoVoiceDuration);
          pauseVoice();
          return;
        }
        updateVoiceWave(demoVoiceTime, demoVoiceDuration);
      }, 150);
    }
    setVoiceUI(true);
  }

  function pauseVoice() {
    if (voiceAudio) {
      voiceAudio.pause();
    } else {
      clearInterval(demoVoiceTimer);
    }
    setVoiceUI(false);
  }

  voicePlayBtn.addEventListener("click", () => {
    if (voicePlaying) pauseVoice();
    else playVoice();
  });

  voiceWaveform.addEventListener("click", (e) => {
    const rect = voiceWaveform.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (voiceAudio && voiceAudio.duration) {
      voiceAudio.currentTime = ratio * voiceAudio.duration;
      updateVoiceWave(voiceAudio.currentTime, voiceAudio.duration);
    } else {
      demoVoiceTime = ratio * demoVoiceDuration;
      updateVoiceWave(demoVoiceTime, demoVoiceDuration);
    }
  });

  if (voiceAudio) {
    voiceAudio.addEventListener("loadedmetadata", () => {
      voiceTimeEl.textContent = formatTime(voiceAudio.duration);
    });
    voiceAudio.addEventListener("timeupdate", () => {
      updateVoiceWave(voiceAudio.currentTime, voiceAudio.duration || 1);
    });
    voiceAudio.addEventListener("ended", () => {
      setVoiceUI(false);
    });
  }

  // ------------------------------------------------------------
  // 6. CONSTELACIÓN DE CAPRICORNIO + GALERÍA CON LIGHTBOX
  // ------------------------------------------------------------
  const capriTraitsEl = document.getElementById("capri-traits");
  CONFIG.capricornio.rasgos.forEach((rasgo, idx) => {
    const pill = document.createElement("span");
    pill.className = "capri-trait-pill stagger-item";
    pill.style.setProperty("--stagger-delay", `${idx * 110}ms`);
    pill.innerHTML = `${escapeHtml(rasgo.etiqueta)}: <strong>${escapeHtml(rasgo.valor)}</strong>`;
    capriTraitsEl.appendChild(pill);
  });

  const capriGridEl = document.getElementById("capri-grid");
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let lightboxIndex = 0;

  function openLightbox(index) {
    const fotos = CONFIG.capricornio.fotos;
    lightboxIndex = (index + fotos.length) % fotos.length;
    lightboxImg.src = fotos[lightboxIndex];
    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
  }

  CONFIG.capricornio.fotos.forEach((url, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "capri-photo-btn stagger-item";
    btn.style.setProperty("--stagger-delay", `${idx * 95}ms`);
    btn.setAttribute("aria-label", `Ver foto ${idx + 1} en grande`);
    btn.innerHTML = `<img src="${url}" alt="Recuerdo Capricornio ${idx + 1}" loading="lazy" />`;
    btn.addEventListener("click", () => openLightbox(idx));
    capriGridEl.appendChild(btn);
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => openLightbox(lightboxIndex - 1));
  lightboxNext.addEventListener("click", () => openLightbox(lightboxIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
    if (e.key === "ArrowRight") openLightbox(lightboxIndex + 1);
  });

  // ------------------------------------------------------------
  // 7. ANIMACIONES AL HACER SCROLL (REVEAL + STAGGER + CONTADOR)
  // ------------------------------------------------------------
  function setupScrollReveal() {
    // Escalonar elementos de portada, carta (firma) y cierre
    [
      "#hero-eyebrow",
      "#hero-title",
      "#hero-subtitle",
      ".letter-footer",
      "#closing-quote",
      "#closing-subtitle",
      "#closing-signature",
    ].forEach((selector, i) => {
      const el = document.querySelector(selector);
      if (el) {
        el.classList.add("stagger-item");
        el.style.setProperty("--stagger-delay", `${(i % 3) * 130 + 120}ms`);
      }
    });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.id === "timeline-section") {
              timelineContainer.classList.add("is-drawn");
              if (!counterAnimated) {
                counterAnimated = true;
                animateCounter(daysCounterEl, targetDays, 1400);
              }
            }
            sectionObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => sectionObserver.observe(el));

    const itemObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            itemObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -24px 0px" }
    );

    document.querySelectorAll(".stagger-item, .stagger-slide").forEach((el) => itemObserver.observe(el));
  }

  // ------------------------------------------------------------
  // 8. APERTURA AL TOCAR LA ESTRELLA
  // ------------------------------------------------------------
  starTrigger.addEventListener("click", () => {
    if (window.AuroraEngine) {
      window.AuroraEngine.triggerBurst();
    }

    introScreen.classList.add("is-leaving");
    mainContent.classList.remove("hidden");
    mainContent.setAttribute("aria-hidden", "false");
    floatingMusicBtn.classList.remove("hidden");

    // Iniciar canción real al abrir el regalo
    playMusic();

    requestAnimationFrame(() => {
      setupScrollReveal();
    });
  });

  // ------------------------------------------------------------
  // UTILIDADES
  // ------------------------------------------------------------
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string") el.textContent = value;
  }

  function setImg(id, src) {
    const el = document.getElementById(id);
    if (el && src) el.src = src;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${rem < 10 ? "0" : ""}${rem}`;
  }

  function calculateDaysSince(isoDate) {
    const start = new Date(`${isoDate}T00:00:00`);
    const now = new Date();
    const diffMs = Math.max(0, now - start);
    return Math.floor(diffMs / (1000 * 60 * 60 * 24));
  }

  function animateCounter(el, target, duration) {
    const startTime = performance.now();
    function frame(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString("es-ES");
      if (progress < 1) requestAnimationFrame(frame);
      else el.textContent = target.toLocaleString("es-ES");
    }
    requestAnimationFrame(frame);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Sintetizador ambiental cósmico ultra suave (Web Audio API)
   * Solo suena si no has agregado tu archivo MP3 en config.js.
   */
  function createAmbientSpaceSynth() {
    let audioCtx = null;
    let masterGain = null;
    let oscillators = [];
    let isRunning = false;

    return {
      start() {
        if (isRunning) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;

        audioCtx = audioCtx || new AudioCtx();
        if (audioCtx.state === "suspended") audioCtx.resume();

        masterGain = audioCtx.createGain();
        masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        masterGain.gain.exponentialRampToValueAtTime(0.055, audioCtx.currentTime + 2.2);

        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 620;

        filter.connect(masterGain);
        masterGain.connect(audioCtx.destination);

        // Acorde etéreo (Dmaj9 suave)
        const freqs = [146.83, 220.0, 277.18, 329.63];
        oscillators = freqs.map((f, idx) => {
          const osc = audioCtx.createOscillator();
          osc.type = idx % 2 === 0 ? "sine" : "triangle";
          osc.frequency.value = f;
          osc.detune.value = (idx - 1.5) * 4;
          osc.connect(filter);
          osc.start();
          return osc;
        });

        isRunning = true;
      },
      stop() {
        if (!isRunning || !audioCtx || !masterGain) return;
        const now = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

        const oldOscs = oscillators;
        oscillators = [];
        isRunning = false;

        setTimeout(() => {
          oldOscs.forEach((o) => {
            try {
              o.stop();
              o.disconnect();
            } catch (_) {}
          });
        }, 650);
      },
    };
  }
});
