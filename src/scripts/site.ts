import { DEFAULT_TEXT, PROBE_TEXT, getStyle, styles } from "../data/unicodeStyles";

const FAV_KEY = "sg-favorites";
const THEME_KEY = "sg-theme";

const TOKEN_LABELS: Record<string, string> = {
  alle: "Alle Stile",
  beliebt: "Beliebte Stile",
  schreibschrift: "Schreibschrift",
  altdeutsch: "Altdeutsch",
  fett: "Fett & Kursiv",
  symbole: "Symbole & Herzen",
  klein: "Kleine Schrift",
  graffiti: "Graffiti & Fancy",
  effekte: "Text-Effekte",
  instagram: "Instagram-taugliche Stile",
  facebook: "Stile für Facebook",
  whatsapp: "Stile für WhatsApp",
  discord: "Stile für Discord",
  tattoo: "Tattoo-Stile",
  messenger: "Stile für WhatsApp und Discord",
  favoriten: "Deine Favoriten",
  profilname: "Empfohlen: Profilname",
  bio: "Empfohlen: Bio-Text",
  fineline: "Empfohlen: Fineline Handgelenk",
  chicano: "Empfohlen: Chicano Schriftzug",
  status: "Empfohlen: Status-Spruch",
};

let closeMenu = (): void => {};

function loadFavs(): string[] {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

function saveFavs(ids: string[]): void {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(ids));
  } catch {
    /* private mode */
  }
}

function syncThemeButtons(): void {
  const dark = document.documentElement.classList.contains("dark");
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
  });
}

function initTheme(): void {
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dark = document.documentElement.classList.toggle("dark");
      try {
        localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
      } catch {
        /* ignore */
      }
      syncThemeButtons();
    });
  });
  syncThemeButtons();
}

function initMenu(): void {
  const toggle = document.querySelector("[data-menu-toggle]");
  const drawer = document.querySelector("[data-menu-drawer]");
  if (!(toggle instanceof HTMLButtonElement) || !(drawer instanceof HTMLElement)) return;
  const setOpen = (open: boolean): void => {
    drawer.hidden = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    document.body.style.overflow = open ? "hidden" : "";
  };
  closeMenu = () => setOpen(false);
  toggle.addEventListener("click", () => setOpen(drawer.hidden));
  drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setOpen(false);
      document.querySelectorAll("[data-mega]").forEach((btn) => {
        btn.setAttribute("aria-expanded", "false");
        const id = btn.getAttribute("aria-controls");
        if (!id) return;
        document.getElementById(id)?.classList.remove("is-open");
      });
    }
  });
}

function initMegas(): void {
  document.querySelectorAll("[data-mega]").forEach((btn) => {
    if (!(btn instanceof HTMLButtonElement)) return;
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("aria-controls");
      const panel = id ? document.getElementById(id) : null;
      const open = btn.getAttribute("aria-expanded") === "true";
      document.querySelectorAll("[data-mega]").forEach((other) => {
        if (other === btn) return;
        other.setAttribute("aria-expanded", "false");
        const otherId = other.getAttribute("aria-controls");
        if (otherId) document.getElementById(otherId)?.classList.remove("is-open");
      });
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      panel?.classList.toggle("is-open", !open);
    });
  });
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fallback below */
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand("copy"); // required fallback when clipboard API is unavailable
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

const copyTimers = new WeakMap<HTMLButtonElement, number>();

function showCopied(button: HTMLButtonElement, ok: boolean): void {
  const pending = copyTimers.get(button);
  if (pending) window.clearTimeout(pending);
  const original = button.dataset.label ?? "Kopieren";
  button.textContent = ok ? "Kopiert! ✓" : "Nicht kopiert";
  button.classList.toggle("is-copied", ok);
  const status = document.querySelector("[data-copy-status]");
  if (status) status.textContent = ok ? "Kopiert" : "Kopieren fehlgeschlagen";
  const timer = window.setTimeout(() => {
    button.textContent = original;
    button.classList.remove("is-copied");
  }, 2000);
  copyTimers.set(button, timer);
}

