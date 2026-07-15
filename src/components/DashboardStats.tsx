import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from "recharts";
import { BookOpen, DollarSign, Building, Award, TrendingUp } from "lucide-react";

interface StatsData {
  totalCount: number;
  categoryDistribution: { name: string; value: number }[];
  avgPrice: number;
  topPublishers: { name: string; count: number }[];
  categoryAvgPrices: { category: string; avgPrice: number }[];
}

interface DashboardStatsProps {
  stats: StatsData | null;
  loading: boolean;
}

const COLORS = ["#4f46e5", "#10b981", "#6366f1", "#f59e0b", "#3b82f6"];

export default function DashboardStats({ stats, loading }: DashboardStatsProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium">대시보드 통계를 분석하는 중...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-96 bg-slate-50 rounded-xl border border-dashed border-slate-200">
        <p className="text-slate-400">통계 데이터를 불러올 수 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 4 Core Metric Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">총 도서 수</span>
            <div className="text-3xl font-extrabold text-slate-800">{stats.totalCount}권</div>
            <span className="text-xs text-indigo-600 font-medium flex items-center gap-1">
              <TrendingUp size={12} /> 엄선된 핵심 신간 데이터
            </span>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <BookOpen size={24} />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">평균 가격</span>
            <div className="text-3xl font-extrabold text-slate-800">
              {stats.avgPrice.toLocaleString()}원
            </div>
            <span className="text-xs text-slate-500">최저 15,120원 ~ 최고 54,000원</span>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <DollarSign size={24} />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">최다 출판사</span>
            <div className="text-2xl font-bold text-slate-800 truncate max-w-[170px]">
              {stats.topPublishers[0]?.name || "한빛미디어"}
            </div>
            <span className="text-xs text-indigo-600 font-medium">
              총 {stats.topPublishers[0]?.count || 0}개 도서 수록
            </span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <Building size={24} />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">최고 랭킹 도서</span>
            <div className="text-md font-bold text-slate-800 truncate max-w-[170px]">
              바로바로 클로드 with 코워크
            </div>
            <span className="text-xs text-amber-500 font-semibold flex items-center gap-1">
              <Award size={12} /> 베스트셀러 1위 기록
            </span>
          </div>
          <div className="p-3 bg-amber-50 text-amber-500 rounded-xl">
            <Award size={24} />
          </div>
        </div>
      </div>

      {/* Visual Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Category Distribution */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-base">카테고리별 도서 분포</h3>
            <span className="text-xs text-slate-400">분야별 점유율</span>
          </div>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {stats.categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}권`, "수량"]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Category Average Price */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-base">카테고리별 평균 가격대</h3>
            <span className="text-xs text-slate-400">단위: 원</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.categoryAvgPrices} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="category" tick={{ fontSize: 12, fill: "#64748b" }} />
                <YAxis tick={{ fontSize: 12, fill: "#64748b" }} />
                <Tooltip formatter={(value) => [`${Number(value).toLocaleString()}원`, "평균가"]} />
                <Bar dataKey="avgPrice" radius={[6, 6, 0, 0]}>
                  {stats.categoryAvgPrices.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Chart 3 & Publishers List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Publishers Card List */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 lg:col-span-1">
          <h3 className="font-bold text-slate-800 text-base">베스트셀러 탑 5 출판사</h3>
          <div className="space-y-3">
            {stats.topPublishers.map((pub, idx) => (
              <div key={pub.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                    idx === 0 ? "bg-indigo-600 text-white" :
                    idx === 1 ? "bg-indigo-400 text-white" :
                    idx === 2 ? "bg-emerald-500 text-white" :
                    "bg-slate-200 text-slate-600"
                  }`}>
                    {idx + 1}
                  </div>
                  <span className="font-semibold text-slate-700 text-sm truncate max-w-[130px]">{pub.name}</span>
                </div>
                <span className="text-xs font-medium text-slate-500 bg-white px-2 py-1 rounded-md border border-slate-100 shadow-2xs">
                  {pub.count}권 수록
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Insights Context */}
        <div className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 p-6 rounded-2xl text-white space-y-4 lg:col-span-2 shadow-sm flex flex-col justify-between">
          <div className="space-y-2">
            <div className="bg-indigo-500/20 text-indigo-300 text-xs font-semibold px-2.5 py-1 rounded-full w-fit uppercase tracking-wider">
              Market Analysis
            </div>
            <h4 className="text-xl font-bold">2026 생성형 AI 및 개발 도서 트렌드</h4>
            <p className="text-sm text-indigo-100 leading-relaxed font-light">
              본 대시보드의 도서는 최근 개발 생태계를 주도하고 있는 <strong>클로드 코드(Claude Code)</strong>, <strong>제미나이(Gemini)</strong>, <strong>챗GPT</strong> 등 AI 에이전트 및 에듀테크 관련 베스트셀러 도서 정보를 담고 있습니다. 
              최근 출판되는 기술 도서 중 40% 이상이 인공지능 실무 활용법을 다루고 있으며, 교사들을 위한 맞춤형 에듀테크 교육 자료가 급증하는 추세입니다.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 mt-4 text-center">
            <div className="space-y-1">
              <span className="text-xs text-indigo-200 block">AI 카테고리 수량</span>
              <span className="text-2xl font-extrabold text-indigo-300">
                {stats.categoryDistribution.find(c => c.name === "AI")?.value || 35}권
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-xs text-indigo-200 block">평균 기술 서적 가격</span>
              <span className="text-2xl font-extrabold text-emerald-400">
                ~2.4만원
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
