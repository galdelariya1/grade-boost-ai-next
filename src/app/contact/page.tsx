"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MessageCircle, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="container mx-auto px-6 py-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold text-foreground mb-2">צור קשר</h1>
          <p className="text-lg text-muted-foreground">
            יש לך שאלה או הצעה? נשמח לשמוע ממך!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-5">
            <h2 className="text-xl font-semibold mb-4">שלח לנו הודעה</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">שם מלא</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-2"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email">כתובת אימייל</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-2"
                  required
                />
              </div>

              <div>
                <Label htmlFor="subject">נושא</Label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="mt-2"
                  required
                />
              </div>

              <div>
                <Label htmlFor="message">הודעה</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-2 min-h-[120px]"
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                שלח הודעה
              </Button>
            </form>
          </Card>

          <div className="space-y-4">
            <Card className="p-4">
              <div className="flex items-center gap-4 mb-3">
                <Mail className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">אימייל</h3>
              </div>
              <p className="text-muted-foreground">support@studybuddyai.com</p>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-4 mb-3">
                <MessageCircle className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">שאלות נפוצות</h3>
              </div>
              <p className="text-muted-foreground">
                מצא תשובות לשאלות הנפוצות ביותר במרכז העזרה שלנו
              </p>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-4 mb-3">
                <Phone className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">תמיכה טכנית</h3>
              </div>
              <p className="text-muted-foreground">
                זמינים בשעות העבודה: ראשון-חמישי, 9:00-17:00
              </p>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-4 mb-3">
                <MapPin className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">משרדים</h3>
              </div>
              <p className="text-muted-foreground">תל אביב, ישראל</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
