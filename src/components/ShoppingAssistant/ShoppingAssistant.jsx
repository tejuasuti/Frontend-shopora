import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  Eye,
  Minus,
  Plus,
  RotateCcw,
  Send,
  ShoppingBag,
  Sparkles,
  Star,
  X
} from "lucide-react";

const WELCOME_MESSAGE =
  "Hello! Welcome to SHOPORA. I'm your personal shopping assistant. I can help you find products according to your budget, style and preferences. What are you looking for today?";

const GUIDED_QUESTIONS = [
  {
    key: "category",
    question: "Question 1: What are you shopping for?",
    options: ["Men", "Women", "Kids", "Accessories"]
  },
  {
    key: "productType",
    question: "Question 2: What product are you looking for?",
    options: [
      "Shirts",
      "T-Shirts",
      "Pants",
      "Jeans",
      "Dresses",
      "Sarees",
      "Kurtis",
      "Footwear",
      "Watches",
      "Bags",
      "Other"
    ]
  },
  {
    key: "budget",
    question: "Question 3: What is your budget?",
    options: [
      "Under ₹500",
      "₹500–₹1,000",
      "₹1,000–₹2,000",
      "₹2,000–₹5,000",
      "Above ₹5,000",
      "Custom budget"
    ]
  },
  {
    key: "style",
    question: "Question 4: What is your preferred style?",
    options: ["Casual", "Formal", "Traditional", "Party Wear", "Sportswear"]
  },
  {
    key: "colorSize",
    question:
      "Question 5: Do you have any preferred colour or size? (Type e.g. 'Black, M' or skip)",
    options: ["Any Colour & Size"]
  }
];

const SUGGESTED_QUERIES = [
  "Show me men's shirts under ₹1,000.",
  "I need a birthday dress under ₹2,000.",
  "Show me black formal pants.",
  "Suggest shoes for women.",
  "Show me trending products.",
  "Find casual T-shirts.",
  "Which products are available under ₹500?"
];

function parseBudgetOption(label) {
  const clean = label.replace(/,/g, "");
  if (/under\s*₹?\s*500/i.test(clean)) return { minBudget: 0, maxBudget: 500 };
  if (/500\s*[–-]\s*₹?\s*1000/i.test(clean)) return { minBudget: 500, maxBudget: 1000 };
  if (/1000\s*[–-]\s*₹?\s*2000/i.test(clean)) return { minBudget: 1000, maxBudget: 2000 };
  if (/2000\s*[–-]\s*₹?\s*5000/i.test(clean)) return { minBudget: 2000, maxBudget: 5000 };
  if (/above\s*₹?\s*5000/i.test(clean)) return { minBudget: 5000, maxBudget: undefined };
  const num = clean.match(/\d{2,6}/);
  if (num) return { minBudget: 0, maxBudget: Number(num[0]) };
  return {};
}

const money = (v) => `₹${Number(v || 0).toLocaleString("en-IN")}`;

