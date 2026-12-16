(function () {
  "use strict";

  var songs = window.SONGS || [];
  var meta = window.SONGBOOK_META || { books: [], occasions: [], archivePages: [] };
  var mediaEmbeds = window.MEDIA_EMBEDS || {};
  var abcSheets = {};
  Object.keys(window.SHEETS_ABC_PART_1 || {}).forEach(function (number) {
    abcSheets[number] = window.SHEETS_ABC_PART_1[number];
  });
  Object.keys(window.SHEETS_ABC_PART_2 || {}).forEach(function (number) {
    abcSheets[number] = window.SHEETS_ABC_PART_2[number];
  });

  var state = {
    query: "",
    book: "all",
    occasion: "all",
    language: "all",
    view: "cards",
    favorites: loadJSON("weihnachtslieder_favs", []),
    theme: localStorage.getItem("weihnachtslieder_theme") || "light",
    sheetNight: localStorage.getItem("weihnachtslieder_sheet_night") === "1",
    lyricSize: parseFloat(localStorage.getItem("weihnachtslieder_lyric_size") || "1.08"),
    activeSongNumber: null,
    readerTab: "split",
    sheetPageIdx: 0,
    useFullPage: false,
    showSheetScan: true,
    scoreInstrument: "recorder",
    audioService: "youtube",
    mobilePlayerExpanded: false,
    zoomPct: 100
  };

  var el = {
    searchInput: document.getElementById("searchInput"),
    searchKbd: document.getElementById("searchKbd"),
    btnClearSearch: document.getElementById("btnClearSearch"),
    sectionTabs: document.getElementById("sectionTabs"),
    occasionChips: document.getElementById("occasionChips"),
    languageFilter: document.getElementById("languageFilter"),
    viewButtons: document.querySelectorAll(".view-btn"),
    favCountBadge: document.getElementById("favCountBadge"),
    resultsSummary: document.getElementById("resultsSummary"),
    btnResetFilters: document.getElementById("btnResetFilters"),
    songsContainer: document.getElementById("songsContainer"),
    emptyState: document.getElementById("emptyState"),
    btnEmptyReset: document.getElementById("btnEmptyReset"),

    btnThemeToggle: document.getElementById("btnThemeToggle"),
    themeIconMoon: document.getElementById("themeIconMoon"),
    themeIconSun: document.getElementById("themeIconSun"),
    themeLabel: document.getElementById("themeLabel"),

    btnNumberJump: document.getElementById("btnNumberJump"),
    numberModal: document.getElementById("numberModal"),
    btnCloseNumberModal: document.getElementById("btnCloseNumberModal"),
    numberJumpGrid: document.getElementById("numberJumpGrid"),

    btnArchive: document.getElementById("btnArchive"),
    archiveModal: document.getElementById("archiveModal"),
    btnCloseArchiveModal: document.getElementById("btnCloseArchiveModal"),
    archiveList: document.getElementById("archiveList"),
    archiveImage: document.getElementById("archiveImage"),

    songModal: document.getElementById("songModal"),
    btnCloseSongModal: document.getElementById("btnCloseSongModal"),
    btnPrevSong: document.getElementById("btnPrevSong"),
    btnNextSong: document.getElementById("btnNextSong"),
    songNumberBadge: document.getElementById("songNumberBadge"),
    btnFavSong: document.getElementById("btnFavSong"),
    favStarIcon: document.getElementById("favStarIcon"),
    btnPrintSong: document.getElementById("btnPrintSong"),

    readerBadges: document.getElementById("readerBadges"),
    songModalTitle: document.getElementById("songModalTitle"),
    songAltTitle: document.getElementById("songAltTitle"),
    songQuickMeta: document.getElementById("songQuickMeta"),
    linkSpotify: document.getElementById("linkSpotify"),
    linkYouTube: document.getElementById("linkYouTube"),
    btnToggleMobilePlayer: document.getElementById("btnToggleMobilePlayer"),
    mediaPlayers: document.getElementById("mediaPlayers"),

    readerTabs: document.querySelectorAll(".reader-tab"),
    readerSplitPane: document.getElementById("readerSplitPane"),
    historyPanel: document.getElementById("historyPanel"),

    sheetPageSwitch: document.getElementById("sheetPageSwitch"),
    btnToggleFullPage: document.getElementById("btnToggleFullPage"),
    scanToolbar: document.getElementById("scanToolbar"),
    btnToggleScoreScan: document.getElementById("btnToggleScoreScan"),
    btnScoreRecorder: document.getElementById("btnScoreRecorder"),
    btnScorePiano: document.getElementById("btnScorePiano"),
    btnScoreFullscreen: document.getElementById("btnScoreFullscreen"),
    scoreFullscreenStatus: document.getElementById("scoreFullscreenStatus"),
    sheetPanel: document.getElementById("sheetPanel"),
    engravedScoreViewport: document.getElementById("engravedScoreViewport"),
    sheetViewport: document.getElementById("sheetViewport"),
    engravedScore: document.getElementById("engravedScore"),
    scoreUnavailable: document.getElementById("scoreUnavailable"),
    btnSheetContrast: document.getElementById("btnSheetContrast"),
    btnZoomOut: document.getElementById("btnZoomOut"),
    btnZoomIn: document.getElementById("btnZoomIn"),
    btnZoomReset: document.getElementById("btnZoomReset"),
    zoomLabel: document.getElementById("zoomLabel"),
    sheetStage: document.getElementById("sheetStage"),
    sheetImage: document.getElementById("sheetImage"),
    relatedSongBanner: document.getElementById("relatedSongBanner"),

    btnFontDown: document.getElementById("btnFontDown"),
    btnFontUp: document.getElementById("btnFontUp"),
    performanceNoteBox: document.getElementById("performanceNoteBox"),
    tocNoteBox: document.getElementById("tocNoteBox"),
    versesContainer: document.getElementById("versesContainer"),

    detailsGrid: document.getElementById("detailsGrid"),
    historyText: document.getElementById("historyText")
  };

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss");
  }

  function buildSpotifyUrl(song) {
    var q = song.spotifyQuery || song.title;
    return "https://open.spotify.com/search/" + encodeURIComponent(q);
  }

  function buildYouTubeUrl(song) {
    var q = song.youtubeQuery || song.title + " Weihnachtslied";
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
  }

  function getBookForSong(song) {
    return meta.books.filter(function (book) {
      return song.number >= book.start && song.number <= book.end;
    })[0] || null;
  }

  function getCatalogCategory(song) {
    var book = getBookForSong(song);
    if (book) return book;
    return (meta.collections || []).filter(function (collection) {
      return song.number >= collection.start && song.number <= collection.end;
    })[0] || null;
  }

  function renderCategoryTag(category) {
    if (!category) return "";
    return '<span class="tag-pill book-pill ' + escapeHtml(category.id) + '">' + escapeHtml(category.label) + "</span>";
  }

  function getDefaultAudioService(song) {
    var media = mediaEmbeds[String(song.number)] || {};
    if (media.spotifyTrackId && /^[\w]+$/.test(media.spotifyTrackId)) return "spotify";
    if (media.youtubeEmbedId && /^[\w-]{11}$/.test(media.youtubeEmbedId)) return "youtube";
    return "youtube";
  }

  function renderMediaPlayers(song, autoplay) {
    var media = mediaEmbeds[String(song.number)] || {};
    var source = state.audioService === "spotify" ? "spotify" : "youtube";
    var id = source === "spotify" ? media.spotifyTrackId : media.youtubeEmbedId;
    var title = source === "spotify" ? media.spotifyTitle : media.youtubeTitle;
    var validId = source === "spotify" ? /^[\w]+$/.test(id || "") : /^[\w-]{11}$/.test(id || "");
    var url;

    el.linkSpotify.setAttribute("aria-pressed", source === "spotify" ? "true" : "false");
    el.linkYouTube.setAttribute("aria-pressed", source === "youtube" ? "true" : "false");

    if (!validId) {
      url = source === "spotify" ? buildSpotifyUrl(song) : buildYouTubeUrl(song);
      return (
        '<div class="media-player-missing">' +
        "<p>Für dieses Lied ist noch keine konkrete Aufnahme auf " +
        (source === "spotify" ? "Spotify" : "YouTube") +
        " eingebettet.</p>" +
        '<a href="' +
        url +
        '" title="Suche in diesem Tab öffnen">Passende Aufnahme auf ' +
        (source === "spotify" ? "Spotify" : "YouTube") +
        " suchen</a></div>"
      );
    }

    if (source === "spotify") {
      url =
        "https://open.spotify.com/embed/track/" +
        encodeURIComponent(id) +
        "?utm_source=generator&autoplay=" +
        (autoplay ? "1" : "0");
    } else {
      url =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(id) +
        "?playsinline=1&autoplay=" +
        (autoplay ? "1" : "0");
    }

    return (
      '<div class="media-player-selected">' +
      '<p class="media-selected-title">' +
      escapeHtml(title || song.title) +
      "</p>" +
      '<div class="media-player' +
      (source === "spotify" ? " media-player-spotify" : "") +
      '"><iframe src="' +
      url +
      '" title="' +
      escapeHtml((title || song.title) + " auf " + (source === "spotify" ? "Spotify" : "YouTube")) +
      '" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"></iframe></div></div>'
    );
  }

  function selectAudioService(song, service, autoplay) {
    state.audioService = service === "spotify" ? "spotify" : "youtube";
    if (autoplay) setMobilePlayerExpanded(true);
    el.mediaPlayers.innerHTML = renderMediaPlayers(song, autoplay);
  }

  function setMobilePlayerExpanded(expanded) {
    state.mobilePlayerExpanded = expanded;
    el.btnToggleMobilePlayer.setAttribute("aria-expanded", expanded ? "true" : "false");
    el.btnToggleMobilePlayer.textContent = expanded ? "Player ausblenden" : "Player anzeigen";
    el.mediaPlayers.classList.toggle("mobile-collapsed", !expanded);
  }

  function applyTheme() {
    var isDark = state.theme === "candlelight";
    document.body.classList.toggle("candlelight", isDark);
    el.btnThemeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
    el.themeIconMoon.classList.toggle("hidden", isDark);
    el.themeIconSun.classList.toggle("hidden", !isDark);
    el.themeLabel.textContent = isDark ? "Tageslicht" : "Kerzenlicht";
    localStorage.setItem("weihnachtslieder_theme", state.theme);
  }

  function applyLyricSize() {
    document.documentElement.style.setProperty("--lyric-size", state.lyricSize.toFixed(2) + "rem");
    localStorage.setItem("weihnachtslieder_lyric_size", state.lyricSize.toFixed(2));
  }

  function applySheetNight() {
    el.sheetImage.classList.toggle("night-invert", state.sheetNight);
    el.btnSheetContrast.classList.toggle("active", state.sheetNight);
    localStorage.setItem("weihnachtslieder_sheet_night", state.sheetNight ? "1" : "0");
  }

  function updateFavBadge() {
    el.favCountBadge.textContent = String(state.favorites.length);
  }

  function isFavorite(num) {
    return state.favorites.indexOf(num) !== -1;
  }

  function toggleFavorite(num) {
    var idx = state.favorites.indexOf(num);
    if (idx === -1) {
      state.favorites.push(num);
    } else {
      state.favorites.splice(idx, 1);
    }
    try {
      localStorage.setItem("weihnachtslieder_favs", JSON.stringify(state.favorites));
    } catch (e) {}
    updateFavBadge();
    if (state.activeSongNumber === num) {
      updateReaderFavButton(num);
    }
    renderSongs();
  }

  function renderSectionTabs() {
    var categories = meta.books.concat(meta.collections || []);
    el.sectionTabs.innerHTML =
      '<button type="button" class="section-tab' +
      (state.book === "all" ? " active" : "") +
      '" data-section="all">Alle Lieder <span style="opacity:.7">(1–61)</span></button>' +
      categories
        .map(function (category) {
        var active = state.book === category.id ? " active" : "";
        return (
          '<button type="button" class="section-tab' +
          active +
          '" data-section="' +
          escapeHtml(category.id) +
          '" data-book="' +
          escapeHtml(category.id) +
          '">' +
          escapeHtml(category.label) +
          ' <span style="opacity:.7">(' +
          escapeHtml(category.range) +
          ")</span></button>"
        );
        })
        .join("");
  }

  function renderOccasionChips() {
    var html =
      '<button type="button" class="occasion-chip' +
      (state.occasion === "all" ? " active" : "") +
      '" data-occasion="all">Alle Anlässe</button>';

    meta.occasions.forEach(function (occ) {
      html +=
        '<button type="button" class="occasion-chip' +
        (state.occasion === occ ? " active" : "") +
        '" data-occasion="' +
        escapeHtml(occ) +
        '">' +
        escapeHtml(occ) +
        "</button>";
    });

    el.occasionChips.innerHTML = html;
  }

  function getFilteredSongs() {
    var qRaw = state.query.trim();
    var qLower = qRaw.toLowerCase();
    var qNorm = normalizeText(qRaw);
    var isNumeric = /^\d+$/.test(qRaw);
    var qNum = isNumeric ? parseInt(qRaw, 10) : null;

    var results = [];

    songs.forEach(function (song) {
      if (state.view === "favorites" && !isFavorite(song.number)) return;
      if (state.book !== "all" && (!getCatalogCategory(song) || getCatalogCategory(song).id !== state.book)) return;
      if (state.occasion !== "all" && song.occasions.indexOf(state.occasion) === -1) return;

      if (state.language !== "all") {
        if (state.language === "Deutsch" && song.language.indexOf("Deutsch") === -1) return;
        if (state.language === "Englisch" && song.language.indexOf("Englisch") === -1) return;
        if (
          state.language === "Zweisprachig" &&
          song.language.indexOf("/") === -1 &&
          song.language.indexOf("Latein") === -1 &&
          song.language.indexOf("Französisch") === -1
        ) {
          return;
        }
      }

      if (!qRaw) {
        results.push({ song: song, score: 0, matchedLine: null });
        return;
      }

      var score = 0;
      var matchedLine = null;

      if (isNumeric) {
        if (song.number === qNum) {
          score += 1000;
        } else if (String(song.number).indexOf(qRaw) === 0) {
          score += 400;
        } else if (String(song.number).indexOf(qRaw) !== -1) {
          score += 200;
        }
      }

      var titleL = song.title.toLowerCase();
      var titleN = normalizeText(song.title);
      var altL = (song.altTitle || "").toLowerCase();
      var altN = normalizeText(song.altTitle || "");

      if (titleL === qLower || titleN === qNorm) score += 500;
      else if (titleL.indexOf(qLower) !== -1 || titleN.indexOf(qNorm) !== -1) score += 300;
      if (altL && (altL.indexOf(qLower) !== -1 || altN.indexOf(qNorm) !== -1)) score += 220;

      var metaText = [
        song.authors.lyrics,
        song.authors.music,
        song.authors.pdfCredit,
        song.section,
        song.keySignature,
        song.instrumentation,
        song.occasions.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      var metaNorm = normalizeText(metaText);
      if (metaText.indexOf(qLower) !== -1 || metaNorm.indexOf(qNorm) !== -1) score += 120;

      for (var v = 0; v < song.verses.length; v++) {
        var lines = song.verses[v].lines;
        for (var l = 0; l < lines.length; l++) {
          var line = lines[l];
          if (line.toLowerCase().indexOf(qLower) !== -1 || normalizeText(line).indexOf(qNorm) !== -1) {
            score += 90;
            if (!matchedLine) matchedLine = line;
            break;
          }
        }
        if (matchedLine) break;
      }

      if (
        song.history.toLowerCase().indexOf(qLower) !== -1 ||
        normalizeText(song.history).indexOf(qNorm) !== -1
      ) {
        score += 40;
      }

      if (score > 0) {
        results.push({ song: song, score: score, matchedLine: matchedLine });
      }
    });

    if (qRaw) {
      results.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.song.number - b.song.number;
      });
    } else {
      results.sort(function (a, b) {
        return a.song.number - b.song.number;
      });
    }

    return results;
  }

  function highlightMatch(text, query) {
    var safe = escapeHtml(text);
    if (!query) return safe;
    try {
      var escapedQ = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      var re = new RegExp("(" + escapedQ + ")", "gi");
      return safe.replace(re, "<mark>$1</mark>");
    } catch (e) {
      return safe;
    }
  }

  function renderSongs() {
    var items = getFilteredSongs();
    var hasFilters =
      state.query.trim() !== "" ||
      state.book !== "all" ||
      state.occasion !== "all" ||
      state.language !== "all" ||
      state.view === "favorites";

    el.btnResetFilters.classList.toggle("hidden", !hasFilters);

    if (state.view === "favorites" && items.length === 0 && !state.query.trim()) {
      el.resultsSummary.textContent = "Noch keine Lieder in der Merkliste gespeichert.";
    } else {
      el.resultsSummary.textContent =
        items.length + (items.length === 1 ? " Lied gefunden" : " Lieder angezeigt") + " (von " + songs.length + ")";
    }

    el.songsContainer.classList.toggle("is-list", state.view === "list");

    if (items.length === 0) {
      el.songsContainer.innerHTML = "";
      el.emptyState.classList.remove("hidden");
      return;
    }

    el.emptyState.classList.add("hidden");
    var q = state.query.trim();

    if (state.view === "list") {
      el.songsContainer.innerHTML = items
        .map(function (item) {
          var s = item.song;
          var fav = isFavorite(s.number);
          var category = getCatalogCategory(s);
          return (
            '<div class="song-row" data-song-number="' +
            s.number +
            '" tabindex="0" role="button" aria-label="Lied Nummer ' +
            s.number +
            ": " +
            escapeHtml(s.title) +
            '">' +
            '<span class="song-num-badge">' +
            s.number +
            "</span>" +
            '<div class="song-row-main">' +
            '<span class="song-row-title">' +
            highlightMatch(s.title, q) +
            "</span>" +
            '<span class="song-row-sub">' +
            escapeHtml(s.section) +
            " · " +
            escapeHtml(category ? category.label : "") +
            " · " +
            escapeHtml(s.language) +
            (s.keySignature ? " · " + escapeHtml(s.keySignature.split(" ")[0]) : "") +
            "</span>" +
            "</div>" +
            '<div class="card-quick-links">' +
            '<button type="button" class="mini-stream-link mini-spotify" data-audio-service="spotify" data-audio-number="' +
            s.number +
            '" title="Lied öffnen und auf Spotify abspielen">S</button>' +
            '<button type="button" class="mini-stream-link mini-youtube" data-audio-service="youtube" data-audio-number="' +
            s.number +
            '" title="Lied öffnen und auf YouTube abspielen">▶</button>' +
            '<button type="button" class="btn-card-fav' +
            (fav ? " is-fav" : "") +
            '" data-fav-num="' +
            s.number +
            '" title="Merken">' +
            (fav ? "★" : "☆") +
            "</button>" +
            "</div>" +
            "</div>"
          );
        })
        .join("");
      return;
    }

    el.songsContainer.innerHTML = items
      .map(function (item) {
        var s = item.song;
        var fav = isFavorite(s.number);
        var category = getCatalogCategory(s);
        var previewText = item.matchedLine
          ? item.matchedLine
          : s.verses[0] && s.verses[0].lines
            ? s.verses[0].lines.slice(0, 2).join(" / ")
            : "";

        return (
          '<article class="song-card" data-song-number="' +
          s.number +
          '" tabindex="0" role="button" aria-label="Lied Nummer ' +
          s.number +
          ": " +
          escapeHtml(s.title) +
          '">' +
          '<div class="song-card-top">' +
          '<span class="song-num-badge">' +
          s.number +
          "</span>" +
          '<div class="song-card-titles">' +
          '<h3 class="song-card-title">' +
          highlightMatch(s.title, q) +
          "</h3>" +
          (s.altTitle ? '<p class="song-card-alt">' + highlightMatch(s.altTitle, q) + "</p>" : "") +
          "</div>" +
          '<button type="button" class="btn-card-fav' +
          (fav ? " is-fav" : "") +
          '" data-fav-num="' +
          s.number +
          '" title="Zur Merkliste hinzufügen">' +
          (fav ? "★" : "☆") +
          "</button>" +
          "</div>" +
          '<p class="song-card-snippet">' +
          highlightMatch(previewText, q) +
          "</p>" +
          '<div class="song-card-footer">' +
          '<div class="tag-row">' +
          '<span class="tag-pill tag-lang">' +
          escapeHtml(s.language) +
          "</span>" +
          renderCategoryTag(category) +
          '<span class="tag-pill">' +
          escapeHtml(s.occasions[0] || s.section) +
          "</span>" +
          (s.sheets.length > 1
            ? '<span class="tag-pill">' + s.sheets.length + " Notenseiten</span>"
            : "") +
          "</div>" +
          '<div class="card-quick-links">' +
          '<button type="button" class="mini-stream-link mini-spotify" data-audio-service="spotify" data-audio-number="' +
          s.number +
          '" title="Lied öffnen und auf Spotify abspielen">S</button>' +
          '<button type="button" class="mini-stream-link mini-youtube" data-audio-service="youtube" data-audio-number="' +
          s.number +
          '" title="Lied öffnen und auf YouTube abspielen">▶</button>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function findSongByNumber(num) {
    for (var i = 0; i < songs.length; i++) {
      if (songs[i].number === num) return songs[i];
    }
    return null;
  }

  function updateReaderFavButton(num) {
    var fav = isFavorite(num);
    el.favStarIcon.textContent = fav ? "★" : "☆";
    el.btnFavSong.setAttribute("aria-pressed", fav ? "true" : "false");
  }

  function renderSheetImage(song) {
    var list = state.useFullPage ? song.fullPages : song.sheets;
    if (!list || list.length === 0) return;

    if (state.sheetPageIdx >= list.length) state.sheetPageIdx = 0;

    el.sheetImage.src = list[state.sheetPageIdx];
    el.sheetImage.alt = "Notenblatt zu Nr. " + song.number + " " + song.title + " (Seite " + (state.sheetPageIdx + 1) + ")";

    // Show full page toggle only if cropped sheet differs from fullPage
    var hasSeparateCrop = song.sheets[0] !== song.fullPages[0];
    el.btnToggleFullPage.classList.toggle("hidden", !hasSeparateCrop);
    el.btnToggleFullPage.classList.toggle("active", state.useFullPage);
    el.btnToggleFullPage.textContent = state.useFullPage ? "Nur Lied-Zuschnitt" : "Ganze PDF-Seite";

    if (list.length > 1) {
      el.sheetPageSwitch.classList.remove("hidden");
      el.sheetPageSwitch.innerHTML = list
        .map(function (_, idx) {
          return (
            '<button type="button" class="btn-chip' +
            (idx === state.sheetPageIdx ? " active" : "") +
            '" data-sheet-idx="' +
            idx +
            '">S. ' +
            (idx + 1) +
            "</button>"
          );
        })
        .join("");
    } else {
      el.sheetPageSwitch.classList.add("hidden");
      el.sheetPageSwitch.innerHTML = "";
    }

    el.sheetStage.style.width = state.zoomPct + "%";
    el.sheetStage.style.maxWidth = Math.round(920 * (state.zoomPct / 100)) + "px";
    el.zoomLabel.textContent = state.zoomPct + "%";
  }

  function getScorePart(score, partId) {
    if (!score || !score.parts) return null;
    return score.parts.filter(function (part) {
      return part.id === partId;
    })[0] || null;
  }

  function readABCField(abc, field) {
    var match = abc.match(new RegExp("^" + field + ":(.+)$", "m"));
    return match ? match[1].trim() : "";
  }

  function extractMelodyBody(abc) {
    var lines = abc.split(/\r?\n/);
    var hasVoiceMarkers = /\[V:/.test(abc);
    var musicLines = [];

    lines.forEach(function (line) {
      var trimmed = line.trim();
      var voiceMatch = trimmed.match(/^\[V:([^\]]+)\]\s*(.*)$/);
      if (!trimmed || /^(?:X|T|C|M|L|Q|K|V):|^%%|^w:|^P:/.test(trimmed)) return;

      if (voiceMatch) {
        if (voiceMatch[1] === "1" || voiceMatch[1] === "RH" || voiceMatch[1] === "melody") {
          musicLines.push(voiceMatch[2]);
        }
      } else if (!hasVoiceMarkers) {
        musicLines.push(trimmed);
      }
    });

    return musicLines.join(" ").replace(/\s+/g, " ").trim();
  }

  function getBarUnits(abc) {
    var meter = readABCField(abc, "M").match(/^(\d+(?:\+\d+)*)\/(\d+)$/);
    var unit = readABCField(abc, "L").match(/^1\/(\d+)$/);
    if (!meter || !unit) return 4;

    var numerator = meter[1].split("+").reduce(function (sum, part) {
      return sum + parseInt(part, 10);
    }, 0);
    return Math.max(1, Math.round((numerator * parseInt(unit[1], 10)) / parseInt(meter[2], 10)));
  }

  function chordNotes(chord) {
    var match = chord.match(/^([A-G])([b#]?)(m|dim|aug)?(?:7)?$/);
    if (!match) return null;

    var pitchClasses = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    var root = (pitchClasses[match[1]] + (match[2] === "#" ? 1 : match[2] === "b" ? 11 : 0)) % 12;
    var quality = match[3] || "";
    var third = quality === "m" || quality === "dim" ? 3 : 4;
    var fifth = quality === "dim" ? 6 : quality === "aug" ? 8 : 7;
    var spellings = ["C", "^C", "D", "_E", "E", "F", "^F", "G", "_A", "A", "_B", "B"];

    return [root, (root + third) % 12, (root + fifth) % 12]
      .map(function (pitch) {
        return spellings[pitch] + ",";
      })
      .join("");
  }

  function buildSimplePianoScore(song, score) {
    var source = getScorePart(score, "melody") || getScorePart(score, "recorder");
    if (!source) return null;

    var abc = source.abc;
    var melody = extractMelodyBody(abc);
    if (!melody) return null;

    var key = readABCField(abc, "K");
    var tonic = (key.match(/^([A-G][b#]?)/) || [null, "C"])[1];
    var tonicChord = tonic + (/m\b/.test(key) ? "m" : "");
    var currentChord = tonicChord;
    var barUnits = getBarUnits(abc);
    var bars = melody.split("|").filter(function (bar) {
      return bar.replace(/[:\]\[]/g, "").trim() !== "";
    });
    var bass = bars.map(function (bar) {
      var chordMatches = Array.from(bar.matchAll(/"([A-G][b#]?(?:m|dim|aug|7)?)"/g));
      if (chordMatches.length) currentChord = chordMatches[chordMatches.length - 1][1];
      var notes = chordNotes(currentChord) || chordNotes(tonicChord);
      return "[" + notes + "]" + barUnits;
    });

    return [
      "X:" + song.number,
      "T:" + song.title + " (vereinfachter Klaviersatz)",
      "M:" + (readABCField(abc, "M") || "4/4"),
      "L:" + (readABCField(abc, "L") || "1/4"),
      "Q:" + (readABCField(abc, "Q") || "1/4=96"),
      "%%staves {RH LH}",
      "V:RH clef=treble name=\"Melodie\"",
      "V:LH clef=bass name=\"Begleitung\"",
      "K:" + (key || "C"),
      "[V:RH] " + melody,
      "[V:LH] " + bass.join(" | ") + " |]"
    ].join("\n");
  }

  function renderScore(song) {
    var score = abcSheets[String(song.number)];
    var recorderPart = getScorePart(score, "recorder") || getScorePart(score, "melody");
    var scoreABC;
    var generatedPiano = false;

    el.btnScoreRecorder.setAttribute("aria-pressed", state.scoreInstrument === "recorder" ? "true" : "false");
    el.btnScorePiano.setAttribute("aria-pressed", state.scoreInstrument === "piano" ? "true" : "false");
    el.btnScoreRecorder.classList.toggle("active", state.scoreInstrument === "recorder");
    el.btnScorePiano.classList.toggle("active", state.scoreInstrument === "piano");
    el.btnToggleScoreScan.setAttribute("aria-pressed", state.showSheetScan ? "true" : "false");
    el.btnToggleScoreScan.classList.toggle("active", state.showSheetScan);
    el.btnToggleScoreScan.textContent = state.showSheetScan ? "Digitale Noten" : "Originalscan";
    el.engravedScoreViewport.classList.toggle("hidden", state.showSheetScan);
    el.sheetViewport.classList.toggle("hidden", !state.showSheetScan);
    el.scanToolbar.classList.toggle("hidden", !state.showSheetScan);

    if (state.showSheetScan) return;

    el.engravedScore.innerHTML = "";
    el.scoreUnavailable.classList.add("hidden");
    if (!score) {
      el.scoreUnavailable.textContent = "Für dieses Lied sind noch keine digitalen Noten hinterlegt.";
      el.scoreUnavailable.classList.remove("hidden");
      return;
    }

    if (state.scoreInstrument === "piano") {
      var pianoPart = getScorePart(score, "piano");
      if (pianoPart) {
        scoreABC = pianoPart.abc;
      } else {
        scoreABC = buildSimplePianoScore(song, score);
        generatedPiano = true;
      }
    } else {
      scoreABC = recorderPart && recorderPart.abc;
    }

    if (!scoreABC) {
      el.scoreUnavailable.textContent = "Für diese Besetzung konnte kein Notensatz erstellt werden.";
      el.scoreUnavailable.classList.remove("hidden");
      return;
    }

    if (!window.ABCJS || typeof window.ABCJS.renderAbc !== "function") {
      el.scoreUnavailable.textContent = "Die Notensatz-Bibliothek konnte nicht geladen werden.";
      el.scoreUnavailable.classList.remove("hidden");
      return;
    }

    try {
      window.ABCJS.renderAbc("engravedScore", scoreABC, {
        add_classes: true,
        responsive: "resize",
        scale: 1,
        staffwidth: Math.max(480, el.engravedScoreViewport.clientWidth - 32)
      });
    } catch (error) {
      el.scoreUnavailable.textContent = "Der digitale Notensatz konnte nicht dargestellt werden: " + error.message;
      el.scoreUnavailable.classList.remove("hidden");
      return;
    }

    if (generatedPiano) {
      el.scoreUnavailable.textContent =
        "Vereinfachter Klaviersatz aus Melodie und Akkordsymbolen; bitte vor Aufführungen musikalisch prüfen.";
      el.scoreUnavailable.classList.remove("hidden");
    }
  }

  function setReaderTab(tabName) {
    state.readerTab = tabName;
    el.readerTabs.forEach(function (tab) {
      var active = tab.getAttribute("data-tab") === tabName;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });

    if (tabName === "history") {
      el.readerSplitPane.classList.add("hidden");
      el.historyPanel.classList.remove("hidden");
    } else {
      el.historyPanel.classList.add("hidden");
      el.readerSplitPane.classList.remove("hidden");
      el.readerSplitPane.classList.remove("mode-sheet", "mode-lyrics");
      if (tabName === "sheet") el.readerSplitPane.classList.add("mode-sheet");
      if (tabName === "lyrics") el.readerSplitPane.classList.add("mode-lyrics");
    }

    if (state.activeSongNumber !== null) {
      window.requestAnimationFrame(function () {
        renderScore(findSongByNumber(state.activeSongNumber));
      });
    }
  }

  function updateScoreFullscreenButton() {
    var isFullscreen = document.fullscreenElement === el.sheetPanel;
    el.btnScoreFullscreen.textContent = isFullscreen ? "Vollbild verlassen" : "Vollbild";
    el.btnScoreFullscreen.setAttribute("aria-pressed", isFullscreen ? "true" : "false");
  }

  function openSong(num, updateHash, requestedAudioService, autoplay) {
    var song = findSongByNumber(num);
    if (!song) return;

    state.activeSongNumber = num;
    state.sheetPageIdx = 0;
    state.useFullPage = false;
    state.showSheetScan = true;
    state.zoomPct = 100;
    state.audioService =
      requestedAudioService === "spotify" || requestedAudioService === "youtube"
        ? requestedAudioService
        : getDefaultAudioService(song);
    setMobilePlayerExpanded(autoplay === true);

    el.songNumberBadge.textContent = "Nr. " + song.number;
    el.songModalTitle.textContent = song.title;

    if (song.altTitle) {
      el.songAltTitle.textContent = song.altTitle;
      el.songAltTitle.classList.remove("hidden");
    } else {
      el.songAltTitle.classList.add("hidden");
    }

    el.songQuickMeta.textContent = [
      song.authors.lyrics ? "Text: " + song.authors.lyrics : "",
      song.authors.music ? "Musik: " + song.authors.music : ""
    ]
      .filter(Boolean)
      .join(" · ");

    var category = getCatalogCategory(song);
    var badgesHtml =
      '<span class="tag-pill tag-lang">' +
      escapeHtml(song.language) +
      "</span>" +
      renderCategoryTag(category) +
      '<span class="tag-pill">' +
      escapeHtml(song.section) +
      "</span>";
    song.occasions.forEach(function (occ) {
      badgesHtml += '<span class="tag-pill">' + escapeHtml(occ) + "</span>";
    });
    el.readerBadges.innerHTML = badgesHtml;

    selectAudioService(song, state.audioService, autoplay === true);

    updateReaderFavButton(num);

    // Performance / TOC notes
    if (song.performanceNotes) {
      el.performanceNoteBox.textContent = "Musikhilfe / Vermerk: " + song.performanceNotes;
      el.performanceNoteBox.classList.remove("hidden");
    } else {
      el.performanceNoteBox.classList.add("hidden");
    }

    if (song.tocNote) {
      el.tocNoteBox.textContent = song.tocNote;
      el.tocNoteBox.classList.remove("hidden");
    } else {
      el.tocNoteBox.classList.add("hidden");
    }

    // Related song banner
    if (song.relatedSong) {
      var rel = findSongByNumber(song.relatedSong);
      if (rel) {
        el.relatedSongBanner.innerHTML =
          '<span>Verwandtes Lied / Notenfassung im Heft: <strong>Nr. ' +
          rel.number +
          " – " +
          escapeHtml(rel.title) +
          "</strong></span>" +
          '<button type="button" data-jump-related="' +
          rel.number +
          '">Zu Nr. ' +
          rel.number +
          " wechseln</button>";
        el.relatedSongBanner.classList.remove("hidden");
      } else {
        el.relatedSongBanner.classList.add("hidden");
      }
    } else {
      el.relatedSongBanner.classList.add("hidden");
    }

    // Verses
    el.versesContainer.innerHTML = song.verses
      .map(function (v) {
        var linesHtml = v.lines
          .map(function (ln) {
            return '<span class="lyric-line">' + escapeHtml(ln) + "</span>";
          })
          .join("");
        return (
          '<div class="verse-card">' +
          '<div class="verse-label">' +
          escapeHtml(v.label) +
          "</div>" +
          '<p class="verse-lines">' +
          linesHtml +
          "</p>" +
          "</div>"
        );
      })
      .join("");

    // Details & History
    var details = [
      { label: "Buch / Bereich & Original-Nummer", value: (category ? category.label + " · " : "") + "Nr. " + song.number + " (" + song.section + ")" },
      { label: "Textdichter", value: song.authors.lyrics || "Unbekannt / Überliefert" },
      { label: "Komponist / Melodie", value: song.authors.music || "Unbekannt / Überliefert" },
      { label: "Entstehung / Epoche", value: song.year || "Traditionell" },
      { label: "Tonart & Takt", value: [song.keySignature, song.timeSignature].filter(Boolean).join(" · ") || "—" },
      { label: "Besetzung / Satz", value: song.instrumentation || "Gesang" },
      { label: "Angabe im PDF-Heft", value: song.authors.pdfCredit || "—" },
      { label: "Saison / Anlass", value: song.occasions.join(", ") || "Weihnachten" }
    ];

    el.detailsGrid.innerHTML = details
      .map(function (d) {
        return (
          '<div class="detail-box">' +
          '<div class="detail-label">' +
          escapeHtml(d.label) +
          "</div>" +
          '<div class="detail-value">' +
          escapeHtml(d.value) +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    el.historyText.textContent = song.history;

    renderSheetImage(song);
    renderScore(song);
    setReaderTab(state.readerTab || "split");

    el.btnPrevSong.disabled = song.number <= 1;
    el.btnNextSong.disabled = song.number >= songs.length;

    el.songModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(function () {
      if (state.activeSongNumber === num) renderScore(song);
    });

    if (updateHash !== false) {
      history.replaceState(null, "", "#lied-" + song.number);
    }
  }

  function closeSongModal() {
    if (document.fullscreenElement === el.sheetPanel) {
      document.exitFullscreen();
    }
    el.songModal.classList.add("hidden");
    document.body.style.overflow = "";
    state.activeSongNumber = null;
    if (window.location.hash.indexOf("#lied-") === 0) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function openNumberModal() {
    el.numberJumpGrid.innerHTML = songs
      .map(function (s) {
        return (
          '<button type="button" class="jump-cell" data-jump-num="' +
          s.number +
          '" title="Nr. ' +
          s.number +
          ": " +
          escapeHtml(s.title) +
          '">' +
          s.number +
          "</button>"
        );
      })
      .join("");
    el.numberModal.classList.remove("hidden");
  }

  function openArchiveModal() {
    el.archiveList.innerHTML = meta.archivePages
      .map(function (p, idx) {
        return (
          '<button type="button" class="archive-item' +
          (idx === 0 ? " active" : "") +
          '" data-archive-idx="' +
          idx +
          '">' +
          "<div><strong>S. " +
          p.page +
          "</strong> · " +
          escapeHtml(p.title) +
          "</div>" +
          "</button>"
        );
      })
      .join("");
    if (meta.archivePages[0]) {
      el.archiveImage.src = meta.archivePages[0].image;
      el.archiveImage.alt = meta.archivePages[0].title;
    }
    el.archiveModal.classList.remove("hidden");
  }

  function resetAllFilters() {
    state.query = "";
    state.book = "all";
    state.occasion = "all";
    state.language = "all";
    if (state.view === "favorites") state.view = "cards";

    el.searchInput.value = "";
    el.btnClearSearch.classList.add("hidden");
    el.searchKbd.classList.remove("hidden");
    el.languageFilter.value = "all";

    el.viewButtons.forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-view") === state.view);
    });
    renderSectionTabs();
    renderOccasionChips();
    renderSongs();
  }

  function bindEvents() {
    el.searchInput.addEventListener("input", function () {
      state.query = el.searchInput.value;
      var hasVal = state.query.length > 0;
      el.btnClearSearch.classList.toggle("hidden", !hasVal);
      el.searchKbd.classList.toggle("hidden", hasVal);
      renderSongs();
    });

    el.searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var qTrim = el.searchInput.value.trim();
        if (/^\d+$/.test(qTrim)) {
          var exact = findSongByNumber(parseInt(qTrim, 10));
          if (exact) {
            openSong(exact.number);
            return;
          }
        }
        var items = getFilteredSongs();
        if (items.length === 1) {
          openSong(items[0].song.number);
        }
      }
    });

    el.btnClearSearch.addEventListener("click", function () {
      state.query = "";
      el.searchInput.value = "";
      el.btnClearSearch.classList.add("hidden");
      el.searchKbd.classList.remove("hidden");
      el.searchInput.focus();
      renderSongs();
    });

    el.sectionTabs.addEventListener("click", function (e) {
      var btn = e.target.closest(".section-tab");
      if (!btn) return;
      state.book = btn.getAttribute("data-section");
      renderSectionTabs();
      renderSongs();
    });

    el.occasionChips.addEventListener("click", function (e) {
      var chip = e.target.closest(".occasion-chip");
      if (!chip) return;
      state.occasion = chip.getAttribute("data-occasion");
      renderOccasionChips();
      renderSongs();
    });

    el.languageFilter.addEventListener("change", function () {
      state.language = el.languageFilter.value;
      renderSongs();
    });

    el.viewButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.view = btn.getAttribute("data-view");
        el.viewButtons.forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderSongs();
      });
    });

    el.btnResetFilters.addEventListener("click", resetAllFilters);
    el.btnEmptyReset.addEventListener("click", resetAllFilters);

    el.songsContainer.addEventListener("click", function (e) {
      if (e.target.closest("[data-no-open='1']")) return;

      var audioBtn = e.target.closest("[data-audio-service]");
      if (audioBtn) {
        e.stopPropagation();
        openSong(
          parseInt(audioBtn.getAttribute("data-audio-number"), 10),
          true,
          audioBtn.getAttribute("data-audio-service"),
          true
        );
        return;
      }

      var favBtn = e.target.closest("[data-fav-num]");
      if (favBtn) {
        e.stopPropagation();
        toggleFavorite(parseInt(favBtn.getAttribute("data-fav-num"), 10));
        return;
      }

      var card = e.target.closest("[data-song-number]");
      if (card) {
        openSong(parseInt(card.getAttribute("data-song-number"), 10));
      }
    });

    el.songsContainer.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        var card = e.target.closest("[data-song-number]");
        if (card && !e.target.closest("button, a")) {
          e.preventDefault();
          openSong(parseInt(card.getAttribute("data-song-number"), 10));
        }
      }
    });

    el.btnThemeToggle.addEventListener("click", function () {
      state.theme = state.theme === "candlelight" ? "light" : "candlelight";
      applyTheme();
    });

    // Number Jump Modal
    el.btnNumberJump.addEventListener("click", openNumberModal);
    el.btnCloseNumberModal.addEventListener("click", function () {
      el.numberModal.classList.add("hidden");
    });
    el.numberModal.addEventListener("click", function (e) {
      if (e.target === el.numberModal) el.numberModal.classList.add("hidden");
      var cell = e.target.closest("[data-jump-num]");
      if (cell) {
        el.numberModal.classList.add("hidden");
        openSong(parseInt(cell.getAttribute("data-jump-num"), 10));
      }
    });

    // Archive Modal
    el.btnArchive.addEventListener("click", openArchiveModal);
    el.btnCloseArchiveModal.addEventListener("click", function () {
      el.archiveModal.classList.add("hidden");
    });
    el.archiveModal.addEventListener("click", function (e) {
      if (e.target === el.archiveModal) el.archiveModal.classList.add("hidden");
      var item = e.target.closest("[data-archive-idx]");
      if (item) {
        var idx = parseInt(item.getAttribute("data-archive-idx"), 10);
        el.archiveList.querySelectorAll(".archive-item").forEach(function (b, i) {
          b.classList.toggle("active", i === idx);
        });
        var p = meta.archivePages[idx];
        if (p) {
          el.archiveImage.src = p.image;
          el.archiveImage.alt = p.title;
        }
      }
    });

    // Song Reader Modal
    el.btnCloseSongModal.addEventListener("click", closeSongModal);
    el.songModal.addEventListener("click", function (e) {
      if (e.target === el.songModal) closeSongModal();
    });

    el.btnPrevSong.addEventListener("click", function () {
      if (state.activeSongNumber > 1) openSong(state.activeSongNumber - 1);
    });
    el.btnNextSong.addEventListener("click", function () {
      if (state.activeSongNumber < songs.length) openSong(state.activeSongNumber + 1);
    });

    el.btnFavSong.addEventListener("click", function () {
      if (state.activeSongNumber !== null) toggleFavorite(state.activeSongNumber);
    });

    el.btnPrintSong.addEventListener("click", function () {
      window.print();
    });

    el.linkSpotify.addEventListener("click", function () {
      if (state.activeSongNumber === null) return;
      selectAudioService(findSongByNumber(state.activeSongNumber), "spotify", true);
    });
    el.linkYouTube.addEventListener("click", function () {
      if (state.activeSongNumber === null) return;
      selectAudioService(findSongByNumber(state.activeSongNumber), "youtube", true);
    });
    el.btnToggleMobilePlayer.addEventListener("click", function () {
      var expanded = !state.mobilePlayerExpanded;
      setMobilePlayerExpanded(expanded);
      if (!expanded && state.activeSongNumber !== null) {
        selectAudioService(findSongByNumber(state.activeSongNumber), state.audioService, false);
      }
    });

    el.btnScoreFullscreen.addEventListener("click", function () {
      el.scoreFullscreenStatus.textContent = "";
      var fullscreenAction;
      if (document.fullscreenElement === el.sheetPanel) {
        fullscreenAction = document.exitFullscreen();
      } else if (el.sheetPanel.requestFullscreen) {
        fullscreenAction = el.sheetPanel.requestFullscreen();
      } else {
        el.scoreFullscreenStatus.textContent = "Vollbild wird von diesem Browser nicht unterstützt.";
        return;
      }

      Promise.resolve(fullscreenAction)
        .then(updateScoreFullscreenButton)
        .catch(function (error) {
          el.scoreFullscreenStatus.textContent = "Vollbild konnte nicht geöffnet werden: " + error.message;
        });
    });
    document.addEventListener("fullscreenchange", function () {
      window.requestAnimationFrame(updateScoreFullscreenButton);
      if (state.activeSongNumber !== null) {
        window.requestAnimationFrame(function () {
          renderScore(findSongByNumber(state.activeSongNumber));
        });
      }
    });

    el.btnScoreRecorder.addEventListener("click", function () {
      state.scoreInstrument = "recorder";
      if (state.activeSongNumber !== null) renderScore(findSongByNumber(state.activeSongNumber));
    });
    el.btnScorePiano.addEventListener("click", function () {
      state.scoreInstrument = "piano";
      if (state.activeSongNumber !== null) renderScore(findSongByNumber(state.activeSongNumber));
    });
    el.btnToggleScoreScan.addEventListener("click", function () {
      state.showSheetScan = !state.showSheetScan;
      if (state.activeSongNumber !== null) renderScore(findSongByNumber(state.activeSongNumber));
    });

    el.readerTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        setReaderTab(tab.getAttribute("data-tab"));
      });
    });

    el.sheetPageSwitch.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-sheet-idx]");
      if (!btn || state.activeSongNumber === null) return;
      state.sheetPageIdx = parseInt(btn.getAttribute("data-sheet-idx"), 10);
      renderSheetImage(findSongByNumber(state.activeSongNumber));
    });

    el.btnToggleFullPage.addEventListener("click", function () {
      if (state.activeSongNumber === null) return;
      state.useFullPage = !state.useFullPage;
      state.sheetPageIdx = 0;
      renderSheetImage(findSongByNumber(state.activeSongNumber));
    });

    el.btnSheetContrast.addEventListener("click", function () {
      state.sheetNight = !state.sheetNight;
      applySheetNight();
    });

    el.btnZoomIn.addEventListener("click", function () {
      if (state.activeSongNumber === null) return;
      state.zoomPct = Math.min(220, state.zoomPct + 20);
      renderSheetImage(findSongByNumber(state.activeSongNumber));
    });
    el.btnZoomOut.addEventListener("click", function () {
      if (state.activeSongNumber === null) return;
      state.zoomPct = Math.max(60, state.zoomPct - 20);
      renderSheetImage(findSongByNumber(state.activeSongNumber));
    });
    el.btnZoomReset.addEventListener("click", function () {
      if (state.activeSongNumber === null) return;
      state.zoomPct = 100;
      renderSheetImage(findSongByNumber(state.activeSongNumber));
    });

    el.btnFontUp.addEventListener("click", function () {
      state.lyricSize = Math.min(1.8, state.lyricSize + 0.12);
      applyLyricSize();
    });
    el.btnFontDown.addEventListener("click", function () {
      state.lyricSize = Math.max(0.85, state.lyricSize - 0.12);
      applyLyricSize();
    });

    el.relatedSongBanner.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-jump-related]");
      if (btn) openSong(parseInt(btn.getAttribute("data-jump-related"), 10));
    });

    // Global Keyboard Shortcuts
    document.addEventListener("keydown", function (e) {
      var inInput = document.activeElement === el.searchInput;

      if ((e.key === "/" && !inInput) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        if (!el.songModal.classList.contains("hidden")) closeSongModal();
        el.searchInput.focus();
        el.searchInput.select();
        return;
      }

      if (e.key === "Escape") {
        if (document.fullscreenElement === el.sheetPanel) {
          e.preventDefault();
          document.exitFullscreen();
          return;
        }
        if (!el.songModal.classList.contains("hidden")) {
          closeSongModal();
        } else if (!el.numberModal.classList.contains("hidden")) {
          el.numberModal.classList.add("hidden");
        } else if (!el.archiveModal.classList.contains("hidden")) {
          el.archiveModal.classList.add("hidden");
        }
        return;
      }

      if (!el.songModal.classList.contains("hidden") && !inInput) {
        if (e.key === "ArrowLeft" && state.activeSongNumber > 1) {
          openSong(state.activeSongNumber - 1);
        } else if (e.key === "ArrowRight" && state.activeSongNumber < songs.length) {
          openSong(state.activeSongNumber + 1);
        }
      }
    });

    window.addEventListener("hashchange", function () {
      var m = window.location.hash.match(/^#lied-(\d+)$/);
      if (m) {
        openSong(parseInt(m[1], 10), false);
      } else if (!el.songModal.classList.contains("hidden")) {
        closeSongModal();
      }
    });
  }

  function init() {
    applyTheme();
    applyLyricSize();
    applySheetNight();
    updateFavBadge();
    renderSectionTabs();
    renderOccasionChips();
    renderSongs();
    bindEvents();

    var m = window.location.hash.match(/^#lied-(\d+)$/);
    if (m) {
      openSong(parseInt(m[1], 10), false);
    }
  }

  init();
})();
