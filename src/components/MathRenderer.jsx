import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';

/**
 * Renders mixed prose and LaTeX math strings using react-katex.
 * Supports:
 *   - Display math delimited by $$...$$
 *   - Inline math delimited by $...$
 *   - Line breaks (\n) preserved cleanly
 *   - Safe error fallback if any custom user-entered LaTeX has a typo
 */
export function MathText({ text, className = '' }) {
  if (text === null || text === undefined) return null;
  const str = String(text);

  // Split by display math $$...$$ first, then inline math $...$
  const tokens = [];
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(str)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: str.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      tokens.push({ type: 'block', value: raw.slice(2, -2).trim() });
    } else {
      tokens.push({ type: 'inline', value: raw.slice(1, -1).trim() });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < str.length) {
    tokens.push({ type: 'text', value: str.slice(lastIndex) });
  }

  return (
    <span className={`leading-relaxed break-words ${className}`}>
      {tokens.map((tok, idx) => {
        if (tok.type === 'block') {
          return (
            <span key={idx} className="block my-1.5">
              <BlockMath
                math={tok.value}
                renderError={(err) => (
                  <code className="text-xs bg-rose-50 text-rose-700 px-1.5 py-0.5 rounded border border-rose-200">
                    {`$$${tok.value}$$ (${err.name})`}
                  </code>
                )}
              />
            </span>
          );
        }
        if (tok.type === 'inline') {
          return (
            <InlineMath
              key={idx}
              math={tok.value}
              renderError={() => (
                <code className="text-xs bg-rose-50 text-rose-700 px-1 rounded">
                  {`$${tok.value}$`}
                </code>
              )}
            />
          );
        }
        // Preserve newlines in plain text segments
        const lines = tok.value.split('\n');
        return (
          <React.Fragment key={idx}>
            {lines.map((line, lIdx) => (
              <React.Fragment key={lIdx}>
                {line}
                {lIdx < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </React.Fragment>
        );
      })}
    </span>
  );
}

export default MathText;
