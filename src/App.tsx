import React, { useState, useRef, useEffect } from "react";
import { 
  BookOpen, 
  MessageSquare, 
  HelpCircle, 
  Calculator, 
  Award, 
  ChevronRight, 
  ChevronDown, 
  Send, 
  Trash2, 
  Loader2, 
  Sparkles, 
  Menu, 
  X, 
  CheckCircle2, 
  XCircle,
  Compass, 
  TrendingUp, 
  BarChart3,
  Lightbulb,
  CornerDownRight,
  Info,
  RotateCcw,
  Lock,
  Unlock,
  Copy
} from "lucide-react";
import { chaptersData } from "./data/chaptersData";
import { Chapter, Lesson, Exercise, ChatMessage } from "./types";

export default function App() {
  // Navigation State
  const [selectedChapterId, setSelectedChapterId] = useState<string>("chuong-1");
  const [selectedLessonId, setSelectedLessonId] = useState<string>("bai-1");
  const [activeTab, setActiveTab] = useState<"knowledge" | "practice" | "tools">("knowledge");
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // Chat State
  const [chatInput, setChatInput] = useState<string>("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "initial",
      role: "assistant",
      content: "Chào em! Thầy là Trợ lý Học tập AI Toán 11 (bộ sách Kết nối tri thức). Thầy có thể giải đáp các thắc mắc về giá trị lượng giác, cấp số cộng/nhân, thống kê ghép nhóm, quan hệ song song hay giới hạn và tính liên tục. Em muốn hỏi thầy bài toán nào hôm nay?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Quiz Interactive State (loaded and saved to localStorage for persistence)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem("math11_selectedAnswers");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const [revealedSolutions, setShowSolutions] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem("math11_revealedSolutions");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  // Copy indicator state for mathematical formulas
  const [copiedFormula, setCopiedFormula] = useState<string | null>(null);

  // Floating Chatbox States (Admissions-style)
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [showGreetingTooltip, setShowGreetingTooltip] = useState<boolean>(true);

  // Level Bypass (for easy review/testing)
  const [bypassLocks, setBypassLocks] = useState<boolean>(() => {
    try {
      return localStorage.getItem("math11_bypassLocks") === "true";
    } catch (e) {
      return false;
    }
  });

  // State for temporary answers in fill-in-the-blank exercises
  const [tempAnswers, setTempAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    localStorage.setItem("math11_selectedAnswers", JSON.stringify(selectedAnswers));
  }, [selectedAnswers]);

  useEffect(() => {
    localStorage.setItem("math11_revealedSolutions", JSON.stringify(revealedSolutions));
  }, [revealedSolutions]);

  useEffect(() => {
    localStorage.setItem("math11_bypassLocks", bypassLocks ? "true" : "false");
  }, [bypassLocks]);

  // Interactive Tools State
  // 1. Trig Circle State
  const [trigAngle, setTrigAngle] = useState<number>(45);
  const [trigUnit, setTrigUnit] = useState<"deg" | "rad">("deg");
  
  // 2. Progression State
  const [progType, setProgType] = useState<"cộng" | "nhân">("cộng");
  const [u1, setU1] = useState<number>(3);
  const [dq, setDq] = useState<number>(4);
  const [nTerms, setNTerms] = useState<number>(10);

  // 3. Stats State
  const [freqs, setFreqs] = useState<number[]>([5, 12, 23, 17, 3]); // Frequencies for [0;10), [10;20), [20;30), [30;40), [40;50)

  // Scroll chat to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isChatLoading]);

  // Flattened Lessons for level tracking
  const allLessons = chaptersData.flatMap(c => 
    c.lessons.map(l => ({
      ...l,
      chapterId: c.id,
      chapterTitle: c.title
    }))
  );

  // Calculate completion progress for a lesson
  const getLessonProgress = (lessonObj: typeof chaptersData[0]["lessons"][0]) => {
    if (!lessonObj.exercises || lessonObj.exercises.length === 0) return 100;
    const correctCount = lessonObj.exercises.filter(ex => {
      const userAns = selectedAnswers[ex.id];
      if (!userAns) return false;
      if (ex.type === "fill_blank") {
        return userAns.trim().toLowerCase() === ex.answer.trim().toLowerCase();
      }
      return userAns === ex.answer;
    }).length;
    return Math.round((correctCount / lessonObj.exercises.length) * 100);
  };

  // Check if a specific lesson is unlocked
  const isLessonUnlocked = (lessonId: string) => {
    if (bypassLocks) return true;
    
    const index = allLessons.findIndex(l => l.id === lessonId);
    if (index <= 0) return true; // First lesson is always unlocked!
    
    // Unlocked if previous lesson has >= 80% progress
    const previousLesson = allLessons[index - 1];
    const progress = getLessonProgress(previousLesson);
    return progress >= 80;
  };

  // Trigger MathJax rendering when active tabs, lessons, chapter, or chat updates
  useEffect(() => {
    if (typeof (window as any).MathJax !== "undefined") {
      const timer = setTimeout(() => {
        try {
          (window as any).MathJax.typesetPromise?.();
        } catch (err) {
          console.error("MathJax typesetting error:", err);
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [selectedChapterId, selectedLessonId, activeTab, chatMessages, revealedSolutions, selectedAnswers, freqs, u1, dq, nTerms, trigAngle, trigUnit, bypassLocks]);

  // Find active data
  const currentChapter = chaptersData.find(c => c.id === selectedChapterId) || chaptersData[0];
  const currentLesson = currentChapter.lessons.find(l => l.id === selectedLessonId) || currentChapter.lessons[0];

  // Quick prompt templates
  const quickPrompts = [
    { label: "Giải thích hệ thức Chasles", text: "Thầy ơi giải thích giúp em hệ thức Chasles góc lượng giác với ví dụ minh họa trực quan ạ." },
    { label: "Cách tìm trung vị ghép nhóm", text: "Thầy hướng dẫn em công thức và cách tính trung vị của mẫu số liệu ghép nhóm lớp 11 với ạ." },
    { label: "Chứng minh d song song (P)", text: "Hãy hướng dẫn phương pháp chứng minh đường thẳng song song với mặt phẳng trong hình học không gian 11." },
    { label: "Tìm giới hạn vô cực", text: "Giải thích cách tìm giới hạn lim (2n^2 + 1) / (n^2 - n) kèm các bước giải cụ thể." }
  ];

  // Send message to Gemini
  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isChatLoading) return;

    // Automatically expand chatbox on message trigger
    setIsChatOpen(true);
    setShowGreetingTooltip(false);

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setIsChatLoading(true);

    try {
      // Build simple conversation history to send
      const historyToSend = chatMessages
        .filter(m => m.id !== "initial") // Skip initial welcome to keep token usage small
        .map(m => ({
          role: m.role,
          content: m.content
        }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: historyToSend
        })
      });

      if (!res.ok) {
        throw new Error("Lỗi kết nối API");
      }

      const data = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: data.text || "Thầy chưa nhận được câu trả lời phù hợp từ hệ thống, hãy thử lại.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      const errMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: "Thầy rất tiếc, đã có sự cố kết nối máy chủ AI xảy ra. Em vui lòng kiểm tra khóa API trong Settings > Secrets hoặc thử gửi lại câu hỏi nhé!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, errMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleClearChat = () => {
    setChatMessages([
      {
        id: "initial",
        role: "assistant",
        content: "Thầy đã sẵn sàng cho cuộc hội thoại mới. Em cần thầy hướng dẫn bài toán nào?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Helper for selecting options in quiz
  const handleSelectOption = (exerciseId: string, option: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [exerciseId]: option
    }));
  };

  const toggleSolution = (exerciseId: string) => {
    setShowSolutions(prev => ({
      ...prev,
      [exerciseId]: !prev[exerciseId]
    }));
  };

  // Calculations for Trig Tool
  const getAngleInRad = () => {
    return trigUnit === "deg" ? (trigAngle * Math.PI) / 180 : trigAngle;
  };

  const calculateTrigValues = () => {
    const rad = getAngleInRad();
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    const t = Math.abs(c) > 0.0001 ? s / c : NaN;
    const co = Math.abs(s) > 0.0001 ? c / s : NaN;
    
    return {
      sin: s.toFixed(4),
      cos: c.toFixed(4),
      tan: isNaN(t) ? "Không xác định" : t.toFixed(4),
      cot: isNaN(co) ? "Không xác định" : co.toFixed(4),
      x: c * 70, // for SVG visualization (radius 70)
      y: -s * 70  // inverted y-axis in SVG
    };
  };

  const trigValues = calculateTrigValues();

  // Calculations for Progression Tool
  const calculateProgressionTerms = () => {
    const terms: { index: number; value: number }[] = [];
    let sum = 0;
    
    for (let i = 1; i <= nTerms; i++) {
      let val = 0;
      if (progType === "cộng") {
        val = u1 + (i - 1) * dq;
      } else {
        val = u1 * Math.pow(dq, i - 1);
      }
      terms.push({ index: i, value: parseFloat(val.toFixed(2)) });
      sum += val;
    }

    return {
      terms,
      sum: sum.toFixed(2),
      nthTerm: terms[terms.length - 1]?.value || 0
    };
  };

  const progressionData = calculateProgressionTerms();

  // Calculations for Statistics Grouped Data Tool
  const calculateGroupedMean = () => {
    // Classes: [0;10), [10;20), [20;30), [30;40), [40;50)
    const midPoints = [5, 15, 25, 35, 45];
    let totalFreq = 0;
    let weightedSum = 0;

    for (let i = 0; i < freqs.length; i++) {
      totalFreq += freqs[i];
      weightedSum += freqs[i] * midPoints[i];
    }

    const mean = totalFreq > 0 ? (weightedSum / totalFreq).toFixed(2) : "0.00";

    return {
      midPoints,
      totalFreq,
      weightedSum,
      mean
    };
  };

  const statsData = calculateGroupedMean();

  return (
    <div className="min-h-screen bg-[#f0fdfa] flex flex-col font-sans text-[#134e4a] antialiased" id="main_layout">
      {/* HEADER SECTION - Clean Minimalism style */}
      <header className="bg-white border-b border-[#ccfbf1] text-[#134e4a] py-4 px-6 sticky top-0 z-40" id="header">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded hover:bg-[#f0fdfa] text-[#0d9488] transition"
              title="Menu"
            >
              <Menu size={24} />
            </button>
            <div className="bg-[#f0fdfa] p-2 rounded-lg text-[#0d9488] border border-[#ccfbf1]">
              <Compass className="animate-spin-slow text-[#0d9488]" size={24} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-display font-bold tracking-tight text-[#134e4a] flex items-center gap-2">
                Học Tập Thông Minh <span className="text-[#0d9488] text-sm hidden md:inline bg-[#f0fdfa] px-3 py-0.5 rounded-full font-sans font-medium border border-[#ccfbf1]">Toán 11 • Trợ Lý AI</span>
              </h1>
              <p className="text-xs text-[#0f766e] font-sans mt-0.5">Bộ sách Kết Nối Tri Thức Với Cuộc Sống</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#f0fdfa] text-[#0d9488] border border-[#ccfbf1]">
              <Sparkles size={12} className="mr-1 text-[#0d9488]" /> Trình học tối giản
            </span>
            <div className="text-xs text-right hidden md:block">
              <p className="text-[#0d9488] font-bold">Học sinh tích cực</p>
              <p className="text-[#0f766e] opacity-75">Tự học mọi lúc mọi nơi</p>
            </div>
          </div>
        </div>
      </header>

      {/* CORE WORKSPACE GRID */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col lg:flex-row relative">
        
        {/* MOBILE SIDEBAR OVERLAY */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs z-50 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* SIDEBAR NAVIGATION - CHAPTERS & LESSONS */}
        <aside 
          className={`
            fixed inset-y-0 left-0 bg-white border-r border-[#ccfbf1] w-80 lg:w-72 p-5 z-50 lg:z-10
            transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:block
            overflow-y-auto max-h-[100vh]
          `}
          id="sidebar"
        >
          <div className="flex justify-between items-center lg:hidden mb-6 pb-2 border-b border-slate-100">
            <h2 className="font-display font-bold text-[#0d9488] text-lg">Mục lục Toán 11</h2>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="p-1 rounded hover:bg-[#f0fdfa] text-[#0f766e]"
            >
              <X size={20} />
            </button>
          </div>

          {/* Gamified Level Switcher */}
          <div className="bg-[#f0fdfa] border border-[#ccfbf1] p-3 rounded-xl mb-4 text-xs space-y-2" id="level_control">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#0d9488] flex items-center gap-1.5">
                <Lock size={13} className="text-[#0d9488]" />
                <span>Mở khóa theo Level</span>
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={!bypassLocks} 
                  onChange={() => setBypassLocks(!bypassLocks)}
                  className="sr-only peer"
                />
                <div className="w-8 h-4.5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-[#0d9488]"></div>
              </label>
            </div>
            <p className="text-[10px] text-[#0f766e] leading-relaxed">
              Hoàn thành <strong>trên 80%</strong> bài tập tự luyện để mở khóa bài tiếp theo. Tắt đi nếu muốn học tự do.
            </p>
          </div>

          <div className="space-y-6" id="chapters_list">
            <div className="flex items-center space-x-2 text-slate-400 px-1 mb-2">
              <BookOpen size={16} className="text-[#0d9488]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">Danh sách chương học</span>
            </div>

            {chaptersData.map((chapter) => (
              <div key={chapter.id} className="space-y-1.5" id={`chapter_card_${chapter.id}`}>
                {/* Chapter Title Block */}
                <div 
                  onClick={() => {
                    setSelectedChapterId(chapter.id);
                    // Select first lesson
                    setSelectedLessonId(chapter.lessons[0].id);
                  }}
                  className={`
                    p-2.5 rounded-lg cursor-pointer transition text-left group border border-transparent
                    ${selectedChapterId === chapter.id 
                      ? "bg-[#f0fdfa] text-[#134e4a] border-l-4 border-[#0d9488] border-y-[#ccfbf1] border-r-[#ccfbf1] font-bold shadow-xs" 
                      : "hover:bg-[#f0fdfa]/50 text-[#0f766e]"
                    }
                  `}
                >
                  <div className="flex items-start justify-between">
                    <p className="text-sm font-display leading-snug group-hover:text-[#0d9488]">
                      {chapter.title}
                    </p>
                  </div>
                  <p className="text-[11px] text-[#0f766e]/70 mt-1 line-clamp-1 font-sans font-normal group-hover:text-[#0f766e]">
                    {chapter.description}
                  </p>
                </div>

                {/* Lessons belonging to this Chapter (rendered if Chapter is active) */}
                {selectedChapterId === chapter.id && (
                  <div className="pl-3 ml-2 border-l border-[#ccfbf1] space-y-1 mt-1 transition-all" id="lessons_sublist">
                    {chapter.lessons.map((lesson) => {
                      const unlocked = isLessonUnlocked(lesson.id);
                      const progress = getLessonProgress(lesson);
                      
                      return (
                        <button
                          key={lesson.id}
                          id={`btn-${lesson.id}`}
                          onClick={() => {
                            setSelectedLessonId(lesson.id);
                            setIsSidebarOpen(false);
                          }}
                          className={`
                            w-full text-left py-2 px-3 rounded text-xs transition flex items-center justify-between group
                            ${selectedLessonId === lesson.id 
                              ? "bg-[#0d9488] text-white font-semibold shadow-xs" 
                              : unlocked
                                ? "text-[#0f766e] hover:bg-[#f0fdfa] hover:text-[#0d9488]"
                                : "text-slate-400 hover:bg-slate-50 cursor-not-allowed opacity-70"
                            }
                          `}
                        >
                          <span className="line-clamp-1 flex-1 pr-1 flex items-center gap-1.5">
                            {!unlocked && <Lock size={10} className="shrink-0 text-slate-400" />}
                            <span>{lesson.title}</span>
                          </span>
                          
                          {/* Progress indicators */}
                          {unlocked ? (
                            progress === 100 ? (
                              <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 shrink-0 select-none group-hover:scale-105 transition" title="Hoàn thành 100%">🏆</span>
                            ) : progress > 0 ? (
                              <span className={`text-[9px] px-1 py-0.5 rounded border shrink-0 font-mono ${selectedLessonId === lesson.id ? "bg-teal-700/50 border-teal-500 text-white" : "bg-teal-50 border-teal-200 text-[#0d9488] font-bold"}`} title="Tiến độ tự luyện">
                                {progress}%
                              </span>
                            ) : (
                              <ChevronRight 
                                size={12} 
                                className={`
                                  shrink-0 transition-transform 
                                  ${selectedLessonId === lesson.id ? "translate-x-0.5 text-white" : "opacity-0 group-hover:opacity-100 text-[#0d9488]/80"}
                                `} 
                              />
                            )
                          ) : (
                            <span className="text-[9px] px-1 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-400 font-medium shrink-0">Khóa</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>

        {/* MAIN LESSON STUDY WORKSPACE */}
        <main className="flex-1 p-4 md:p-6 flex flex-col space-y-5 overflow-y-auto max-h-[calc(100vh-80px)]" id="study_workspace">
          
          {/* Active Lesson Header Info - Minimalist Card style */}
          <div className="bg-white border-l-4 border-[#0d9488] border-y border-r border-[#ccfbf1] text-[#134e4a] rounded-xl p-5 shadow-xs" id="lesson_banner">
            <span className="text-[10px] uppercase font-bold tracking-widest bg-[#f0fdfa] text-[#0d9488] px-3 py-1 rounded-full border border-[#ccfbf1]">
              {currentChapter.title.split(":")[0]}
            </span>
            <h2 className="text-xl md:text-2xl font-display font-bold mt-2.5 tracking-tight text-[#0d9488]">
              {currentLesson.title}
            </h2>
            <p className="text-xs md:text-sm text-[#0f766e] mt-1 font-sans">
              Học tập thông minh cùng hệ thống lý thuyết tinh gọn, ví dụ thực tế và bài tập rèn luyện sâu sắc.
            </p>
          </div>

          {/* TAB BAR CONTROLS */}
          <div className="flex border border-[#ccfbf1] bg-white rounded-lg p-1 shadow-xs" id="tab_controls">
            <button
              onClick={() => setActiveTab("knowledge")}
              className={`
                flex-1 py-2.5 text-center text-xs md:text-sm font-semibold rounded-md transition flex items-center justify-center space-x-2
                ${activeTab === "knowledge" 
                  ? "bg-[#0d9488] text-white shadow-xs" 
                  : "text-[#0f766e] hover:text-[#0d9488] hover:bg-[#f0fdfa]"
                }
              `}
              id="tab_knowledge"
            >
              <BookOpen size={16} />
              <span>Lý thuyết trọng tâm</span>
            </button>
            <button
              onClick={() => setActiveTab("practice")}
              className={`
                flex-1 py-2.5 text-center text-xs md:text-sm font-semibold rounded-md transition flex items-center justify-center space-x-2
                ${activeTab === "practice" 
                  ? "bg-[#0d9488] text-white shadow-xs" 
                  : "text-[#0f766e] hover:text-[#0d9488] hover:bg-[#f0fdfa]"
                }
              `}
              id="tab_practice"
            >
              <Award size={16} />
              <span>Bài tập tự luyện</span>
            </button>
            <button
              onClick={() => setActiveTab("tools")}
              className={`
                flex-1 py-2.5 text-center text-xs md:text-sm font-semibold rounded-md transition flex items-center justify-center space-x-2
                ${activeTab === "tools" 
                  ? "bg-[#0d9488] text-white shadow-xs" 
                  : "text-[#0f766e] hover:text-[#0d9488] hover:bg-[#f0fdfa]"
                }
              `}
              id="tab_tools"
            >
              <Calculator size={16} />
              <span>Máy tính trực quan</span>
            </button>
          </div>

          {/* TAB CONTENT AREAS */}
          <div className="flex-1" id="tab_contents_container">
            
            {/* LEVEL-LOCKING WRAPPER */}
            {!isLessonUnlocked(currentLesson.id) ? (
              <div className="bg-white rounded-2xl border border-amber-200 shadow-xs p-6 text-center max-w-xl mx-auto my-8 space-y-6" id="locked_lesson_screen">
                <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto text-amber-500 border border-amber-200 animate-pulse">
                  <Lock size={32} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-amber-800">Bài học đang bị khóa</h3>
                  <p className="text-sm text-amber-950/80 leading-relaxed">
                    Để tiếp thu kiến thức một cách tốt nhất, em cần hoàn thành <strong>trên 80%</strong> bài tập tự luyện ở bài học phía trước để mở khóa bài tiếp theo này nhé!
                  </p>
                </div>

                {(() => {
                  const lessonIndex = allLessons.findIndex(l => l.id === currentLesson.id);
                  const previousLesson = lessonIndex > 0 ? allLessons[lessonIndex - 1] : null;
                  const prevProgress = previousLesson ? getLessonProgress(previousLesson) : 0;

                  return previousLesson ? (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left space-y-3">
                      <div className="flex justify-between items-center text-xs text-slate-500">
                        <span className="font-semibold uppercase tracking-wider text-slate-400">Yêu cầu hoàn thành bài trước</span>
                        <span className="font-bold text-[#0d9488] bg-teal-50 border border-teal-200 px-2 py-0.5 rounded">Mục tiêu: ≥ 80%</span>
                      </div>
                      <div className="font-bold text-[#134e4a] text-sm leading-snug">
                        {previousLesson.title}
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-500">Tiến trình đạt được:</span>
                          <span className={prevProgress >= 80 ? "text-emerald-600 font-bold" : "text-amber-600 font-bold"}>{prevProgress}%</span>
                        </div>
                        <div className="w-full h-3.5 bg-slate-200 rounded-full overflow-hidden relative border border-slate-300">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${prevProgress >= 80 ? "bg-emerald-500" : "bg-amber-500"}`}
                            style={{ width: `${prevProgress}%` }}
                          />
                          {/* Target 80% line */}
                          <div className="absolute top-0 bottom-0 left-[80%] border-l-2 border-dashed border-red-500/80 pointer-events-none" title="Mốc mở khóa (80%)" />
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400">
                          <span>0%</span>
                          <span className="text-red-500 font-medium">Cần 80% để mở khóa 🔑</span>
                          <span>100%</span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
                        <button
                          onClick={() => {
                            setSelectedChapterId(previousLesson.chapterId);
                            setSelectedLessonId(previousLesson.id);
                            setActiveTab("practice");
                          }}
                          className="w-full bg-[#0d9488] hover:bg-[#0f766e] text-white font-bold py-2.5 px-6 rounded-lg text-xs transition-all shadow-xs flex items-center justify-center gap-2"
                        >
                          <Award size={14} />
                          Làm bài tập bài trước ngay
                        </button>
                        <button
                          onClick={() => setBypassLocks(true)}
                          className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-300 font-semibold py-2.5 px-5 rounded-lg text-xs transition-all"
                        >
                          Xem nhanh (Xem trước)
                        </button>
                      </div>
                    </div>
                  ) : null;
                })()}
              </div>
            ) : (
              <>
                {/* TAB 1: KNOWLEDGE DETAILS */}
                {activeTab === "knowledge" && (
                  <div className="space-y-6" id="knowledge_pane">
                    {currentLesson.focusPoints.map((point, index) => (
                      <div key={index} className="bg-white rounded-xl p-5 border border-[#ccfbf1] shadow-xs space-y-3.5 hover:shadow-md transition-all duration-200" id={`focus_card_${index}`}>
                        <div className="flex items-center space-x-2.5 border-b border-[#f0fdfa] pb-2.5">
                          <div className="w-2.5 h-5 bg-[#0d9488] rounded-xs"></div>
                          <h3 className="font-display font-bold text-[#0d9488] text-base">
                            {point.title}
                          </h3>
                        </div>
                        
                        <div className="text-sm text-[#134e4a] leading-relaxed pr-2 space-y-1">
                          {(() => {
                            const lines = point.content.split("\n");
                            return lines.map((line, idx) => {
                              const trimmed = line.trim();
                              if (!trimmed) return <div key={idx} className="h-2" />;
                              
                              if (trimmed.startsWith("-") || trimmed.startsWith("*") || trimmed.startsWith("•") || trimmed.startsWith("+")) {
                                const rest = trimmed.substring(1).trim();
                                return (
                                  <div key={idx} className="flex items-start space-x-2.5 my-1 pl-1.5">
                                    <span className="text-[#0d9488] font-bold mt-0.5">✓</span>
                                    <span className="text-sm text-[#134e4a] leading-relaxed font-sans">{rest}</span>
                                  </div>
                                );
                              }
                              
                              const match = trimmed.match(/^([a-zA-Z0-9]+)\.\s+(.*)$/);
                              if (match) {
                                const num = match[1];
                                const rest = match[2];
                                return (
                                  <div key={idx} className="flex items-start space-x-2.5 my-1 pl-1.5">
                                    <span className="bg-[#e0f2fe] text-[#0369a1] text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 mt-0.5">
                                      {num}
                                    </span>
                                    <span className="text-sm text-[#134e4a] leading-relaxed font-sans">{rest}</span>
                                  </div>
                                );
                              }
                              
                              return (
                                <p key={idx} className="text-sm text-[#134e4a] leading-relaxed font-sans">
                                  {line}
                                </p>
                              );
                            });
                          })()}
                        </div>

                        {point.formula && (
                          <div className="mt-3 bg-[#fafdfd] border border-[#e2f8f5] rounded-xl p-4.5 space-y-2.5" id={`formula_box_${index}`}>
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0f766e] flex items-center gap-1">
                                <Lightbulb size={12} className="text-[#0d9488]" /> Biểu thức toán học
                              </span>
                              
                              {/* Quick Tool Actions */}
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => {
                                    navigator.clipboard.writeText(point.formula || "");
                                    setCopiedFormula(point.formula || null);
                                    setTimeout(() => setCopiedFormula(null), 2000);
                                  }}
                                  className="text-[10px] font-bold text-[#0f766e] hover:text-[#0d9488] bg-white border border-[#ccfbf1] hover:bg-[#f0fdfa] px-2 py-1 rounded transition flex items-center gap-1 shadow-2xs"
                                  title="Sao chép LaTeX"
                                >
                                  <Copy size={10} />
                                  <span>{copiedFormula === point.formula ? "Đã chép!" : "Sao chép"}</span>
                                </button>
                                <button
                                  onClick={() => {
                                    const promptText = `Thầy ơi, hãy giải thích chi tiết ý nghĩa, điều kiện áp dụng và cho ví dụ cụ thể của công thức trong nội dung "${point.title}":\n\n$$${point.formula}$$`;
                                    handleSendMessage(promptText);
                                  }}
                                  className="text-[10px] font-bold text-white bg-[#0d9488] hover:bg-[#0f766e] px-2 py-1 rounded transition flex items-center gap-1 shadow-2xs"
                                  title="Hỏi AI phân tích công thức này"
                                >
                                  <Sparkles size={10} />
                                  <span>Hỏi Trợ lý AI</span>
                                </button>
                              </div>
                            </div>
                            <div className="font-mono text-sm bg-white text-[#134e4a] border border-[#a7f3d0] rounded-lg p-4 overflow-x-auto shadow-inner leading-relaxed text-center">
                              $${point.formula}$$
                            </div>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Proactive Tip Banner */}
                    <div className="bg-[#f0fdfa] rounded-xl p-4 border border-[#5eead4] border-dashed flex items-start space-x-3">
                      <Info size={18} className="text-[#0d9488] shrink-0 mt-0.5" />
                      <div className="text-xs text-[#134e4a] leading-relaxed">
                        <p className="font-bold mb-0.5">Mẹo tự học hiệu quả:</p>
                        Nếu em muốn hiểu sâu thêm công thức hoặc muốn giải chi tiết bài toán SGK nào khác, hãy gửi câu hỏi ở khung chat bên phải nhé! Thầy AI luôn sẵn sàng hỗ trợ em từng bước chi tiết.
                      </div>
                    </div>
                  </div>
                )}

            {/* TAB 2: INTERACTIVE PRACTICE QUIZZES */}
            {activeTab === "practice" && (
              <div className="space-y-6" id="practice_pane">
                {/* Lesson Progress Banner */}
                {(() => {
                  const progress = getLessonProgress(currentLesson);
                  const correctCount = currentLesson.exercises.filter(ex => selectedAnswers[ex.id] === ex.answer).length;
                  const totalCount = currentLesson.exercises.length;
                  
                  return (
                    <div className="bg-white rounded-xl border border-[#ccfbf1] p-4.5 shadow-2xs space-y-3.5 animate-fadeIn" id="practice_progress_banner">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-bold text-[#0d9488] flex items-center gap-1.5">
                            <Award size={16} />
                            <span>Tiến độ bài tự luyện</span>
                          </h4>
                          <p className="text-[11px] text-[#0f766e]">
                            Hoàn thành đúng {correctCount}/{totalCount} câu hỏi ({progress}%)
                          </p>
                        </div>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full border self-start sm:self-auto ${progress >= 80 ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-amber-50 border-amber-200 text-amber-700"}`}>
                          {progress >= 80 ? "Mục tiêu đã đạt: ≥ 80% 🏆" : "Mục tiêu: Đạt ≥ 80% để mở khóa bài tiếp"}
                        </span>
                      </div>
                      
                      {/* Animated Progress Bar */}
                      <div className="space-y-1">
                        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden relative border border-slate-200">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${progress >= 80 ? "bg-emerald-500" : "bg-amber-500"}`}
                            style={{ width: `${progress}%` }}
                          />
                          <div className="absolute top-0 bottom-0 left-[80%] border-l-2 border-dashed border-red-500/60 pointer-events-none" title="Mốc mở khóa (80%)" />
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400">
                          <span>0%</span>
                          <span className="text-red-500 font-semibold">Mốc mở khóa (80%) 🔑</span>
                          <span>100%</span>
                        </div>
                      </div>

                      {progress >= 80 && (
                        <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-lg p-3 text-xs flex items-center justify-between gap-2 animate-fadeIn">
                          <p className="leading-normal font-sans">
                            <strong>Xuất sắc!</strong> Em đã chính thức hoàn thành bài học này và mở khóa thành công nội dung tiếp theo. Nhấp vào bài tiếp theo ở danh mục bên trái hoặc nhấp nút bên phải để sang bài tiếp theo nhé!
                          </p>
                          {(() => {
                            const index = allLessons.findIndex(l => l.id === currentLesson.id);
                            const nextLesson = index !== -1 && index + 1 < allLessons.length ? allLessons[index + 1] : null;
                            return nextLesson ? (
                              <button
                                onClick={() => {
                                  setSelectedChapterId(nextLesson.chapterId);
                                  setSelectedLessonId(nextLesson.id);
                                  setActiveTab("knowledge");
                                }}
                                className="bg-[#0d9488] hover:bg-[#0f766e] text-white font-bold px-3 py-1.5 rounded text-[11px] shrink-0 transition flex items-center gap-1 shadow-2xs"
                              >
                                <span>Bài tiếp</span>
                                <ChevronRight size={12} />
                              </button>
                            ) : null;
                          })()}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {currentLesson.exercises.map((exercise, index) => {
                  const selectedOpt = selectedAnswers[exercise.id];
                  const isCorrect = exercise.type === "fill_blank"
                    ? (selectedOpt || "").trim().toLowerCase() === (exercise.answer || "").trim().toLowerCase()
                    : selectedOpt === exercise.answer;
                  const isAnswered = !!selectedOpt;
                  const isSolOpen = !!revealedSolutions[exercise.id];

                  return (
                    <div key={exercise.id} className="bg-white rounded-xl p-5 border border-[#ccfbf1] shadow-xs space-y-4" id={`exercise_card_${exercise.id}`}>
                      {/* Exercise Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="bg-[#f0fdfa] text-[#0d9488] border border-[#ccfbf1] text-xs font-semibold px-2.5 py-1 rounded">
                            Bài tự luyện {index + 1}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                            exercise.type === "true_false" 
                              ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                              : exercise.type === "fill_blank"
                              ? "bg-amber-50 border-amber-200 text-amber-700"
                              : "bg-[#f0fdfa] border-[#ccfbf1] text-[#0d9488]"
                          }`}>
                            {exercise.type === "true_false" 
                              ? "Trắc nghiệm Đúng/Sai" 
                              : exercise.type === "fill_blank" 
                              ? "Điền khuyết" 
                              : "Trắc nghiệm 4 lựa chọn"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {isAnswered && (
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${isCorrect ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-rose-50 text-rose-700 border border-rose-200"}`}>
                              {isCorrect ? "Chính xác! 🎉" : "Thử lại nhé 💪"}
                            </span>
                          )}
                          {isAnswered && (
                            <button
                              onClick={() => {
                                setSelectedAnswers(prev => {
                                  const updated = { ...prev };
                                  delete updated[exercise.id];
                                  return updated;
                                });
                                setTempAnswers(prev => {
                                  const updated = { ...prev };
                                  delete updated[exercise.id];
                                  return updated;
                                });
                              }}
                              className="text-slate-400 hover:text-slate-600 p-1 text-[11px] font-medium border border-slate-200 hover:border-slate-300 rounded transition flex items-center gap-0.5"
                              title="Làm lại câu này"
                            >
                              <RotateCcw size={10} />
                              <span>Làm lại</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Question Text */}
                      <p className="text-sm font-semibold text-[#134e4a] font-sans leading-relaxed">
                        {exercise.question}
                      </p>

                      {/* Multiple Choice Options */}
                      {(!exercise.type || exercise.type === "multiple_choice") && exercise.options && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2" id={`options_${exercise.id}`}>
                          {exercise.options.map((opt) => {
                            const isThisSelected = selectedOpt === opt;
                            let btnStyle = "border-[#ccfbf1] hover:bg-[#f0fdfa]/50 text-[#0f766e]";
                            
                            if (isThisSelected) {
                              if (opt === exercise.answer) {
                                btnStyle = "bg-[#f0fdfa] border-[#0d9488] text-[#0d9488] font-bold";
                              } else {
                                btnStyle = "bg-rose-50 border-rose-300 text-rose-800 font-bold";
                              }
                            } else if (isAnswered && opt === exercise.answer) {
                              // Highlight correct option if answered wrong
                              btnStyle = "bg-[#f0fdfa]/50 border-[#0d9488]/40 text-[#0d9488]";
                            }

                            return (
                              <button
                                key={opt}
                                id={`opt_${exercise.id}_${opt.charAt(0)}`}
                                disabled={isAnswered}
                                onClick={() => handleSelectOption(exercise.id, opt)}
                                className={`w-full text-left px-4 py-3 rounded-lg border text-xs transition-all flex items-center justify-between ${btnStyle} ${isAnswered ? "cursor-default" : "cursor-pointer"}`}
                              >
                                <span>{opt}</span>
                                {isThisSelected && opt === exercise.answer && (
                                  <CheckCircle2 size={14} className="text-[#0d9488]" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* True/False Options */}
                      {exercise.type === "true_false" && (
                        <div className="flex gap-4 max-w-xs" id={`tf_options_${exercise.id}`}>
                          {["Đúng", "Sai"].map((val) => {
                            const isThisSelected = selectedOpt === val;
                            let btnStyle = "border-slate-200 hover:bg-slate-50 text-slate-700 bg-white";
                            
                            if (isThisSelected) {
                              if (val === exercise.answer) {
                                btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-800 font-bold";
                              } else {
                                btnStyle = "bg-rose-50 border-rose-300 text-rose-800 font-bold";
                              }
                            } else if (isAnswered && val === exercise.answer) {
                              btnStyle = "bg-emerald-50/50 border-emerald-400 text-emerald-700";
                            }

                            return (
                              <button
                                key={val}
                                id={`tf_opt_${exercise.id}_${val}`}
                                disabled={isAnswered}
                                onClick={() => handleSelectOption(exercise.id, val)}
                                className={`flex-1 text-center py-2.5 rounded-lg border text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shadow-2xs ${btnStyle} ${isAnswered ? "cursor-default" : "cursor-pointer"}`}
                              >
                                <span>{val}</span>
                                {isThisSelected && val === exercise.answer && (
                                  <CheckCircle2 size={13} className="text-emerald-600" />
                                )}
                                {isThisSelected && val !== exercise.answer && (
                                  <XCircle size={13} className="text-rose-600" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Fill in the blank Input */}
                      {exercise.type === "fill_blank" && (
                        <div className="space-y-3" id={`fb_input_container_${exercise.id}`}>
                          <div className="flex gap-2 max-w-md">
                            <input
                              type="text"
                              value={tempAnswers[exercise.id] !== undefined ? tempAnswers[exercise.id] : (selectedOpt || "")}
                              disabled={isAnswered}
                              onChange={(e) => setTempAnswers(prev => ({ ...prev, [exercise.id]: e.target.value }))}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" && !isAnswered) {
                                  const ans = (tempAnswers[exercise.id] || "").trim();
                                  if (ans) handleSelectOption(exercise.id, ans);
                                }
                              }}
                              placeholder="Nhập đáp án của em tại đây..."
                              className={`flex-1 text-xs border rounded-lg px-3 py-2.5 text-[#134e4a] focus:outline-teal-500 bg-white ${
                                isAnswered 
                                  ? isCorrect 
                                    ? "bg-emerald-50 border-emerald-300 text-emerald-950" 
                                    : "bg-rose-50 border-rose-300 text-rose-950"
                                  : "border-slate-200"
                              }`}
                            />
                            {!isAnswered && (
                              <button
                                onClick={() => {
                                  const ans = (tempAnswers[exercise.id] || "").trim();
                                  if (ans) handleSelectOption(exercise.id, ans);
                                }}
                                className="bg-[#0d9488] hover:bg-[#0f766e] text-white font-bold px-4 py-2 rounded-lg text-xs transition shadow-2xs"
                              >
                                Gửi đáp án
                              </button>
                            )}
                          </div>
                          {isAnswered && !isCorrect && (
                            <p className="text-[11px] text-rose-700 font-medium">
                              Đáp án của em chưa đúng. Đáp án đúng là: <strong className="font-mono bg-rose-100 px-1.5 py-0.5 rounded text-rose-800">{exercise.answer}</strong>
                            </p>
                          )}
                          {isAnswered && isCorrect && (
                            <p className="text-[11px] text-emerald-700 font-medium">
                              Chính xác! Đáp án đúng là: <strong className="font-mono bg-emerald-100 px-1.5 py-0.5 rounded text-emerald-800">{exercise.answer}</strong>
                            </p>
                          )}
                        </div>
                      )}

                      {/* Interactive Hint Banner */}
                      <div className="bg-[#f0fdfa]/40 rounded-lg p-3 text-xs text-[#0f766e] border-l-2 border-[#5eead4] flex items-start space-x-2">
                        <Lightbulb size={14} className="text-[#0d9488] mt-0.5 shrink-0" />
                        <p><strong>Gợi ý giải nhanh:</strong> {exercise.hint}</p>
                      </div>

                      {/* Solution Toggle & Detailed Accordion */}
                      <div className="pt-2 border-t border-[#ccfbf1]/50 flex flex-col space-y-3">
                        <button
                          onClick={() => toggleSolution(exercise.id)}
                          className="self-start text-xs font-semibold text-[#0d9488] hover:text-[#0f766e] flex items-center space-x-1"
                        >
                          <span>{isSolOpen ? "Ẩn lời giải chi tiết" : "Xem lời giải chi tiết"}</span>
                          <ChevronDown size={14} className={`transform transition-transform ${isSolOpen ? "rotate-180" : ""}`} />
                        </button>

                        {isSolOpen && (
                          <div className="bg-[#f0fdfa] border border-[#ccfbf1] rounded-lg p-4 text-xs text-[#134e4a] leading-relaxed space-y-2 animate-fadeIn" id={`solution_box_${exercise.id}`}>
                            <p className="font-bold text-[#0d9488] flex items-center gap-1">
                              <CornerDownRight size={12} /> Hướng dẫn giải chi tiết:
                            </p>
                            <p className="whitespace-pre-line text-[#134e4a] font-sans">{exercise.solution}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 3: MATHEMATICAL VISUALISERS */}
            {activeTab === "tools" && (
              <div className="space-y-6" id="tools_pane">
                
                {/* TOOL A: TRIG CIRCLE */}
                {selectedChapterId === "chuong-1" && (
                  <div className="bg-white rounded-xl p-5 border border-[#ccfbf1] shadow-xs space-y-4" id="tool_trig">
                    <h3 className="font-display font-bold text-[#0d9488] text-lg flex items-center space-x-2">
                      <Compass size={18} className="text-[#0d9488]" />
                      <span>Công cụ Đường tròn lượng giác tương tác</span>
                    </h3>
                    <p className="text-xs text-[#0f766e] font-sans leading-relaxed">
                      Nhập số đo góc tùy ý theo độ hoặc radian để quan sát trực quan vị trí điểm biểu diễn M trên đường tròn lượng giác, hình chiếu và kết quả các tỉ số lượng giác tương ứng.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      {/* Left: Input Controller and Results table */}
                      <div className="space-y-4">
                        <div className="flex gap-2">
                          <div className="flex-1">
                            <label className="text-xs font-bold text-[#0f766e] block mb-1">Nhập giá trị góc:</label>
                            <input 
                              type="number"
                              value={trigAngle}
                              onChange={(e) => setTrigAngle(parseFloat(e.target.value) || 0)}
                              className="w-full text-sm border border-[#ccfbf1] rounded px-3 py-2 text-[#134e4a] focus:outline-teal-500 bg-white"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-[#0f766e] block mb-1">Đơn vị:</label>
                            <select
                              value={trigUnit}
                              onChange={(e) => setTrigUnit(e.target.value as "deg" | "rad")}
                              className="border border-[#ccfbf1] rounded px-2 py-2 text-sm bg-white text-[#134e4a] focus:outline-teal-500"
                            >
                              <option value="deg">Độ (°)</option>
                              <option value="rad">Radian (rad)</option>
                            </select>
                          </div>
                        </div>

                        {/* Computed Values Table */}
                        <div className="bg-[#f0fdfa] rounded-lg p-3 border border-[#ccfbf1] space-y-2">
                          <p className="text-xs font-bold text-[#0d9488] uppercase tracking-wide">Tỉ số lượng giác:</p>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="p-2 bg-white rounded border border-[#ccfbf1]/60">
                              <span className="font-semibold text-[#0f766e] block mb-0.5 text-[10px]">$\sin(\alpha)$ [Tung độ M]</span>
                              <span className="font-mono text-sm font-bold text-[#0d9488]">${trigValues.sin}$</span>
                            </div>
                            <div className="p-2 bg-white rounded border border-[#ccfbf1]/60">
                              <span className="font-semibold text-[#0f766e] block mb-0.5 text-[10px]">$\cos(\alpha)$ [Hoành độ M]</span>
                              <span className="font-mono text-sm font-bold text-[#0d9488]">${trigValues.cos}$</span>
                            </div>
                            <div className="p-2 bg-white rounded border border-[#ccfbf1]/60">
                              <span className="font-semibold text-[#0f766e] block mb-0.5 text-[10px]">$\tan(\alpha)$ [$\sin/\cos$]</span>
                              <span className="font-mono text-sm font-bold text-[#0d9488]">${trigValues.tan}$</span>
                            </div>
                            <div className="p-2 bg-white rounded border border-[#ccfbf1]/60">
                              <span className="font-semibold text-[#0f766e] block mb-0.5 text-[10px]">$\cot(\alpha)$ [$\cos/\sin$]</span>
                              <span className="font-mono text-sm font-bold text-[#0d9488]">${trigValues.cot}$</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Beautiful Interactive SVG Circle */}
                      <div className="flex flex-col items-center justify-center p-4 bg-[#f0fdfa] rounded-xl border border-[#ccfbf1]">
                        <svg width="220" height="220" className="bg-white rounded-full shadow-inner border border-[#ccfbf1] overflow-visible">
                          {/* Grid Axes */}
                          <line x1="10" y1="110" x2="210" y2="110" stroke="#cbd5e1" strokeWidth="1" />
                          <line x1="110" y1="10" x2="110" y2="210" stroke="#cbd5e1" strokeWidth="1" />
                          
                          {/* Axis Labels */}
                          <text x="200" y="105" fill="#94a3b8" fontSize="10" fontWeight="bold">cos</text>
                          <text x="115" y="20" fill="#94a3b8" fontSize="10" fontWeight="bold">sin</text>
                          <text x="115" y="105" fill="#cbd5e1" fontSize="9">O</text>
                          <text x="182" y="118" fill="#94a3b8" fontSize="9">A(1,0)</text>

                          {/* Unit Circle */}
                          <circle cx="110" cy="110" r="70" fill="none" stroke="#0d9488" strokeWidth="1.5" />

                          {/* Angle Line Projection helpers */}
                          <line x1="110" y1="110" x2={110 + trigValues.x} y2="110" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3,3" />
                          <line x1={110 + trigValues.x} y1="110" x2={110 + trigValues.x} y2={110 + trigValues.y} stroke="#059669" strokeWidth="1" strokeDasharray="3,3" />
                          <line x1="110" y1="110" x2="110" y2={110 + trigValues.y} stroke="#059669" strokeWidth="1" strokeDasharray="3,3" />
                          <line x1="110" y1={110 + trigValues.y} x2={110 + trigValues.x} y2={110 + trigValues.y} stroke="#f43f5e" strokeWidth="1" strokeDasharray="3,3" />

                          {/* Main Angle line */}
                          <line x1="110" y1="110" x2={110 + trigValues.x} y2={110 + trigValues.y} stroke="#0d9488" strokeWidth="2.5" />

                          {/* Point M on Circle */}
                          <circle cx={110 + trigValues.x} cy={110 + trigValues.y} r="5.5" fill="#0d9488" stroke="#ffffff" strokeWidth="1.5" />
                          <text x={110 + trigValues.x + 8} y={110 + trigValues.y - 6} fill="#0d9488" fontSize="11" fontWeight="bold">M</text>
                        </svg>
                        <p className="text-[10px] text-[#0f766e] mt-2.5 text-center">
                          Đường màu <span className="text-[#0d9488] font-bold">Xanh ngọc</span> là tia lượng giác. Đường nét đứt màu <span className="text-rose-500 font-bold">Đỏ</span> là cos, màu <span className="text-emerald-600 font-bold">Xanh lá</span> là sin.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* TOOL B: PROGRESSIONS SOLVER */}
                {selectedChapterId === "chuong-2" && (
                  <div className="bg-white rounded-xl p-5 border border-[#ccfbf1] shadow-xs space-y-4" id="tool_prog">
                    <h3 className="font-display font-bold text-[#0d9488] text-lg flex items-center space-x-2">
                      <TrendingUp size={18} className="text-[#0d9488]" />
                      <span>Máy tính Cấp số cộng & Cấp số nhân</span>
                    </h3>
                    <p className="text-xs text-[#0f766e] font-sans leading-relaxed">
                      Dễ dàng tính toán số hạng tổng quát $u_n$, tổng $S_n$ của cấp số cộng (CSC) hoặc cấp số nhân (CSN) bất kì dựa theo các tham số đầu vào.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3.5">
                        <div>
                          <label className="text-xs font-bold text-[#0f766e] block mb-1">Loại cấp số:</label>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => setProgType("cộng")}
                              className={`flex-1 py-1.5 text-xs font-bold rounded border transition-all ${progType === "cộng" ? "bg-[#0d9488] text-white border-[#0d9488]" : "bg-white text-[#0f766e] border-[#ccfbf1] hover:bg-[#f0fdfa]"}`}
                            >
                              Cấp số cộng (CSC)
                            </button>
                            <button
                              onClick={() => setProgType("nhân")}
                              className={`flex-1 py-1.5 text-xs font-bold rounded border transition-all ${progType === "nhân" ? "bg-[#0d9488] text-white border-[#0d9488]" : "bg-white text-[#0f766e] border-[#ccfbf1] hover:bg-[#f0fdfa]"}`}
                            >
                              Cấp số nhân (CSN)
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-xs font-bold text-[#0f766e] block mb-1">Số hạng u₁:</label>
                            <input 
                              type="number"
                              value={u1}
                              onChange={(e) => setU1(parseFloat(e.target.value) || 0)}
                              className="w-full text-xs border border-[#ccfbf1] rounded px-2.5 py-1.5 text-[#134e4a] focus:outline-teal-500 bg-white"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-[#0f766e] block mb-1">
                              {progType === "cộng" ? "Công sai d:" : "Công bội q:"}
                            </label>
                            <input 
                              type="number"
                              value={dq}
                              onChange={(e) => setDq(parseFloat(e.target.value) || 0)}
                              className="w-full text-xs border border-[#ccfbf1] rounded px-2.5 py-1.5 text-[#134e4a] focus:outline-teal-500 bg-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-xs font-bold text-[#0f766e] block mb-1">Số lượng số hạng n: {nTerms}</label>
                          <input 
                            type="range"
                            min="2"
                            max="20"
                            value={nTerms}
                            onChange={(e) => setNTerms(parseInt(e.target.value))}
                            className="w-full h-1 bg-[#ccfbf1] rounded-lg appearance-none cursor-pointer accent-[#0d9488]"
                          />
                          <div className="flex justify-between text-[10px] text-[#0f766e] font-bold mt-1">
                            <span>2 số</span>
                            <span className="text-[#0d9488] font-bold text-xs">{nTerms} số hạng</span>
                            <span>20 số</span>
                          </div>
                        </div>
                      </div>

                      {/* Progression Results view */}
                      <div className="bg-[#f0fdfa] rounded-xl p-4 border border-[#ccfbf1] flex flex-col justify-between space-y-3">
                        <div className="space-y-1.5">
                          <p className="text-xs font-bold text-[#0d9488] uppercase tracking-wide">Kết quả tính toán:</p>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="p-2 bg-white rounded border border-[#ccfbf1]/60">
                              <span className="text-[#0f766e] block mb-0.5 text-[10px]">{`Số hạng $u_{${nTerms}}$:`}</span>
                              <span className="font-mono text-sm font-bold text-[#0d9488]">{`$${progressionData.nthTerm}$`}</span>
                            </div>
                            <div className="p-2 bg-white rounded border border-[#ccfbf1]/60">
                              <span className="text-[#0f766e] block mb-0.5 text-[10px]">{`Tổng $S_{${nTerms}}$:`}</span>
                              <span className="font-mono text-sm font-bold text-[#0d9488]">{`$${progressionData.sum}$`}</span>
                            </div>
                          </div>
                        </div>

                        {/* List of terms */}
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-[#0f766e] uppercase block">Dãy 10 số hạng đầu:</span>
                          <div className="flex flex-wrap gap-1">
                            {progressionData.terms.slice(0, 10).map((t) => (
                              <div key={t.index} className="px-2 py-1 bg-white rounded border border-[#ccfbf1]/50 text-[10px] font-mono shadow-2xs">
                                <span className="text-[#0f766e]/70">{`$u_{${t.index}}$:`}</span> <span className="font-bold text-[#134e4a]">{`$${t.value}$`}</span>
                              </div>
                            ))}
                            {progressionData.terms.length > 10 && (
                              <div className="px-2 py-1 bg-[#ccfbf1] rounded text-[9px] text-[#0f766e] font-medium">...</div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* TOOL C: GROUPED DATA MEAN STATS VISUALIZER */}
                {selectedChapterId === "chuong-3" && (
                  <div className="bg-white rounded-xl p-5 border border-[#ccfbf1] shadow-xs space-y-4" id="tool_stats">
                    <h3 className="font-display font-bold text-[#0d9488] text-lg flex items-center space-x-2">
                      <BarChart3 size={18} className="text-[#0d9488]" />
                      <span>Máy tính Số trung bình Mẫu ghép nhóm</span>
                    </h3>
                    <p className="text-xs text-[#0f766e] font-sans leading-relaxed">
                      Nhập tần số tương ứng của các nhóm để máy tính biểu diễn chi tiết các bước tính giá trị đại diện và số trung bình ghép nhóm tự động.
                    </p>

                    <div className="bg-[#f0fdfa] rounded-xl p-4 border border-[#ccfbf1] space-y-4">
                      {/* Grid input for frequencies */}
                      <div className="grid grid-cols-5 gap-2 text-center text-xs">
                        {[
                          { range: "[0; 10)", mid: 5 },
                          { range: "[10; 20)", mid: 15 },
                          { range: "[20; 30)", mid: 25 },
                          { range: "[30; 40)", mid: 35 },
                          { range: "[40; 50)", mid: 45 }
                        ].map((grp, idx) => (
                          <div key={idx} className="bg-white p-2 rounded border border-[#ccfbf1] space-y-1">
                            <span className="font-bold text-[#0d9488] block text-[10px]">{grp.range}</span>
                            <span className="text-[#0f766e] text-[9px] block">Đại diện x_i = {grp.mid}</span>
                            <div className="flex items-center justify-center space-x-1">
                              <span className="text-[10px] text-[#0f766e]/70">Tần số:</span>
                              <input 
                                type="number"
                                min="0"
                                value={freqs[idx]}
                                onChange={(e) => {
                                  const updated = [...freqs];
                                  updated[idx] = parseInt(e.target.value) || 0;
                                  setFreqs(updated);
                                }}
                                className="w-10 text-center text-xs border border-[#ccfbf1] rounded py-0.5 focus:outline-[#0d9488] font-bold text-[#134e4a]"
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Display Step by step derivation */}
                      <div className="p-3 bg-white rounded-lg border border-[#ccfbf1] text-xs text-[#134e4a] space-y-2">
                        <p className="font-bold text-[#0d9488]">{`Chi tiết bước tính số trung bình ($\\bar{x}$):`}</p>
                        <div className="font-mono bg-[#f0fdfa] p-2 rounded border border-[#ccfbf1]/50 shadow-inner overflow-x-auto space-y-1">
                          <p>{`1. Tổng tần số $n = ${freqs.join(" + ")} = ${statsData.totalFreq}$`}</p>
                          <p>{`2. Tổng tích (Tần số $\\cdot$ Giá trị đại diện) $\\sum n_i x_i = ${freqs.map((f, i) => `${f} \\cdot ${statsData.midPoints[i]}`).join(" + ")} = ${statsData.weightedSum}$`}</p>
                          <p>{`3. Số trung bình $\\bar{x} = \\frac{${statsData.weightedSum}}{${statsData.totalFreq}} = ${statsData.mean}$`}</p>
                        </div>
                        <p className="text-[10px] text-[#0f766e] mt-1">
                          Em có thể thay đổi tần số ở các ô bên trên để xem sự thay đổi kết quả số trung bình một cách trực quan nhất.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* COMMON HELP INSTRUCTIONS FOR OTHER CHAPTERS */}
                {selectedChapterId !== "chuong-1" && selectedChapterId !== "chuong-2" && selectedChapterId !== "chuong-3" && (
                  <div className="bg-white rounded-xl p-5 border border-[#ccfbf1] shadow-sm space-y-3" id="tool_fallback">
                    <h3 className="font-display font-bold text-[#0d9488] text-base flex items-center space-x-2">
                      <Lightbulb size={18} className="text-[#0d9488]" />
                      <span>Thông tin hỗ trợ học tập trực quan</span>
                    </h3>
                    <p className="text-xs text-[#134e4a] leading-relaxed font-sans">
                      Với các bài học liên quan tới <strong>Quan hệ song song trong không gian</strong> và <strong>Giới hạn/Liên tục</strong>, việc biểu diễn số liệu bằng máy tính số đơn thuần sẽ khó lột tả được hết các hình vẽ hoặc cách lập luận hình học/giới hạn logic.
                    </p>
                    <p className="text-xs text-[#134e4a] leading-relaxed font-sans">
                      Do đó, em hãy dùng ngay <strong>Trợ lý AI Toán học</strong> ở khung bên cạnh! Chỉ cần gõ câu hỏi thắc mắc, thầy AI sẽ hướng dẫn giải chi tiết, phân tích không gian 3 chiều hoặc giải các bài toán giới hạn phức tạp từng bước một cực kì dễ hiểu!
                    </p>
                  </div>
                )}

              </div>
            )}
              </>
            )}
          </div>
        </main>

      </div>

      {/* ADMISSIONS-STYLE FLOATING CHATBOT WIDGET */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" id="floating_chat_widget">
        {/* Greeting Tooltip bubble (visible when chat is closed) */}
        {showGreetingTooltip && !isChatOpen && (
          <div 
            onClick={() => {
              setIsChatOpen(true);
              setShowGreetingTooltip(false);
            }}
            className="mb-3 mr-1 bg-white hover:bg-slate-50 text-[#134e4a] text-xs py-2.5 px-4 rounded-2xl shadow-xl border border-[#ccfbf1] max-w-[280px] cursor-pointer animate-bounce flex items-start gap-2 select-none"
            id="greeting_tooltip"
          >
            <div className="bg-[#f0fdfa] p-1 rounded-full text-[#0d9488] shrink-0 mt-0.5">
              <Sparkles size={12} />
            </div>
            <div className="flex-1 font-sans pr-4">
              <p className="font-bold text-[#0d9488]">Thầy AI đang online!</p>
              <p className="text-[11px] text-[#0f766e] leading-snug mt-0.5">Em cần giải toán lượng giác, cấp số cộng hay hình học? Hỏi thầy ngay nhé! 💬</p>
            </div>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowGreetingTooltip(false);
              }}
              className="text-slate-400 hover:text-slate-600 rounded-full p-0.5 transition hover:bg-slate-100 shrink-0"
              title="Đóng gợi ý"
              id="close_tooltip_btn"
            >
              <X size={12} />
            </button>
          </div>
        )}

        {/* Toggle Floating Action Button */}
        {!isChatOpen && (
          <button
            onClick={() => {
              setIsChatOpen(true);
              setShowGreetingTooltip(false);
            }}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-[#0d9488] to-[#0f766e] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-200 relative group"
            title="Mở trợ lý học tập AI"
            id="chat_trigger_btn"
          >
            {/* Online/Active Live Pulse Indicator */}
            <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white"></span>
            </span>
            <MessageSquare size={24} className="group-hover:rotate-12 transition-transform duration-200" />
          </button>
        )}

        {/* Expanded Chatbox Window */}
        {isChatOpen && (
          <div 
            className="w-[calc(100vw-32px)] sm:w-[380px] h-[520px] max-h-[calc(100vh-100px)] bg-white rounded-2xl shadow-2xl border border-teal-50/80 flex flex-col overflow-hidden animate-fadeIn"
            id="expanded_chatbox_window"
          >
            {/* Header: Premium deep teal gradient with school/admissions vibe */}
            <div className="bg-gradient-to-r from-[#0d9488] to-[#0f766e] text-white p-4.5 flex items-center justify-between shrink-0 shadow-sm" id="chat_header">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xl shrink-0 shadow-inner">
                  👨‍🏫
                </div>
                <div>
                  <h3 className="text-sm font-display font-bold leading-tight flex items-center gap-1">
                    <span>Thầy AI Toán 11</span>
                    <Sparkles size={12} className="text-teal-200 animate-pulse" />
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span className="text-[10px] text-teal-100 font-medium">Hỗ trợ tự động 24/7 • Gemini</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-1.5">
                {chatMessages.length > 1 && (
                  <button 
                    onClick={handleClearChat}
                    className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition"
                    title="Xóa cuộc hội thoại"
                    id="clear_chat_btn"
                  >
                    <Trash2 size={15} />
                  </button>
                )}
                <button 
                  onClick={() => setIsChatOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-white transition"
                  title="Thu nhỏ chatbox"
                  id="minimize_chat_btn"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Chat Stream Flow */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50" id="chat_messages_flow">
              {chatMessages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                  id={`chat_msg_${msg.id}`}
                >
                  <span className="text-[9px] text-slate-400 mb-0.5 px-1">{msg.timestamp}</span>
                  <div 
                    className={`
                      p-3 rounded-2xl text-xs max-w-[85%] leading-relaxed whitespace-pre-line shadow-3xs font-sans
                      ${msg.role === "user" 
                        ? "bg-[#0d9488] text-white rounded-tr-none" 
                        : "bg-white text-slate-800 rounded-tl-none border border-slate-100"
                      }
                    `}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {isChatLoading && (
                <div className="flex flex-col items-start space-y-1" id="chat_loader">
                  <span className="text-[9px] text-slate-400 px-1">Thầy AI đang suy nghĩ...</span>
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-100 flex items-center space-x-2 text-slate-500 shadow-3xs">
                    <Loader2 size={13} className="animate-spin text-[#0d9488]" />
                    <span className="text-xs font-sans text-slate-500">Đang soạn câu trả lời...</span>
                  </div>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            {/* Suggestions / Prompt cards */}
            {chatMessages.length <= 1 && (
              <div className="p-3 bg-white border-t border-slate-100 shrink-0" id="suggestions_panel">
                <span className="text-[10px] font-bold text-[#0f766e] uppercase tracking-wide block mb-1.5 px-1">Chủ đề em có thể hỏi thầy:</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {quickPrompts.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(p.text)}
                      className="p-2 text-left bg-slate-50 hover:bg-[#f0fdfa] border border-slate-100 hover:border-[#5eead4] rounded-lg text-[10px] font-medium text-[#0f766e] transition-all"
                      id={`suggest_btn_${idx}`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-3 border-t border-slate-100 bg-white shrink-0" id="chat_input_section">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(chatInput);
                }}
                className="flex items-center space-x-2"
              >
                <input
                  type="text"
                  placeholder="Nhập câu hỏi của em gửi thầy..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  disabled={isChatLoading}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-[#0d9488] focus:bg-white focus:border-[#0d9488] transition-all"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isChatLoading}
                  className={`
                    p-2.5 rounded-xl text-white transition shadow-sm
                    ${chatInput.trim() && !isChatLoading 
                      ? "bg-[#0d9488] hover:bg-[#0f766e]" 
                      : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }
                  `}
                  title="Gửi câu hỏi"
                  id="submit_query_btn"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