interface GeneratorApi {
  show: (token: string) => void;
}

function initGenerator(): GeneratorApi | null {
  const rootNode = document.querySelector("[data-generator]");
  if (!(rootNode instanceof HTMLElement)) return null;
  const field = rootNode.querySelector("[data-input]");
  if (!(field instanceof HTMLTextAreaElement)) return null;
  const root: HTMLElement = rootNode;
  const input: HTMLTextAreaElement = field;
  const count = root.querySelector("[data-count]");
  const label = root.querySelector("[data-filter-label]");
  const empty = root.querySelector("[data-empty]");
  const visibleCount = root.querySelector("[data-visible-count]");
  const cards = [...root.querySelectorAll<HTMLElement>("[data-style-id]")];
  let token = root.dataset.preset || "alle";
  let selectedId = root.dataset.selected || styles[0]?.id || "schreibschrift";
  let hoverId: string | null = null;
  let favs = loadFavs();

  const canHover = window.matchMedia("(hover: hover)").matches;

  function currentText(): string {
    return input.value;
  }

  function paintFavs(): void {
    const countLabel = String(favs.length);
    document.querySelectorAll("[data-fav-count]").forEach((node) => {
      node.textContent = countLabel;
    });
    cards.forEach((card) => {
      const id = card.dataset.styleId ?? "";
      const star = card.querySelector("[data-fav]");
      if (!(star instanceof HTMLButtonElement)) return;
      const on = favs.includes(id);
      star.setAttribute("aria-pressed", on ? "true" : "false");
      star.textContent = on ? "★" : "☆";
      const name = card.querySelector("h3")?.textContent ?? "Schriftart";
      star.setAttribute("aria-label", on ? `${name} aus Favoriten entfernen` : `${name} als Favorit speichern`);
    });
  }

  function paintMockup(): void {
    const id = hoverId ?? selectedId;
    const value = currentText();
    const styled = value ? getStyle(id).apply(value) : "";
    root.querySelectorAll("[data-mockup-text]").forEach((node) => {
      node.textContent = styled || "Deinen Text hier eingeben...";
      node.classList.toggle("is-empty", !styled);
    });
    const probe = root.querySelector("[data-probe]");
    if (probe) probe.textContent = getStyle(selectedId).apply(PROBE_TEXT);
    cards.forEach((card) => {
      card.dataset.selected = card.dataset.styleId === selectedId ? "true" : "false";
    });
  }

  function paintPreviews(): void {
    const value = currentText();
    const length = [...value].length;
    if (count) count.textContent = `${length} Zeichen`;
    const emptyLabel = "Deinen Text hier eingeben...";
    cards.forEach((card) => {
      const preview = card.querySelector("[data-preview]");
      if (!preview) return;
      const next = value ? getStyle(card.dataset.styleId ?? "").apply(value) : emptyLabel;
      if (preview.textContent !== next) preview.textContent = next;
      preview.classList.toggle("is-empty", !value);
    });
    paintMockup();
  }

  let paintFrame = 0;
  function schedulePaint(): void {
    if (paintFrame) return;
    paintFrame = window.requestAnimationFrame(() => {
      paintFrame = 0;
      paintPreviews();
    });
  }

  const tips: Record<string, string> = {
    profilname: "Kurze Namen bleiben in der Profilzeile lesbar. Fette und doppelte Striche sitzen dort am ruhigsten.",
    bio: "Für die Bio eignen sich Schreibschrift und Kapitälchen. Sehr hohe Zeichen können oben oder unten angeschnitten werden.",
    fineline: "Am Handgelenk zählen offene, schmale Formen. Fineline und Schreibmaschine bleiben auch klein lesbar.",
    chicano: "Chicano-Schriftzüge brauchen Höhe. Gemischte Groß- und Kleinschreibung wirkt klarer als reine Versalien.",
    status: "Status und Kanalnamen dürfen auffallen. Fett, Sterne und Rahmen wirken im Chat sofort.",
    instagram: "Diese Stile bleiben in Bio, Name und Caption auf dem Handy lesbar.",
    tattoo: "Schreibschrift, Fraktur und Schreibmaschine eignen sich als Vorlage fürs Studio.",
    messenger: "WhatsApp und Discord zeigen diese Zeichen in Status, Nachricht und Kanalname.",
  };

  function blueprintName(next: string): string {
    if (next === "tattoo" || next === "fineline" || next === "chicano") return "tattoo";
    if (next === "messenger" || next === "whatsapp" || next === "discord" || next === "status") return "messenger";
    if (next === "instagram" || next === "profilname" || next === "bio") return "instagram";
    const current = root.querySelector("[data-mockup-tab][aria-selected='true']");
    if (current instanceof HTMLButtonElement) {
      return current.dataset.mockupTab === "whatsapp" ? "messenger" : current.dataset.mockupTab || "instagram";
    }
    return "instagram";
  }

  function paintBlueprint(name: string): void {
    root.querySelectorAll("[data-blueprint]").forEach((node) => {
      if (node instanceof HTMLElement) node.hidden = node.dataset.blueprint !== name;
    });
  }

  function paintFinder(next: string): void {
    paintBlueprint(blueprintName(next));
    const tip = root.querySelector("[data-finder-tip]");
    if (tip) {
      tip.textContent = tips[next] ?? "Wähle eine Markierung. Die passenden Stile erscheinen hier und in der Liste.";
    }
    const box = root.querySelector("[data-finder-results]");
    if (!(box instanceof HTMLElement)) return;
    box.replaceChildren();
    const matches = styles
      .filter((item) => {
        if (next === "alle" || next === "favoriten") return item.tokens.includes("beliebt");
        if (next === "messenger") return item.tokens.includes("whatsapp") || item.tokens.includes("discord");
        return item.tokens.includes(next);
      })
      .slice(0, 4);
    for (const item of matches) {
      const row = document.createElement("li");
      row.className = "finder-row rounded-lg border border-[#272A30] bg-[#0D0E10] px-2 py-1";
      const name = document.createElement("span");
      name.className = "min-w-0 truncate text-sm font-semibold";
      name.textContent = item.name;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "btn-copy shrink-0 px-3 text-sm";
      button.dataset.label = "Kopieren";
      button.textContent = "Kopieren";
      button.addEventListener("click", () => {
        const text = item.apply(currentText());
        void copyText(text).then((ok) => showCopied(button, ok));
      });
      row.append(name, button);
      box.append(row);
    }
  }

  let query = "";

  function cardVisible(card: HTMLElement, next: string): boolean {
    const tokens = (card.dataset.tokens ?? "").split(/\s+/);
    const id = card.dataset.styleId ?? "";
    const name = card.querySelector("h3")?.textContent?.toLocaleLowerCase("de") ?? "";
    const tokenOk = next === "alle" || tokens.includes(next) || (next === "favoriten" && favs.includes(id));
    return tokenOk && (query === "" || name.includes(query));
  }

  function show(next: string): void {
    token = next;
    let shown = 0;
    cards.forEach((card) => {
      const match = cardVisible(card, next);
      card.hidden = !match;
      if (match) shown += 1;
    });
    if (visibleCount) visibleCount.textContent = `${shown} Stile`;
    if (label) label.textContent = TOKEN_LABELS[next] ?? "";
    root.querySelectorAll("[data-filter]").forEach((pill) => {
      if (!(pill instanceof HTMLButtonElement)) return;
      pill.setAttribute("aria-pressed", pill.dataset.filter === next ? "true" : "false");
    });
    root.querySelectorAll("[data-hotspot]").forEach((pill) => {
      if (!(pill instanceof HTMLButtonElement)) return;
      pill.setAttribute("aria-pressed", pill.dataset.hotspot === next ? "true" : "false");
    });
    const favToggle = root.querySelector("[data-fav-only]");
    if (favToggle instanceof HTMLButtonElement) {
      favToggle.setAttribute("aria-pressed", next === "favoriten" ? "true" : "false");
    }
    root.querySelectorAll("[data-finder-tab]").forEach((tab) => {
      if (!(tab instanceof HTMLButtonElement)) return;
      const id = tab.dataset.finderTab ?? "";
      const active = id === next || (id === "messenger" && (next === "whatsapp" || next === "discord" || next === "status"));
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (empty instanceof HTMLElement) {
      empty.hidden = shown > 0;
      empty.textContent = next === "favoriten"
        ? "Noch keine Favoriten. Tippe auf den Stern bei einer Schriftart."
        : "Keine Schriftarten für diesen Filter.";
    }
    paintFinder(next);
  }

  root.querySelectorAll("[data-filter]").forEach((pill) => {
    pill.addEventListener("click", () => {
      if (!(pill instanceof HTMLButtonElement)) return;
      show(pill.dataset.filter ?? "alle");
    });
  });

  root.querySelectorAll("[data-finder-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (!(tab instanceof HTMLButtonElement)) return;
      show(tab.dataset.finderTab ?? "alle");
    });
  });

  root.querySelectorAll("[data-hotspot]").forEach((pill) => {
    pill.addEventListener("click", () => {
      if (!(pill instanceof HTMLButtonElement)) return;
      show(pill.dataset.hotspot ?? "alle");
    });
  });

  const grid = document.getElementById("schriftarten");
  root.querySelectorAll("[data-size-step]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!(button instanceof HTMLButtonElement) || !grid) return;
      const step = button.dataset.sizeStep ?? "md";
      grid.dataset.previewSize = step;
      root.querySelectorAll("[data-size-step]").forEach((other) => {
        if (other instanceof HTMLButtonElement) other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
    });
  });
  root.querySelectorAll("[data-sample]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!(button instanceof HTMLButtonElement)) return;
      input.value = button.dataset.sample ?? "";
      paintPreviews();
    });
  });
  const search = root.querySelector("[data-style-search]");
  if (search instanceof HTMLInputElement) {
    search.addEventListener("input", () => {
      query = search.value.trim().toLocaleLowerCase("de");
      show(token);
    });
  }
  const favOnly = root.querySelector("[data-fav-only]");
  favOnly?.addEventListener("click", () => {
    if (!(favOnly instanceof HTMLButtonElement)) return;
    const next = token === "favoriten" ? root.dataset.preset || "alle" : "favoriten";
    favOnly.setAttribute("aria-pressed", next === "favoriten" ? "true" : "false");
    show(next);
  });

  cards.forEach((card) => {
    const id = card.dataset.styleId ?? "";
    if (canHover) {
      card.addEventListener("pointerenter", () => {
        hoverId = id;
        paintMockup();
      });
      card.addEventListener("pointerleave", () => {
        if (hoverId === id) hoverId = null;
        paintMockup();
      });
    }
    card.addEventListener("click", () => {
      selectedId = id;
      hoverId = null;
      paintMockup();
    });
    const star = card.querySelector("[data-fav]");
    star?.addEventListener("click", (event) => {
      event.stopPropagation();
      favs = favs.includes(id) ? favs.filter((item) => item !== id) : [...favs, id];
      saveFavs(favs);
      paintFavs();
      if (token === "favoriten") show("favoriten");
    });
    card.querySelector("[data-preview-jump]")?.addEventListener("click", (event) => {
      event.stopPropagation();
      selectedId = id;
      hoverId = null;
      paintMockup();
      document.getElementById("live-showcase")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    const copy = card.querySelector("[data-copy]");
    copy?.addEventListener("click", (event) => {
      event.stopPropagation();
      if (!(copy instanceof HTMLButtonElement)) return;
      selectedId = id;
      hoverId = null;
      const text = getStyle(id).apply(currentText());
      void copyText(text).then((ok) => showCopied(copy, ok));
      paintMockup();
    });
  });

  input.addEventListener("input", schedulePaint);
  const clear = root.querySelector("[data-clear]");
  clear?.addEventListener("click", () => {
    input.value = "";
    input.focus();
    paintPreviews();
  });

  root.querySelectorAll("[data-mockup-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (!(tab instanceof HTMLButtonElement)) return;
      const name = tab.dataset.mockupTab ?? "instagram";
      root.querySelectorAll("[data-mockup-tab]").forEach((btn) => {
        btn.setAttribute("aria-selected", btn instanceof HTMLButtonElement && btn.dataset.mockupTab === name ? "true" : "false");
      });
      root.querySelectorAll("[data-mockup-panel]").forEach((panel) => {
        if (!(panel instanceof HTMLElement)) return;
        panel.hidden = panel.dataset.mockupPanel !== name;
      });
      paintBlueprint(name === "whatsapp" ? "messenger" : name);
    });
  });

  const stage = root.querySelector("[data-tattoo-stage]");
  root.querySelectorAll("[data-skin]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!(btn instanceof HTMLButtonElement) || !(stage instanceof SVGElement || stage instanceof HTMLElement)) return;
      const tone = btn.dataset.skin === "dark" ? "dark" : btn.dataset.skin === "mid" ? "mid" : "light";
      stage.dataset.tone = tone;
      root.querySelectorAll("[data-skin]").forEach((other) => {
        if (other instanceof HTMLButtonElement) {
          other.setAttribute("aria-pressed", other.dataset.skin === tone ? "true" : "false");
        }
      });
    });
  });

  const slider = root.querySelector("[data-tattoo-size]");
  const sizeLabel = root.querySelector("[data-size-label]");
  const ink = root.querySelector("[data-tattoo-ink]");
  if (slider instanceof HTMLInputElement && ink instanceof SVGElement) {
    const applySize = (): void => {
      ink.style.fontSize = `${slider.value}px`;
      if (sizeLabel) sizeLabel.textContent = `${slider.value} px`;
    };
    slider.addEventListener("input", applySize);
    applySize();
  }

  root.querySelectorAll("[data-copy-static]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!(button instanceof HTMLButtonElement)) return;
      const source = button.parentElement?.querySelector("[data-symbol-source]");
      void copyText(source?.textContent ?? "").then((ok) => showCopied(button, ok));
    });
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get("ansicht") === "favoriten") token = "favoriten";
  show(token);
  paintFavs();
  paintPreviews();
  if (!currentText()) {
    input.value = DEFAULT_TEXT;
    paintPreviews();
  }

  return { show };
}

function initFavorites(api: GeneratorApi | null): void {
  document.querySelectorAll("[data-favorites-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeMenu();
      if (api) {
        api.show("favoriten");
        document.getElementById("schriftarten")?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      window.location.href = "/?ansicht=favoriten#schriftarten";
    });
  });
  if (!document.querySelector("[data-generator]")) {
    const countLabel = String(loadFavs().length);
    document.querySelectorAll("[data-fav-count]").forEach((node) => {
      node.textContent = countLabel;
    });
  }
}

function initContact(): void {
  const form = document.querySelector("[data-contact]");
  if (!(form instanceof HTMLFormElement)) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = form.querySelector("[data-contact-note]");
    const email = form.dataset.email ?? "";
    if (!email || email.includes("Platzhalter")) {
      if (note) note.textContent = "Hinterlege zuerst die E-Mail-Adresse. Solange dort [Platzhalter] steht, wird keine Nachricht verschickt.";
      return;
    }
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `Name: ${name}\nE-Mail: ${from}\n\n${message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent("Nachricht an schriftgenerato.io")}&body=${encodeURIComponent(body)}`;
  });
}

initTheme();
initMenu();
initMegas();
initFavorites(initGenerator());
initContact();
