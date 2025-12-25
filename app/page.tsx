"use client";
const markdown = require("markdown").markdown;
import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");

  return (
    <div className="h-screen bg-linear-150 from-blue-500 to-purple-600 min-h-screen">
      <h1 className="text-3xl font-bold text-center p-5 text-green-400 underline underline-offset-4">Markdown Previewer</h1>
      <main className="container h-3/4 flex justify-center items-center">
        <div className="w-3/4 h-3/4 flex justify-center items-center gap-5">
          <div className="w-full h-full">
            <h3 className="font-bold text-center text-2xl p-4">Markdown</h3>  
            <textarea name="editor" id="editor" className="bg-slate-400 w-2xl h-full p-2 resize-none" onChange={e => setText(e.target.value)}></textarea>
          </div>
          <div className="w-full h-full">
            <h3 className="font-bold text-center text-2xl p-4">Preview</h3>
            <textarea name="preview" id="preview" className="bg-slate-400 w-2xl h-full p-2 resize-none" value={markdown.toHTML(text)} disabled></textarea>
          </div>
        </div>
      </main>
    </div>
  );
}
