export const DEFAULT_TEXT = "Deine Wunschschrift ✨";
export const PROBE_TEXT = "Schöne Grüße";

export interface StyleDef {
  id: string;
  name: string;
  category: string;
  tokens: string[];
  apply: (input: string) => string;
}

export const FILTERS: { id: string; label: string }[] = [
  { id: "alle", label: "Alle" },
  { id: "beliebt", label: "Beliebt" },
  { id: "schreibschrift", label: "Schreibschrift" },
  { id: "altdeutsch", label: "Altdeutsch" },
  { id: "fett", label: "Fett & Kursiv" },
  { id: "symbole", label: "Symbole & Herzen" },
  { id: "klein", label: "Kleine Schrift" },
  { id: "graffiti", label: "Graffiti & Fancy" },
  { id: "effekte", label: "Text-Effekte" },
];

export const FINDER_TABS: { id: string; label: string }[] = [
  { id: "instagram", label: "Instagram & TikTok" },
  { id: "tattoo", label: "Tattoo & Lettering" },
  { id: "messenger", label: "WhatsApp & Discord" },
];

export const HOTSPOTS: { id: string; label: string; tab: string }[] = [
  { id: "profilname", label: "Profilname", tab: "instagram" },
  { id: "bio", label: "Bio-Text", tab: "instagram" },
  { id: "fineline", label: "Fineline Handgelenk", tab: "tattoo" },
  { id: "chicano", label: "Chicano Schriftzug", tab: "tattoo" },
  { id: "status", label: "Status-Spruch", tab: "messenger" },
];

interface Alphabet {
  upper: Record<string, string>;
  lower: Record<string, string>;
  digits: Record<string, string>;
}

const DIAERESIS = "\u0308";
const DIAERESIS_BELOW = "\u0324";

function fromPairs(chars: string, start: number, holes: Record<string, number> = {}): Record<string, string> {
  const map: Record<string, string> = {};
  for (let i = 0; i < chars.length; i += 1) {
    const letter = chars.charAt(i);
    map[letter] = String.fromCodePoint(holes[letter] ?? start + i);
  }
  return map;
}

function digitsFrom(start: number): Record<string, string> {
  const map: Record<string, string> = {};
  for (let i = 0; i < 10; i += 1) map[String(i)] = String.fromCodePoint(start + i);
  return map;
}

function circledDigits(): Record<string, string> {
  const map: Record<string, string> = { "0": "\u24EA" };
  for (let i = 1; i <= 9; i += 1) map[String(i)] = String.fromCodePoint(0x245f + i);
  return map;
}

function parenDigits(): Record<string, string> {
  const map: Record<string, string> = {};
  for (let i = 1; i <= 9; i += 1) map[String(i)] = String.fromCodePoint(0x2473 + i);
  return map;
}

function makeAlpha(upperStart: number, lowerStart: number, digitStart: number | null, upperHoles: Record<string, number> = {}, lowerHoles: Record<string, number> = {}): Alphabet {
  return {
    upper: fromPairs("ABCDEFGHIJKLMNOPQRSTUVWXYZ", upperStart, upperHoles),
    lower: fromPairs("abcdefghijklmnopqrstuvwxyz", lowerStart, lowerHoles),
    digits: digitStart === null ? {} : digitsFrom(digitStart),
  };
}

const SCRIPT_UPPER: Record<string, number> = {
  B: 0x212c, E: 0x2130, F: 0x2131, H: 0x210b, I: 0x2110, L: 0x2112, M: 0x2133, R: 0x211b,
};
const SCRIPT_LOWER: Record<string, number> = { e: 0x212f, g: 0x210a, o: 0x2134 };
const FRAKTUR_UPPER: Record<string, number> = { C: 0x212d, H: 0x210c, I: 0x2111, R: 0x211c, Z: 0x2128 };
const DOUBLE_UPPER: Record<string, number> = {
  C: 0x2102, H: 0x210d, N: 0x2115, P: 0x2119, Q: 0x211a, R: 0x211d, Z: 0x2124,
};

