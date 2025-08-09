"use client";
import { Card } from "@/components/ui/card";
import { Shield, Eye, Lock, UserCheck } from "lucide-react";

export default function Privacy() {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-3">
            מדיניות פרטיות
          </h1>
          <p className="text-lg text-muted-foreground">
            אנחנו מחויבים להגן על הפרטיות שלך ולשמור על המידע שלך בטוח
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            עדכון אחרון: 15 בינואר 2024
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <Shield className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">הגנה מקסימלית</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              אנחנו משתמשים בטכנולוגיות הצפנה מתקדמות כדי להגן על המידע שלך.
            </p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <Eye className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">שקיפות מלאה</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              אנחנו מספרים לך בדיוק איזה מידע אנחנו אוספים ואיך אנחנו משתמשים
              בו.
            </p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <Lock className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">שליטה שלך</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              אתה יכול לגשת, לעדכן או למחוק את המידע שלך בכל עת.
            </p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <UserCheck className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">הסכמה מודעת</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              אנחנו אוספים מידע רק עם הסכמתך המפורשת ולצרכים לגיטימיים.
            </p>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="text-xl font-semibold mb-3">
              איזה מידע אנחנו אוספים
            </h2>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div>
                <h4 className="font-medium text-foreground mb-1">מידע אישי:</h4>
                <p>שם, כתובת אימייל, כיתה ונתונים הדרושים לשירות.</p>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-1">
                  מידע על השימוש:
                </h4>
                <p>
                  אינטראקציות עם הפלטפורמה, שאלות ותשובות לצורך שיפור השירות.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-1">מידע טכני:</h4>
                <p>כתובת IP, סוג דפדפן ומידע טכני הדרוש לתפעול הפלטפורמה.</p>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-xl font-semibold mb-3">
              איך אנחנו משתמשים במידע
            </h2>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>מתן שירותי למידה מותאמים אישית</li>
              <li>שיפור איכות התשובות והמלצות הלמידה</li>
              <li>יצירת קשר בנושאים טכניים או עדכונים חשובים</li>
              <li>אנליזה סטטיסטית לשיפור השירות (ללא זיהוי אישי)</li>
              <li>הגנה מפני שימוש לרעה או פעילות חשודה</li>
            </ul>
          </Card>

          <Card className="p-5">
            <h2 className="text-xl font-semibold mb-3">הגנת המידע</h2>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                אנחנו מיישמים אמצעי אבטחה מתקדמים כולל הצפנה של כל הנתונים, גישה
                מוגבלת למידע רגיש, וניטור מתמיד למניעת פריצות.
              </p>
              <p>
                כל המידע מאוחסן בשרתים מאובטחים ואנחנו עומדים בתקני האבטחה
                הגבוהים ביותר.
              </p>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-xl font-semibold mb-3">הזכויות שלך</h2>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>זכות עיון - לקבל עותק של המידע שלך</li>
              <li>זכות תיקון - לעדכן או לתקן מידע שגוי</li>
              <li>זכות מחיקה - למחוק את החשבון והמידע שלך</li>
              <li>זכות להגבלת עיבוד - להגביל את השימוש במידע שלך</li>
              <li>זכות ניידות - לקבל את המידע שלך בפורמט נייד</li>
            </ul>
          </Card>

          <Card className="p-5">
            <h2 className="text-xl font-semibold mb-3">יצירת קשר</h2>
            <p className="text-sm text-muted-foreground">
              לשאלות בנושא פרטיות או לממש את הזכויות שלך, צור קשר איתנו בכתובת:{" "}
              <span className="font-medium text-foreground">
                {" "}
                privacy@studybuddyai.com
              </span>
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
