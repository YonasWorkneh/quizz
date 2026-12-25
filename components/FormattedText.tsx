import React from "react";

interface FormattedTextProps {
  text: string;
  codeClassName?: string;
}

/**
 * Renders inline backtick-wrapped tokens (e.g. `setup()`) as styled code pills.
 */
export function FormattedText({ text, codeClassName }: FormattedTextProps) {
  const parts = text.split(/(`[^`]+`)/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          const code = part.slice(1, -1);
          return (
            <code
              key={index}
              className={
                codeClassName ??
                "mx-0.5 inline-block rounded-lg border border-indigo-200/80 bg-indigo-50/90 px-2 py-0.5 font-mono text-[0.86em] font-semibold text-indigo-700 align-baseline shadow-[0_1px_0_rgba(99,102,241,0.1)]"
              }
            >
              {code}
            </code>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </>
  );
}
