(function () {
  "use strict";

  var songs = window.SONGS || [];
  var meta = window.SONGBOOK_META || { books: [], occasions: [], archivePages: [] };
  var mediaEmbeds = window.MEDIA_EMBEDS || {};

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
    linkSpotifyLg: document.getElementById("linkSpotifyLg"),
    linkYouTubeLg: document.getElementById("linkYouTubeLg"),
    mediaPlayers: document.getElementById("mediaPlayers"),

    readerTabs: document.querySelectorAll(".reader-tab"),
    readerSplitPane: document.getElementById("readerSplitPane"),
    historyPanel: document.getElementById("historyPanel"),

    sheetPageSwitch: document.getElementById("sheetPageSwitch"),
    btnToggleFullPage: document.getElementById("btnToggleFullPage"),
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

  function renderBookTag(book) {
    if (!book) return "";
    return '<span class="tag-pill book-pill ' + escapeHtml(book.id) + '">' + escapeHtml(book.label) + "</span>";
  }

  function renderMediaPlayers(song) {
    var media = mediaEmbeds[String(song.number)] || {};
    var players = [];
    if (media.youtubeEmbedId && /^[\w-]+$/.test(media.youtubeEmbedId)) {
      players.push(
        '<div class="media-player"><iframe src="https://www.youtube-nocookie.com/embed/' +
          encodeURIComponent(media.youtubeEmbedId) +
          '" title="' +
          escapeHtml(media.youtubeTitle || song.title + " auf YouTube") +
          '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"></iframe></div>'
      );
    }
    if (media.spotifyTrackId && /^[\w]+$/.test(media.spotifyTrackId)) {
      players.push(
        '<div class="media-player media-player-spotify"><iframe src="https://open.spotify.com/embed/track/' +
          encodeURIComponent(media.spotifyTrackId) +
          '?utm_source=generator" title="' +
          escapeHtml(media.spotifyTitle || song.title + " auf Spotify") +
          '" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe></div>'
      );
    }
    return players.join("");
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
    el.sectionTabs.innerHTML =
      '<button type="button" class="section-tab' +
      (state.book === "all" ? " active" : "") +
      '" data-section="all">Alle Lieder <span style="opacity:.7">(1–61)</span></button>' +
      meta.books
      .map(function (book) {
        var active = state.book === book.id ? " active" : "";
        return (
          '<button type="button" class="section-tab' +
          active +
          '" data-section="' +
          escapeHtml(book.id) +
          '" data-book="' +
          escapeHtml(book.id) +
          '">' +
          escapeHtml(book.label) +
          ' <span style="opacity:.7">(' +
          escapeHtml(book.range) +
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
      if (state.book !== "all" && (!getBookForSong(song) || getBookForSong(song).id !== state.book)) return;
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
          var book = getBookForSong(s);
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
            escapeHtml(book ? book.label : "") +
            " · " +
            escapeHtml(s.language) +
            (s.keySignature ? " · " + escapeHtml(s.keySignature.split(" ")[0]) : "") +
            "</span>" +
            "</div>" +
            '<div class="card-quick-links">' +
            '<a class="mini-stream-link mini-spotify" href="' +
            buildSpotifyUrl(s) +
            '" target="_blank" rel="noopener noreferrer" title="Spotify" data-no-open="1">S</a>' +
            '<a class="mini-stream-link mini-youtube" href="' +
            buildYouTubeUrl(s) +
            '" target="_blank" rel="noopener noreferrer" title="YouTube" data-no-open="1">▶</a>' +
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
        var book = getBookForSong(s);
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
          renderBookTag(book) +
          '<span class="tag-pill">' +
          escapeHtml(s.occasions[0] || s.section) +
          "</span>" +
          (s.sheets.length > 1
            ? '<span class="tag-pill">' + s.sheets.length + " Notenseiten</span>"
            : "") +
          "</div>" +
          '<div class="card-quick-links">' +
          '<a class="mini-stream-link mini-spotify" href="' +
          buildSpotifyUrl(s) +
          '" target="_blank" rel="noopener noreferrer" title="Auf Spotify anhören/suchen" data-no-open="1">S</a>' +
          '<a class="mini-stream-link mini-youtube" href="' +
          buildYouTubeUrl(s) +
          '" target="_blank" rel="noopener noreferrer" title="Auf YouTube ansehen/suchen" data-no-open="1">▶</a>' +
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
  }

  function openSong(num, updateHash) {
    var song = findSongByNumber(num);
    if (!song) return;

    state.activeSongNumber = num;
    state.sheetPageIdx = 0;
    state.useFullPage = false;
    state.zoomPct = 100;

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

    var book = getBookForSong(song);
    var badgesHtml =
      '<span class="tag-pill tag-lang">' +
      escapeHtml(song.language) +
      "</span>" +
      renderBookTag(book) +
      '<span class="tag-pill">' +
      escapeHtml(song.section) +
      "</span>";
    song.occasions.forEach(function (occ) {
      badgesHtml += '<span class="tag-pill">' + escapeHtml(occ) + "</span>";
    });
    el.readerBadges.innerHTML = badgesHtml;

    var spUrl = buildSpotifyUrl(song);
    var ytUrl = buildYouTubeUrl(song);
    el.linkSpotify.href = spUrl;
    el.linkYouTube.href = ytUrl;
    el.linkSpotifyLg.href = spUrl;
    el.linkYouTubeLg.href = ytUrl;
    el.mediaPlayers.innerHTML = renderMediaPlayers(song);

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
      { label: "Buch & Original-Nummer", value: (book ? book.label + " · " : "") + "Nr. " + song.number + " (" + song.section + ")" },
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
    setReaderTab(state.readerTab || "split");

    el.btnPrevSong.disabled = song.number <= 1;
    el.btnNextSong.disabled = song.number >= songs.length;

    el.songModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    if (updateHash !== false) {
      history.replaceState(null, "", "#lied-" + song.number);
    }
  }

  function closeSongModal() {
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
