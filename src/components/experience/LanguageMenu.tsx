import { Check, ChevronDown, Globe2 } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { useExperienceCopy } from "./content";

const languages = [
  { code: "en", name: "English" },
  { code: "de", name: "Deutsch" },
  { code: "fr", name: "Français" },
  { code: "it", name: "Italiano" },
] as const;

export default function LanguageMenu({ onOpen }: { onOpen: () => void }) {
  const { nav } = useExperienceCopy();
  const { i18n } = useTranslation();
  const language = i18n.resolvedLanguage?.split("-")[0];
  const current =
    languages.find(({ code }) => code === language) ?? languages[0];
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    root.current
      ?.querySelector<HTMLButtonElement>('[aria-checked="true"]')
      ?.focus({ preventScroll: true });
    function dismissOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !root.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
    };
  }, [open]);

  function expand() {
    onOpen();
    setOpen(true);
  }

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        expand();
      }
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === "Tab") {
      close();
      return;
    }
    const options = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="menuitemradio"]',
      ),
    );
    const focused = options.findIndex(
      (option) => option === document.activeElement,
    );
    let next: number;
    switch (event.key) {
      case "ArrowDown":
        next = (focused + 1) % options.length;
        break;
      case "ArrowUp":
        next = (focused - 1 + options.length) % options.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = options.length - 1;
        break;
      default:
        if (event.key.length !== 1) return;
        next = languages.findIndex(({ name }) =>
          name.toLowerCase().startsWith(event.key.toLowerCase()),
        );
        if (next < 0) return;
    }
    event.preventDefault();
    options[next].focus();
  }

  return (
    <div ref={root} className="language-control" onKeyDown={handleKey}>
      <button
        ref={trigger}
        type="button"
        className="language-trigger"
        aria-label={`${nav.language} · ${current.name}`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={open ? menuId : undefined}
        onClick={() => (open ? close() : expand())}
      >
        <Globe2 size={17} aria-hidden="true" />
        {current.code.toUpperCase()}
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={nav.language}
          className="language-menu"
        >
          {languages.map(({ code, name }) => (
            <button
              key={code}
              type="button"
              role="menuitemradio"
              tabIndex={-1}
              aria-checked={code === current.code}
              lang={code}
              onClick={() => {
                close();
                void i18n.changeLanguage(code);
              }}
            >
              <span aria-hidden="true">{code.toUpperCase()}</span>
              {name}
              {code === current.code && (
                <Check size={18} strokeWidth={2.3} aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
