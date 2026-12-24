(() => {
  // src/i18n/locales.ts
  var locales = {
    en: { label: "English", hreflang: "en" },
    "zh-hans": { label: "\u7B80\u4F53\u4E2D\u6587", hreflang: "zh-Hans" },
    hi: { label: "\u0939\u093F\u0928\u094D\u0926\u0940", hreflang: "hi" },
    es: { label: "Espa\xF1ol", hreflang: "es" },
    ar: {
      label:
        "\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0641\u0635\u062D\u0649",
      hreflang: "ar",
      rtl: true,
    },
    fr: { label: "Fran\xE7ais", hreflang: "fr" },
    bn: { label: "\u09AC\u09BE\u0982\u09B2\u09BE", hreflang: "bn" },
    pt: { label: "Portugu\xEAs", hreflang: "pt" },
    id: { label: "Bahasa Indonesia", hreflang: "id" },
    ur: { label: "\u0627\u0631\u062F\u0648", hreflang: "ur", rtl: true },
    ru: { label: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439", hreflang: "ru" },
    de: { label: "Deutsch", hreflang: "de" },
    ja: { label: "\u65E5\u672C\u8A9E", hreflang: "ja" },
    pcm: { label: "Naij\xE1", hreflang: null },
    "ar-eg": {
      label:
        "\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0645\u0635\u0631\u064A\u0629",
      hreflang: "ar-EG",
      rtl: true,
    },
  };
  var localeIds = Object.keys(locales);
  var sentenceGap = (language) => (/^(zh|ja)\b/i.test(language) ? "" : " ");

  // src/i18n/client.ts
  var rules = /* @__PURE__ */ new Map();
  var ruleFor = (locale) => {
    let rule = rules.get(locale);
    if (!rule) rules.set(locale, (rule = new Intl.PluralRules(locale)));
    return rule;
  };
  function fill(message, values = {}) {
    return message.replace(/\{(\w+)\}/g, (hole, name) =>
      name in values ? String(values[name]) : hole,
    );
  }
  function plural(
    message,
    count,
    values = {},
    locale = document.documentElement.lang,
  ) {
    const category = ruleFor(locale).select(count);
    const text =
      message[category] ??
      message.other ??
      Object.values(message).find((form) => typeof form === "string") ??
      "";
    return fill(text, { n: count, ...values });
  }
  function sentences(parts) {
    return parts
      .filter(Boolean)
      .join(sentenceGap(document.documentElement.lang));
  }
  function readText(root) {
    return JSON.parse(root.getAttribute("data-ui") ?? "{}");
  }

  // src/lib/classroom.ts
  var copyText = (text) =>
    navigator.clipboard.writeText(text).then(
      () => true,
      () => false,
    );

  // src/lib/download.ts
  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  var stamp = () =>
    /* @__PURE__ */ new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");

  // src/lib/dom.ts
  function scoped(selector) {
    const root = document.querySelector(selector);
    if (!root) return void 0;
    return {
      root,
      el: (inner) => {
        const node = root.querySelector(inner);
        if (!node) throw new Error(`Missing ${inner} inside ${selector}`);
        return node;
      },
    };
  }

  // src/lib/random.ts
  function randomInt(max) {
    if (max <= 0) return 0;
    const value = new Uint32Array(1);
    const limit = Math.floor(4294967296 / max) * max;
    do crypto.getRandomValues(value);
    while (value[0] >= limit);
    return value[0] % max;
  }

  // src/lib/share.ts
  var readHash = () => new URLSearchParams(location.hash.slice(1));
  var writeHash = (params) => {
    history.replaceState(null, "", `#${new URLSearchParams(params)}`);
  };

  // src/lib/storage.ts
  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  }
  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  // src/tools/word-search/puzzle.ts
  var cleanWord = (word) =>
    word
      .normalize("NFC")
      .toUpperCase()
      .replace(/[^\p{L}\p{N}]/gu, "");
  var ENGLISH =
    "EEEEEEEEEEEETTTTTTTTTAAAAAAAAOOOOOOOIIIIIIINNNNNNNSSSSSSHHHHHHRRRRRRDDDDLLLLCCCUUUMMMWWFFGGYYPPBBVKJXQZ";
  var seeded = (seed) => {
    let state = seed >>> 0;
    return () => {
      state = (state + 1831565813) >>> 0;
      let value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  };
  var shares = (grid, word, row, column, dx, dy) => {
    let overlap = 0;
    for (let index = 0; index < word.length; index++) {
      const line = grid[row + index * dy];
      const cell = line?.[column + index * dx];
      if (cell === void 0) return -1;
      if (cell) {
        if (cell !== word[index]) return -1;
        overlap += 1;
      }
    }
    return overlap;
  };
  var place = (words, size, vectors, random) => {
    const grid = Array.from({ length: size }, () => Array(size).fill(""));
    const placed = [];
    const missed = [];
    let overlap = 0;
    for (const word of words) {
      const spots = [];
      for (const [dx, dy] of vectors) {
        for (let row = 0; row < size; row++) {
          for (let column = 0; column < size; column++) {
            const score = shares(grid, word, row, column, dx, dy);
            if (score >= 0) spots.push({ row, column, dx, dy, overlap: score });
          }
        }
      }
      if (!spots.length) {
        missed.push(word);
        continue;
      }
      const top = Math.max(...spots.map((spot2) => spot2.overlap));
      const pool =
        top > 0 ? spots.filter((spot2) => spot2.overlap === top) : spots;
      const spot = pool[Math.floor(random() * pool.length)];
      for (let index = 0; index < word.length; index++)
        grid[spot.row + index * spot.dy][spot.column + index * spot.dx] =
          word[index];
      placed.push({
        word,
        row: spot.row,
        column: spot.column,
        dx: spot.dx,
        dy: spot.dy,
      });
      overlap += top;
    }
    return { grid, placed, missed, overlap };
  };
  function build({ size, words, directions, message, seed }) {
    const cleaned = [...new Set(words.map(cleanWord))].filter(Boolean);
    const fitted = cleaned.filter(
      (word) => word.length > 1 && word.length <= size,
    );
    const order = [...fitted].sort(
      (a, b) => b.length - a.length || a.localeCompare(b),
    );
    const vectors = [];
    if (directions.horizontal) vectors.push([1, 0]);
    if (directions.vertical) vectors.push([0, 1]);
    if (directions.diagonal) vectors.push([1, 1], [-1, 1]);
    if (directions.backwards)
      vectors.push(...vectors.map(([dx, dy]) => [-dx, -dy]));
    const random = seeded(seed);
    let best;
    for (let round = 0; round < 60; round++) {
      const attempt = place(order, size, vectors, random);
      const better =
        !best ||
        attempt.missed.length < best.missed.length ||
        (attempt.missed.length === best.missed.length &&
          attempt.overlap > best.overlap);
      if (better) best = attempt;
      if (!attempt.missed.length) break;
    }
    const result = best;
    const used = cleaned.join("");
    const alphabet = /[^A-Z0-9]/.test(used)
      ? [...new Set(used.split(""))].join("")
      : ENGLISH;
    const secret = cleanWord(message ?? "");
    let cursor = 0;
    const letters = result.grid.map((row) =>
      row.map((cell) => {
        if (cell) return cell;
        if (cursor < secret.length) return secret[cursor++];
        return alphabet[Math.floor(random() * alphabet.length)];
      }),
    );
    const missed = [
      .../* @__PURE__ */ new Set([
        ...cleaned.filter((word) => word.length > size),
        ...result.missed,
      ]),
    ];
    return {
      size,
      letters,
      placed: result.placed,
      missed,
      message: secret.slice(0, cursor),
    };
  }

  // src/tools/word-search/tools/word-search/Tool.astro
  var KEY = "kitwombat.word-search";
  var SVG = "http://www.w3.org/2000/svg";
  var MARKERS = [
    "#2a9d8f",
    "#e76f51",
    "#457b9d",
    "#b5179e",
    "#6a994e",
    "#bc6c25",
    "#7b2cbf",
    "#1d7bd6",
    "#c9184a",
    "#2b9348",
  ];
  var scope = scoped("[data-word-search]");
  if (scope) {
    const text = readText(scope.root);
    const DIRECTIONS = [
      ["horizontal", "h", text.runAcross],
      ["vertical", "v", text.runDown],
      ["diagonal", "d", text.runDiagonally],
      ["backwards", "b", text.runBackwards],
    ];
    const { el } = scope;
    const title = el("[data-title]");
    const words = el("[data-words]");
    const size = el("[data-size]");
    const boxes = Array.from(scope.root.querySelectorAll("[data-direction]"));
    const message = el("[data-message]");
    const generate = el("[data-generate]");
    const print = el("[data-print]");
    const png = el("[data-png]");
    const link = el("[data-link]");
    const status = el("[data-status]");
    const sheet = document.querySelector("[data-sheet]");
    let puzzle;
    let seed = 0;
    const say = (message2, tone) => {
      status.textContent = message2;
      if (tone) status.dataset.tone = tone;
      else delete status.dataset.tone;
    };
    const directions = () =>
      Object.fromEntries(
        boxes.map((box) => [box.dataset.direction, box.checked]),
      );
    const list = () =>
      [...new Set(words.value.split(/[\n,;]+/).map(cleanWord))].filter(Boolean);
    const store = () =>
      save(KEY, {
        title: title.value,
        words: words.value,
        size: size.value,
        directions: directions(),
        message: message.value,
      });
    const node = (tag, className, content) => {
      const element = document.createElement(tag);
      element.className = className;
      if (content !== void 0) element.textContent = content;
      return element;
    };
    const grid = (answers) => {
      const current = puzzle;
      const unit = 40;
      const svg = document.createElementNS(SVG, "svg");
      svg.setAttribute(
        "viewBox",
        `0 0 ${current.size * unit} ${current.size * unit}`,
      );
      svg.setAttribute("class", answers ? "ws-grid is-answer" : "ws-grid");
      svg.setAttribute("role", "img");
      svg.setAttribute(
        "aria-label",
        answers ? text.answersGridLabel : text.gridLabel,
      );
      current.letters.forEach((row, line) => {
        row.forEach((letter, column) => {
          const square = document.createElementNS(SVG, "rect");
          square.setAttribute("x", String(column * unit));
          square.setAttribute("y", String(line * unit));
          square.setAttribute("width", String(unit));
          square.setAttribute("height", String(unit));
          svg.append(square);
          const glyph = document.createElementNS(SVG, "text");
          glyph.setAttribute("x", String(column * unit + unit / 2));
          glyph.setAttribute("y", String(line * unit + unit / 2));
          glyph.textContent = letter;
          svg.append(glyph);
        });
      });
      if (answers) {
        current.placed.forEach(({ word, row, column, dx, dy }, index) => {
          const last = word.length - 1;
          const stroke = document.createElementNS(SVG, "line");
          stroke.setAttribute("x1", String((column + 0.5) * unit));
          stroke.setAttribute("y1", String((row + 0.5) * unit));
          stroke.setAttribute("x2", String((column + last * dx + 0.5) * unit));
          stroke.setAttribute("y2", String((row + last * dy + 0.5) * unit));
          stroke.setAttribute("stroke", MARKERS[index % MARKERS.length]);
          svg.append(stroke);
        });
      }
      return svg;
    };
    const show = () => {
      const current = puzzle;
      const heading = title.value.trim() || text.defaultTitle;
      const picked = DIRECTIONS.filter(([name]) => directions()[name]).map(
        ([, , wording]) => wording,
      );
      const allowed =
        picked.length > 1
          ? fill(text.directionsList, {
              rest: picked.slice(0, -1).join(text.listSeparator),
              last: picked[picked.length - 1],
            })
          : picked[0];
      const wordsPage = node("div", "paper");
      wordsPage.append(node("h2", "", heading));
      wordsPage.append(
        node(
          "p",
          "ws-note",
          plural(text.findWords, current.placed.length, {
            directions: allowed,
          }),
        ),
      );
      wordsPage.append(grid(false));
      const bank = node("ul", "ws-words");
      current.placed
        .map(({ word }) => word)
        .sort((a, b) => a.localeCompare(b))
        .forEach((word) => bank.append(node("li", "", word)));
      wordsPage.append(bank);
      wordsPage.append(node("p", "ws-brand", text.brand));
      const answerPage = node("div", "paper");
      answerPage.append(node("h2", "", `${heading} \xB7 ${text.answers}`));
      answerPage.append(grid(true));
      if (current.message)
        answerPage.append(
          node(
            "p",
            "ws-note",
            fill(text.hiddenMessage, { message: current.message }),
          ),
        );
      if (current.missed.length)
        answerPage.append(
          node(
            "p",
            "ws-note",
            fill(text.notInPuzzle, {
              words: current.missed.join(text.listSeparator),
            }),
          ),
        );
      answerPage.append(node("p", "ws-brand", text.brand));
      sheet.replaceChildren(wordsPage, answerPage);
      sheet.dataset.ready = "";
    };
    const make = (fixedSeed) => {
      const chosen = list();
      if (chosen.length < 2) {
        say(text.needTwoWords, "error");
        return;
      }
      if (chosen.length > 30) {
        say(text.tooManyWords, "error");
        return;
      }
      if (!boxes.some((box) => box.checked)) {
        say(text.chooseDirection, "error");
        return;
      }
      seed = fixedSeed ?? randomInt(1e9);
      puzzle = build({
        size: Number(size.value),
        words: chosen,
        directions: directions(),
        message: message.value,
        seed,
      });
      show();
      print.disabled = false;
      png.disabled = false;
      link.disabled = false;
      const side = `${puzzle.size} \xD7 ${puzzle.size}`;
      say(
        puzzle.missed.length
          ? sentences([
              plural(text.placedSome, chosen.length, {
                placed: puzzle.placed.length,
                size: side,
              }),
              plural(text.notFit, puzzle.missed.length, {
                words: puzzle.missed.join(text.listSeparator),
              }),
            ])
          : plural(text.placedAll, chosen.length, { size: side }),
        puzzle.missed.length ? void 0 : "ok",
      );
    };
    const exportPng = () => {
      const current = puzzle;
      const unit = 64;
      const margin = 90;
      const heading = title.value.trim() || text.defaultTitle;
      const list2 = current.placed
        .map(({ word }) => word)
        .sort((a, b) => a.localeCompare(b));
      const columns = Math.min(4, Math.ceil(list2.length / 5));
      const rows = Math.ceil(list2.length / columns);
      const paper = document.createElement("canvas");
      paper.width = current.size * unit + margin * 2;
      paper.height = 250 + current.size * unit + rows * 52 + 120;
      const brush = paper.getContext("2d");
      if (!brush) return;
      const top = 250;
      brush.fillStyle = "#fff";
      brush.fillRect(0, 0, paper.width, paper.height);
      brush.fillStyle = "#111";
      brush.font = "700 56px system-ui, sans-serif";
      brush.fillText(heading, margin, 100);
      brush.font = "400 30px system-ui, sans-serif";
      brush.fillText(plural(text.findWordsHidden, list2.length), margin, 160);
      brush.strokeStyle = "#222";
      brush.lineWidth = 2;
      brush.font = "600 38px system-ui, sans-serif";
      brush.textAlign = "center";
      brush.textBaseline = "middle";
      current.letters.forEach((row, line) => {
        row.forEach((letter, column) => {
          const x = margin + column * unit;
          const y = top + line * unit;
          brush.strokeRect(x, y, unit, unit);
          brush.fillText(letter, x + unit / 2, y + unit / 2 + 2);
        });
      });
      brush.textAlign = "left";
      brush.textBaseline = "alphabetic";
      brush.font = "400 34px system-ui, sans-serif";
      const bankTop = top + current.size * unit + 70;
      const columnWidth = (paper.width - margin * 2) / columns;
      list2.forEach((word, index) => {
        brush.fillText(
          word,
          margin + (index % columns) * columnWidth,
          bankTop + Math.floor(index / columns) * 52,
        );
      });
      brush.font = "400 24px system-ui, sans-serif";
      brush.fillStyle = "#666";
      brush.fillText(text.brand, margin, paper.height - 50);
      paper.toBlob((blob) => {
        if (blob) downloadBlob(blob, `word-search-${stamp()}.png`);
      }, "image/png");
    };
    generate.addEventListener("click", () => {
      make();
      store();
    });
    print.addEventListener("click", () => window.print());
    png.addEventListener("click", exportPng);
    link.addEventListener("click", async () => {
      if (!puzzle) return;
      const code = DIRECTIONS.filter(([name]) => directions()[name])
        .map(([, letter]) => letter)
        .join("");
      writeHash({
        w: list().join(","),
        s: String(puzzle.size),
        d: code,
        t: title.value.trim(),
        m: message.value.trim(),
        r: String(seed),
      });
      const copied = await copyText(location.href);
      say(copied ? text.linkCopied : text.copyBlocked, copied ? "ok" : "error");
    });
    const saved = load(KEY, {
      title: text.defaultTitle,
      words: "",
      size: "15",
      directions: {
        horizontal: true,
        vertical: true,
        diagonal: true,
        backwards: true,
      },
      message: "",
    });
    const shared = readHash();
    title.value = shared.get("t") ?? saved.title;
    words.value = shared.get("w")?.split(",").join("\n") ?? saved.words;
    size.value = shared.get("s") ?? saved.size;
    message.value = shared.get("m") ?? saved.message;
    if (shared.has("d")) {
      const code = shared.get("d");
      boxes.forEach((box, index) => {
        box.checked = code.includes(DIRECTIONS[index][1]);
      });
    } else {
      boxes.forEach((box) => {
        box.checked = saved.directions[box.dataset.direction] ?? true;
      });
    }
    generate.disabled = false;
    if (shared.get("w")) make(Number(shared.get("r")) || randomInt(1e9));
    else say(text.start);
  }
})();
