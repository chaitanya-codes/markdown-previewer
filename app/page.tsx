"use client";
const markdown = require("markdown").markdown;
import DOMPurify from "dompurify";
import { useMemo, useState } from "react";

export default function Home() {
  const [text, setText] = useState("");

  const safeHTML = useMemo(() => {
    if (typeof window == "undefined") return "";
    return DOMPurify.sanitize(markdown.toHTML(text), {
      USE_PROFILES: { html: true },
    });
  }, [text]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-center p-5 text-green-400 underline underline-offset-4">Markdown Previewer</h1>
      <main className="container flex flex-col gap-20 items-center h-[180vh] min-h-screen pb-12">
        <div className="flex gap-6 h-1/2">
          <div className="w-1/2 h-full">
            <h3 className="font-bold text-center text-2xl p-4">Markdown</h3>
            <textarea name="editor" id="editor" className="bg-slate-400 w-2xl h-full p-2 resize-none rounded-lg" onChange={e => setText(e.target.value)}></textarea>
          </div>
          <div className="w-1/2 h-full">
            <h3 className="font-bold text-center text-2xl p-4">Preview</h3>
            <div id="preview" className="bg-slate-400 w-2xl h-full p-2 resize-none prose max-w-none rounded-lg" dangerouslySetInnerHTML={{ __html: safeHTML }}></div>
          </div>
        </div>
        <div className="w-full h-1/2 flex flex-col items-center">
          <h3 className="font-bold text-center text-2xl p-4">Code</h3>
          <textarea name="code" id="code" className="bg-slate-400 w-3/4 h-[80vh] p-2 resize-none rounded-lg" value={markdown.toHTML(text)} disabled></textarea>
        </div>
      </main>
    </div>
  );
}