export interface NavLink {
  href: string;
  label: string;
  text?: string;
}

export const styleLinks: NavLink[] = [
  { href: "/", label: "Alle Schriftarten", text: "60+ Stile an einem Ort" },
  { href: "/schreibschrift-generator/", label: "Schreibschrift", text: "Kalligraphie und elegante Schnörkel" },
  { href: "/altdeutsch-schriftgenerator/", label: "Altdeutsch & Fraktur", text: "Gebrochene Schrift und Old English" },
  { href: "/fett-schriftgenerator/", label: "Fett & Kursiv", text: "Kräftige und schräge Schnitte" },
  { href: "/symbole-schriftgenerator/", label: "Symbole & Herzen", text: "Sterne, Blüten und Trenner" },
  { href: "/kleine-schrift-generator/", label: "Kleine Schrift", text: "Kapitälchen und hochgestellte Zeichen" },
];

export const platformLinks: NavLink[] = [
  { href: "/instagram-schriftgenerator/", label: "Instagram Schriftgenerator", text: "Bio, Captions und Highlights" },
  { href: "/facebook-schriftgenerator/", label: "Facebook Schriftgenerator", text: "Beiträge, Intro und Kommentare" },
  { href: "/whatsapp-schriftgenerator/", label: "WhatsApp Schriftgenerator", text: "Status und Chat" },
  { href: "/discord-schriftgenerator/", label: "Discord Schriftgenerator", text: "Nicknames und Nachrichten" },
  { href: "/tattoo-schriftgenerator/", label: "Tattoo Schriftgenerator", text: "Schriftzüge vor dem Termin prüfen" },
];

export const legalLinks: NavLink[] = [
  { href: "/ueber-uns/", label: "Über uns" },
  { href: "/kontakt/", label: "Kontakt" },
  { href: "/impressum/", label: "Impressum" },
  { href: "/datenschutz/", label: "Datenschutz" },
];

export function guideLinks(toolPage: boolean): NavLink[] {
  return [
    { href: toolPage ? "#anleitung" : "/#anleitung", label: "So funktioniert es", text: "In vier Schritten zum kopierten Text" },
    { href: toolPage ? "#faq" : "/#faq", label: "Häufige Fragen", text: "Kosten, Geräte, Umlaute, Speicherung" },
    { href: "/ueber-uns/", label: "Über uns", text: "Warum der Generator im Browser läuft" },
    { href: "/kontakt/", label: "Kontakt", text: "Fragen und Fehlermeldungen" },
  ];
}

export const HUB_COUNT = styleLinks.length + platformLinks.length;
