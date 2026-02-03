import { useEmotionDetection } from "@/hooks/useEmotionDetection";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useEffect, forwardRef, useImperativeHandle } from "react";
import { Camera, CameraOff, AlertCircle, Loader } from "lucide-react";

interface EmotionDetectionWidgetProps {
  enabled?: boolean;
  autoStart?: boolean;
  onEmotionDetected?: (emotion: string, confidence: number) => void;
}

const emotionEmojis: Record<string, string> = {
  happy: "😊",
  neutral: "😐",
  bored: "😴",
  angry: "😠",
  confused: "🤔",
};

const emotionArabic: Record<string, string> = {
  happy: "سعيد",
  neutral: "محايد",
  bored: "ملل",
  angry: "غضب",
  confused: "حيرة",
};

export const EmotionDetectionWidget = forwardRef<
  { stopCamera: () => void },
  EmotionDetectionWidgetProps
>(({ enabled = false, autoStart = true, onEmotionDetected }, ref) => {
  const {
    videoRef,
    emotion,
    isLoading,
    error,
    cameraActive,
    startCamera,
    stopCamera,
  } = useEmotionDetection(enabled, 45000, autoStart);

  // Expose stopCamera method to parent component
  useImperativeHandle(ref, () => ({
    stopCamera,
  }), [stopCamera]);

  useEffect(() => {
    if (emotion && onEmotionDetected) {
      onEmotionDetected(emotion.emotion, emotion.confidence);
    }
  }, [emotion, onEmotionDetected]);

  if (!enabled) {
    return null;
  }

  return (
    <Card className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200 sticky top-24">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-lg">📷 تحليل المشاعر</h3>
          <p className="text-xs text-gray-600">تحليل فوري للمشاعر</p>
        </div>
        {emotion && (
          <div className="text-center">
            <div className="text-4xl mb-1">{emotionEmojis[emotion.emotion]}</div>
            <p className="text-xs font-bold">{emotionArabic[emotion.emotion]}</p>
            <p className="text-xs text-gray-600">{Math.round(emotion.confidence * 100)}%</p>
          </div>
        )}
      </div>

      {/* Camera Video */}
      <div className="relative mb-4 rounded-lg overflow-hidden bg-black aspect-video">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
          style={{ transform: "scaleX(-1)" }}
        />
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-70">
            <div className="text-center">
              <Loader className="w-8 h-8 text-white mx-auto mb-2 animate-spin" />
              <p className="text-white text-xs">جاري التحميل...</p>
            </div>
          </div>
        )}
        {!cameraActive && !isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="text-center">
              <CameraOff className="w-12 h-12 text-white mx-auto mb-2" />
              <p className="text-white text-sm">الكاميرا معطلة</p>
            </div>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex gap-2">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-red-700">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-xs text-yellow-700">⏳ جاري تحميل نماذج الذكاء الاصطناعي...</p>
        </div>
      )}

      {/* Privacy Notice */}
      <div className="mb-4 p-3 bg-gray-50 border border-gray-200 rounded-lg">
        <p className="text-xs text-gray-600">
          🔒 <strong>الخصوصية:</strong> لا يتم حفظ الصور. تحليل محلي فقط.
        </p>
      </div>

      {/* Controls */}
      <div className="flex gap-2">
        {!cameraActive ? (
          <Button
            onClick={startCamera}
            disabled={isLoading}
            className="flex-1 flex items-center justify-center gap-2 text-xs h-9"
          >
            <Camera className="w-4 h-4" />
            تشغيل
          </Button>
        ) : (
          <Button
            onClick={stopCamera}
            variant="outline"
            className="flex-1 flex items-center justify-center gap-2 text-xs h-9"
          >
            <CameraOff className="w-4 h-4" />
            إيقاف
          </Button>
        )}
      </div>

      {/* Status Indicator */}
      <div className="mt-3 flex items-center gap-2 text-xs">
        <div className={`w-2 h-2 rounded-full ${cameraActive ? "bg-green-500 animate-pulse" : "bg-gray-400"}`} />
        <span className="text-gray-600">
          {cameraActive ? "الكاميرا نشطة" : "الكاميرا معطلة"}
        </span>
      </div>
    </Card>
  );
});

EmotionDetectionWidget.displayName = "EmotionDetectionWidget";
