import { useState } from "react";
import { Calendar, Clock, Truck, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguageContext } from "@/hooks/useLanguage";

interface DeliveryFlowProps {
  onConfirm: (date: string, timeSlot: string) => void;
  onCancel: () => void;
}

export function DeliveryFlow({ onConfirm, onCancel }: DeliveryFlowProps) {
  const { language } = useLanguageContext();
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");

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

  const canConfirm = selectedDate && selectedTimeSlot;

  return (
    <Card className="p-4 animate-in fade-in slide-in-from-bottom-2 duration-300" data-testid="delivery-flow">
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary">
          <Truck className="w-5 h-5" />
          <h3 className="font-semibold">
            {language === "ja" ? "配送日時を選択" : "Select Delivery Date & Time"}
          </h3>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">
              {language === "ja" ? "配送日" : "Delivery Date"}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {getNextDays().map((day) => (
              <Button
                key={day.value}
                variant={selectedDate === day.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedDate(day.value)}
                className="text-xs"
                data-testid={`date-${day.value}`}
              >
                {day.label}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">
              {language === "ja" ? "時間帯" : "Time Slot"}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {timeSlots.map((slot) => (
              <Button
                key={slot.value}
                variant={selectedTimeSlot === slot.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTimeSlot(slot.value)}
                className="text-xs"
                data-testid={`time-${slot.value}`}
              >
                {slot.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            onClick={onCancel}
            className="flex-1"
            data-testid="button-cancel-delivery"
          >
            {language === "ja" ? "キャンセル" : "Cancel"}
          </Button>
          <Button
            onClick={() => {
              const dateLabel = getNextDays().find(d => d.value === selectedDate)?.label || selectedDate;
              const timeLabel = timeSlots.find(t => t.value === selectedTimeSlot)?.label || selectedTimeSlot;
              onConfirm(dateLabel, timeLabel);
            }}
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