const BOLD = makeAlpha(0x1d400, 0x1d41a, 0x1d7ce);
const ITALIC = makeAlpha(0x1d434, 0x1d44e, null, {}, { h: 0x210e });
const BOLD_ITALIC = makeAlpha(0x1d468, 0x1d482, null);
const SCRIPT = makeAlpha(0x1d49c, 0x1d4b6, null, SCRIPT_UPPER, SCRIPT_LOWER);
const BOLD_SCRIPT = makeAlpha(0x1d4d0, 0x1d4ea, null);
const FRAKTUR = makeAlpha(0x1d504, 0x1d51e, null, FRAKTUR_UPPER, {});
const BOLD_FRAKTUR = makeAlpha(0x1d56c, 0x1d586, null);
const DOUBLE = makeAlpha(0x1d538, 0x1d552, 0x1d7d8, DOUBLE_UPPER, {});
const SANS = makeAlpha(0x1d5a0, 0x1d5ba, 0x1d7e2);
const SANS_BOLD = makeAlpha(0x1d5d4, 0x1d5ee, 0x1d7ec);
const SANS_ITALIC = makeAlpha(0x1d608, 0x1d622, null);
const SANS_BOLD_ITALIC = makeAlpha(0x1d63c, 0x1d656, null);
const MONO = makeAlpha(0x1d670, 0x1d68a, 0x1d7f6);
const FULL = makeAlpha(0xff21, 0xff41, 0xff10);

const CIRCLED: Alphabet = {
  upper: fromPairs("ABCDEFGHIJKLMNOPQRSTUVWXYZ", 0x24b6),
  lower: fromPairs("abcdefghijklmnopqrstuvwxyz", 0x24d0),
  digits: circledDigits(),
};

const NEG_CIRCLED: Alphabet = {
  upper: fromPairs("ABCDEFGHIJKLMNOPQRSTUVWXYZ", 0x1f150),
  lower: fromPairs("ABCDEFGHIJKLMNOPQRSTUVWXYZ", 0x1f150),
  digits: circledDigits(),
};

const SQUARED: Alphabet = {
  upper: fromPairs("ABCDEFGHIJKLMNOPQRSTUVWXYZ", 0x1f130),
  lower: fromPairs("ABCDEFGHIJKLMNOPQRSTUVWXYZ", 0x1f130),
  digits: circledDigits(),
};

const NEG_SQUARED: Alphabet = {
  upper: fromPairs("ABCDEFGHIJKLMNOPQRSTUVWXYZ", 0x1f170),
  lower: fromPairs("ABCDEFGHIJKLMNOPQRSTUVWXYZ", 0x1f170),
  digits: circledDigits(),
};

const PAREN: Alphabet = {
  upper: fromPairs("abcdefghijklmnopqrstuvwxyz", 0x249c),
  lower: fromPairs("abcdefghijklmnopqrstuvwxyz", 0x249c),
  digits: parenDigits(),
};

const SMALL_CAPS_SRC = "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘqʀꜱᴛᴜᴠᴡxʏᴢ";
const SMALL: Alphabet = {
  upper: fromListed(SMALL_CAPS_SRC),
  lower: fromListed(SMALL_CAPS_SRC),
  digits: {},
};

const SUPER_SRC = ["ᵃ", "ᵇ", "ᶜ", "ᵈ", "ᵉ", "ᶠ", "ᵍ", "ʰ", "ⁱ", "ʲ", "ᵏ", "ˡ", "ᵐ", "ⁿ", "ᵒ", "ᵖ", "q", "ʳ", "ˢ", "ᵗ", "ᵘ", "ᵛ", "ʷ", "ˣ", "ʸ", "ᶻ"].join("");
const SUPER: Alphabet = {
  upper: fromListed(SUPER_SRC),
  lower: fromListed(SUPER_SRC),
  digits: {
    "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
  },
};

const SUB_AVAILABLE: Record<string, string> = {
  a: "ₐ", e: "ₑ", h: "ₕ", i: "ᵢ", j: "ⱼ", k: "ₖ", l: "ₗ", m: "ₘ", n: "ₙ", o: "ₒ", p: "ₚ", r: "ᵣ", s: "ₛ", t: "ₜ", u: "ᵤ", v: "ᵥ", x: "ₓ",
};

const FLIP: Record<string, string> = {
  a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴉ", j: "ɾ", k: "ʞ", l: "l",
  m: "ɯ", n: "u", o: "o", p: "d", q: "b", r: "ɹ", s: "s", t: "ʇ", u: "n", v: "ʌ", w: "ʍ", x: "x", y: "ʎ", z: "z",
};

