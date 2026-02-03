import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface DragDropGameProps {
  question: string;
  items: string[];
  correctOrder: string[];
  onComplete: (score: number) => void;
}

export function DragDropGame({ question, items, correctOrder, onComplete }: DragDropGameProps) {
  const [orderedItems, setOrderedItems] = useState<string[]>([]);
  const [availableItems, setAvailableItems] = useState<string[]>(items);
  const [feedback, setFeedback] = useState<string>("");

  const handleDragStart = (e: React.DragEvent, item: string, source: "available" | "ordered") => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("item", item);
    e.dataTransfer.setData("source", source);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDropToOrdered = (e: React.DragEvent) => {
    e.preventDefault();
    const item = e.dataTransfer.getData("item");
    const source = e.dataTransfer.getData("source");

    if (source === "available") {
      setOrderedItems([...orderedItems, item]);
      setAvailableItems(availableItems.filter((i) => i !== item));
      setFeedback("");
    }
  };

  const handleDropToAvailable = (e: React.DragEvent, item: string) => {
    e.preventDefault();
    const source = e.dataTransfer.getData("source");

    if (source === "ordered") {
      setAvailableItems([...availableItems, item]);
      setOrderedItems(orderedItems.filter((i) => i !== item));
      setFeedback("");
    }
  };

  const handleSubmit = () => {
    if (orderedItems.length !== correctOrder.length) {
      setFeedback("❌ يجب ترتيب جميع العناصر");
      return;
    }

    const isCorrect = orderedItems.every((item, idx) => item === correctOrder[idx]);
    if (isCorrect) {
      setFeedback("✅ الترتيب صحيح!");
      setTimeout(() => onComplete(100), 1000);
    } else {
      setFeedback("❌ الترتيب غير صحيح، حاول مرة أخرى");
    }
  };

  const score = Math.round((orderedItems.length / correctOrder.length) * 100);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">{question}</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Available Items */}
        <div
          onDragOver={handleDragOver}
          onDrop={(e) => {
            e.preventDefault();
            const item = e.dataTransfer.getData("item");
            const source = e.dataTransfer.getData("source");
            if (source === "ordered") {
              handleDropToAvailable(e, item);
            }
          }}
          className="p-4 border-2 border-dashed border-gray-300 rounded-lg min-h-64 bg-gray-50"
        >
          <h3 className="font-bold mb-4">العناصر المتاحة</h3>
          <div className="space-y-2">
            {availableItems.map((item) => (
              <div
                key={item}
                draggable
                onDragStart={(e) => handleDragStart(e, item, "available")}
                className="p-3 bg-blue-100 border border-blue-300 rounded-lg cursor-move hover:bg-blue-200 transition"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Ordered Items */}
        <div
          onDragOver={handleDragOver}
          onDrop={handleDropToOrdered}
          className="p-4 border-2 border-dashed border-green-300 rounded-lg min-h-64 bg-green-50"
        >
          <h3 className="font-bold mb-4">الترتيب الصحيح</h3>
          <div className="space-y-2">
            {orderedItems.length === 0 && (
              <p className="text-gray-500 text-center py-8">اسحب العناصر هنا</p>
            )}
            {orderedItems.map((item, idx) => (
              <div
                key={item}
                draggable
                onDragStart={(e) => handleDragStart(e, item, "ordered")}
                className="p-3 bg-green-100 border border-green-300 rounded-lg cursor-move hover:bg-green-200 transition"
              >
                <span className="font-bold mr-2">{idx + 1}.</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Feedback */}
      {feedback && (
        <Card className="p-4 text-center bg-yellow-50 border-yellow-200">
          <p className="text-lg font-bold">{feedback}</p>
        </Card>
      )}

      {/* Score */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <p className="text-center">
          <span className="text-2xl font-bold text-blue-600">{score}%</span>
          <span className="text-gray-600 mr-2">({orderedItems.length}/{correctOrder.length})</span>
        </p>
      </Card>

      {/* Submit Button */}
      <Button
        onClick={handleSubmit}
        size="lg"
        className="w-full"
        disabled={orderedItems.length === 0}
      >
        تحقق من الإجابة
      </Button>
    </div>
  );
}
