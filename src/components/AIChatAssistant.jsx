import { useEffect, useMemo, useRef, useState } from 'react';
import { Send, Trash2, Bot } from 'lucide-react';
import { askGroq } from '../../services/groq.js';
import { generateAIContext, answerDashboardQuestion } from '../utils/dataHelpers.js';

const initialMessages = [
  {
    id: 'assistant-0',
    role: 'assistant',
    text: 'Hello! I can help you analyze property tax collections, approvals, and city trends. Ask any question about the current dashboard data.',
  },
];

function LoadingDots() {
  return (
    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-300">
      Typing
      <span className="inline-flex h-3 w-3 animate-pulse rounded-full bg-slate-500 dark:bg-slate-300" />
      <span className="inline-flex h-3 w-3 animate-pulse rounded-full bg-slate-500 delay-150 dark:bg-slate-300" />
      <span className="inline-flex h-3 w-3 animate-pulse rounded-full bg-slate-500 delay-300 dark:bg-slate-300" />
    </span>
  );
}

function AIChatAssistant({ data }) {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const scrollRef = useRef(null);

  const contextText = useMemo(() => generateAIContext(data), [data]);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  const handleSend = async () => {
    const question = draft.trim();
    if (!question) {
      setError('Please type a question before sending.');
      return;
    }

    setError('');
    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: question,
    };
    setMessages((current) => [...current, userMessage]);
    setDraft('');
    setLoading(true);

    try {
      const directAnswer = answerDashboardQuestion(question, data);
      const answer = directAnswer ?? (await askGroq(question, contextText));
      const assistantMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: answer,
      };
      setMessages((current) => [...current, assistantMessage]);
    } catch (err) {
      setError(err.message || 'Unable to fetch the AI response.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  const handleClear = () => {
    setMessages(initialMessages);
    setError('');
    setDraft('');
  };

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-5 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">AI Assistant</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">Ask the dashboard</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
            Send a question about current property tax data and get concise insights from the GROQ model.
          </p>
        </div>
        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-300/80 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          <Trash2 className="h-4 w-4" />
          Clear chat
        </button>
      </div>

      <div ref={scrollRef} className="mt-6 max-h-[380px] space-y-4 overflow-y-auto rounded-3xl border border-slate-200/60 bg-slate-50/80 p-4 shadow-inner dark:border-slate-800/60 dark:bg-slate-950/70">
        {messages.map((message) => {
          const isUser = message.role === 'user';
          return (
            <div
              key={message.id}
              className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[90%] rounded-3xl border p-4 shadow-sm ${isUser ? 'border-slate-200 bg-slate-100 text-slate-900 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100' : 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950/90 dark:text-slate-100'}`}>
                <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">
                  {!isUser ? <Bot className="h-4 w-4 text-slate-500 dark:text-slate-400" /> : null}
                  <span>{isUser ? 'You' : 'AI Assistant'}</span>
                </div>
                <p className="whitespace-pre-wrap text-sm leading-6">{message.text}</p>
              </div>
            </div>
          );
        })}
        {loading ? (
          <div className="flex justify-start">
            <div className="max-w-[80%] rounded-3xl border border-slate-300 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-950/90">
              <LoadingDots />
            </div>
          </div>
        ) : null}
      </div>

      {error ? (
        <div className="mt-4 rounded-3xl border border-rose-300/80 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 dark:border-rose-600/80 dark:bg-rose-950/60 dark:text-rose-200">
          {error}
        </div>
      ) : null}

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about collections, approvals, or city trends..."
          rows={3}
          className="w-full resize-none rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-slate-500 dark:focus:ring-slate-800"
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
        >
          <Send className="h-4 w-4" />
          Send
        </button>
      </div>
    </div>
  );
}

export default AIChatAssistant;