function fromListed(src: string): Record<string, string> {
  const letters = "abcdefghijklmnopqrstuvwxyz";
  const chars = [...src];
  if (chars.length !== 26) throw new Error(`Alphabet length ${chars.length}`);
  const map: Record<string, string> = {};
  for (let i = 0; i < 26; i += 1) map[letters.charAt(i)] = chars[i] ?? letters.charAt(i);
  return map;
}

function isToken(ch: string): boolean {
  return /[\p{L}\p{N}]/u.test(ch);
}

function reverseGraphemes(value: string): string {
  const segmenter = new Intl.Segmenter("de", { granularity: "grapheme" });
  return [...segmenter.segment(value)].map((part) => part.segment).reverse().join("");
}

interface RenderOpts {
  alpha?: Alphabet;
  mark?: string;
  between?: string;
  wrap?: [string, string];
  forceLower?: boolean;
  reverse?: boolean;
  flip?: boolean;
  umlautBelow?: boolean;
  tasten?: boolean;
  subscript?: boolean;
}

function lookup(ch: string, alpha: Alphabet, forceLower: boolean): string {
  const source = forceLower ? ch.toLowerCase() : ch;
  if (alpha.upper[source]) return alpha.upper[source];
  if (alpha.lower[source]) return alpha.lower[source];
  if (alpha.digits[source]) return alpha.digits[source];
  if (/[a-z]/.test(source) && alpha.upper[source.toUpperCase()] && !alpha.lower[source]) {
    return alpha.upper[source.toUpperCase()] ?? source;
  }
  return source;
}

function mapChar(ch: string, opts: RenderOpts): string {
  if (ch === "ß" || ch === "ẞ") return ch + (opts.mark ?? "");
  const umlauts: Record<string, string> = { ä: "a", ö: "o", ü: "u", Ä: "A", Ö: "O", Ü: "U" };
  const mark = opts.mark ?? "";
  const dia = opts.umlautBelow ? DIAERESIS_BELOW : DIAERESIS;

  if (opts.subscript) {
    const base = (umlauts[ch] ?? ch).toLowerCase();
    const small = SUB_AVAILABLE[base] ?? SUPER.lower[base] ?? base;
    if (umlauts[ch]) return small + dia;
    if (isToken(ch)) return small + mark;
    return ch;
  }

  if (opts.flip) {
    const base = (umlauts[ch] ?? ch).toLowerCase();
    const flipped = FLIP[base] ?? base;
    if (umlauts[ch]) return flipped + DIAERESIS_BELOW;
    return isToken(ch) ? flipped : ch;
  }

  if (opts.tasten) {
    const inner = umlauts[ch] ? `${opts.forceLower ? umlauts[ch].toLowerCase() : umlauts[ch]}${dia}` : ch;
    return isToken(ch) ? `[${inner}]` : ch;
  }

  if (umlauts[ch]) {
    const base = opts.forceLower ? umlauts[ch].toLowerCase() : umlauts[ch];
    const styled = opts.alpha ? lookup(base, opts.alpha, Boolean(opts.forceLower)) : base;
    return styled + dia + mark;
  }

  if (!isToken(ch)) return ch;
  const styled = opts.alpha ? lookup(ch, opts.alpha, Boolean(opts.forceLower)) : ch;
  return styled + mark;
}

function render(input: string, opts: RenderOpts): string {
  const chars = [...input];
  const pieces: string[] = [];
  for (let i = 0; i < chars.length; i += 1) {
    const current = chars[i] ?? "";
    pieces.push(mapChar(current, opts));
    const next = chars[i + 1];
    if (opts.between && next && isToken(current) && isToken(next)) pieces.push(opts.between);
  }
  let out = pieces.join("");
  if (opts.reverse || opts.flip) out = reverseGraphemes(out);
  if (opts.wrap) out = `${opts.wrap[0]}${out}${opts.wrap[1]}`;
  return out;
}

function finalizeTokens(tokens: string[]): string[] {
  const set = new Set(tokens);
  if (set.has("instagram")) set.add("facebook");
  if (set.has("whatsapp") || set.has("discord")) set.add("messenger");
  return [...set];
}

function style(id: string, name: string, category: string, tokens: string, opts: RenderOpts): StyleDef {
  return {
    id,
    name,
    category,
    tokens: finalizeTokens(tokens.split(/\s+/).filter(Boolean)),
    apply: (input: string) => render(input, opts),
  };
}

const READ = "beliebt instagram whatsapp discord";

