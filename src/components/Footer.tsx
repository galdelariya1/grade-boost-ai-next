"use client";
import Link from "next/link";
import { Info, Mail, Shield, FileText } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#F6F7FB] border-t border-[#E0E0E0] mt-auto">
      <div className="container mx-auto px-6 py-2">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-6">
            <Link
              href="/about"
              className="text-sm text-[#555] hover:text-primary transition-colors flex items-center gap-1.5"
            >
              <Info className="w-3.5 h-3.5" />
              אודות
            </Link>
            <Link
              href="/contact"
              className="text-sm text-[#555] hover:text-primary transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              צור קשר
            </Link>
            <Link
              href="/privacy"
              className="text-sm text-[#555] hover:text-primary transition-colors flex items-center gap-1.5"
            >
              <Shield className="w-3.5 h-3.5" />
              פרטיות
            </Link>
            <Link
              href="/terms"
              className="text-sm text-[#555] hover:text-primary transition-colors flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              תנאי שימוש
            </Link>
          </div>
          <div className="text-sm text-[#555]">
            נוצר עבור תלמידים, על ידי תלמידים. © 2024 StudyBuddyAI.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
