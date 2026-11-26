
"use client";

import { useState } from "react";

export default function Summarizer() {
  const [paragraph, setParagraph] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateSummary = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!paragraph.trim()) {
      setError("Please enter a paragraph");
      return;
    }

    setLoading(true);
    setError("");
    setSummary("");

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL;

      if (!API_URL) {
        throw new Error("API URL is not configured");
      }

      const response = await fetch(
        `${API_URL}/summarize`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ text: paragraph }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setSummary(data.summary);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to generate summary"
      );
    } finally {
      setLoading(false);
    }
  };

  const clearText = () => {
    setParagraph("");
    setSummary("");
    setError("");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-lg">

        <h1 className="mb-3 text-center text-3xl font-bold text-green-600">
          AI Text Summarizer
        </h1>

        <p className="mb-6 text-center text-gray-500">
          Convert long paragraphs into short, meaningful summaries.
        </p>

        <form onSubmit={generateSummary}>

          <label className="mb-2 block font-semibold text-gray-700">
            Enter your paragraph
          </label>

          <textarea
            placeholder="Paste or type your paragraph here..."
            value={paragraph}
            onChange={(e) => setParagraph(e.target.value)}
            rows={9}
            className="mb-3 w-full rounded-lg border border-gray-300 px-4 py-3 text-black outline-none focus:border-green-500"
          />

          <p className="mb-4 text-right text-sm text-gray-500">
            {paragraph.trim()
              ? paragraph.trim().split(/\s+/).length
              : 0} words
          </p>

          <div className="flex gap-3">

            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-lg bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? "Summarizing..." : "Summarize Text"}
            </button>

            <button
              type="button"
              onClick={clearText}
              className="rounded-lg bg-gray-200 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-300"
            >
              Clear
            </button>

          </div>

        </form>

        {error && (
          <p className="mt-4 text-center text-red-500">
            {error}
          </p>
        )}

        {loading && (
          <p className="mt-5 text-center text-green-600">
            AI is generating your summary...
          </p>
        )}

        {summary && (
          <div className="mt-6 rounded-lg bg-green-50 p-5">

            <h2 className="mb-3 font-semibold text-green-700">
              Your AI Summary 📝
            </h2>

            <p className="whitespace-pre-wrap leading-7 text-gray-700">
              {summary}
            </p>

            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(summary)}
              className="mt-4 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
            >
              Copy Summary
            </button>

          </div>
        )}

      </div>
    </main>
  );
}