export const styles: StyleDef[] = [
  style("serif-fett", "Serif Fett", "Fett & Kursiv", `${READ} fett profilname status`, { alpha: BOLD }),
  style("serif-kursiv", "Serif Kursiv", "Fett & Kursiv", `${READ} fett schreibschrift bio`, { alpha: ITALIC }),
  style("serif-fett-kursiv", "Serif Fett-Kursiv", "Fett & Kursiv", "fett instagram whatsapp discord beliebt chicano", { alpha: BOLD_ITALIC }),
  style("schreibschrift", "Schreibschrift", "Schreibschrift", `${READ} schreibschrift tattoo bio fineline`, { alpha: SCRIPT }),
  style("schreibschrift-fett", "Chicano Schrift", "Schreibschrift", "beliebt schreibschrift tattoo instagram discord chicano", { alpha: BOLD_SCRIPT }),
  style("fineline", "Fineline", "Schreibschrift", "schreibschrift tattoo instagram beliebt bio fineline", { alpha: SCRIPT, forceLower: true }),
  style("schreibschrift-gesperrt", "Schreibschrift gesperrt", "Schreibschrift", "schreibschrift tattoo instagram fineline", { alpha: SCRIPT, between: "\u2006" }),
  style("schrift-mit-herz", "Schrift mit Herz", "Schreibschrift", "schreibschrift symbole tattoo instagram whatsapp chicano", { alpha: SCRIPT, between: "♡" }),
  style("fraktur", "Fraktur", "Altdeutsch", `${READ} altdeutsch tattoo`, { alpha: FRAKTUR }),
  style("fraktur-fett", "Fraktur Fett", "Altdeutsch", "altdeutsch fett tattoo discord beliebt", { alpha: BOLD_FRAKTUR }),
  style("fraktur-gesperrt", "Fraktur gesperrt", "Altdeutsch", "altdeutsch tattoo discord", { alpha: FRAKTUR, between: "\u2005" }),
  style("fraktur-linie", "Fraktur mit Linie", "Altdeutsch", "altdeutsch tattoo effekte discord", { alpha: FRAKTUR, mark: "\u0332" }),
  style("doppelstrich", "Doppelstrich", "Fett & Kursiv", `${READ} profilname`, { alpha: DOUBLE }),
  style("sans", "Sans", "Fett & Kursiv", "instagram whatsapp discord facebook profilname", { alpha: SANS }),
  style("sans-fett", "Sans Fett", "Fett & Kursiv", `${READ} fett profilname status`, { alpha: SANS_BOLD }),
  style("sans-kursiv", "Sans Kursiv", "Fett & Kursiv", "fett instagram whatsapp discord schreibschrift bio", { alpha: SANS_ITALIC }),
  style("sans-fett-kursiv", "Sans Fett-Kursiv", "Fett & Kursiv", "fett instagram whatsapp discord", { alpha: SANS_BOLD_ITALIC }),
  style("schreibmaschine", "Schreibmaschine", "Schreibmaschine", "tattoo instagram whatsapp discord beliebt", { alpha: MONO }),
  style("schreibmaschine-weit", "Schreibmaschine weit", "Schreibmaschine", "tattoo discord", { alpha: MONO, between: "\u2004" }),
  style("mono-unterstrichen", "Mono unterstrichen", "Text-Effekte", "effekte tattoo discord whatsapp", { alpha: MONO, mark: "\u0332" }),
  style("breitbild", "Breitbild", "Graffiti & Fancy", "graffiti discord instagram", { alpha: FULL }),
  style("breit-unterstrichen", "Breit unterstrichen", "Graffiti & Fancy", "graffiti effekte discord", { alpha: FULL, mark: "\u0332" }),
  style("vaporwave", "Vaporwave", "Graffiti & Fancy", "graffiti discord effekte", { alpha: FULL, between: " " }),
  style("kapitaelchen", "Kapitälchen", "Kleine Schrift", `${READ} klein bio profilname`, { alpha: SMALL, forceLower: true }),
  style("kapitaelchen-weit", "Kapitälchen weit", "Kleine Schrift", "klein instagram discord effekte", { alpha: SMALL, forceLower: true, between: "\u2006" }),
  style("hochgestellt", "Hochgestellt", "Kleine Schrift", "klein instagram whatsapp discord beliebt", { alpha: SUPER, forceLower: true }),
  style("hochgestellt-weit", "Hochgestellt weit", "Kleine Schrift", "klein discord effekte", { alpha: SUPER, forceLower: true, between: "\u2006" }),
  style("tiefgestellt", "Tiefgestellt", "Kleine Schrift", "klein discord whatsapp", { subscript: true }),
  style("eingekreist", "Eingekreist", "Symbole & Herzen", "symbole graffiti instagram discord beliebt", { alpha: CIRCLED }),
  style("negativkreis", "Negativkreis", "Symbole & Herzen", "symbole graffiti discord", { alpha: NEG_CIRCLED }),
  style("eckig", "Eckig", "Graffiti & Fancy", "symbole graffiti discord", { alpha: SQUARED }),
  style("negativ-eckig", "Negativ eckig", "Graffiti & Fancy", "graffiti symbole discord", { alpha: NEG_SQUARED }),
  style("eingeklammert", "Eingeklammert", "Symbole & Herzen", "symbole klein discord instagram", { alpha: PAREN, forceLower: true }),
  style("tasten", "Tasten", "Symbole & Herzen", "symbole effekte discord", { tasten: true }),
  style("durchgestrichen", "Durchgestrichen", "Text-Effekte", "effekte discord instagram", { mark: "\u0336" }),
  style("unterstrichen", "Unterstrichen", "Text-Effekte", "effekte instagram whatsapp discord beliebt", { mark: "\u0332" }),
  style("doppelt-unterstrichen", "Doppelt unterstrichen", "Text-Effekte", "effekte discord instagram", { mark: "\u0333" }),
  style("ueberstrichen", "Überstrichen", "Text-Effekte", "effekte discord", { mark: "\u0305" }),
  style("zierstrich", "Zierstrich", "Text-Effekte", "effekte discord tattoo", { mark: "\u0305\u0332" }),
  style("wellenlinie", "Wellenlinie", "Text-Effekte", "effekte discord schreibschrift", { mark: "\u0330" }),
  style("punktiert", "Punktiert", "Text-Effekte", "effekte instagram discord", { mark: "\u0323" }),
  style("schraegstrich", "Schrägstrich", "Text-Effekte", "effekte graffiti discord", { mark: "\u0338" }),
  style("bruecke", "Brücke unten", "Text-Effekte", "effekte discord", { mark: "\u032a" }),
  style("umkreist", "Umkreist", "Text-Effekte", "effekte discord graffiti", { mark: "\u20dd" }),
  style("umrahmt", "Umrahmt", "Graffiti & Fancy", "graffiti effekte discord", { mark: "\u20de" }),
  style("glitch", "Glitch", "Graffiti & Fancy", "graffiti effekte discord", { mark: "\u0335" }),
  style("stoerung", "Störung", "Graffiti & Fancy", "graffiti effekte discord", { mark: "\u0334" }),
  style("umgekehrt", "Umgekehrt", "Graffiti & Fancy", "graffiti discord", { flip: true }),
  style("gespiegelt", "Gespiegelt", "Graffiti & Fancy", "graffiti discord effekte", { reverse: true }),
  style("weite-laufweite", "Weite Laufweite", "Text-Effekte", "effekte instagram discord tattoo", { between: "\u2004" }),
  style("aesthetik", "Ästhetik Punkte", "Symbole & Herzen", "symbole effekte instagram beliebt bio", { between: " · " }),
  style("doppel-abstand", "Doppel-Abstand", "Text-Effekte", "effekte discord", { between: "\u2003" }),
  style("herzen", "Herzen", "Symbole & Herzen", "symbole beliebt instagram whatsapp discord bio status", { between: "♡" }),
  style("volle-herzen", "Volle Herzen", "Symbole & Herzen", "symbole instagram whatsapp discord", { between: "♥" }),
  style("sterne", "Sterne", "Symbole & Herzen", "symbole beliebt instagram discord status", { between: "★" }),
  style("funken", "Funken", "Symbole & Herzen", "symbole instagram whatsapp discord status", { between: "✦" }),
  style("blueten", "Blüten", "Symbole & Herzen", "symbole instagram whatsapp discord bio", { between: "❀" }),
  style("mittelpunkte", "Mittelpunkte", "Symbole & Herzen", "symbole instagram beliebt bio", { between: "·" }),
  style("pfeile", "Pfeile", "Symbole & Herzen", "symbole discord effekte", { between: "›" }),
  style("musik", "Musiknoten", "Symbole & Herzen", "symbole discord instagram", { between: "♪" }),
  style("japan-klammern", "Japan-Klammern", "Symbole & Herzen", "symbole graffiti discord", { wrap: ["【", "】"] }),
  style("sternrahmen", "Sternrahmen", "Symbole & Herzen", "symbole beliebt instagram whatsapp status", { wrap: ["★ ", " ★"] }),
  style("funkenrahmen", "Funkenrahmen", "Symbole & Herzen", "symbole instagram discord", { wrap: ["✦ ", " ✦"] }),
  style("fett-unterstrichen", "Fett unterstrichen", "Fett & Kursiv", "fett effekte instagram whatsapp discord", { alpha: BOLD, mark: "\u0332" }),
  style("kursiv-unterstrichen", "Kursiv unterstrichen", "Fett & Kursiv", "fett schreibschrift effekte instagram bio", { alpha: ITALIC, mark: "\u0332" }),
  style("sans-durchgestrichen", "Sans durchgestrichen", "Text-Effekte", "effekte fett discord", { alpha: SANS, mark: "\u0336" }),
  style("fett-mit-sternen", "Fett mit Sternen", "Fett & Kursiv", "fett symbole instagram discord status", { alpha: BOLD, between: "★" }),
  style("fett-mit-herzen", "Fett mit Herzen", "Symbole & Herzen", "fett symbole instagram whatsapp beliebt", { alpha: BOLD, between: "♡" }),
  style("kursiv-mit-herzen", "Kursiv mit Herzen", "Schreibschrift", "schreibschrift symbole instagram whatsapp bio", { alpha: ITALIC, between: "♡" }),
  style("doppelstrich-punktiert", "Doppelstrich punktiert", "Text-Effekte", "effekte discord instagram", { alpha: DOUBLE, mark: "\u0323" }),
  style("kursiv-welle", "Kursiv mit Welle", "Schreibschrift", "schreibschrift effekte instagram", { alpha: ITALIC, mark: "\u0330" }),
  style("serif-fett-strike", "Fett durchgestrichen", "Text-Effekte", "fett effekte discord", { alpha: BOLD, mark: "\u0336" }),
];

