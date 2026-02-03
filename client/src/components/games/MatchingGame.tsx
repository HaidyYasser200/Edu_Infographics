import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

interface MatchingGameProps {
  pairs: MatchingPair[];
  onComplete: (score: number) => void;
}

export function MatchingGame({ pairs, onComplete }: MatchingGameProps) {
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string>("");

  const handleLeftClick = (id: string) => {
    setSelectedLeft(selectedLeft === id ? null : id);
    setFeedback("");
  };

  const handleRightClick = (rightText: string) => {
    if (!selectedLeft) return;

    const correctPair = pairs.find((p) => p.id === selectedLeft);
    if (correctPair && correctPair.right === rightText) {
      setMatches({ ...matches, [selectedLeft]: rightText });
      setFeedback("✅ صحيح!");
      setSelectedLeft(null);
    } else {
      setFeedback("❌ خاطئ، حاول مرة أخرى");
    }
  };

  const score = Math.round((Object.keys(matches).length / pairs.length) * 100);
  const isComplete = Object.keys(matches).length === pairs.length;

  const shuffledRight = [...pairs.map((p) => p.right)].sort(() => Math.random() - 0.5);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-3">
          <h3 className="font-bold mb-4">اختر من اليسار</h3>
          {pairs.map((pair) => (
            <button
              key={pair.id}
              onClick={() => handleLeftClick(pair.id)}
              className={`w-full p-4 text-right rounded-lg border-2 transition ${
                matches[pair.id]
                  ? "border-green-500 bg-green-50 cursor-not-allowed"
                  : selectedLeft === pair.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-blue-300"
              }`}
              disabled={!!matches[pair.id]}
            >
              <p className="font-medium">{pair.left}</p>
              {matches[pair.id] && <p className="text-sm text-green-600">✓ تم التوصيل</p>}
            </button>
          ))}
        </div>

        {/* Right Column */}
        <div className="space-y-3">
          <h3 className="font-bold mb-4">اختر من اليمين</h3>
          {shuffledRight.map((right, idx) => (
            <button
              key={idx}
              onClick={() => handleRightClick(right)}
              disabled={Object.values(matches).includes(right)}
              className={`w-full p-4 text-right rounded-lg border-2 transition ${
                Object.values(matches).includes(right)
                  ? "border-green-500 bg-green-50 cursor-not-allowed"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              <p className="font-medium">{right}</p>
            </button>
          ))}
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
          <span className="text-gray-600 mr-2">({Object.keys(matches).length}/{pairs.length})</span>
        </p>
      </Card>

      {/* Complete Button */}
      {isComplete && (
        <Button
          onClick={() => onComplete(score)}
          size="lg"
          className="w-full"
        >
          إنهاء اللعبة
        </Button>
      )}
    </div>
  );
}
