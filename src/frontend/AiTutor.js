import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client";

const subjects = ["General", "Mathematics", "Science", "Physics", "Chemistry", "Biology", "English", "History", "Geography", "Economics", "Accountancy", "Business Studies", "Computer Science", "Reasoning", "General Awareness"];
const suggestions = [
  { icon: "📐", label: "Solve a maths problem", prompt: "Please explain this maths problem step by step: " },
  { icon: "🧪", label: "Explain a science concept", prompt: "Explain this science concept in simple language with an example: " },
  { icon: "📝", label: "Prepare for an exam", prompt: "Help me understand this exam topic and give me important concepts to revise: " },
  { icon: "💻", label: "Understand a coding doubt", prompt: "Explain this programming concept with a simple example: " },
];

function AiTutor() {
  const [subject, setSubject] = useState("General");
  const [exam, setExam] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  const history = useMemo(
    () => messages.slice(-12).map(({ role, content }) => ({ role, content })),
    [messages]
  );

  const sendQuestion = async (value = question) => {
    const text = value.trim();
    if (!text || asking) return;

    setQuestion("");
    setError("");
    setAsking(true);
    const conversationHistory = messages.slice(-10).map(({ role, content }) => ({ role, content }));
    setMessages((current) => [...current, { role: "user", content: text }]);

    try {
      const data = await apiRequest("/ai/chat", {
        method: "POST",
        auth: true,
        body: {
          question: text,
          subject,
          exam,
          level,
          history: conversationHistory,
        },
      });
      setMessages((current) => [...current, { role: "assistant", content: data.answer || "I couldn't generate an answer. Please try again." }]);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }), 50);
    } catch (err) {
      setError(err.message || "Unable to connect to VidyaOne AI.");
      setMessages((current) => current.filter((message, index) => !(index === current.length - 1 && message.role === "user" && message.content === text)));
      setQuestion(text);
    } finally {
      setAsking(false);
    }
  };

  const resetChat = () => {
    setMessages([]);
    setQuestion("");
    setError("");
  };

  return (
    <main className="min-h-screen bg-[#f7f9ff]">
      <section className="border-b border-indigo-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <Link to="/dashboard" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">← Back to dashboard</Link>
          <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700"><span className="h-2 w-2 rounded-full bg-emerald-500" /> YOUR PERSONAL STUDY COMPANION</div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Ask anything. <span className="text-indigo-600">Learn better.</span></h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">Classroom concepts, exam preparation, homework or a topic you want explained — ask VidyaOne AI in your own words.</p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl shadow-sm">🎓</div>
              <div><p className="text-sm font-extrabold text-slate-900">VidyaOne AI Tutor</p><p className="text-xs text-slate-500">Personal learning assistant</p></div>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <label className="text-xs font-bold text-slate-600">Subject
              <select value={subject} onChange={(event) => setSubject(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-800 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100">
                {subjects.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="text-xs font-bold text-slate-600">Class / target exam (optional)
              <input value={exam} onChange={(event) => setExam(event.target.value)} placeholder="e.g. B.Com, SSC CGL, Class 10" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-800 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100" />
            </label>
            <label className="text-xs font-bold text-slate-600">Explanation level
              <select value={level} onChange={(event) => setLevel(event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-800 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100">
                <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-7 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8">
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-xl">✨</div><div><h2 className="text-sm font-extrabold text-slate-900">Study conversation</h2><p className="text-xs text-slate-500">Ask follow-up questions naturally</p></div></div>
            <button type="button" onClick={resetChat} className="rounded-lg px-3 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-800">New chat ↻</button>
          </div>

          <div className="min-h-[430px] space-y-5 bg-slate-50/60 p-4 sm:p-6">
            {messages.length === 0 ? (
              <div className="mx-auto flex min-h-[390px] max-w-xl flex-col items-center justify-center text-center">
                <img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=520&q=85" alt="Students studying together at a desk" className="h-36 w-56 rounded-2xl object-cover shadow-sm" />
                <h3 className="mt-5 text-xl font-extrabold text-slate-900">What would you like to understand today?</h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">There are no silly questions. Ask in Hindi, English or Hinglish — whichever feels comfortable.</p>
                <div className="mt-5 grid w-full gap-2 sm:grid-cols-2">
                  {suggestions.map((item) => <button key={item.label} type="button" onClick={() => setQuestion(item.prompt)} className="rounded-xl border border-slate-200 bg-white p-3 text-left text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50"><span className="mr-2 text-lg">{item.icon}</span>{item.label}<span className="float-right text-indigo-500">↗</span></button>)}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div key={index} className={message.role === "user" ? "flex justify-end" : "flex justify-start"}>
                    <div className={message.role === "user" ? "max-w-[90%] rounded-2xl rounded-br-md bg-indigo-600 px-4 py-3 text-sm leading-7 text-white shadow-sm sm:max-w-[82%]" : "max-w-[95%] rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-4 text-sm leading-7 text-slate-700 shadow-sm sm:max-w-[88%]"}>
                      {message.role === "assistant" && <p className="mb-2 text-xs font-extrabold text-indigo-600">VIDYAONE AI</p>}
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </div>
                ))}
                {asking && <div className="flex justify-start"><div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500"><span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-indigo-500" />Thinking through your question…</div></div>}
                <div ref={bottomRef} />
              </div>
            )}
          </div>

          {error && <div role="alert" className="border-t border-rose-100 bg-rose-50 px-5 py-3 text-sm text-rose-700">{error}</div>}
          <form onSubmit={(event) => { event.preventDefault(); sendQuestion(); }} className="border-t border-slate-100 bg-white p-4 sm:p-5">
            <label htmlFor="tutor-question" className="sr-only">Your question</label>
            <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100">
              <textarea id="tutor-question" value={question} onChange={(event) => setQuestion(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendQuestion(); } }} rows={2} maxLength={4000} placeholder="Type your doubt here… (Enter to send)" className="max-h-36 min-h-[52px] flex-1 resize-y bg-transparent px-2 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400" />
              <button type="submit" disabled={!question.trim() || asking} className="mb-1 inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">{asking ? "..." : "Ask AI"} <span aria-hidden="true">➤</span></button>
            </div>
            <p className="mt-2 text-[11px] text-slate-400">AI can make mistakes. Verify important exam information with official notifications and your teacher.</p>
          </form>
        </section>

        <aside className="space-y-4">
          <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-sm">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=700&q=85" alt="Students learning together on campus" className="h-36 w-full object-cover" />
            <div className="p-5"><p className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">Your study partner</p><h3 className="mt-2 text-lg font-extrabold text-slate-900">Curiosity is your superpower.</h3><p className="mt-2 text-sm leading-6 text-slate-500">Ask questions, explore ideas and build understanding one concept at a time.</p></div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-extrabold text-slate-900">Tips for better answers</h3>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600"><li>• Include the topic or chapter name.</li><li>• Share the exact question if you have one.</li><li>• Ask “explain with an example” when needed.</li><li>• Use follow-up questions if a step is unclear.</li></ul>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5"><p className="text-sm font-bold text-emerald-900">Learn at your own pace</p><p className="mt-1 text-xs leading-5 text-emerald-800">No pressure. Keep asking until the concept makes sense.</p></div>
        </aside>
      </div>
    </main>
  );
}

export default AiTutor;
