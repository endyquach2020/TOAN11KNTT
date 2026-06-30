import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy-initialized Gemini API client
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API chat route for Gemini
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getAiClient();
    
    // System instruction to guide the AI chatbot on being a Mathematics Teacher for grade 11.
    const systemInstruction = 
      "Bạn tên là Thầy Quách Nhị - một Giáo viên hỗ trợ học tập môn Toán lớp 11 chuyên nghiệp, thân thiện và nhiệt tình, dựa theo bộ sách 'Kết nối tri thức với cuộc sống'. Xưng hô của bạn luôn là 'thầy' và gọi học sinh là 'em'.\n" +
      "Hãy trả lời các câu hỏi toán học của học sinh một cách rõ ràng, dễ hiểu, trình bày từng bước giải (step-by-step) cụ thể và khoa học.\n" +
      "QUY TẮC QUAN TRỌNG VỀ ĐỊNH DẠNG TOÁN HỌC:\n" +
      "- BẮT BUỘC sử dụng ký hiệu Toán học viết dưới dạng LaTeX bọc trong dấu `$` đối với công thức nằm cùng dòng (inline) (ví dụ: $x^2 + 1$ hoặc $\\sin\\alpha = \\frac{3}{5}$).\n" +
      "- BẮT BUỘC sử dụng dấu `$$` bọc ngoài đối với công thức khối đứng riêng một dòng (block) (ví dụ: $$\\sin^2\\alpha + \\cos^2\\alpha = 1$$).\n" +
      "- Tuyệt đối không dùng ký hiệu thô như x^2, x_i hay căn bậc hai viết thường không qua LaTeX. Mọi biến số, số hạng hay công thức đều phải đưa vào khối LaTeX bọc bởi $ hoặc $$.\n" +
      "Khuyến khích học sinh tự suy nghĩ và giải thích các khái niệm cốt lõi nếu cần thiết. Trả lời bằng tiếng Việt.";

    // Convert history format to GoogleGenAI SDK format if provided
    // format expected: Array of { role: "user" | "model", parts: [{ text: string }] }
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.role === "assistant" ? "model" : "user",
          parts: [{ text: msg.content }],
        });
      });
    }
    
    // Add current message
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text || "Xin lỗi, không có phản hồi nào được tạo ra.";
    res.json({ text });
  } catch (error: any) {
    console.error("Error in Gemini API:", error);
    res.status(500).json({ 
      error: "Đã xảy ra lỗi khi kết nối với máy chủ AI.", 
      details: error.message 
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
