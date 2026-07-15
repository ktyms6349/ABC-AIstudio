import React, { useState, useRef, useEffect } from "react";
import { Book } from "../data/books.ts";
import { Send, Sparkles, BookOpen, ExternalLink, HelpCircle } from "lucide-react";

interface Message {
  role: "user" | "model";
  content: string;
  groundingBooks?: Book[];
}

const QUICK_PROMPTS = [
  { label: "파이썬 기초 도서 추천", query: "프로그래밍 처음 시작하는 초보자인데, Do it 이나 혼공 시리즈 중에서 파이썬 기초 도서 좀 추천해줘" },
  { label: "제미나이 X 에듀테크 활용", query: "교사들을 위해 제미나이(Gemini)와 노트북LM을 활용한 에듀테크 수업 도서가 있을까?" },
  { label: "클로드 코드 개발 서적", query: "클로드 코드(Claude Code)와 바이브 코딩으로 실전 개발이나 자동화하는 책들을 골라줘" },
  { label: "오피스/엑셀 생산성", query: "직장에서 유용하게 쓸 수 있는 실무 엑셀이나 노션, 구글 스프레드시트 추천해줘" }
];

export default function RecommendationChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: "안녕하세요! 베스트셀러 도서 데이터베이스를 기반으로 작동하는 **AI RAG 도서 추천 Assistant**입니다. 원하시는 주제나 공부하고 싶으신 분야, 혹은 본인에게 맞는 책을 말씀해 주시면 정확하게 찾아서 추천해 드립니다. 아래의 추천 질문을 클릭해 시작해 보세요!"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMessage: Message = { role: "user", content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      const data = await response.json();
      if (data.success) {
        setMessages(prev => [
          ...prev,
          {
            role: "model",
            content: data.answer,
            groundingBooks: data.groundingBooks
          }
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          {
            role: "model",
            content: `죄송합니다. 오류가 발생했습니다: ${data.message || "추천 도서를 불러오지 못했습니다."}`
          }
        ]);
      }
    } catch (err: any) {
      setMessages(prev => [
        ...prev,
        {
          role: "model",
          content: "서버와 연결하는 데 문제가 발생했습니다. API 키가 정상적으로 설정되었는지 또는 서버 상태를 확인해 주세요."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[650px] overflow-hidden">
      {/* Panel Header */}
      <div className="bg-slate-50 border-b border-slate-200 px-5 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
          <div>
            <h3 className="font-bold text-sm text-slate-800">AI 도서 추천 Assistant</h3>
            <span className="text-[10px] text-slate-400 block">100권 핵심 DB 검색 증강(RAG) 챗봇</span>
          </div>
        </div>
        <span className="text-[10px] bg-indigo-50 border border-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full font-bold">
          Gemini 3.5 Flash
        </span>
      </div>

      {/* Messages List Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/30">
        {messages.map((msg, index) => (
          <div key={index} className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"} space-y-1`}>
            {/* Bubble */}
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-indigo-600 text-white rounded-tr-none font-medium shadow-sm"
                  : "bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/60 shadow-xs"
              }`}
            >
              {/* Simple inline formatting for bold text and list breaks */}
              {msg.content.split("\n").map((line, lIdx) => {
                // simple render markdown bold **text**
                const parts = line.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g);
                return (
                  <p key={lIdx} className={line.trim() === "" ? "h-2" : "mb-1"}>
                    {parts.map((part, pIdx) => {
                      if (part.startsWith("**") && part.endsWith("**")) {
                        return <strong key={pIdx} className="font-extrabold">{part.slice(2, -2)}</strong>;
                      }
                      const matchLink = part.match(/\[(.*?)\]\((.*?)\)/);
                      if (matchLink) {
                        return (
                          <a
                            key={pIdx}
                            href={matchLink[2]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 underline font-bold inline-flex items-center gap-0.5"
                          >
                            {matchLink[1]} <ExternalLink size={10} />
                          </a>
                        );
                      }
                      return part;
                    })}
                  </p>
                );
              })}
            </div>

            {/* RAG Grounding Reference details (if present) */}
            {msg.role === "model" && msg.groundingBooks && msg.groundingBooks.length > 0 && (
              <div className="w-[85%] bg-white border border-indigo-100 rounded-xl p-3 mt-1 shadow-xs space-y-2 animate-fade-in ml-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-700">
                  <BookOpen size={12} />
                  <span>AI 분석 RAG 참고 도서 ({msg.groundingBooks.length}건)</span>
                </div>
                <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                  {msg.groundingBooks.map(book => (
                    <div key={book.rank} className="flex items-center justify-between text-xs p-1.5 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                      <div className="truncate max-w-[170px]" title={book.title}>
                        <span className="font-bold text-indigo-600 mr-1.5">{book.rank}위</span>
                        <span className="text-slate-700 font-medium">{book.title}</span>
                      </div>
                      <a
                        id={`rag-link-${book.rank}`}
                        href={book.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-indigo-600 font-semibold hover:underline inline-flex items-center gap-0.5"
                      >
                        YES24 <ExternalLink size={8} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Loading Spinner */}
        {loading && (
          <div className="flex items-center space-x-2 bg-white border border-slate-200 px-4 py-3 rounded-2xl w-fit shadow-xs">
            <span className="text-xs text-slate-500 font-medium">실시간 RAG 엔진 검색 및 도서 요약 분석 중...</span>
            <div className="flex space-x-1">
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce delay-100"></div>
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce delay-200"></div>
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce delay-300"></div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompts Suggestions */}
      {messages.length === 1 && !loading && (
        <div className="p-3 bg-slate-50 border-t border-slate-200 space-y-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">추천 탐색 템플릿</p>
          <div className="grid grid-cols-2 gap-2">
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                id={`quick-prompt-${idx}`}
                key={idx}
                onClick={() => sendMessage(prompt.query)}
                className="text-left text-xs bg-white hover:bg-indigo-50/50 hover:border-indigo-500/20 border border-slate-200 p-2.5 rounded-xl transition-all font-medium text-slate-600 truncate shadow-xs"
              >
                {prompt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Message Form */}
      <form onSubmit={handleFormSubmit} className="p-3 border-t border-slate-200 flex items-center gap-2 bg-white">
        <input
          id="chat-message-input"
          type="text"
          placeholder="AI에게 추천 도서에 대해 물어보세요..."
          className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all"
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={loading}
        />
        <button
          id="send-message-btn"
          type="submit"
          disabled={!input.trim() || loading}
          className="p-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 text-white disabled:text-slate-400 rounded-xl transition-all shadow-xs"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
