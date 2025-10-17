import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

// Add custom keyframes for the expand animation
const expandKeyframes = `
  @keyframes expand {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
`;

// Inject the keyframes into the document head
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = expandKeyframes;
  document.head.appendChild(style);
}
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import {
  MessageCircle,
  Send,
  X,
  Minimize2,
  Maximize2,
  Bot,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
}

const AIChat: React.FC = () => {
  const { hasPremiumAccess } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hello! I'm your AI assistant. I can help you with code, math, data science, and any other questions you might have. How can I assist you today?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, isMinimized]);

  // Google Studio AI API integration
  const getAIResponse = async (userMessage: string): Promise<string> => {
    const API_KEY = "AIzaSyC2qbGBSzPZU78-EgYwvGzSwWF9L-JXWKI";
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

    try {
      const requestBody = {
        contents: [
          {
            parts: [
              {
                text: `You are a helpful AI assistant specializing in programming, mathematics, data science, and general knowledge. Please provide detailed, accurate, and helpful responses. Keep responses concise but informative. User question: ${userMessage}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
          stopSequences: [],
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE",
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE",
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE",
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE",
          },
        ],
      };

      console.log("Making API request to:", API_URL);
      console.log("Request body:", JSON.stringify(requestBody, null, 2));

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", response.headers);

      const responseText = await response.text();
      console.log("Raw response:", responseText);

      if (!response.ok) {
        throw new Error(
          `API request failed with status ${response.status}: ${responseText}`,
        );
      }

      const data = JSON.parse(responseText);
      console.log("Parsed response:", data);

      if (
        data.candidates &&
        data.candidates[0] &&
        data.candidates[0].content &&
        data.candidates[0].content.parts &&
        data.candidates[0].content.parts[0]
      ) {
        return data.candidates[0].content.parts[0].text;
      } else if (data.error) {
        throw new Error(`API Error: ${data.error.message || "Unknown error"}`);
      } else {
        throw new Error("Invalid response format from API");
      }
    } catch (error) {
      console.error("Google AI API Error:", error);

      // More specific error handling
      if (error instanceof Error) {
        if (error.message.includes("403")) {
          return `🔑 **API Key Issue**: The API key may be invalid or doesn't have the required permissions. Please check the API key configuration.\n\n**What you can try:**\n• Verify the API key is correct\n• Check if the Gemini API is enabled in Google Cloud Console\n• Ensure billing is set up for the project`;
        } else if (error.message.includes("429")) {
          return `⏱️ **Rate Limit Exceeded**: Too many requests have been made. Please wait a moment before trying again.\n\n**What you can try:**\n• Wait 30-60 seconds before sending another message\n• The free tier has usage limits`;
        } else if (error.message.includes("400")) {
          return `❌ **Bad Request**: There was an issue with the request format.\n\n**Error details:** ${error.message}\n\n**What you can try:**\n• Try rephrasing your question\n• Make sure your message isn't too long`;
        } else if (
          error.message.includes("NetworkError") ||
          error.message.includes("fetch")
        ) {
          return `🌐 **Network Error**: Unable to connect to the AI service.\n\n**What you can try:**\n• Check your internet connection\n• Try again in a few moments\n• The service might be temporarily unavailable`;
        }
      }

      // Generic fallback
      return `🤖 **AI Service Temporarily Unavailable**\n\nI'm having trouble connecting to the AI service right now. This could be due to:\n\n• **Network connectivity issues**\n• **API service maintenance**\n• **Rate limiting**\n\n**In the meantime, I'm designed to help with:**\n\n• **Programming & Code** - JavaScript, Python, React, etc.\n• **Mathematics** - Algebra, Calculus, Statistics\n• **Data Science** - ML algorithms, data analysis\n• **General Questions** - Research and explanations\n\n**Please try your question again in a moment!** 🔄`;
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const aiResponse = await getAIResponse(inputValue);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Sorry, I encountered an error. Please try again.",
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatMessage = (content: string) => {
    // Simple formatting for code blocks and basic markdown
    return content.split("\n").map((line, index) => {
      if (line.startsWith("```")) {
        return null; // Skip code block markers
      }
      if (line.includes("```")) {
        const parts = line.split("```");
        return (
          <div key={index} className="my-2">
            {parts.map((part, i) =>
              i % 2 === 0 ? (
                <span key={i}>{part}</span>
              ) : (
                <code
                  key={i}
                  className="bg-slate-800 text-cyan-400 px-2 py-1 rounded font-mono text-sm"
                >
                  {part}
                </code>
              ),
            )}
          </div>
        );
      }
      if (line.startsWith("**") && line.endsWith("**")) {
        return (
          <div key={index} className="font-semibold text-cyan-300 my-1">
            {line.slice(2, -2)}
          </div>
        );
      }
      if (line.startsWith("🔹") || line.startsWith("•")) {
        return (
          <div key={index} className="ml-4 my-1 text-cyan-100">
            {line}
          </div>
        );
      }
      return line ? (
        <div key={index} className="my-1">
          {line}
        </div>
      ) : (
        <br key={index} />
      );
    });
  };

  // Show AI chat to all users, but redirect free users to pricing page
  const handleChatClick = () => {
    if (!hasPremiumAccess) {
      // Redirect to pricing page for free users
      window.location.href = "/pricing";
      return;
    }
    setIsOpen(true);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center">
        {/* Badge */}
        <div className="mb-2 px-3 py-1 bg-gradient-to-r from-cyan-400 to-blue-500 text-white text-xs font-bold rounded-full shadow-lg animate-bounce">
          {hasPremiumAccess ? "AI ASSISTANT" : "TRY AI CHAT"}
        </div>

        {/* Chat Button */}
        <Button
          onClick={handleChatClick}
          className="h-16 w-16 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-2xl hover:shadow-3xl hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-110 animate-[pulse_2s_ease-in-out_infinite] shadow-cyan-400/60 ring-4 ring-cyan-400/30 hover:ring-cyan-400/50"
          style={{
            animation:
              "pulse 2s ease-in-out infinite, expand 3s ease-in-out infinite",
          }}
          size="icon"
        >
          <MessageCircle className="h-7 w-7 drop-shadow-lg" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card
        className={cn(
          "w-96 transition-all duration-300 shadow-2xl border-cyan-500/30",
          isMinimized ? "h-14" : "h-[600px]",
        )}
      >
        <CardHeader className="flex flex-row items-center justify-between p-4 pb-2">
          <CardTitle className="flex items-center gap-2 text-cyan-400 font-cyber">
            <Bot className="h-5 w-5" />
            AI Assistant
          </CardTitle>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMinimized(!isMinimized)}
              className="h-8 w-8 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
            >
              {isMinimized ? (
                <Maximize2 className="h-4 w-4" />
              ) : (
                <Minimize2 className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        {!isMinimized && (
          <CardContent className="flex flex-col h-[520px] p-4 pt-0">
            <ScrollArea className="flex-1 pr-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex gap-3 max-w-full",
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start",
                    )}
                  >
                    {message.sender === "ai" && (
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                        <Bot className="h-4 w-4 text-white" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "rounded-lg px-4 py-2 max-w-[280px] break-words",
                        message.sender === "user"
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white ml-auto"
                          : "bg-slate-800/50 text-cyan-100 border border-cyan-500/20",
                      )}
                    >
                      <div className="text-sm">
                        {message.sender === "ai"
                          ? formatMessage(message.content)
                          : message.content}
                      </div>
                      <div className="text-xs opacity-60 mt-1">
                        {message.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                    {message.sender === "user" && (
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">
                        <User className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3 justify-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                    <div className="bg-slate-800/50 text-cyan-100 border border-cyan-500/20 rounded-lg px-4 py-2">
                      <div className="flex items-center gap-2">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                        <span className="text-sm text-cyan-300">
                          Thinking...
                        </span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            <div className="flex gap-2 mt-4">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about code, math, data science..."
                disabled={isLoading}
                className="flex-1 bg-slate-900/50 border-cyan-500/30 focus:border-cyan-400 text-cyan-100 placeholder:text-cyan-300/50"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                size="icon"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};

export default AIChat;
