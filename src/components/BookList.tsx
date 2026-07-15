import React, { useState } from "react";
import { Book } from "../data/books.ts";
import { Search, ExternalLink, Grid, List, HelpCircle, ArrowUpDown } from "lucide-react";

interface BookListProps {
  books: Book[];
  onSelectBook?: (book: Book) => void;
}

const CATEGORY_MAP: Record<string, { label: string; color: string; bg: string }> = {
  AI: { label: "AI & 챗봇", color: "text-indigo-700", bg: "bg-indigo-50 border-indigo-100" },
  Programming: { label: "프로그래밍", color: "text-violet-700", bg: "bg-violet-50 border-violet-100" },
  Design: { label: "디자인 & 멀티미디어", color: "text-purple-700", bg: "bg-purple-50 border-purple-100" },
  EdTech: { label: "교육 & 에듀테크", color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-100" },
  Office: { label: "오피스 & 생산성", color: "text-amber-700", bg: "bg-amber-50 border-amber-100" }
};

export default function BookList({ books, onSelectBook }: BookListProps) {
  const [searchTerm, setSearchString] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"rank" | "price" | "title">("rank");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [isGridView, setIsGridView] = useState(true);

  // Filter books locally
  const filteredBooks = books
    .filter(book => {
      const matchSearch =
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.publisher.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchCategory = selectedCategory === "all" || book.category === selectedCategory;
      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      let comparison = 0;
      if (sortBy === "rank") {
        comparison = a.rank - b.rank;
      } else if (sortBy === "price") {
        comparison = a.price - b.price;
      } else if (sortBy === "title") {
        comparison = a.title.localeCompare(b.title);
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });

  const toggleSortOrder = () => {
    setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value as any);
  };

  return (
    <div className="space-y-6">
      {/* Search, Filter, Sort Controls Panel */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
            <Search size={18} />
          </span>
          <input
            id="book-search-input"
            type="text"
            placeholder="도서명, 저자, 출판사를 검색하세요..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all text-slate-700"
            value={searchTerm}
            onChange={e => setSearchString(e.target.value)}
          />
        </div>

        {/* Sorting and Layout Selectors */}
        <div className="flex items-center gap-3 self-end md:self-auto">
          <div className="flex items-center gap-2">
            <label htmlFor="book-sort" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">정렬 기준</label>
            <select
              id="book-sort"
              className="py-2 pl-3 pr-8 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none text-xs text-slate-600 font-medium"
              value={sortBy}
              onChange={handleSortChange}
            >
              <option value="rank">베스트셀러 순위순</option>
              <option value="price">도서 가격순</option>
              <option value="title">도서명 이름순</option>
            </select>
          </div>

          <button
            id="toggle-sort-order-btn"
            onClick={toggleSortOrder}
            className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl border border-slate-200 transition-colors"
            title="정렬 순서 변경"
          >
            <ArrowUpDown size={16} />
          </button>

          <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

          <div className="bg-slate-100 p-0.5 rounded-xl flex items-center hidden sm:flex">
            <button
              id="grid-layout-btn"
              onClick={() => setIsGridView(true)}
              className={`p-1.5 rounded-lg transition-colors ${
                isGridView ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <Grid size={16} />
            </button>
            <button
              id="list-layout-btn"
              onClick={() => setIsGridView(false)}
              className={`p-1.5 rounded-lg transition-colors ${
                !isGridView ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 items-center">
        <button
          id="category-pill-all"
          onClick={() => setSelectedCategory("all")}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all border ${
            selectedCategory === "all"
              ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
              : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
          }`}
        >
          전체 분야 ({books.length})
        </button>
        {Object.entries(CATEGORY_MAP).map(([key, details]) => {
          const count = books.filter(b => b.category === key).length;
          return (
            <button
              id={`category-pill-${key}`}
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                selectedCategory === key
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {details.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredBooks.length === 0 && (
        <div className="bg-white py-16 px-4 text-center rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
            <HelpCircle size={24} />
          </div>
          <h4 className="font-bold text-slate-700 text-base">검색된 도서가 없습니다</h4>
          <p className="text-slate-400 text-xs">검색어를 변경하거나 다른 카테고리를 선택해 보세요.</p>
        </div>
      )}

      {/* Grid or List View Render */}
      {isGridView ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filteredBooks.map(book => {
            const cat = CATEGORY_MAP[book.category];
            return (
              <div
                key={book.rank}
                className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-500/30 hover:shadow-md transition-all p-5 flex flex-col justify-between group h-[210px] relative"
              >
                {/* Ranking Ribbon */}
                <div className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-extrabold w-6 h-6 rounded-full flex items-center justify-center shadow-sm">
                  {book.rank}
                </div>

                <div className="space-y-2 mt-4">
                  {/* Category Pill */}
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border inline-block ${cat.bg} ${cat.color}`}>
                    {cat.label}
                  </span>

                  {/* Title */}
                  <h4 className="font-bold text-slate-800 text-sm line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {book.title}
                  </h4>

                  {/* Author / Publisher */}
                  <div className="text-xs text-slate-400 space-y-0.5">
                    <p className="truncate">저자: {book.author}</p>
                    <p className="truncate">출판사: {book.publisher} | {book.pubDate}</p>
                  </div>
                </div>

                {/* Buy Button and Price */}
                <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-3">
                  <span className="font-extrabold text-sm text-slate-700">
                    {book.price.toLocaleString()}원
                  </span>
                  <a
                    id={`buy-btn-grid-${book.rank}`}
                    href={book.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 px-2.5 py-1.5 rounded-xl transition-all"
                  >
                    YES24 구매 <ExternalLink size={11} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs text-slate-400 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4 text-center w-16">순위</th>
                  <th className="py-3.5 px-4">분야</th>
                  <th className="py-3.5 px-4">도서명</th>
                  <th className="py-3.5 px-4">저자</th>
                  <th className="py-3.5 px-4">출판사</th>
                  <th className="py-3.5 px-4 text-right">가격</th>
                  <th className="py-3.5 px-4 text-center">구매</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredBooks.map(book => {
                  const cat = CATEGORY_MAP[book.category];
                  return (
                    <tr key={book.rank} className="hover:bg-indigo-50/20 transition-colors">
                      <td className="py-4 px-4 text-center font-extrabold text-indigo-600">{book.rank}위</td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${cat.bg} ${cat.color}`}>
                          {cat.label}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-bold text-slate-800 max-w-[280px] truncate" title={book.title}>
                        {book.title}
                      </td>
                      <td className="py-4 px-4 text-slate-500 text-xs truncate max-w-[120px]">{book.author}</td>
                      <td className="py-4 px-4 text-slate-400 text-xs">{book.publisher}</td>
                      <td className="py-4 px-4 text-right font-extrabold text-slate-700">{book.price.toLocaleString()}원</td>
                      <td className="py-4 px-4 text-center">
                        <a
                          id={`buy-btn-list-${book.rank}`}
                          href={book.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center p-2 bg-slate-50 hover:bg-slate-100 hover:text-indigo-600 border border-slate-200 rounded-lg text-slate-500 transition-all"
                        >
                          <ExternalLink size={14} />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