export default function ShoppingAssistant({ onCart }) {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [customBudgetMode, setCustomBudgetMode] = useState(false);
  const [customBudgetInput, setCustomBudgetInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [guidedStep, setGuidedStep] = useState(0); // 0..4, 5 = finished
  const [preferences, setPreferences] = useState({});
  const [messages, setMessages] = useState(() => [
    {
      id: "welcome",
      sender: "bot",
      text: WELCOME_MESSAGE,
      questionIndex: 0
    }
  ]);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current && isOpen && !isMinimized) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, isOpen, isMinimized, customBudgetMode]);

  const appendMessage = (msg) => {
    setMessages((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, ...msg }]);
  };

  const fetchGuidedRecommendations = async (finalPrefs) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(finalPrefs).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== "") {
          params.set(k, String(v));
        }
      });

      const res = await fetch(`/api/chat/recommendations?${params.toString()}`);
      const data = await res.json();
      const items = Array.isArray(data.items) ? data.items : [];

      const text = data.exactMatch
        ? `Great! Here are ${items.length} matching product${items.length === 1 ? "" : "s"} from SHOPORA based on your preferences:`
        : data.fallbackReason === "nearby_budget"
        ? "No exact matches were found within that budget. Here are our closest pieces in a nearby budget range:"
        : "No exact matches matched every filter, so here are alternative SHOPORA picks you might love:";

      appendMessage({
        sender: "bot",
        text,
        recommendations: items
      });
    } catch {
      appendMessage({
        sender: "bot",
        text: "I had trouble reaching the catalog service. Please try again in a moment."
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGuidedOption = async (option) => {
    const currentQ = GUIDED_QUESTIONS[guidedStep];
    if (!currentQ) return;

    if (currentQ.key === "budget" && option === "Custom budget") {
      setCustomBudgetMode(true);
      return;
    }

    appendMessage({ sender: "user", text: option });

    let updatedPrefs = { ...preferences };
    if (currentQ.key === "category") {
      updatedPrefs.category = option;
    } else if (currentQ.key === "productType") {
      updatedPrefs.productType = option;
    } else if (currentQ.key === "budget") {
      updatedPrefs = { ...updatedPrefs, ...parseBudgetOption(option) };
    } else if (currentQ.key === "style") {
      updatedPrefs.style = option;
    } else if (currentQ.key === "colorSize") {
      if (option !== "Any Colour & Size") {
        // handled via text input
      }
    }

    setPreferences(updatedPrefs);
    setCustomBudgetMode(false);

    const nextStep = guidedStep + 1;
    setGuidedStep(nextStep);

    if (nextStep < GUIDED_QUESTIONS.length) {
      appendMessage({
        sender: "bot",
        text: GUIDED_QUESTIONS[nextStep].question,
        questionIndex: nextStep
      });
    } else {
      await fetchGuidedRecommendations(updatedPrefs);
    }
  };

  const handleCustomBudgetSubmit = async (e) => {
    e.preventDefault();
    const val = customBudgetInput.replace(/[^\d]/g, "");
    if (!val) return;
    setCustomBudgetMode(false);
    setCustomBudgetInput("");
    await handleGuidedOption(`Under ₹${Number(val).toLocaleString("en-IN")}`);
  };

  const sendNaturalMessage = async (rawText) => {
    const text = String(rawText || input).trim();
    if (!text || loading) return;

    setInput("");

    // If user is on Question 5 (color/size) during guided flow, capture it and show recommendations
    if (guidedStep === 4) {
      appendMessage({ sender: "user", text });
      const updated = { ...preferences };
      const sizeMatch = text.match(/\b(xs|s|m|l|xl|xxl|\d{1,2}c?)\b/i);
      if (sizeMatch) updated.size = sizeMatch[1].toUpperCase();
      const colorWords = text
        .replace(/\b(xs|s|m|l|xl|xxl|size|color|colour|and|,)\b/gi, " ")
        .trim();
      if (colorWords && !/any|skip|none|no/i.test(colorWords)) {
        updated.color = colorWords.split(/\s+/)[0];
      }
      setPreferences(updated);
      setGuidedStep(5);
      await fetchGuidedRecommendations(updated);
      return;
    }

    // If user is on Question 3 (budget) and types a custom budget directly
    if (guidedStep === 2 && /^\s*₹?\s*\d[\d,]*\s*$/.test(text)) {
      await handleGuidedOption(`Under ₹${text.replace(/[^\d]/g, "")}`);
      return;
    }

    appendMessage({ sender: "user", text });
    setGuidedStep(5);
    setLoading(true);

    try {
      const res = await fetch("/api/chat/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          preferences
        })
      });
      const data = await res.json();
      if (data.preferences) {
        setPreferences(data.preferences);
      }
      appendMessage({
        sender: "bot",
        text: data.reply || "Here are matching pieces from SHOPORA:",
        recommendations: Array.isArray(data.recommendations) ? data.recommendations : []
      });
    } catch {
      appendMessage({
        sender: "bot",
        text: "Sorry, I couldn't connect to the shopping assistant right now. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRestart = () => {
    setPreferences({});
    setGuidedStep(0);
    setCustomBudgetMode(false);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: "bot",
        text: WELCOME_MESSAGE,
        questionIndex: 0
      }
    ]);
  };

  const activeQuestion = guidedStep < GUIDED_QUESTIONS.length ? GUIDED_QUESTIONS[guidedStep] : null;

  return (
    <div className="assistant-root" data-testid="shopora-assistant-root">
      {/* Floating Launcher Button */}
      {!isOpen && (
        <div className="assistant-fab-wrap">
          <span className="assistant-tooltip">Ask SHOPORA Assistant</span>
          <button
            type="button"
            className="assistant-fab"
            onClick={() => {
              setIsOpen(true);
              setIsMinimized(false);
            }}
            title="Ask SHOPORA Assistant"
            aria-label="Ask SHOPORA Assistant"
            data-testid="assistant-fab-button"
          >
            <Bot size={26} />
          </button>
        </div>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className={`assistant-window ${isMinimized ? "minimized" : ""}`}
            data-testid="assistant-chat-window"
          >
            {/* Header */}
            <header className="assistant-header">
              <div className="assistant-header-info">
                <span className="assistant-avatar">
                  <Sparkles size={16} />
                </span>
                <div>
                  <h3>SHOPORA AI Assistant</h3>
                  <span className="assistant-status">
                    <i /> Online
                  </span>
                </div>
              </div>
              <div className="assistant-header-actions">
                <button
                  type="button"
                  onClick={handleRestart}
                  title="Start Guided Finder Over"
                  aria-label="Restart conversation"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsMinimized(!isMinimized)}
                  title={isMinimized ? "Expand" : "Minimize"}
                  aria-label="Minimize chatbox"
                  data-testid="assistant-minimize-button"
                >
                  <Minus size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close"
                  aria-label="Close chatbox"
                  data-testid="assistant-close-button"
                >
                  <X size={16} />
                </button>
              </div>
            </header>

            {!isMinimized && (
              <>
                {/* Conversation Area */}
                <div className="assistant-messages" ref={scrollRef} data-testid="assistant-messages">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`chat-msg ${msg.sender}`}>
                      <div className="chat-bubble">{msg.text}</div>

                      {/* Guided Quick Question Options */}
                      {msg.sender === "bot" &&
                        msg.questionIndex !== undefined &&
                        msg.questionIndex === guidedStep &&
                        activeQuestion && (
                          <div className="chat-options-wrap">
                            {msg.questionIndex === 0 && (
                              <p className="chat-q-label">{activeQuestion.question}</p>
                            )}
                            <div className="chat-option-chips">
                              {activeQuestion.options.map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  className="chat-chip"
                                  onClick={() => handleGuidedOption(opt)}
                                  data-testid={`chat-option-${opt.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>

                            {customBudgetMode && activeQuestion.key === "budget" && (
                              <form className="chat-custom-budget" onSubmit={handleCustomBudgetSubmit}>
                                <input
                                  type="number"
                                  min="100"
                                  placeholder="Enter max budget in ₹ (e.g. 1000)"
                                  value={customBudgetInput}
                                  onChange={(e) => setCustomBudgetInput(e.target.value)}
                                  autoFocus
                                  data-testid="custom-budget-input"
                                />
                                <button type="submit" data-testid="custom-budget-submit">
                                  Apply
                                </button>
                              </form>
                            )}
                          </div>
                        )}

                      {/* Product Recommendation Cards */}
                      {Array.isArray(msg.recommendations) && msg.recommendations.length > 0 && (
                        <div className="chat-recs-list" data-testid="chat-recommendations">
                          {msg.recommendations.map((prod) => (
                            <div className="chat-rec-card" key={prod.id} data-testid={`chat-rec-${prod.id}`}>
                              <img src={prod.image} alt={prod.name} className="chat-rec-img" />
                              <div className="chat-rec-body">
                                <h4>{prod.name}</h4>
                                <div className="chat-rec-meta">
                                  <strong>{money(prod.price)}</strong>
                                  <span>
                                    <Star size={11} fill="currentColor" /> {prod.rating || 4.7}
                                  </span>
                                </div>
                                <p className="chat-rec-attrs">
                                  Colour: {prod.color || "Standard"} · Sizes:{" "}
                                  {Array.isArray(prod.sizes) ? prod.sizes.join(", ") : "S, M, L"}
                                </p>
                                <div className="chat-rec-actions">
                                  <button
                                    type="button"
                                    className="chat-rec-view"
                                    onClick={() => navigate(`/product/${prod.id}`)}
                                    data-testid={`chat-view-${prod.id}`}
                                  >
                                    <Eye size={12} /> View Product
                                  </button>
                                  <button
                                    type="button"
                                    className="chat-rec-add"
                                    onClick={() => onCart(prod)}
                                    data-testid={`chat-add-${prod.id}`}
                                  >
                                    <ShoppingBag size={12} /> Add to Cart
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {loading && (
                    <div className="chat-msg bot">
                      <div className="chat-bubble typing" data-testid="assistant-loading">
                        <span className="dot" />
                        <span className="dot" />
                        <span className="dot" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Suggested Natural-Language Questions */}
                <div className="assistant-suggestions">
                  {SUGGESTED_QUERIES.slice(0, 4).map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="suggestion-pill"
                      onClick={() => sendNaturalMessage(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>

                {/* Input Bar */}
                <form
                  className="assistant-input-bar"
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendNaturalMessage();
                  }}
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask e.g. Men's shirts under ₹1,000..."
                    data-testid="assistant-input"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    data-testid="assistant-send-button"
                    aria-label="Send message"
                  >
                    <Send size={16} />
                  </button>
                </form>
              </>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