const byId = new Map(styles.map((item) => [item.id, item]));

export function getStyle(id: string): StyleDef {
  return byId.get(id) ?? styles[0]!;
}

export function styleMatches(item: StyleDef, token: string): boolean {
  if (token === "alle") return true;
  return item.tokens.includes(token);
}

export function unicodeSelfTest(): string[] {
  const errors: string[] = [];
  if (styles.length < 60) errors.push(`expected >= 60 styles, got ${styles.length}`);
  const ids = new Set<string>();
  const seen = new Set<string>();
  const probe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789äöüÄÖÜß";
  for (const item of styles) {
    if (ids.has(item.id)) errors.push(`duplicate id ${item.id}`);
    ids.add(item.id);
    const sample = item.apply("äöüÄÖÜß");
    const marks = (sample.match(/\u0308|\u0324/g) ?? []).length;
    const precomposed = (sample.match(/[äöüÄÖÜ]/g) ?? []).length;
    if (marks + precomposed < 6) errors.push(`${item.id} dropped umlauts: ${sample}`);
    if (!sample.includes("ß")) errors.push(`${item.id} dropped ß: ${sample}`);
    const full = item.apply(probe);
    for (const ch of full) {
      if (ch === "\uFFFD" || ch === "□" || /\p{Cn}/u.test(ch)) {
        errors.push(`${item.id} has unassigned ${ch.codePointAt(0)?.toString(16)}`);
        break;
      }
    }
    const signature = item.apply(DEFAULT_TEXT);
    if (seen.has(signature)) errors.push(`${item.id} collides on the default text`);
    seen.add(signature);
  }
  const boldA = BOLD.upper.A;
  if (boldA !== "\u{1D400}") errors.push(`bold A mismatch ${boldA}`);
  if (ITALIC.lower.h !== "\u210E") errors.push("italic h mismatch");
  if (SCRIPT.upper.B !== "\u212C") errors.push("script B mismatch");
  if (FRAKTUR.upper.C !== "\u212D") errors.push("fraktur C mismatch");
  if (FRAKTUR.upper.Z !== "\u2128") errors.push("fraktur Z mismatch");
  if (DOUBLE.upper.C !== "\u2102") errors.push("double C mismatch");
  return errors;
}
