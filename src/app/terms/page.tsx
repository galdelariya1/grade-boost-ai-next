"use client";
import { Card } from "@/components/ui/card";
import { FileText, AlertTriangle, Users, Gavel } from "lucide-react";

export default function Terms() {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-3">
            תנאי שימוש
          </h1>
          <p className="text-lg text-muted-foreground">
            תנאים והגבלות השימוש בפלטפורמת StudyBuddyAI
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            עדכון אחרון: 15 בינואר 2024
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <FileText className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">שימוש הוגן</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              השירות מיועד למטרות לימודיות בלבד ולשימוש אישי ולא מסחרי.
            </p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">אחריות משתמש</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              אתה אחראי לשימוש המתאים בפלטפורמה ולתוכן שאתה משתף.
            </p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <Users className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">קהילה בטוחה</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              אנחנו מחויבים לשמור על סביבת למידה בטוחה ומכבדת לכולם.
            </p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <Gavel className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">זכויות יוצרים</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              כל התוכן בפלטפורמה מוגן בזכויות יוצרים ואסור לעשות בו שימוש לא
              מורשה.
            </p>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="text-xl font-semibold mb-3">הסכמה לתנאים</h2>
            <p className="text-sm text-muted-foreground">
              השימוש בפלטפורמת StudyBuddyAI מהווה הסכמה מלאה לתנאי השימוש
              המפורטים כאן. אם אינך מסכים לתנאים אלה, אנא הימנע משימוש בשירות.
            </p>
          </Card>
          <Card className="p-5">
            <h2 className="text-xl font-semibold mb-3">השימוש המותר</h2>
            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-foreground mb-1">מותר:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>שימוש לצרכי לימוד ומחקר אקדמי</li>
                  <li>שאילת שאלות הוגנות ורלוונטיות</li>
                  <li>שיתוף המידע עם חברים לכיתה למטרות לימוד</li>
                  <li>הצעת משוב לשיפור השירות</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-1">אסור:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>שימוש מסחרי או למטרות רווח</li>
                  <li>ניסיון לפרוץ או לגשת למערכות ללא הרשאה</li>
                  <li>פרסום תוכן פוגעני, בלתי הולם או בלתי חוקי</li>
                  <li>העתקה או שכפול של התוכן ללא רשות</li>
                  <li>שימוש בשירות לעקיפת בחינות או מטלות</li>
                </ul>
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="text-xl font-semibold mb-3">אחריות וכללי התנהגות</h2>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                כמשתמש בפלטפורמה, אתה מתחייב להתנהג בכבוד ובמתינות. אנחנו שומרים
                לעצמנו את הזכות להשעות או לחסום משתמשים הפורעים את הכללים.
              </p>
              <p>
                השירות מועבר "כפי שהוא" ואיננו מתחייבים לדיוק מלא של כל התשובות.
                המשתמש אחראי לוודא את נכונות המידע לפני השימוש בו.
              </p>
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="text-xl font-semibold mb-3">הגבלת אחריות</h2>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                StudyBuddyAI לא תהיה אחראית לנזקים ישירים או עקיפים הנובעים
                משימוש או חוסר יכולת להשתמש בשירות.
              </p>
              <p>
                אנחנו עושים מאמץ למתן שירות רציף ואמין, אך איננו מתחייבים
                לזמינות של 100%.
              </p>
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="text-xl font-semibold mb-3">שינויים בתנאים</h2>
            <p className="text-sm text-muted-foreground">
              אנחנו שומרים לעצמנו את הזכות לעדכן את תנאי השימוש מעת לעת. שינויים
              יכנסו לתוקף לאחר פרסומם באתר. המשך השימוש בשירות לאחר השינויים
              מהווה הסכמה לתנאים המעודכנים.
            </p>
          </Card>
          <Card className="p-5">
            <h2 className="text-xl font-semibold mb-3">יצירת קשר</h2>
            <p className="text-sm text-muted-foreground">
              לשאלות או הבהרות בנושא תנאי השימוש, צור קשר איתנו בכתובת:{" "}
              <span className="font-medium text-foreground">
                {" "}
                legal@studybuddyai.com
              </span>
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
