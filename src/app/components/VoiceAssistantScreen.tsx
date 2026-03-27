import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Mic, MicOff, Volume2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

// VoiceAssistantScreen: captures microphone input and displays AI analysis results.
// Uses a consistent premium theme and dynamic states for active/listening and response.
export function VoiceAssistantScreen() {
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [hasResponse, setHasResponse] = useState(false);

  const handleMicToggle = () => {
    if (!isListening) {
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        setHasResponse(true);
      }, 2000);
    } else {
      setIsListening(false);
    }
  };

  const handleReset = () => {
    setHasResponse(false);
    setIsListening(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F9FAFB] to-white">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-gray-100/50 px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
        <button
          onClick={() => navigate('/home')}
          className="p-2 hover:bg-gray-100 rounded-xl transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-[#111827]" strokeWidth={2.5} />
        </button>
        <h2 className="text-lg font-bold text-[#111827]">
          Voice Assistant
        </h2>
      </div>

      <div className="px-6 py-8 flex flex-col items-center justify-center min-h-[calc(100vh-72px)] relative">
        {/* Microphone Button */}
        <div className="mb-12 relative">
          <motion.button
            onClick={handleMicToggle}
            className={`relative w-36 h-36 rounded-full flex items-center justify-center transition-all shadow-2xl ${
              isListening 
                ? 'bg-gradient-to-br from-[#DC2626] to-[#B91C1C] shadow-red-500/40' 
                : 'bg-gradient-to-br from-[#16A34A] to-[#059669] shadow-green-500/30'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isListening ? (
              <>
                <MicOff className="w-14 h-14 text-white" strokeWidth={2.5} />
                {/* Pulse animations */}
                <motion.div
                  className="absolute inset-0 rounded-full border-4 border-[#DC2626]"
                  initial={{ scale: 1, opacity: 1 }}
                  animate={{ scale: 1.6, opacity: 0 }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                />
                <motion.div
                  className="absolute inset-0 rounded-full border-4 border-[#DC2626]"
                  initial={{ scale: 1, opacity: 1 }}
                  animate={{ scale: 1.6, opacity: 0 }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeOut",
                    delay: 0.5
                  }}
                />
              </>
            ) : (
              <Mic className="w-14 h-14 text-white" strokeWidth={2.5} />
            )}
          </motion.button>
        </div>

        {/* Status Text */}
        <motion.div
          className="text-center mb-8"
          key={isListening ? 'listening' : hasResponse ? 'complete' : 'ready'}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {isListening ? (
            <>
              <h2 className="text-3xl font-bold text-[#111827] mb-3">
                Listening…
              </h2>
              <p className="text-[#6B7280] font-medium">
                Speak your message or question
              </p>
            </>
          ) : hasResponse ? (
            <>
              <h2 className="text-3xl font-bold text-[#111827] mb-3">
                Analysis Complete
              </h2>
              <p className="text-[#6B7280] font-medium">
                Tap the microphone to try again
              </p>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-bold text-[#111827] mb-3">
                Voice Analysis
              </h2>
              <p className="text-[#6B7280] font-medium">
                Tap the microphone to start
              </p>
            </>
          )}
        </motion.div>

        {/* AI Response */}
        {hasResponse && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md"
          >
            <div className="bg-white rounded-[24px] shadow-2xl shadow-emerald-500/20 border-2 border-[#0F4F36] p-6 mb-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 to-transparent pointer-events-none" />
              
              <div className="flex items-start gap-4 mb-5 relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-green-50 to-green-100 rounded-[14px] flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Volume2 className="w-6 h-6 text-[#0F4F36]" strokeWidth={2.5} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[#0F4F36] mb-3 text-lg flex items-center gap-2">
                    Warning Detected
                  </h3>
                  <p className="text-[#111827] leading-relaxed font-medium">
                    "This message may be a scam. It contains urgent language 
                    and requests sensitive information, which are red flags for phishing attempts."
                  </p>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-emerald-50 to-green-100 rounded-[16px] p-4 border border-green-100 relative z-10">
                <p className="text-sm text-[#264F3A]">
                  <span className="font-bold text-[#0F4F36]">Risk Level:</span> High (87%)
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <motion.button
                onClick={() => navigate('/result-risk')}
                className="w-full bg-gradient-to-r from-[#16A34A] to-[#059669] text-white py-5 rounded-[18px] font-bold shadow-xl shadow-green-500/25 hover:shadow-2xl hover:shadow-green-500/30 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Full Report
              </motion.button>
              
              <motion.button
                onClick={handleReset}
                className="w-full bg-white text-[#111827] py-5 rounded-[18px] font-bold shadow-md shadow-black/5 border border-gray-200 hover:shadow-lg transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Analyze Another
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Instructions (only show when not listening and no response) */}
        {!isListening && !hasResponse && (
          <motion.div
            className="w-full max-w-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-white rounded-[20px] shadow-lg shadow-black/5 border border-gray-100/50 p-6">
              <h3 className="font-bold text-[#111827] mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#16A34A]" strokeWidth={2.5} />
                How it works
              </h3>
              <ul className="space-y-3 text-sm text-[#6B7280]">
                <motion.li
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <div className="w-7 h-7 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 text-[#16A34A] rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-sm">
                    1
                  </div>
                  <span className="font-medium pt-0.5">Tap the microphone button</span>
                </motion.li>
                <motion.li
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  <div className="w-7 h-7 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 text-[#16A34A] rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-sm">
                    2
                  </div>
                  <span className="font-medium pt-0.5">Read or describe the suspicious message</span>
                </motion.li>
                <motion.li
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <div className="w-7 h-7 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 text-[#16A34A] rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-sm">
                    3
                  </div>
                  <span className="font-medium pt-0.5">Get instant AI-powered analysis</span>
                </motion.li>
              </ul>
            </div>
          </motion.div>
        )}

        {/* Footer Badge */}
        <motion.div
          className="absolute bottom-8 left-0 right-0 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-full border border-green-100/50">
            <Sparkles className="w-3.5 h-3.5 text-[#16A34A]" />
            <p className="text-xs font-bold text-[#059669]">
              Powered by AI Voice Recognition
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
