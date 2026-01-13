import { useState } from "react";
import { Calendar, Clock, Truck, CheckCircle, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguageContext } from "@/hooks/useLanguage";

interface DeliveryFlowProps {
  onConfirm: (date: string, timeSlot: string) => void;
  onCancel: () => void;
}

export function DeliveryFlow({ onConfirm, onCancel }: DeliveryFlowProps) {
  const { language } = useLanguageContext();
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);

  const getNextDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 1; i <= 5; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dayNames = language === "ja" 
        ? ["日", "月", "火", "水", "木", "金", "土"]
        : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const monthDay = language === "ja"
        ? `${date.getMonth() + 1}/${date.getDate()}`
        : `${date.getMonth() + 1}/${date.getDate()}`;
      days.push({
        value: date.toISOString().split("T")[0],
        label: `${monthDay} (${dayNames[date.getDay()]})`,
      });
    }
    return days;
  };

  const timeSlots = language === "ja" ? [
    { value: "morning", label: "午前中 (8:00-12:00)" },
    { value: "afternoon", label: "午後 (12:00-17:00)" },
    { value: "evening", label: "夕方 (17:00-21:00)" },
  ] : [
    { value: "morning", label: "Morning (8:00-12:00)" },
    { value: "afternoon", label: "Afternoon (12:00-17:00)" },
    { value: "evening", label: "Evening (17:00-21:00)" },
  ];

  const processingSteps = language === "ja" ? [
    "在庫を確認しています...",
    "各ECサイトで最安値の商品を手配中...",
    "配送スケジュールを調整しています...",
    "もう少しで完了です..."
  ] : [
    "Let me check the inventory for you...",
    "Arranging items at the best prices...",
    "Coordinating your delivery schedule...",
    "Almost there..."
  ];

  const canConfirm = selectedDate && selectedTimeSlot;

  const handleConfirm = async () => {
    setIsProcessing(true);
    const dateLabel = getNextDays().find(d => d.value === selectedDate)?.label || selectedDate;
    const timeLabel = timeSlots.find(t => t.value === selectedTimeSlot)?.label || selectedTimeSlot;
    
    for (let i = 0; i < processingSteps.length; i++) {
      setProcessingStep(i);
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
    }
    
    onConfirm(dateLabel, timeLabel);
  };

  if (isProcessing) {
    return (
      <Card className="p-6 animate-in fade-in duration-300" data-testid="delivery-processing">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="relative">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
          </div>
          <div className="text-center">
            <p className="font-medium text-foreground">
              {processingSteps[processingStep]}
            </p>
            <div className="flex justify-center gap-1 mt-3">
              {processingSteps.map((_, index) => (
                <div 
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    index <= processingStep ? "bg-primary" : "bg-muted"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4 animate-in fade-in slide-in-from-bottom-2 duration-300" data-testid="delivery-flow">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Truck className="w-5 h-5 text-primary" />
          <span className="text-sm text-muted-foreground">
            {language === "ja" ? "ご希望の日時をお選びください" : "Choose your preferred time"}
          </span>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">
              {language === "ja" ? "配送日" : "Delivery Date"}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {getNextDays().map((day) => (
              <Button
                key={day.value}
                variant={selectedDate === day.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedDate(day.value)}
                className="text-xs h-8"
                data-testid={`date-${day.value}`}
              >
                {day.label}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">
              {language === "ja" ? "時間帯" : "Time Slot"}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {timeSlots.map((slot) => (
              <Button
                key={slot.value}
                variant={selectedTimeSlot === slot.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTimeSlot(slot.value)}
                className="text-xs h-8"
                data-testid={`time-${slot.value}`}
              >
                {slot.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <Button
            variant="outline"
            size="sm"
            onClick={onCancel}
            className="flex-1"
            data-testid="button-cancel-delivery"
          >
            {language === "ja" ? "キャンセル" : "Cancel"}
          </Button>
          <Button
            size="sm"
            onClick={handleConfirm}
            disabled={!canConfirm}
            className="flex-1 gap-2"
            data-testid="button-confirm-delivery"
          >
            <CheckCircle className="w-4 h-4" />
            {language === "ja" ? "注文を確定" : "Place Order"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
