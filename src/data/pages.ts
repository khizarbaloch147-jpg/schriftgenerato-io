import { getStyle } from "./unicodeStyles";
import type { Block, Faq, Inline, Page } from "./types";

const p = (...parts: Inline[]): Block => ({ type: "p", parts });
const h3 = (text: string): Block => ({ type: "h3", text });
const ul = (items: { title?: string; text: string }[]): Block => ({ type: "ul", items });
const ol = (items: { title?: string; text: string }[]): Block => ({ type: "ol", items });

const boldSample = getStyle("serif-fett").apply("Serif Fett");
const scriptSample = getStyle("schreibschrift").apply("Schreibschrift");
const frakturSample = getStyle("fraktur").apply("Fraktur");
const reisen = getStyle("serif-kursiv").apply("Reisen");
const rezepte = getStyle("serif-kursiv").apply("Rezepte");
const faqLabel = getStyle("serif-kursiv").apply("FAQ");
const fancyLisa = getStyle("schreibschrift-fett").apply("Lisa | Fotografin");
const divider = "── ⋆⋅☆⋅⋆ ──";

const homeFaqs: Faq[] = [
  {
    q: "Ist der Schriftgenerator wirklich komplett kostenlos?",
    a: "Ja. Du kannst unbegrenzt viele Texte umwandeln, kopieren und deine Lieblingsstile als Favoriten speichern – ohne Anmeldung, ohne Abo und ohne versteckte Kosten.",
  },
  {
    q: "Funktioniert der Schriftgenerator auf iPhone, Android und PC?",
    a: "Ja, das Tool läuft direkt in jedem modernen Webbrowser (Safari, Chrome, Firefox, Edge) auf iOS, Android, Windows und macOS. Eine Installation ist nicht nötig.",
  },
  {
    q: "Warum funktionieren manche Schriftarten nicht auf jeder Website?",
    a: "Die meisten Plattformen wie Instagram, TikTok, WhatsApp, Discord oder YouTube unterstützen nahezu alle Unicode-Zeichen problemlos. Nur wenige Formulare (etwa bei Banken oder Behörden) filtern aus Sicherheitsgründen Sonderzeichen heraus.",
  },
  {
    q: "Was ist der Unterschied zwischen diesem Tool und Google Fonts?",
    a: "Über Google Fonts laden Webdesigner komplette Schriftdateien für ihre eigene Website herunter. Ein Unicode-Schriftgenerator erzeugt hingegen einzelne Sonderzeichen, die du per Copy-and-Paste direkt in soziale Netzwerke und Messenger einfügen kannst.",
  },
  {
    q: "Werden meine eingegebenen Texte gespeichert?",
    a: "Nein. Die gesamte Umwandlung findet lokal in deinem Browser statt. Deine eingegebenen Texte werden nicht an einen Server gesendet oder gespeichert.",
  },
];

const instagramFaqs: Faq[] = [
  {
    q: "Kann ich die Schrift direkt in der Instagram-App einfügen?",
    a: "Ja. Tippe den Text oben ein, tippe auf „Kopieren“ und füge ihn in Bio, Caption, Highlight oder Kommentar ein. Instagram übernimmt die Unicode-Zeichen aus der Zwischenablage. Eine separate Tastatur-App brauchst du nicht.",
  },
  {
    q: "Sind diese Schriftarten auf Instagram erlaubt?",
    a: "Ja. Du verwendest normale Textzeichen, keine verbotene Funktion. Instagram zeigt die üblichen Unicode-Stile in Bio, Beitrag und Kommentar. Einzelne sehr seltene Zeichen können als Kästchen ausfallen – nimm dann einen der Stile, die diese Seite vorfiltert.",
  },
  {
    q: "Eignen sich Kapitälchen und kursive Serifen für die Bio?",
    a: "Ja. Kleine Kapitälchen und eine kursive Serifenschrift bleiben auf dem Handy gut lesbar. Sehr enge Fraktur oder übereinanderliegende Effekte solltest du nur für einzelne Wörter nutzen, nicht für die ganze Bio.",
  },
  {
    q: "Warum wird meine Bio abgeschnitten?",
    a: "Die Bio endet nach 150 Zeichen. Trenner, Emojis und die meisten Unicode-Buchstaben zählen je als ein Zeichen, kombinierende Umlautpunkte können zusätzlich zählen. Kürze den Text oder lies die Zeichenzahl oben ab, bevor du speicherst.",
  },
  {
    q: "Funktionieren die Schriften auch in Reels und Kommentaren?",
    a: "Ja. Dieselbe Zwischenablage gilt für Reel-Text, den Cover-Text, Kommentare und Bildunterschriften. Automatische Untertitel, die Instagram aus der Sprache erzeugt, bleiben in der Schrift der App – dort zählt das Gesprochene, nicht das Unicode.",
  },
];

const tattooFaqs: Faq[] = [
  {
    q: "Kann ich den Text als Schablone zum Studio mitnehmen?",
    a: "Als Vorlage ja. Kopiere den Schriftzug oder mach einen Screenshot der Tattoo-Vorschau und zeig ihn im Gespräch. Die eigentliche Schablone zeichnet das Studio passend zu Hautstelle, Nadeln und deinem Körper. Ein Unicode-Text ist keine fertige Transferfolie.",
  },
  {
    q: "Eignet sich Fineline auch für sehr kleine Schriftzüge?",
    a: "Nur bedingt. Fineline bleibt lesbar, solange die Buchstaben nicht ineinanderlaufen. Unterhalb einer gewissen Größe verschwinden die dünnen Linien. Für sehr kleine Stellen wähle kurze Wörter, klare Formen und kläre die Mindestgröße im Studio.",
  },
  {
    q: "Kann ich Zahlen, Daten und römische Ziffern umwandeln?",
    a: "Ja. Ziffern und viele Satzzeichen werden mit umgewandelt. Römische Zahlen wie XIV.VII.MMXXVI bleiben als Buchstaben und Punkte erhalten. Kontrolliere das Datum Zeichen für Zeichen, bevor du es stechen lässt.",
  },
  {
    q: "Ist der Tattoo Schriftgenerator kostenlos?",
    a: "Ja. Du kannst beliebig viele Sprüche vergleichen, kopieren und als Favorit merken – ohne Anmeldung und ohne Download. Das Stechen selbst bleibt eine Absprache mit dem Studio.",
  },
  {
    q: "Lieber Großbuchstaben oder Groß- und Kleinschreibung?",
    a: "Reine Großbuchstaben wirken ruhiger und sind aus der Distanz oft klarer, besonders bei Altdeutsch und Fineline. Gemischte Schreibschrift wirkt persönlicher, braucht aber mehr Höhe für Ober- und Unterlängen. Teste beide Varianten in der Vorschau und an der geplanten Körperstelle.",
  },
];

