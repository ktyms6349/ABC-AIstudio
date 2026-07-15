import React, { useState, useEffect } from "react";
import DashboardStats from "./components/DashboardStats.tsx";
import BookList from "./components/BookList.tsx";
import RecommendationChat from "./components/RecommendationChat.tsx";
import { Book } from "./data/books.ts";
import { LayoutDashboard, BookOpen, Library, Sparkles, RefreshCw } from "lucide-react";

interface StatsData {
  totalCount: number;
  categoryDistribution: { name: string; value: number }[];
  avgPrice: number;
  topPublishers: { name: string; count: number }[];
  categoryAvgPrices: { category: string; avgPrice: number }[];
}

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loadingBooks, setLoadingBooks] = useState(true);
  const [loadingStats, setLoadingStats] = useState(true);
  const [activeTab, setActiveTab] = useState<"dashboard" | "explore">("dashboard");
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    setRefreshing(true);
    setLoadingBooks(true);
    setLoadingStats(true);
    try {
      // Fetch books
      const booksRes = await fetch("/api/books");
      const booksDataJson = await booksRes.json();
      if (booksDataJson.success) {
        setBooks(booksDataJson.books);
      }

      // Fetch stats
      const statsRes = await fetch("/api/stats");
      const statsDataJson = await statsRes.json();
      if (statsDataJson.success) {
        setStats(statsDataJson.stats);
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoadingBooks(false);
      setLoadingStats(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Visual Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-sm">
              <Library size={22} />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                도서 정보 종합 대시보드 <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full font-bold">RAG 추천</span>
              </h1>
              <p className="text-xs text-slate-500">베스트셀러 기술도서 분석 및 AI 맞춤 추천 서비스</p>
            </div>
          </div>

          {/* Database Status Indicator */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">데이터 소스</span>
              <span className="text-xs text-slate-600 font-semibold">Yes24 IT 신간 베스트셀러 100선</span>
            </div>
            <button
              id="refresh-data-btn"
              onClick={fetchData}
              disabled={refreshing}
              className="p-2 bg-slate-50 hover:bg-slate-100 disabled:opacity-50 text-slate-600 rounded-xl border border-slate-200 transition-colors flex items-center justify-center"
              title="데이터 동기화"
            >
              <RefreshCw size={16} className={refreshing ? "animate-spin text-indigo-600" : ""} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column (2/3 width) - Stats & Explore Catalog */}
          <div className="lg:col-span-2 space-y-6">
            {/* Navigation Tabs bar */}
            <div className="flex items-center justify-between border-b border-slate-200">
              <div className="flex gap-4">
                <button
                  id="tab-dashboard-btn"
                  onClick={() => setActiveTab("dashboard")}
                  className={`pb-3 text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 ${
                    activeTab === "dashboard"
                      ? "border-indigo-600 text-indigo-600 font-extrabold"
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <LayoutDashboard size={16} />
                  종합 분석 대시보드
                </button>
                <button
                  id="tab-explore-btn"
                  onClick={() => setActiveTab("explore")}
                  className={`pb-3 text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 ${
                    activeTab === "explore"
                      ? "border-indigo-600 text-indigo-600 font-extrabold"
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <BookOpen size={16} />
                  도서 카탈로그 탐색
                </button>
              </div>
              <span className="text-[11px] text-slate-400 font-medium pb-3 hidden sm:inline-block">
                수정일: 2026년 7월 최신 기준
              </span>
            </div>

            {/* Tab Content render */}
            {activeTab === "dashboard" ? (
              <DashboardStats stats={stats} loading={loadingStats} />
            ) : (
              <BookList books={books} />
            )}
          </div>

          {/* Right Column (1/3 width) - AI RAG Recommendation Assistant */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Informative Tip */}
              <div className="bg-indigo-50/50 border border-indigo-100 p-4 rounded-2xl flex gap-3 text-indigo-950 shadow-2xs">
                <div className="p-1.5 bg-white text-indigo-600 rounded-lg h-fit border border-indigo-100 shadow-3xs">
                  <Sparkles size={16} className="animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-xs">어떻게 검색하나요?</h4>
                  <p className="text-[11px] text-indigo-800 leading-relaxed font-medium">
                    오른쪽 챗봇에게 원하는 기술 스택이나 용도를 한국어로 말하면, 100권의 도서 정보 중 연관 서적을 실시간으로 가져와 정확히 요약·추천합니다.
                  </p>
                </div>
              </div>

              {/* RAG Chatbot */}
              <RecommendationChat />
            </div>
          </div>

        </div>
      </main>

      {/* Humble Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-center text-xs text-slate-400 font-medium">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 도서 정보 종합 대시보드 & AI 추천 RAG 시스템. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
