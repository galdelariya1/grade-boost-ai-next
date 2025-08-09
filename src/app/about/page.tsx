"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookOpen, Users, Target, Heart } from "lucide-react";
import Link from "next/link";

export default function About() {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            אודות StudyBuddyAI
          </h1>
          <p className="text-lg text-muted-foreground">
            פלטפורמת הלמידה המתקדמת שנוצרה עבור תלמידים, על ידי תלמידים
          </p>
        </div>

        <Card className="p-5 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <Target className="w-8 h-8 text-primary" />
            <h2 className="text-xl font-semibold">המשימה שלנו</h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground">
            אנחנו מאמינים שכל תלמיד ראוי לקבל עזרה אישית ואיכותית בלמידה.
            StudyBuddyAI נוצר כדי להעניק לכל תלמיד גישה לחבר לימודי חכם ומותאם
            אישית, שזמין 24/7 ומוכן לעזור בכל נושא ובכל רמה.
          </p>
        </Card>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <BookOpen className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">למידה מותאמת אישית</h3>
            </div>
            <p className="text-muted-foreground">
              הבינה המלאכותית שלנו מתאימה את עצמה לסגנון הלמידה שלך ולרמת הידע
              שלך בכל נושא.
            </p>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <Users className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">קהילת תלמידים</h3>
            </div>
            <p className="text-muted-foreground">
              נוצר על ידי תלמידים שהבינו את הצרכים האמיתיים של לומדים כמוהם.
            </p>
          </Card>
        </div>

        <Card className="p-5">
          <div className="flex items-center gap-4 mb-4">
            <Heart className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold">הערכים שלנו</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center">
              <h4 className="text-base font-semibold mb-1">נגישות</h4>
              <p className="text-sm text-muted-foreground">
                חינוך איכותי לכל תלמיד
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-base font-semibold mb-1">חדשנות</h4>
              <p className="text-sm text-muted-foreground">
                טכנולוגיה מתקדמת לשירות הלמידה
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-base font-semibold mb-1">תמיכה</h4>
              <p className="text-sm text-muted-foreground">
                ליווי אישי לכל תלמיד
              </p>
            </div>
          </div>
        </Card>

        <div className="text-center mt-8">
          <Link href="/">
            <Button size="lg" className="text-base px-6 py-2">
              התחל ללמוד עכשיו
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
