"use client";

import React from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { PreferredLanguage } from "@/lib/supabase/types";

interface CodeBlockProps {
  code: string;
  language: PreferredLanguage;
  showLineNumbers?: boolean;
}

const languageMap: Record<PreferredLanguage, string> = {
  python: "python",
  typescript: "typescript",
  java: "java",
  cpp: "cpp",
};

export function CodeBlock({ 
  code, 
  language, 
  showLineNumbers = true 
}: CodeBlockProps) {
  return (
    <div className="relative rounded-xl overflow-hidden">
      {/* Language tag */}
      <div className="absolute top-2 right-2 z-10">
        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground bg-black/50 px-2 py-0.5 rounded">
          {language}
        </span>
      </div>
      
      <SyntaxHighlighter
        language={languageMap[language]}
        style={vscDarkPlus}
        showLineNumbers={showLineNumbers}
        customStyle={{
          margin: 0,
          borderRadius: "0.75rem",
          padding: "1rem",
          paddingTop: "2rem",
          fontSize: "0.75rem",
          lineHeight: "1.5",
          backgroundColor: "rgba(0, 0, 0, 0.4)",
        }}
        lineNumberStyle={{
          minWidth: "2em",
          paddingRight: "1em",
          color: "rgba(255, 255, 255, 0.3)",
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

