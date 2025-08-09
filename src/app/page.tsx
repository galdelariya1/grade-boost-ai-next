"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Brain, Target, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-180px)] flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-16 h-16 bg-gradient-primary rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-12 h-12 bg-accent rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-20 w-20 h-20 bg-gradient-primary rounded-full animate-pulse delay-500"></div>
        <div className="absolute bottom-20 right-10 w-14 h-14 bg-accent rounded-full animate-pulse delay-700"></div>
        <div className="absolute top-10 right-1/4 w-24 h-24 bg-gradient-hero rounded-full animate-pulse delay-300"></div>
      </div>

      <section className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-hero bg-clip-text text-transparent leading-tight">
              החבר הלימודי שלך בבינה מלאכותית
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mx-auto leading-relaxed whitespace-nowrap">
              שאלו שאלות, למדו מהר יותר, התכוננו לבחינות - מותאם בדיוק למה שאתם
              צריכים
            </p>
          </div>

          <div className="pt-4">
            <Link href="/onboarding">
              <Button
                variant="hero"
                size="xl"
                className="shadow-large"
                onClick={() => console.log("Button clicked!")}
              >
                התחל ללמוד
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 pt-16 max-w-3xl mx-auto">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-foreground">עזרה חכמה</h3>
              <p className="text-sm text-muted-foreground">
                קבל עזרה מותאמת אישית בשיעורי בית וחומרי לימוד
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center mx-auto">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-foreground">הכנה לבחינות</h3>
              <p className="text-sm text-muted-foreground">
                תוכניות לימוד מותאמות ושאלות תרגול למבחנים שלך
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-success rounded-xl flex items-center justify-center mx-auto">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-foreground">מותאם לכיתה</h3>
              <p className="text-sm text-muted-foreground">
                תוכן המותאם לרמת הכיתה ולסגנון הלמידה שלך
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
