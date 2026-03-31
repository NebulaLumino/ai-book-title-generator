"use client";
import { useState } from "react";
export default function Home() {
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ genre: "", tone: "", targetAudience: "", wordCount: "", themeKeywords: "" });
  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); setLoading(true); setOutput(""); try { const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) }); const data = await res.json(); setOutput(data.result || "No output."); } catch { setOutput("Error."); } finally { setLoading(false); } };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setForm({ ...form, [e.target.name]: e.target.value }); };
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-center" style={{ color: "hsl(210deg, 70%, 65%)" }}>✍️ Book Title Generator</h1>
        <p className="text-gray-400 text-center mb-8">Generate compelling, marketable book titles for your story</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Book Genre</label>
            <select name="genre" value={form.genre} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400">
              <option value="">Select genre</option>
              {["Fantasy","Science Fiction","Romance","Thriller","Mystery","Horror","Literary Fiction","Young Adult","Historical Fiction","Dystopian","Cozy Mystery","Romantic Comedy"].map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Tone</label>
            <select name="tone" value={form.tone} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400">
              <option value="">Select tone</option>
              <option value="Dark & Serious">Dark & Serious</option>
              <option value="Light & Humorous">Light & Humorous</option>
              <option value="Romantic">Romantic</option>
              <option value="Epic & Grand">Epic & Grand</option>
              <option value="Intimate & Personal">Intimate & Personal</option>
              <option value="Mysterious">Mysterious</option>
              <option value="Action-Packed">Action-Packed</option>
              <option value="Whimsical">Whimsical</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Target Audience</label>
            <input type="text" name="targetAudience" value={form.targetAudience} onChange={handleChange} required placeholder="e.g., Adult women, Young adult boys, General fiction readers"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400 placeholder-gray-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Approximate Word Count</label>
            <select name="wordCount" value={form.wordCount} onChange={handleChange} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400">
              <option value="">Select word count</option>
              <option value="Flash Fiction / Short (<15,000)">Flash Fiction / Short (&lt;15,000)</option>
              <option value="Novella (15,000-40,000)">Novella (15,000-40,000)</option>
              <option value="Standard Novel (50,000-80,000)">Standard Novel (50,000-80,000)</option>
              <option value="Long Novel (80,000-110,000)">Long Novel (80,000-110,000)</option>
              <option value="Epic (110,000+)">Epic (110,000+)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">Theme / Keywords</label>
            <textarea name="themeKeywords" value={form.themeKeywords} onChange={handleChange} rows={2} placeholder="Core themes, motifs, important words in your story..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400 placeholder-gray-500" />
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(210deg, 70%, 55%)" }}>
            {loading ? "Crafting Titles..." : "Generate Book Titles"}
          </button>
        </form>
        {output && <div className="mt-8 bg-gray-800/80 border border-gray-700 rounded-xl p-6"><h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(210deg, 70%, 65%)" }}>Generated Titles</h2><pre className="whitespace-pre-wrap text-gray-300 text-sm leading-relaxed font-mono">{output}</pre></div>}
      </div>
    </main>
  );
}