function tool(partial: Omit<Page, "kind"> & { faqs: Faq[] }): Page {
  return { kind: "generator", mockup: "instagram", ...partial };
}

export const pages: Page[] = [
  tool({
    slug: "",
    title: "Schriftgenerator kostenlos: 60+ Schriftarten zum Kopieren",
    description:
      "Kostenloser Schriftgenerator für Instagram, WhatsApp & Tattoos. Text eingeben, aus über 60 Unicode-Schriftarten wählen & mit einem Klick kopieren.",
    h1: "Schriftgenerator kostenlos: 60+ Schriftarten zum Kopieren",
    crumb: "Schriftgenerator",
    eyebrow: "Kostenloser Unicode-Schriftgenerator",
    preset: "alle",
    mockup: "instagram",
    defaultStyle: "schreibschrift",
    faqs: homeFaqs,
    article: {
      h2: "So funktioniert unser kostenloser Schriftgenerator",
      blocks: [
        p(
          "Ob für ein neues Profilbild-Update, eine Einladung oder einen kurzen Spruch im Status: Standardschriften auf dem Smartphone sehen überall gleich aus. Mit unserem kostenlosen Schriftgenerator verwandelst du gewöhnliche Buchstaben direkt im Browser in über 60 verschiedene Schriftstile – von eleganter Schreibschrift über markante Fraktur bis hin zu verspielten Symbolen.",
        ),
        p(
          "Du musst weder eine App herunterladen noch eine Schriftdatei installieren. Tippe deinen Wunschtext einfach oben in das Eingabefeld ein. Während du schreibst, erzeugt der Generator automatisch alle Varianten in Echtzeit. Ein Klick auf „Kopieren“ genügt, und dein gestalteter Text liegt bereit in der Zwischenablage, um ihn auf jeder Plattform einzufügen.",
        ),
        h3("Warum lassen sich die Schriftarten überall einfügen? (Unicode statt Font-Datei)"),
        p(
          "Herkömmliche Schriftarten wie Arial oder Times New Roman liegen als Schriftdateien im Format TTF oder OTF auf dem Gerät oder auf einem Server. Eine Website zeigt sie nur, wenn diese Datei geladen wird. Dieser Generator arbeitet anders: Er tauscht jeden Buchstaben gegen ein passendes Zeichen aus dem Unicode-Standard. Unicode umfasst mehr als 140.000 Zeichen, darunter mathematische Buchstaben, historische Formen und Symbole, die auf modernen Handys und Computern bereits vorhanden sind.",
        ),
        p(
          `Deshalb sind Stile wie ${boldSample}, ${scriptSample} oder ${frakturSample} keine heruntergeladene Font-Datei, sondern echte Textzeichen. Das Prinzip kennst du von Emojis: Ein Smiley ist kein Bild, das du erst installierst, sondern ein Zeichen, das das System schon darstellen kann. Genauso wandert dein kopierter Text von Instagram über WhatsApp bis in eine Tattoo-Vorlage, ohne dass die andere Seite eine Schrift nachinstallieren muss.`,
        ),
        h3("Worauf du bei Umlauten (ä, ö, ü, ß) und Lesbarkeit achten solltest"),
        p(
          "Viele Unicode-Stile haben kein fertiges „ä“. Der Generator setzt deshalb kombinierende Zeichen, damit aus Schöne Grüße oder Maßarbeit keine leeren Kästchen werden. Je verspielter der Stil, desto genauer solltest du prüfen, ob ä, ö, ü und ß in der Ziel-App noch klar lesbar sind.",
        ),
        ul([
          {
            title: "Klasse statt Masse",
            text: "Ein klarer Stil schlägt fünf Effekte übereinander. Für Namen und wichtige Wörter eignet sich eine gut lesbare Schreibschrift oder ein fetter Schnitt besser als eine überladene Graffiti-Variante.",
          },
          {
            title: "Barrierefreiheit",
            text: "Screenreader lesen dekorative Unicode-Buchstaben oft buchstabiert oder gar nicht vor. Längere Hinweise, Preise und Absprachen schreibst du normal und nutzt den Stil für Überschriften und kurze Sprüche.",
          },
          {
            title: "Kurz testen",
            text: "Kopiere Schöne Grüße und Maßarbeit einmal in die Ziel-App, bevor du den Text veröffentlichst. So siehst du, ob Umlaute, Zeilenumbrüche und Emojis zusammenpassen.",
          },
        ]),
      ],
    },
  }),
  tool({
    slug: "instagram-schriftgenerator",
    title: "Instagram Schriftgenerator: Schöne Schriften für Bio & Reels",
    description:
      "Mach dein Insta-Profil einzigartig: Wähle ästhetische Schriftarten für deine Instagram Bio, Captions & Highlights – kostenlos kopieren & einfügen.",
    h1: "Instagram Schriftgenerator: Schöne Schriften für Bio & Reels",
    crumb: "Instagram",
    eyebrow: "Instagram Bio, Captions & Highlights",
    preset: "instagram",
    mockup: "instagram",
    defaultStyle: "schreibschrift",
    faqs: instagramFaqs,
    article: {
      h2: "Mit dem Instagram Schriftgenerator dein Profil aufwerten",
      blocks: [
        p(
          "In zwei Sekunden wirkt dein Profil persönlicher. Viele entscheiden schon beim Lesen der Bio, ob sie folgen. Mit dem Instagram Schriftgenerator setzt du Schreibschrift, feine Serifen und ruhige Trenner direkt in Bio, Caption und Highlights – ohne eine zusätzliche App zu laden.",
        ),
        p(
          "Text oben eingeben, Stil wählen, auf „Kopieren“ tippen und in Instagram einfügen. Diese Seite zeigt zuerst Stile, die in der App erfahrungsgemäß sauber ankommen.",
        ),
        h3("Die 4 besten Einsatzorte für schöne Schrift auf Instagram"),
        ol([
          {
            title: "Bio (150 Zeichen)",
            text: `Die Bio endet nach 150 Zeichen. Ein kurzer Satz und ein Trenner wie ${divider} geben dem Profil Luft. Stichworte zu Beruf und Ort bleiben in normaler Schrift, der Slogan darf stilisiert sein.`,
          },
          {
            title: "Highlight-Titel",
            text: `Story-Highlights heißen oft Reisen, Rezepte oder FAQ. In einer ruhigen Kursivschrift werden daraus ${reisen}, ${rezepte} und ${faqLabel} – kurz genug für den Kreis unter der Bio und auf dem Smartphone noch lesbar.`,
          },
          {
            title: "Hook-Zeile in Captions",
            text: "Die erste Zeile entscheidet, ob jemand „mehr“ antippt. Setze nur diese Hook-Zeile in einen Stil und schreibe den Rest der Caption normal. So bleibt der Text lesbar und suchbar.",
          },
          {
            title: "Angeheftete Kommentare",
            text: "Ein angehefteter Kommentar trägt den Shop-Link, eine Frage oder den Code für ein Gewinnspiel. Ein zurückhaltender Stil hebt den Hinweis hervor, ohne die Kommentare darunter unleserlich zu machen.",
          },
        ]),
        h3("Wichtiger SEO-Tipp für deinen Instagram-Anzeigenamen"),
        p(
          `Setze den Anzeigenamen nicht in dekoratives Unicode. Instagram durchsucht diesen Namen. Lisa | Fotografin Berlin wird gefunden, ${fancyLisa} oft nicht. Schreibe das Keyword in normaler Schrift in den Namen und den Slogan in die Zeile darunter, in der Bio.`,
        ),
      ],
    },
  }),
  tool({
    slug: "tattoo-schriftgenerator",
    title: "Tattoo Schriftgenerator: Schriftzüge & Vorlagen online testen",
    description:
      "Teste deinen Tattoo-Spruch vor dem Termin: Fineline, Chicano, Schreibschrift & Altdeutsch direkt im Browser vergleichen, kopieren & als Vorlage nutzen.",
    h1: "Tattoo Schriftgenerator: Schriftzüge & Vorlagen online testen",
    crumb: "Tattoo",
    eyebrow: "Fineline, Chicano, Fraktur & Schreibmaschine",
    preset: "tattoo",
    mockup: "tattoo",
    defaultStyle: "fineline",
    tattooTools: true,
    faqs: tattooFaqs,
    article: {
      h2: "Tattoo-Schriftzüge & Sprüche vor dem Termin online testen",
      blocks: [
        p(
          "Ein Schriftzug bleibt auf der Haut. Bevor du ihn stechen lässt, vergleiche Wortlaut, Länge und Charakter der Buchstaben in Ruhe. Mit dem Tattoo Schriftgenerator siehst du Fineline, Chicano-Schreibschrift, Altdeutsch und Schreibmaschine sofort nebeneinander.",
        ),
        p(
          "Kopiere die Variante, die sich richtig anfühlt, und nimm sie als Gesprächsvorlage mit zum Termin. Die finale Zeichnung macht immer die Tätowiererin oder der Tätowierer. Die Vorschau rechts lässt sich in heller und dunkler Hautfarbe und in verschiedener Größe ansehen.",
        ),
        h3("Beliebte Tattoo-Schriftstile: Fineline, Kalligraphie, Altdeutsch/Fraktur, Typewriter"),
        ul([
          {
            title: "Fineline",
            text: "Dünne, ruhige Linien. Gut für kurze Wörter am Handgelenk, an den Rippen oder am Knöchel. Je kleiner der Schriftzug, desto klarer sollten die Buchstaben bleiben.",
          },
          {
            title: "Kalligraphie und Schreibschrift",
            text: "Schwungvolle Auf- und Abstriche. Wirkt persönlich am Unterarm, am Schlüsselbein oder als einzelner Satz am Rücken. Lange Ober- und Unterlängen brauchen Platz.",
          },
          {
            title: "Altdeutsch / Fraktur",
            text: "Der klassische gebrochene Look. Kräftig und eindeutig, aus der Ferne aber schwerer zu lesen. Für Namen und einzelne Wörter oft stärker als für ganze Sätze.",
          },
          {
            title: "Typewriter",
            text: "Gleichmäßige Schreibmaschinen-Buchstaben. Passt zu Daten, Koordinaten und kurzen Zitaten, wenn du eine nüchterne, gesetzte Wirkung willst.",
          },
        ]),
        h3("Drei Tipps vor dem Termin"),
        ol([
          {
            title: "Größe und Verlauf der Tinte",
            text: "Feine Linien wirken auf dem Bildschirm zarter, als sie nach Jahren auf der Haut bleiben. Plane den Schriftzug etwas klarer und nicht auf die kleinstmögliche Größe. Tinte arbeitet unter der Haut nach, feine Details können zusammenwachsen.",
          },
          {
            title: "Stelle am Körper",
            text: "Ein Handgelenk knickt, Rippen dehnen sich, ein Finger ist schmal. Lege die Vorlage an die echte Stelle oder fotografiere sie dort. Was am Unterarm ruhig wirkt, kann am Finger unleserlich werden.",
          },
          {
            title: "Rechtschreibung, auch bei römischen Zahlen",
            text: "Prüfe jedes Wort, jeden Umlaut und jedes Datum. XIV.VII.MMXXVI ist der 14. Juli 2026. Lass eine zweite Person gegenlesen. Ein Tippfehler bleibt, der Generator erkennt ihn nicht.",
          },
        ]),
      ],
    },
  }),
  tool({
    slug: "schreibschrift-generator",
    title: "Schreibschrift Generator: Elegante Schriften zum Kopieren",
    description:
      "Verwandle deinen Text in elegante Schreibschrift und Kalligraphie. Kostenlos im Browser erzeugen, Umlaute behalten und mit einem Klick kopieren.",
    h1: "Schreibschrift Generator: Elegante Schriften zum Kopieren",
    crumb: "Schreibschrift",
    eyebrow: "Kalligraphie und Schnörkel",
    preset: "schreibschrift",
    defaultStyle: "schreibschrift",
    faqs: [
      {
        q: "Bleiben ä, ö, ü und ß in der Schreibschrift lesbar?",
        a: "Ja. Der Generator hängt die Umlautpunkte an den stilisierten Buchstaben und lässt ß stehen. Prüfe das Ergebnis kurz in der Ziel-App, weil feine Schnörkel auf kleinen Bildschirmen enger wirken.",
      },
      {
        q: "Was ist der Unterschied zwischen Schreibschrift und Chicano-Schrift?",
        a: "Die Schreibschrift bleibt leichter und eignet sich für Fineline und ruhige Bios. Die Chicano-Variante ist die fette Schreibschrift mit mehr Kontrast, wie sie oft bei Schriftzügen am Unterarm zu sehen ist.",
      },
      {
        q: "Muss ich eine Schriftart installieren?",
        a: "Nein. Es sind Unicode-Zeichen, keine TTF- oder OTF-Datei. Kopieren und einfügen genügt auf Instagram, WhatsApp, Discord und in den meisten Notiz-Apps.",
      },
    ],
    article: {
      h2: "Elegante Schreibschrift direkt im Browser",
      blocks: [
        p(
          "Schreibschrift wirkt persönlich, ohne dass du eine Kalligraphie-App brauchst. Der Generator formt deinen Text in geschwungene Unicode-Buchstaben, die du in Bio, Status, Karte oder Tattoo-Vorlage einfügst.",
        ),
        p(
          "Tippe den Spruch oben ein und vergleiche die feine Schreibschrift mit der kräftigeren Chicano-Variante. Umlaute bleiben erhalten, damit aus „Grüße“ kein leeres Kästchen wird.",
        ),
        h3("Wann sich Schreibschrift lohnt"),
        ul([
          { text: "Kurze Namen und ein Satz, nicht ein ganzer Absatz." },
          { text: "Highlights, Zitate und Widmungen." },
          { text: "Als Vorlage für ein Fineline-Tattoo, nicht als fertige Schablone." },
        ]),
      ],
    },
  }),
  tool({
    slug: "symbole-schriftgenerator",
    title: "Symbole Schriftgenerator: Herzen, Sterne & Textzeichen",
    description:
      "Setze Herzen, Sterne und dekorative Symbole zwischen deine Buchstaben. Kostenloser Unicode-Generator für Bio, Status und Sprüche.",
    h1: "Symbole Schriftgenerator: Herzen, Sterne & Textzeichen",
    crumb: "Symbole",
    eyebrow: "Herzen, Sterne und Trenner",
    preset: "symbole",
    defaultStyle: "herzen",
    faqs: [
      {
        q: "Zählen Symbole bei der Instagram-Bio mit?",
        a: "Ja. Jedes Herz, jeder Stern und jeder Strich zählt als Zeichen. Die Bio endet nach 150 Zeichen. Der Zähler über den Stilen hilft beim Kürzen.",
      },
      {
        q: "Funktionieren die Symbole in WhatsApp?",
        a: "Ja. Herzen, Sterne, Blüten und die Trenner aus dem Kasten unten lassen sich in Status und Chat einfügen. Sehr seltene Rahmenzeichen können auf alten Geräten als Kästchen erscheinen – dann nimm Sterne oder Herzen.",
      },
      {
        q: "Kann ich nur die Symbole kopieren, ohne Buchstaben?",
        a: `Ja. Im Kasten neben dem Text stehen ★ ☆ ♡ ✦ ❀ und der Trenner ${divider}. Ein Klick kopiert diese Zeichenfolge.`,
      },
    ],
    article: {
      h2: "Herzen, Sterne und Trenner zwischen die Buchstaben setzen",
      blocks: [
        p(
          "Manchmal reicht ein einzelner Trenner, damit eine Bio nicht wie ein Fließtext wirkt. Dieser Generator legt Herzen, Sterne, Funken oder Blüten zwischen deine Buchstaben oder rahmt den ganzen Spruch ein.",
        ),
        p(
          "Die Symbole sind normale Textzeichen. Du kopierst sie zusammen mit dem Satz und fügst sie in Status, Caption oder Chat ein.",
        ),
        h3("Sparsam einsetzen"),
        ul([
          { text: `Ein Trenner wie ${divider} gliedert eine Bio besser als ein Herz hinter jedem Buchstaben.` },
          { text: "Für Namen reichen oft zwei Zeichen am Anfang und am Ende." },
          { text: "Screenreader lesen jedes Symbol mit. Halte Infos, die verstanden werden müssen, in normaler Schrift." },
        ]),
      ],
    },
  }),
  tool({
    slug: "altdeutsch-schriftgenerator",
    title: "Altdeutsch Schriftgenerator: Fraktur & gebrochene Schrift",
    description:
      "Erzeuge Altdeutsch und Fraktur direkt im Browser. Text eingeben, gebrochene Schrift vergleichen und für Profil, Zitat oder Tattoo-Vorlage kopieren.",
    h1: "Altdeutsch Schriftgenerator: Fraktur & gebrochene Schrift",
    crumb: "Altdeutsch",
    eyebrow: "Fraktur und gebrochene Schrift",
    preset: "altdeutsch",
    mockup: "tattoo",
    defaultStyle: "fraktur",
    faqs: [
      {
        q: "Ist Fraktur dasselbe wie Altdeutsch?",
        a: "Im Alltag werden die Wörter oft gleich benutzt. Dieser Generator meint die gebrochene Unicode-Fraktur, nicht eine historische Rechtschreibung.",
      },
      {
        q: "Eignet sich Fraktur für ein Tattoo?",
        a: "Als Vergleich und Vorlage ja. Gebrochene Buchstaben brauchen etwas Größe, sonst laufen die Striche zusammen. Kläre die Mindestgröße im Studio.",
      },
      {
        q: "Warum sehen manche Buchstaben anders aus als in einer Fraktur-Datei?",
        a: "Unicode bildet die Fraktur mit eigenen Zeichen nach. Eine echte Fraktur-Fontdatei kann feiner gezeichnet sein. Dafür lässt sich der Unicode-Text überall einfügen, ohne die Datei zu installieren.",
      },
    ],
    article: {
      h2: "Fraktur und gebrochene Schrift ohne Font-Datei",
      blocks: [
        p(
          "Altdeutsch meint hier die gebrochene Fraktur, die viele als Old English kennen. Der Generator setzt deinen Text in diese Unicode-Form, fett oder mit mehr Luft zwischen den Buchstaben.",
        ),
        p(
          "Fraktur ist markant und auf Distanz schwerer zu lesen als eine Schreibschrift. Für einen Namen, ein Datum oder ein kurzes Wort ist sie oft stärker als für einen ganzen Satz.",
        ),
        h3("Lesbarkeit vor Zierde"),
        ul([
          { text: "Kurze Wörter schlagen lange Sätze." },
          { text: "Prüfe ä, ö, ü und ß in der Vorschau, bevor du den Text stechen oder posten lässt." },
          { text: "Für ein Tattoo ist das Ergebnis eine Vorlage. Die Zeichnung macht das Studio." },
        ]),
      ],
    },
  }),
  tool({
    slug: "facebook-schriftgenerator",
    title: "Facebook Schriftgenerator: Schriften für Beiträge & Profil",
    description:
      "Hebe Facebook-Beiträge, den Intro-Text und Kommentare mit Unicode-Schriften hervor. Kostenlos tippen, kopieren und einfügen.",
    h1: "Facebook Schriftgenerator: Schriften für Beiträge & Profil",
    crumb: "Facebook",
    eyebrow: "Beiträge, Intro und Kommentare",
    preset: "facebook",
    defaultStyle: "sans-fett",
    faqs: [
      {
        q: "Kann ich die Schrift in der Facebook-App einfügen?",
        a: "Ja. Kopieren, zur App wechseln und im Beitrag oder Kommentar einfügen. Das funktioniert auf iPhone, Android und im Browser.",
      },
      {
        q: "Warum verschwinden manche Zeichen in einem Formular?",
        a: "Facebook-Beiträge stellen die üblichen Unicode-Stile dar. Manche Eingabefelder, etwa bei Zahlungen oder amtlichen Formularen, filtern Sonderzeichen. Für solche Felder nimm normale Schrift.",
      },
      {
        q: "Werden meine Beitragstexte gespeichert?",
        a: "Nein. Die Umwandlung läuft in deinem Browser. Der Text verlässt dein Gerät erst, wenn du ihn selbst bei Facebook einfügst.",
      },
    ],
    article: {
      h2: "Schrift für Beiträge, Kommentare und das Intro",
      blocks: [
        p(
          "Facebook übernimmt Unicode aus der Zwischenablage in Beiträgen, Kommentaren und im Kurztext des Profils. Du brauchst keine zusätzliche App und keine installierte Schrift.",
        ),
        p(
          "Den Profilnamen, unter dem dich Leute suchen, lässt du in normaler Schrift. Stilisierte Zeichen gehören in den Beitrag oder in eine einzelne Zeile, nicht in den suchbaren Namen.",
        ),
        h3("Drei Stellen, die sich lohnen"),
        ul([
          { text: "Die erste Zeile eines Beitrags." },
          { text: "Ein angehefteter Kommentar mit dem wichtigen Link." },
          { text: "Das Intro, solange es kurz bleibt." },
        ]),
      ],
    },
  }),
  tool({
    slug: "whatsapp-schriftgenerator",
    title: "WhatsApp Schriftgenerator: Schriften für Status & Chat",
    description:
      "Gestalte WhatsApp-Status und Chat-Nachrichten mit schönen Unicode-Schriften. Kostenlos im Browser, ohne App, mit einem Klick kopieren.",
    h1: "WhatsApp Schriftgenerator: Schriften für Status & Chat",
    crumb: "WhatsApp",
    eyebrow: "Status und Chat",
    preset: "whatsapp",
    mockup: "whatsapp",
    defaultStyle: "sans-fett",
    faqs: [
      {
        q: "Sieht die Schrift bei iPhone und Android gleich aus?",
        a: "Weitgehend. Die mathematischen Stile, Schreibschrift und Fraktur sind auf aktuellen Geräten vorhanden. Sehr seltene Effektzeichen können auf älteren Modellen abweichen. Schick den Spruch einmal testweise an dich selbst.",
      },
      {
        q: "Funktioniert das auch in Gruppen und im Status?",
        a: "Ja. Dieselbe Zwischenablage gilt für Chat, Gruppe und Status. Der Status fasst nur wenig Text, halte den Spruch kurz.",
      },
      {
        q: "Ist das eine Mod für WhatsApp?",
        a: "Nein. Du veränderst WhatsApp nicht. Du fügst normale Textzeichen ein, so wie ein Emoji.",
      },
    ],
    article: {
      h2: "Status und Chat in einer anderen Schrift",
      blocks: [
        p(
          "WhatsApp hat keine Schriftauswahl. Was trotzdem geht: Unicode-Zeichen in die Nachricht oder in den Status einfügen. Diesen Text erzeugst du hier, ohne WhatsApp Plus und ohne eine Tastatur-App aus unsicherer Quelle.",
        ),
        p(
          "Kurze Status-Sprüche bleiben lesbar. Ein fetter Satz oder eine Schreibschriftzeile reicht. Ganze Chats in Fraktur ermüden das Auge.",
        ),
        h3("Was sich im Status bewährt"),
        ul([
          { text: "Ein Satz, dann ein Trenner." },
          { text: "Namen in einer klaren fetten Schrift." },
          { text: "Herzen und Sterne sparsam, nicht zwischen jedem Buchstaben." },
        ]),
      ],
    },
  }),
  tool({
    slug: "discord-schriftgenerator",
    title: "Discord Schriftgenerator: Nicknames & Nachrichten stylen",
    description:
      "Mach Discord-Nicknames, Bios und Nachrichten unverwechselbar. Über 60 Unicode-Stile kostenlos kopieren – inklusive Umlauten.",
    h1: "Discord Schriftgenerator: Nicknames & Nachrichten stylen",
    crumb: "Discord",
    eyebrow: "Nicknames, Bios und Chat",
    preset: "discord",
    mockup: "whatsapp",
    defaultStyle: "doppelstrich",
    faqs: [
      {
        q: "Kann ich den Server-Nickname in Unicode setzen?",
        a: "Ja, wenn der Server das erlaubt. Öffne das Servermenü, bearbeite dein Serverprofil und füge den kopierten Namen ein. Manche Server filtern Sonderzeichen mit einem Bot.",
      },
      {
        q: "Lesen Bots und die Suche stilisierte Namen?",
        a: "Nicht zuverlässig. Ein Nickname aus Sonderzeichen lässt sich schlechter suchen und vorlesen. Wenn dein Name gefunden werden muss, lass ihn normal und style nur die Bio.",
      },
      {
        q: "Bleiben Umlaute im Nickname erhalten?",
        a: "Ja. ä, ö, ü und ß werden nicht durch leere Kästchen ersetzt. Sieh dir den Namen nach dem Speichern einmal in der Mitgliederliste an.",
      },
    ],
    article: {
      h2: "Nicknames, Bios und Chatnachrichten auf Discord",
      blocks: [
        p(
          "Discord stellt mathematische Unicode-Zeichen im Namen, in der Profilbio und im Chat dar. Hier erzeugst du den Text im Browser und fügst ihn ein. Eine Installation gibt es nicht.",
        ),
        p(
          "Für den Nicknamen eignet sich ein klarer Schnitt. Glitch, Umkehrschrift und schwere Effekte sind eher etwas für eine einzelne Nachricht, weil ein Name auf dem Server sonst schwer zu lesen ist.",
        ),
        h3("Name und Nachricht trennen"),
        ul([
          { text: "Nickname: fett, Doppelstrich oder Kapitälchen." },
          { text: "Bio: eine Zeile Schreibschrift." },
          { text: "Chat: Effekte nur, wenn der Satz kurz ist." },
        ]),
      ],
    },
  }),
  tool({
    slug: "kleine-schrift-generator",
    title: "Kleine Schrift Generator: Winzige Buchstaben kopieren",
    description:
      "Erzeuge kleine Schrift und hochgestellte Zeichen für Bio, Status und Kommentare. Kostenlos, sofort im Browser, mit Umlaut-Unterstützung.",
    h1: "Kleine Schrift Generator: Winzige Buchstaben kopieren",
    crumb: "Kleine Schrift",
    eyebrow: "Kapitälchen und hochgestellte Zeichen",
    preset: "klein",
    defaultStyle: "kapitaelchen",
    faqs: [
      {
        q: "Warum sind nicht alle tiefgestellten Buchstaben gleich klein?",
        a: "Unicode hat nur für einen Teil des Alphabets echte Tiefbuchstaben. Fehlende Zeichen weichen auf hochgestellte Buchstaben aus, damit kein leeres Kästchen entsteht.",
      },
      {
        q: "Eignet sich kleine Schrift für eine Instagram-Bio?",
        a: "Für ein einzelnes Wort oder eine zweite Zeile ja. Eine ganze Bio in Hochstellung ist auf dem Telefon anstrengend und für Screenreader schlecht.",
      },
      {
        q: "Ist der Generator kostenlos?",
        a: "Ja. Keine Anmeldung, kein Abo, keine Grenze für die Anzahl der Texte.",
      },
    ],
    article: {
      h2: "Kleine Schrift für Bio, Status und Kommentare",
      blocks: [
        p(
          "Kleine Zeichen rücken einen Zusatz in den Hintergrund: einen Hinweis unter dem Namen, eine Quellenzeile, einen leisen Spruch. Der Generator baut Kapitälchen und hochgestellte Buchstaben aus Unicode.",
        ),
        p(
          "Winzig ist nicht immer lesbar. Auf dem Handy solltest du die Zeile noch ohne Zoomen lesen können. Für alles, was jemand verstehen muss, bleibt die normale Schrift die bessere Wahl.",
        ),
        h3("Drei brauchbare Größen"),
        ul([
          { text: "Kapitälchen für kurze Labels." },
          { text: "Hochgestellt für eine zweite, leisere Zeile." },
          { text: "Tiefgestellt nur für einzelne Wörter, weil nicht jedes Zeichen eine eigene Tiefstellung hat." },
        ]),
      ],
    },
  }),
  tool({
    slug: "fett-schriftgenerator",
    title: "Fett Schriftgenerator: Fette & kursive Schrift kopieren",
    description:
      "Erzeuge fette, kursive und fett-kursive Unicode-Schrift. Text eingeben und den Schnitt für Instagram, WhatsApp oder Discord kopieren.",
    h1: "Fett Schriftgenerator: Fette & kursive Schrift kopieren",
    crumb: "Fett & Kursiv",
    eyebrow: "Fette, kursive und fett-kursive Schnitte",
    preset: "fett",
    defaultStyle: "serif-fett",
    faqs: [
      {
        q: "Ist das dasselbe wie die fette Schrift in WhatsApp?",
        a: "Nein. WhatsApp fett entsteht mit Sternchen um ein Wort und wird nur in WhatsApp fett angezeigt. Die Zeichen aus diesem Generator bleiben auch in Instagram, Discord und Notizen im fetten Schnitt, weil es eigene Buchstaben sind.",
      },
      {
        q: "Kann ich fett und kursiv kombinieren?",
        a: "Ja. Dafür gibt es eigene Stile wie Serif Fett-Kursiv und Sans Fett-Kursiv. Du musst die Effekte nicht von Hand übereinanderlegen.",
      },
      {
        q: "Funktionieren Umlaute im fetten Schnitt?",
        a: "Ja. Aus ä wird ein fettes a mit Umlautpunkten, ß bleibt ß. So entsteht aus „Maßarbeit“ keine Lücke.",
      },
    ],
    article: {
      h2: "Fette und kursive Schnitte zum Kopieren",
      blocks: [
        p(
          "Fetter Text hebt ein Wort hervor, kursive Schrift gibt ihm eine andere Stimme. Beides erzeugst du hier als Unicode, nicht als Bild und nicht als WordArt.",
        ),
        p(
          "Kombiniere die Schnitte nicht in jedem Satz. Ein fettes Wort in einer normalen Nachricht ist klarer als eine Zeile, die gleichzeitig fett, unterstrichen und mit Sternen gefüllt ist.",
        ),
        h3("Welcher Schnitt wofür"),
        ul([
          { text: "Serif Fett für Zitate und Namen." },
          { text: "Sans Fett für Profilzeilen, die lesbar bleiben sollen." },
          { text: "Kursiv für eine einzelne Hook-Zeile." },
        ]),
      ],
    },
  }),
  {
    kind: "legal",
    slug: "ueber-uns",
    title: "Über uns | schriftgenerato.io",
    description:
      "schriftgenerato.io ist ein kostenloser Unicode-Schriftgenerator für deutsche Texte. Erfahre, warum das Tool im Browser läuft und keine Anmeldung braucht.",
    h1: "Über uns",
    crumb: "Über uns",
    blocks: [
      p(
        "schriftgenerato.io ist ein kostenloser Schriftgenerator für deutsche Texte. Du tippst einen Satz ein und bekommst über 60 Unicode-Stile, die sich kopieren und in Instagram, WhatsApp, Discord, Facebook oder eine Tattoo-Vorlage einfügen lassen.",
      ),
      p(
        "Das Werkzeug läuft vollständig in deinem Browser. Es gibt kein Konto, kein Abo und keine Schriftdatei zum Installieren. Eingegebener Text wird nicht an einen Server geschickt. Favoriten und der Hell-Dunkel-Schalter liegen nur lokal auf deinem Gerät.",
      ),
      p(
        "Viele Generatoren behandeln ä, ö, ü und ß wie ein Sonderproblem und ersetzen sie durch leere Kästchen. Dieses Projekt setzt die Umlautpunkte als kombinierende Zeichen an den stilisierten Buchstaben, damit deutsche Wörter lesbar bleiben.",
      ),
      p(
        "Die Seite ist ein statisches Angebot. Sie ersetzt keine Tätowiererin und keinen Grafiker. Ein Tattoo-Schriftzug aus dem Generator ist eine Vorlage für das Gespräch im Studio, keine fertige Schablone.",
      ),
    ],
  },
  {
    kind: "legal",
    slug: "kontakt",
    title: "Kontakt | schriftgenerato.io",
    description:
      "So erreichst du schriftgenerato.io. Schreib uns bei Fragen zu Schriftstilen, Fehlern oder Kooperationen.",
    h1: "Kontakt",
    crumb: "Kontakt",
    blocks: [
      p("Fragen zu einem Schriftstil, ein Zeichen, das bei dir als Kästchen ankommt, oder ein Hinweis zu einem Fehler: schreib uns per E-Mail."),
      p("E-Mail: [Platzhalter]"),
      p(
        "Ersetze den Platzhalter im Impressum durch die echte Adresse, bevor du die Seite veröffentlichst. Das Formular öffnet dein E-Mail-Programm und speichert die Nachricht nicht auf einem Server.",
      ),
    ],
  },
  {
    kind: "legal",
    slug: "impressum",
    title: "Impressum | schriftgenerato.io",
    description:
      "Impressum von schriftgenerato.io mit den Angaben zum Anbieter. Name, Anschrift und E-Mail sind als Platzhalter markiert.",
    h1: "Impressum",
    crumb: "Impressum",
    blocks: [
      h3("Angaben gemäß § 5 DDG"),
      p("Name: [Platzhalter]"),
      p("Anschrift: [Platzhalter]"),
      p("E-Mail: [Platzhalter]"),
      h3("Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV"),
      p("[Platzhalter]"),
      p("Anschrift: [Platzhalter]"),
      h3("Haftung für Inhalte"),
      p(
        "Die Inhalte dieser Seiten wurden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität können wir keine Gewähr übernehmen. Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben unberührt.",
      ),
      h3("Haftung für Links"),
      p(
        "Diese Website enthält Links zu externen Seiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich.",
      ),
      h3("Urheberrecht"),
      p(
        "Die auf dieser Website erstellten Texte und die Gestaltung unterliegen dem deutschen Urheberrecht. Unicode-Zeichen selbst sind ein offener Standard und keine Schriftdatei. Vervielfältigung, Bearbeitung und Verbreitung außerhalb der Grenzen des Urheberrechts bedürfen der Zustimmung des jeweiligen Rechteinhabers.",
      ),
      h3("Hinweis zur Tattoo-Vorlage"),
      p("Ein hier erzeugter Schriftzug ist eine Textvorlage. Er ist keine medizinische Beratung und keine fertige Schablone für die Haut."),
    ],
  },
  {
    kind: "legal",
    slug: "datenschutz",
    title: "Datenschutz | schriftgenerato.io",
    description:
      "Datenschutzerklärung von schriftgenerato.io: lokale Verarbeitung, localStorage für Favoriten und Darstellung, Hosting und Hinweise zu Google AdSense.",
    h1: "Datenschutzerklärung",
    crumb: "Datenschutz",
    blocks: [
      p("Stand: 17. Dezember 2026. Diese Erklärung ist eine Vorlage. Prüfe sie vor der Veröffentlichung und ersetze alle mit [Platzhalter] markierten Angaben."),
      h3("1. Verantwortlicher"),
      p("Verantwortlich für die Datenverarbeitung auf dieser Website ist:"),
      p("Name: [Platzhalter]"),
      p("Anschrift: [Platzhalter]"),
      p("E-Mail: [Platzhalter]"),
      h3("2. Worum es kurz geht"),
      p(
        "schriftgenerato.io ist eine statische Website. Die Umwandlung deines Textes in Unicode-Schrift passiert lokal in deinem Browser. Der eingegebene Text wird nicht an unseren Server gesendet, nicht in einer Datenbank gespeichert und nicht in localStorage geschrieben.",
      ),
      h3("3. Hosting und Server-Logfiles"),
      p(
        "Die Seiten werden bei Hostinger gehostet. Beim Aufruf verarbeitet der Hoster technisch notwendige Verbindungsdaten, insbesondere IP-Adresse, Datum und Uhrzeit, die aufgerufene Datei, den Referrer und den User-Agent. Das geschieht, um die Website auszuliefern und Missbrauch zu erkennen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Der von dir eingegebene Spruch steht nicht in diesen Logs, weil er das Gerät nicht verlässt.",
      ),
      h3("4. Lokal gespeicherte Angaben (localStorage)"),
      p("Der Generator speichert zwei Angaben nur in deinem Browser:"),
      ul([
        { title: "sg-favorites", text: "die Kennungen der Schriftstile, die du mit dem Stern markierst." },
        { title: "sg-theme", text: "ob du die helle oder die dunkle Darstellung gewählt hast." },
      ]),
      p(
        "Es wird kein Profil gebildet und nichts davon an uns übertragen. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG, soweit die Speicherung für die von dir gewünschte Funktion erforderlich ist, sowie Art. 6 Abs. 1 lit. f DSGVO. Du löschst die Angaben, indem du die Website-Daten für schriftgenerato.io in deinem Browser entfernst oder die Sterne wieder abwählst.",
      ),
      h3("5. Google AdSense"),
      p(
        "Zur Finanzierung des kostenlosen Angebots kann Google AdSense eingebunden werden. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.",
      ),
      p(
        "Wenn Anzeigen ausgeliefert werden, setzt Google Cookies und ähnliche Kennungen ein, häufig unter Namen wie IDE, ANID oder mit dem Präfix _gads. Damit wird gemessen, wie oft eine Anzeige gezeigt wird, und Werbung kann personalisiert werden. Google kann diese Daten mit deinem Google-Konto verknüpfen, wenn du angemeldet bist und das nicht untersagt hast. Dabei kann es zu einer Übermittlung in die USA kommen. Google stützt sich hierfür auf das EU-US Data Privacy Framework, soweit der Empfänger danach zertifiziert ist.",
      ),
      p(
        "Rechtsgrundlage für das Setzen nicht notwendiger Cookies ist deine Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG. Eine Einwilligung holen wir ein, bevor ein AdSense-Skript geladen wird. Du kannst sie mit Wirkung für die Zukunft widerrufen, indem du die Website-Daten löschst. Personalisierte Werbung lässt sich zusätzlich unter https://adssettings.google.com einschränken. Hinweise von Google stehen unter https://policies.google.com/privacy und https://policies.google.com/technologies/ads.",
      ),
      p(
        "Solange auf dieser Website kein Anzeigen-Skript eingebunden ist, setzt schriftgenerato.io keine AdSense-Cookies. Der Text, den du im Generator eintippst, wird auch dann nicht an Google übermittelt.",
      ),
      h3("6. Schriften"),
      p("Inter und Plus Jakarta Sans liegen auf diesem Server. Beim Laden der Schrift wird keine Verbindung zu Google Fonts aufgebaut."),
      h3("7. Kontakt"),
      p(
        "Wenn du uns per E-Mail schreibst, verarbeiten wir deine Adresse und den Inhalt der Nachricht, um zu antworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit es um eine Anfrage zu unserem Angebot geht, sonst Art. 6 Abs. 1 lit. f DSGVO. Das Kontaktformular öffnet nur dein E-Mail-Programm. Es überträgt die Nachricht nicht an einen eigenen Server dieser Website.",
      ),
      h3("8. Speicherdauer"),
      p(
        "Server-Logs speichert der Hoster für die bei ihm übliche Sicherungsfrist. E-Mails bewahren wir so lange auf, wie die Bearbeitung und etwaige gesetzliche Aufbewahrung es brauchen. localStorage bleibt, bis du es löschst.",
      ),
      h3("9. Deine Rechte"),
      p(
        "Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Eine erteilte Einwilligung kannst du jederzeit widerrufen. Du hast außerdem das Recht, dich bei einer Datenschutzaufsichtsbehörde zu beschweren. Zuständig ist in der Regel die Aufsichtsbehörde deines Wohnorts oder unseres Sitzes.",
      ),
      h3("10. Pflicht zur Bereitstellung"),
      p("Du musst keine Daten angeben, um den Generator zu benutzen. Ohne die technisch erforderlichen Verbindungsdaten kann der Hoster die Seite nicht ausliefern."),
      h3("11. Automatisierte Entscheidung"),
      p("Es findet keine automatisierte Entscheidungsfindung einschließlich Profiling im Sinne von Art. 22 DSGVO statt."),
    ],
  },
];

export const homePage = pages[0]!;

export function getPage(slug: string): Page | undefined {
  return pages.find((page) => page.slug === slug);
}
