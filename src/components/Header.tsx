"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  BookOpen,
  ChevronDown,
  FileText,
  Brain,
  MoreHorizontal,
} from "lucide-react";

const Header = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const isChat = pathname === "/chat";

  const grade = searchParams.get("grade") || "";
  const subject = searchParams.get("subject") || "";
  const helpType = searchParams.get("helpType") || "";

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

  const getHelpTypeLabel = (value: string) => {
    return helpTypes.find((type) => type.value === value)?.label || value;
  };

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <header className="bg-white/70 backdrop-blur-md border-b border-[#E3E3E3] shadow-sm overflow-visible sticky top-0 z-50">
      <div className="container mx-auto px-6 py-2 min-h-[60px] flex items-center">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4">
            {isChat && grade && subject && helpType && (
              <div className="flex items-center gap-4">
                <DropdownMenu>
                  <DropdownMenuTrigger className="inline-flex">
                    <Badge
                      variant="secondary"
                      className="bg-secondary/50 cursor-pointer hover:bg-secondary/70 transition-colors flex items-center gap-1 text-base"
                    >
                      {grade}
                      <ChevronDown className="w-3 h-3" />
                    </Badge>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="z-[60] bg-popover border border-border shadow-lg min-w-[120px]"
                    sideOffset={5}
                  >
                    {grades.map((g) => (
                      <DropdownMenuItem
                        key={g}
                        onClick={() => updateParam("grade", g)}
                        className="cursor-pointer hover:bg-accent focus:bg-accent justify-end text-right"
                        data-rtl="true"
                      >
                        {g}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger className="inline-flex">
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:bg-accent/10 transition-colors flex items-center gap-1 text-base"
                    >
                      {subject}
                      <ChevronDown className="w-3 h-3" />
                    </Badge>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="z-[60] bg-popover border border-border shadow-lg min-w-[120px]"
                    sideOffset={5}
                  >
                    {subjects.map((s) => (
                      <DropdownMenuItem
                        key={s}
                        onClick={() => updateParam("subject", s)}
                        className="cursor-pointer hover:bg-accent focus:bg-accent justify-end text-right"
                        data-rtl="true"
                      >
                        {s}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger className="inline-flex">
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:bg-accent/10 transition-colors flex items-center gap-1 bg-accent/20 text-base"
                    >
                      {getHelpTypeLabel(helpType)}
                      <ChevronDown className="w-3 h-3" />
                    </Badge>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="z-[60] bg-popover border border-border shadow-lg min-w-[120px]"
                    sideOffset={5}
                  >
                    {helpTypes.map((type) => (
                      <DropdownMenuItem
                        key={type.value}
                        onClick={() => updateParam("helpType", type.value)}
                        className="cursor-pointer hover:bg-accent focus:bg-accent justify-end text-right"
                        data-rtl="true"
                      >
                        {type.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </div>

          <Link
            href="/"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground flex items-center">
              StudyBuddyAI
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
