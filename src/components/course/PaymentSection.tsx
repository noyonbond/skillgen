import { useState, useEffect } from "react";
import { AlarmClock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PaymentSectionProps {
  price: string;
  originalPrice: string;
}

const PaymentSection = ({ price, originalPrice }: PaymentSectionProps) => {
  // Countdown Timer
  const [timeLeft, setTimeLeft] = useState(() => {
    const storedEndTime = localStorage.getItem('paymentOfferEndTime');
    if (storedEndTime) {
      const remaining = parseInt(storedEndTime) - Date.now();
      if (remaining > 0) {
        return remaining;
      }
    }
    const newEndTime = Date.now() + (2 * 24 + 3) * 60 * 60 * 1000;
    localStorage.setItem('paymentOfferEndTime', newEndTime.toString());
    return newEndTime - Date.now();
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const newTime = prev - 1000;
        if (newTime <= 0) {
          clearInterval(timer);
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle payment submission
    console.log("Payment form submitted:", formData);
  };

  return (
    <div id="payment-section" className="bg-card rounded-2xl shadow-xl border-2 border-dashed border-pink-200 dark:border-pink-800 p-6 md:p-8">
      {/* Countdown Timer */}
      <div className="bg-pink-50 dark:bg-pink-950/30 rounded-xl p-4 mb-8 border border-pink-200 dark:border-pink-800">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-pink-600 dark:text-pink-400 mb-1">
              <AlarmClock className="w-5 h-5" />
              <span className="font-bold">অফার শেষ হচ্ছে</span>
            </div>
            <p className="text-sm text-muted-foreground">
              দাম বেড়ে ৳{originalPrice} টাকা হওয়ার আগে এনরোল করুন
            </p>
          </div>
          <div className="flex gap-2">
            <div className="bg-card rounded-lg px-3 py-2 text-center shadow-sm border border-border min-w-[50px]">
              <div className="text-lg font-bold text-pink-600 dark:text-pink-400">
                {String(days).padStart(2, '0')}
              </div>
              <div className="text-xs text-muted-foreground">দিন</div>
            </div>
            <div className="bg-card rounded-lg px-3 py-2 text-center shadow-sm border border-border min-w-[50px]">
              <div className="text-lg font-bold text-pink-600 dark:text-pink-400">
                {String(hours).padStart(2, '0')}
              </div>
              <div className="text-xs text-muted-foreground">ঘণ্টা</div>
            </div>
            <div className="bg-card rounded-lg px-3 py-2 text-center shadow-sm border border-border min-w-[50px]">
              <div className="text-lg font-bold text-pink-600 dark:text-pink-400">
                {String(minutes).padStart(2, '0')}
              </div>
              <div className="text-xs text-muted-foreground">মিনিট</div>
            </div>
            <div className="bg-card rounded-lg px-3 py-2 text-center shadow-sm border border-border min-w-[50px]">
              <div className="text-lg font-bold text-pink-600 dark:text-pink-400">
                {String(seconds).padStart(2, '0')}
              </div>
              <div className="text-xs text-muted-foreground">সেকেন্ড</div>
            </div>
          </div>
        </div>
      </div>

      {/* Form Header */}
      <h2 className="text-2xl font-bold text-center mb-8">তথ্য দিয়ে জয়েন করুন</h2>

      {/* Payment Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-pink-600 dark:text-pink-400">
            নাম <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="আপনার নাম"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="h-12 bg-background"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-pink-600 dark:text-pink-400">
            ইমেইল <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="আপনার ইমেইল"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="h-12 bg-background"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="mobile" className="text-pink-600 dark:text-pink-400">
            মোবাইল নাম্বার <span className="text-destructive">*</span>
          </Label>
          <Input
            id="mobile"
            type="tel"
            placeholder="আপনার মোবাইল নাম্বার"
            value={formData.mobile}
            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
            required
            className="h-12 bg-background"
          />
        </div>

        {/* Payment Button */}
        <Button
          type="submit"
          className="w-full h-14 text-lg font-bold bg-pink-500 hover:bg-pink-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
        >
          পেমেন্ট করুন ৳ {price}
        </Button>

        {/* Trust Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-border bg-card">
            <Users className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Trusted by 3500+ Students</span>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PaymentSection;
