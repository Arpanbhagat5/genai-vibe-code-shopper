import { useState } from "react";
import { Calendar, Clock, Truck, CheckCircle, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguageContext } from "@/hooks/useLanguage";

interface DeliveryFlowProps {
  onConfirm: (date: string, timeSlot: string) => void;
  onCancel: () => void;
  previousDelivery?: { date: string; time: string } | null;
}

export function DeliveryFlow({ onConfirm, onCancel, previousDelivery }: DeliveryFlowProps) {
  const { language } = useLanguageContext();
  const [showConfirmReuse, setShowConfirmReuse] = useState(!!previousDelivery);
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

  const handleReuseDelivery = async () => {
    if (previousDelivery) {
      setIsProcessing(true);
      for (let i = 0; i < processingSteps.length; i++) {
        setProcessingStep(i);
        await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
      }
      onConfirm(previousDelivery.date, previousDelivery.time);
    }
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

  if (showConfirmReuse && previousDelivery) {
    return (
      <Card className="p-4 animate-in fade-in slide-in-from-bottom-2 duration-300" data-testid="delivery-reuse-confirm">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">
              {language === "ja" ? "前回と同じ配送日時でよろしいですか？" : "Use the same delivery time as before?"}
            </span>
          </div>

          <div className="p-3 rounded-md bg-primary/5 border border-primary/20">
            <p className="text-sm">
              <span className="font-medium">{previousDelivery.date}</span>
              <span className="mx-2 text-muted-foreground">|</span>
              <span>{previousDelivery.time}</span>
            </p>
          </div>

          <div className="flex gap-2 pt-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowConfirmReuse(false)}
              className="flex-1"
              data-testid="button-different-delivery"
            >
              {language === "ja" ? "別の日時を選ぶ" : "Choose Different Time"}
            </Button>
            <Button
              size="sm"
              onClick={handleReuseDelivery}
              className="flex-1 gap-2"
              data-testid="button-reuse-delivery"
            >
              <CheckCircle className="w-4 h-4" />
              {language === "ja" ? "この日時で注文" : "Use This Time"}
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={onCancel}
            className="w-full text-xs text-muted-foreground"
            data-testid="button-cancel-delivery"
          >
            {language === "ja" ? "キャンセル" : "Cancel"}
          </Button>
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
