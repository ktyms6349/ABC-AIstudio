import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { booksData, Book } from "./src/data/books.ts";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// 1. GET /api/books - Paginated, filtered, sorted books list
app.get("/api/books", (req, res) => {
  try {
    const { search = "", category, sortBy = "rank", order = "asc" } = req.query;

    let filtered = [...booksData];

    // Search query matching (title, author, publisher)
    if (search) {
      const q = String(search).toLowerCase();
      filtered = filtered.filter(
        b =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.publisher.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (category && category !== "all") {
      filtered = filtered.filter(b => b.category === category);
    }

    // Sorting
    filtered.sort((a, b) => {
      let valA: any = a[sortBy as keyof Book] ?? "";
      let valB: any = b[sortBy as keyof Book] ?? "";

      if (typeof valA === "string") {
        return order === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
      } else {
        return order === "asc" ? valA - valB : valB - valA;
      }
    });

    res.json({
      success: true,
      total: filtered.length,
      books: filtered
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 2. GET /api/stats - Dashboard analytics
app.get("/api/stats", (req, res) => {
  try {
    // 1. Total count
    const totalCount = booksData.length;

    // 2. Category distribution
    const categoryDistribution = booksData.reduce((acc, book) => {
      acc[book.category] = (acc[book.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // 3. Average Price
    const avgPrice = Math.round(booksData.reduce((sum, b) => sum + b.price, 0) / totalCount);

    // 4. Top publishers
    const publisherCounts = booksData.reduce((acc, b) => {
      acc[b.publisher] = (acc[b.publisher] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    const topPublishers = Object.entries(publisherCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // 5. Categorized average price
    const categoryPriceMap = booksData.reduce((acc, b) => {
      if (!acc[b.category]) {
        acc[b.category] = { sum: 0, count: 0 };
      }
      acc[b.category].sum += b.price;
      acc[b.category].count += 1;
      return acc;
    }, {} as Record<string, { sum: number; count: number }>);

    const categoryAvgPrices = Object.entries(categoryPriceMap).map(([cat, info]) => ({
      category: cat,
      avgPrice: Math.round(info.sum / info.count)
    }));

    res.json({
      success: true,
      stats: {
        totalCount,
        categoryDistribution: Object.entries(categoryDistribution).map(([name, value]) => ({ name, value })),
        avgPrice,
        topPublishers,
        categoryAvgPrices
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 3. POST /api/recommend - RAG Recommendation chatbot
app.post("/api/recommend", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ success: false, message: "Invalid messages body. Must be an array." });
    }

    if (!process.env.GEMINI_API_KEY || !ai) {
      return res.status(500).json({
        success: false,
        message: "Gemini API key is missing. Please add your GEMINI_API_KEY in the Settings > Secrets panel."
      });
    }

    // Get the latest query
    const latestUserMsg = [...messages].reverse().find(m => m.role === "user")?.content || "";

    // simple RAG keyword extraction and retrieval
    const searchKeywords = latestUserMsg
      .replace(/[^\w\sㄱ-힣]/g, " ")
      .split(/\s+/)
      .filter(k => k.length > 1);

    let matchedBooks: Book[] = [];

    // Filter books based on relevance
    if (searchKeywords.length > 0) {
      matchedBooks = booksData.filter(b => {
        const text = `${b.title} ${b.author} ${b.publisher} ${b.category}`.toLowerCase();
        return searchKeywords.some(keyword => text.includes(keyword.toLowerCase()));
      });
    }

    // If no books match keyword, grab some interesting high-rank ones
    if (matchedBooks.length === 0) {
      matchedBooks = booksData.slice(0, 10);
    } else {
      // Limit to top 10 relevant matches
      matchedBooks = matchedBooks.slice(0, 10);
    }

    // Format books context for Gemini
    const booksContextStr = matchedBooks
      .map(
        b =>
          `- [순위 ${b.rank}] "${b.title}" | 저자: ${b.author} | 출판사: ${b.publisher} | 가격: ${b.price.toLocaleString()}원 | 카테고리: ${b.category} | 링크: ${b.link}`
      )
      .join("\n");

    const systemInstruction = `당신은 사용자의 질문에 맞춰 도서를 추천하고 설명해 주는 친절하고 전문적인 도서 추천 AI 챗봇입니다.
제공된 도서 데이터베이스를 기반으로 답변하는 RAG(검색 증강 생성) 시스템입니다.

다음은 데이터베이스에서 사용자의 검색 의도 또는 카테고리에 맞게 검색된 가장 관련성 높은 도서 리스트입니다:
${booksContextStr}

답변 가이드라인:
1. 검색된 도서 리스트 중에서 사용자의 요구사항(관심 분야, 수준 등)에 어울리는 책들을 1~3권 매칭하여 정성껏 추천해 주세요.
2. 추천 시 각 도서의 [순위], "도서명", 저자, 가격, 링크 정보를 정확하게 포함하여 설명해 주세요.
3. 링크 정보는 도서링크(예: https://www.yes24.com/...)를 활용해 하이퍼링크 형태로 제공하거나 텍스트로 또렷하게 표시해 주세요. markdown 형식으로 '[YES24 링크](' + 링크 + ')'를 사용하세요.
4. 사용자의 질문에 맞춰 친절한 어조로, 전문 지식이 부족하더라도 이해하기 쉽도록 설명해 주세요. 한국어로 답변해 주세요.
5. 리스트에 있는 실제 도서 데이터만을 근거로 하되, 도서 상세 내용을 친절하게 추론하여 흥미롭게 묘사해 주셔도 좋습니다. 가상의 도서를 만들어내지 마세요.`;

    // Map conversation messages to Gemini chat contents format
    // Google GenAI SDK chat uses contents property containing list of parts
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    // To prevent sending a complex history to genai sdk and ensuring it matches the simple chat structure,
    // we can feed messages sequentially or send the final query directly to chat
    // Since we want standard multi-turn, let's play the conversation history.
    let responseText = "";
    
    // Send standard chat message. If it's multi-turn, let's feed earlier turns to the chat first
    const previousTurns = messages.slice(0, -1);
    const finalTurn = messages[messages.length - 1];

    // Build history for the chat model
    const history = previousTurns.map(m => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }]
    }));

    const session = ai.chats.create({
      model: "gemini-3.5-flash",
      history: history,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const response = await session.sendMessage({ message: finalTurn.content });
    responseText = response.text || "추천 정보를 불러오는 데 실패했습니다.";

    res.json({
      success: true,
      answer: responseText,
      groundingBooks: matchedBooks
    });
  } catch (error: any) {
    console.error("Gemini error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Vite & Static file handling
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
