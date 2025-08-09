"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  HelpCircle,
  FileText,
  Brain,
  MoreHorizontal,
  User,
  MessageSquare,
  Library,
} from "lucide-react";

export default function Onboarding() {
  const [step, setStep] = useState<number>(1);
  const [grade, setGrade] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [helpType, setHelpType] = useState<string>("");
  const [addressType, setAddressType] = useState<string>("");
  const [customRequest, setCustomRequest] = useState<string>("");
  const router = useRouter();

  const handleContinue = () => {
    if (grade && subject && helpType && addressType) {
      setStep(2);
    }
  };

  const handleStartStudying = () => {
    const params = new URLSearchParams({
      grade,
      subject,
      helpType,
      addressType,
      ...(customRequest && ({ customRequest } as any)),
    });
    router.push(`/chat?${params.toString()}`);
  };

  const grades = [
    "כיתה א",
    "כיתה ב",
    "כיתה ג",
    "כיתה ד",
    "כיתה ה",
    "כיתה ו",
    "כיתה ז",
    "כיתה ח",
    "כיתה ט",
    "כיתה י",
    "כיתה יא",
    "כיתה יב",
  ];

  const subjects = [
    "מתמטיקה",
    "מדעים",
    "אנגלית",
    "היסטוריה",
    "גיאוגרפיה",
    "ביולוגיה",
    "כימיה",
    "פיזיקה",
    "ספרות",
    "כתיבה",
    "מדעי החברה",
    "אמנות",
    "מוזיקה",
    "אחר",
  ];

  const helpTypes = [
    { value: "homework", label: "שיעורי הבית", icon: FileText },
    { value: "study", label: "חומר הלימוד", icon: BookOpen },
    { value: "exam", label: "הכנה למבחן", icon: Brain },
    { value: "other", label: "אחר", icon: MoreHorizontal },
  ];

  const addressTypes = ["אתה", "את", "אתם", "אתן"];

  return (
    <div className="h-full flex items-center justify-center px-6" dir="rtl">
      <Card className="w-full max-w-md shadow-medium">
        {step === 1 ? (
          <>
            <CardHeader className="text-center space-y-3">
              <CardTitle className="text-xl font-bold">בואו נתחיל!</CardTitle>
              <CardDescription className="text-sm">
                ספר לנו קצת על עצמך כדי שנוכל לספק לך את העזרה הטובה ביותר
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label
                  htmlFor="grade"
                  className="text-sm font-medium flex items-center gap-2"
                >
                  <Library className="w-4 h-4" />
                  איזה כיתה את/ה
                </Label>
                <Select value={grade} onValueChange={setGrade}>
                  <SelectTrigger id="grade" className="h-10">
                    <SelectValue placeholder="בחר את הכיתה שלך" />
                  </SelectTrigger>
                  <SelectContent>
                    {grades.map((g) => (
                      <SelectItem key={g} value={g}>
                        {g}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="subject"
                  className="text-sm font-medium flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  איזה מקצוע נלמד היום
                </Label>
                <Select value={subject} onValueChange={setSubject}>
                  <SelectTrigger id="subject" className="h-10">
                    <SelectValue placeholder="בחר מקצוע" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="helpType"
                  className="text-sm font-medium flex items-center gap-2"
                >
                  <HelpCircle className="w-4 h-4" />
                  איך אוכל לעזור לך
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {helpTypes.map((type) => (
                    <Button
                      key={type.value}
                      variant={helpType === type.value ? "default" : "outline"}
                      size="sm"
                      className="h-12 flex flex-col items-center justify-center gap-1"
                      onClick={() => setHelpType(type.value)}
                    >
                      <type.icon className="w-4 h-4" />
                      <span className="text-xs">{type.label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="addressType"
                  className="text-sm font-medium flex items-center gap-2"
                >
                  <User className="w-4 h-4" />
                  איך לפנות אליך
                </Label>
                <Select value={addressType} onValueChange={setAddressType}>
                  <SelectTrigger id="addressType" className="h-10">
                    <SelectValue placeholder="בחר איך לפנות אליך" />
                  </SelectTrigger>
                  <SelectContent className="mr-0 pr-0">
                    {addressTypes.map((type) => (
                      <SelectItem
                        key={type}
                        value={type}
                        className="pr-3 text-right"
                      >
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-center">
                <Button
                  onClick={handleContinue}
                  disabled={!grade || !subject || !helpType || !addressType}
                  variant="default"
                  size="default"
                  className="w-1/2 mt-6"
                >
                  המשך
                </Button>
              </div>
            </CardContent>
          </>
        ) : (
          <>
            <CardHeader className="text-center space-y-3">
              <div className="w-12 h-12 bg-gradient-secondary rounded-xl flex items-center justify-center mx-auto">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-xl font-bold">התאמה אישית</CardTitle>
              <CardDescription className="text-sm">
                שתף/י אותנו מה יקל עליך בתהליך הלמידה
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label
                  htmlFor="customRequest"
                  className="text-sm font-medium flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  בקשה מותאמת אישית
                </Label>
                <Textarea
                  id="customRequest"
                  placeholder={
                    "דוגמאות:\nאשמח שתפנה אליי בכיתוב מנוקד.\nאבקש שתסביר לי צעד אחר צעד.\nאני יותר מבין חומר מסוכם.\nיש לי סיכול מספרים..."
                  }
                  value={customRequest}
                  onChange={(e) => setCustomRequest(e.target.value)}
                  className="h-32 resize-none"
                />
                <p className="text-xs text-muted-foreground">
                  כתוב כל דבר שיעזור לנו להתאים את הסיוע בצורה מושלמת עבורך
                </p>
              </div>

              <div className="flex justify-center">
                <Button
                  onClick={handleStartStudying}
                  variant="default"
                  size="default"
                  className="w-1/2 mt-6"
                >
                  התחל ללמוד
                </Button>
              </div>
            </CardContent>
          </>
        )}
      </Card>
    </div>
  );
}
