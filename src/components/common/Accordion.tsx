import { useId, useState } from "react";
import { Plus } from "lucide-react";

export interface AccordionItemData {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItemData[];
  light?: boolean;
  defaultOpenIndex?: number | null;
  className?: string;
}

export function Accordion({
  items,
  light = false,
  defaultOpenIndex = null,
  className = "",
}: AccordionProps) {
  const [openIndexes, setOpenIndexes] = useState<number[]>(
    defaultOpenIndex !== null ? [defaultOpenIndex] : []
  );
  const baseId = useId();

  const toggle = (index: number) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const borderColor = light ? "border-obsidian/15" : "border-white/12";
  const textColor = light ? "text-obsidian" : "text-white";
  const bodyColor = light ? "text-obsidian/75" : "text-fog";

  return (
    <div className={`divide-y ${borderColor} border-t border-b ${borderColor} ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndexes.includes(index);
        const buttonId = `${baseId}-btn-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question} className="group">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer"
              >
                <span
                  className={`font-heading text-base font-semibold sm:text-lg transition-colors duration-200 ${
                    isOpen ? (light ? "text-obsidian" : "text-lime") : textColor
                  } ${light && isOpen ? "text-obsidian underline decoration-lime decoration-4 underline-offset-4" : ""}`}
                >
                  {item.question}
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? "rotate-45 border-lime bg-lime text-obsidian"
                      : light
                      ? "border-obsidian/20 text-obsidian group-hover:border-obsidian"
                      : "border-white/20 text-white group-hover:border-lime group-hover:text-lime"
                  }`}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className={`max-w-3xl pr-8 text-sm leading-relaxed sm:text-base ${bodyColor}`}>
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
