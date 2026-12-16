"use client";
import { ScrollArea } from "../ui/scroll-area";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { type CSSProperties } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";

// Readable rendering for the About files: plain headings, paragraphs and
// lists, so a visitor reads a profile instead of decoding source code.
const proseComponents: Record<string, React.ComponentType<any>> = {
  h1: ({ node, ...props }) => (
    <h1
      className="text-foreground mb-4 text-3xl font-semibold tracking-tight md:text-4xl"
      {...props}
    />
  ),
  h2: ({ node, ...props }) => (
    <h2
      className="text-accent mt-9 mb-3 text-sm font-semibold tracking-[0.14em] uppercase"
      {...props}
    />
  ),
  p: ({ node, ...props }) => (
    <p
      className="text-muted-foreground my-3 text-base leading-7 md:text-[17px]"
      {...props}
    />
  ),
  strong: ({ node, ...props }) => (
    <strong className="text-foreground font-semibold" {...props} />
  ),
  ul: ({ node, ...props }) => (
    <ul className="my-3 flex flex-col gap-2 pl-5" {...props} />
  ),
  li: ({ node, ...props }) => (
    <li
      className="text-muted-foreground marker:text-accent list-disc pl-1 text-base leading-7 md:text-[17px]"
      {...props}
    />
  ),
  a: ({ node, href, ...props }) => (
    <Link
      href={href ?? "#"}
      className="text-foreground decoration-accent font-medium underline underline-offset-4"
      {...props}
    />
  ),
  blockquote: ({ node, ...props }) => (
    <blockquote
      className="border-accent bg-card mt-9 rounded-r-lg border-l-2 px-4 py-1 [&_p]:text-sm"
      {...props}
    />
  ),
};

const syntaxTheme: Record<string, CSSProperties> = {
  'code[class*="language-"]': {
    color: "var(--sh-parameter)",
    fontFamily:
      'var(--font-fira-code), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    fontSize: "14px",
    lineHeight: "1.5",
  },
  'pre[class*="language-"]': {
    color: "var(--sh-parameter)",
    fontFamily:
      'var(--font-fira-code), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    fontSize: "14px",
    lineHeight: "1.5",
    padding: "1em",
    margin: ".5em 0",
    overflow: "auto",
    borderRadius: "var(--radius)",
  },
  comment: { color: "var(--sh-comment)" },
  prolog: { color: "var(--sh-comment)" },
  doctype: { color: "var(--sh-comment)" },
  cdata: { color: "var(--sh-comment)" },
  punctuation: { color: "var(--sh-punctuation)" },
  property: { color: "var(--sh-property)" },
  tag: { color: "var(--sh-keyword)" },
  boolean: { color: "var(--sh-keyword)" },
  number: { color: "var(--sh-keyword)" },
  constant: { color: "var(--sh-keyword)" },
  symbol: { color: "var(--sh-keyword)" },
  deleted: { color: "var(--sh-keyword)" },
  selector: { color: "var(--sh-string)" },
  "attr-name": { color: "var(--sh-string)" },
  string: { color: "var(--sh-string)" },
  char: { color: "var(--sh-string)" },
  builtin: { color: "var(--sh-string)" },
  inserted: { color: "var(--sh-string)" },
  operator: { color: "var(--sh-punctuation)" },
  entity: { color: "var(--sh-punctuation)", cursor: "help" },
  url: { color: "var(--sh-string)" },
  variable: { color: "var(--sh-parameter)" },
  atrule: { color: "var(--sh-keyword)" },
  "attr-value": { color: "var(--sh-string)" },
  keyword: { color: "var(--sh-keyword)" },
  function: { color: "var(--sh-function)" },
  regex: { color: "var(--sh-string)" },
  important: { color: "var(--sh-keyword)", fontWeight: "bold" },
  bold: { fontWeight: "bold" },
  italic: { fontStyle: "italic" },
};

type ContentPanelProps = {
  content: {
    language: string;
    content: string;
  };
};

export function ContentPanel({ content }: ContentPanelProps) {
  if (content.language === "markdown") {
    return (
      <ScrollArea className="h-full w-full">
        <article className="mx-auto max-w-3xl px-1 py-4 md:px-10 md:py-10">
          <ReactMarkdown
            components={proseComponents}
            remarkPlugins={[remarkGfm]}
          >
            {content.content}
          </ReactMarkdown>
        </article>
      </ScrollArea>
    );
  }

  return (
    <ScrollArea className="h-full w-full">
      <div className="md:p-4">
        <SyntaxHighlighter
          language={content.language}
          style={syntaxTheme}
          className="code-hang px-1 py-4 text-[13px] md:px-4 md:text-sm"
          customStyle={{
            margin: 0,
            background: "#0f172a",
            borderRadius: "0.5rem",
            fontFamily: "monospace",
            lineHeight: "1.25rem",
          }}
          codeTagProps={{
            className: `language-${content.language}`,
            style: { fontSize: "inherit" },
          }}
          lineNumberStyle={{ minWidth: "2.5em", paddingRight: "1em" }}
          PreTag="div"
          showLineNumbers
          wrapLongLines={true}
          wrapLines={true}
        >
          {content.content}
        </SyntaxHighlighter>
      </div>
    </ScrollArea>
  );
}
