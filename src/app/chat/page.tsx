"use client";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useSearchParams } from "next/navigation";
import { Send, Bot, User, Mic, Square, Volume2 } from "lucide-react";
import { toast } from "@/components/ui/sonner";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function Chat() {
  const searchParams = useSearchParams();
  const grade = searchParams.get("grade") || "Unknown";
  const subject = searchParams.get("subject") || "Unknown";
  const helpType = searchParams.get("helpType") || "Unknown";

  const getPlaceholder = () => {
    switch (helpType) {
      case "homework":
        return "שאל שאלה על שיעורי הבית שלך...";
      case "study":
        return `שאל שאלה על חומר הלימוד ב${subject}...`;
      case "exam":
        return "שאל שאלה לקראת המבחן שלך...";
      case "other":
        return `שאל שאלה ב${subject}...`;
      default:
        return "שאל שאלה על שיעורי הבית שלך...";
    }
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: `היי! אני החבר הלימודי שלך בבינה מלאכותית, מוכן לעזור לך עם ${subject}. על מה תרצה ללמוד היום?`,
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);

  const [isSpeakingTTS, setIsSpeakingTTS] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: `זו שאלה מעולה על ${subject}! אשמח לעזור לך להבין את הנושא הזה טוב יותר. תוכל לספר לי יותר על מה שמעיק עליך?`,
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const startVoiceInput = () => {
    const SR =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SR) {
      toast("הקלטת קול לא נתמכת. נסו דפדפן תומך (למשל Chrome עדכני).");
      return;
    }
    try {
      const rec = new SR();
      rec.lang = "he-IL";
      rec.interimResults = true;
      rec.continuous = true;
      rec.onresult = (e: any) => {
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const result = e.results[i];
          if (result.isFinal) {
            const chunk = result[0].transcript?.trim();
            if (chunk)
              setInputValue((prev) => (prev ? prev + " " : "") + chunk);
          }
        }
      };
      rec.onerror = (e: any) => {
        toast("שגיאת הקלטה. נסה שוב.");
        setIsRecording(false);
      };
      rec.onend = () => {
        setIsRecording(false);
      };
      recognitionRef.current = rec;
      setIsRecording(true);
      rec.start();
    } catch (err) {
      toast("שגיאה. לא ניתן להתחיל הקלטה.");
    }
  };

  const stopVoiceInput = () => {
    const rec = recognitionRef.current;
    if (rec) {
      try {
        rec.stop();
      } catch {}
    }
    setIsRecording(false);
  };

  const speak = async (text: string) => {
    try {
      if (!text?.trim()) return;
      setIsSpeakingTTS(true);
      const res = await fetch("/functions/v1/eleven_tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Let the server pick the voice (via ELEVENLABS_VOICE_ID env), with multilingual model fallback
        body: JSON.stringify({ text }),
      });
      if (!res.ok) {
        const msg = await res.text().catch(() => "");
        toast(msg || "לא ניתן ליצור אודיו.");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.onended = () => URL.revokeObjectURL(url);
      await audio.play();
    } catch (e) {
      toast("השמעה נכשלה. נסה שוב.");
    } finally {
      setIsSpeakingTTS(false);
    }
  };

  return (
    <div className="h-full flex flex-col relative">
      <div className="flex-1 overflow-y-auto p-2 pt-4 pb-24">
        <div className="container mx-auto max-w-4xl space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.isUser ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`flex gap-3 max-w-[80%] ${
                  message.isUser ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.isUser
                      ? "bg-gradient-accent"
                      : "bg-gradient-primary"
                  }`}
                >
                  {message.isUser ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <Card
                  className={`p-3 shadow-soft ${
                    message.isUser
                      ? "bg-green-500/10 border-green-500/20 text-foreground"
                      : "bg-card"
                  }`}
                >
                  <p className="text-base leading-relaxed">{message.text}</p>
                </Card>
                {!message.isUser && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 mt-1 hover:bg-primary/10"
                    onClick={() => speak(message.text)}
                    aria-label="השמע תשובת העוזר"
                    disabled={isSpeakingTTS}
                  >
                    <Volume2 className="w-4 h-4 text-primary" />
                  </Button>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="absolute bottom-4 left-0 right-0 p-3 bg-background">
        <div className="container mx-auto max-w-4xl">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={getPlaceholder()}
              className="flex-1 h-12 text-base md:text-base"
            />
            <Button
              onClick={() =>
                isRecording ? stopVoiceInput() : startVoiceInput()
              }
              variant="ghost"
              size="icon"
              className={`h-12 w-12 hover:bg-primary/10 ${
                isRecording ? "animate-pulse" : ""
              }`}
              aria-label={isRecording ? "עצור הקלטה" : "התחל הקלטה"}
            >
              {isRecording ? (
                <Square className="w-5 h-5 text-primary" />
              ) : (
                <Mic className="w-5 h-5 text-primary" />
              )}
            </Button>
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim()}
              variant="ghost"
              size="icon"
              className="h-12 w-12 hover:bg-primary/10 disabled:opacity-30"
            >
              <Send className="w-5 h-5 text-primary" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
