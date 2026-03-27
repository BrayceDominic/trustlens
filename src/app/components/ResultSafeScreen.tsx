import { useNavigate } from 'react-router';
import { ShieldCheck, CheckCircle2, BookOpen, ArrowLeft, Repeat, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

// ResultSafeScreen: displays peaceful safe analysis with trust scoring and guidance text.
// Uses premium dark-green accent styling and smooth entry transitions to indicate success.
export function ResultSafeScreen() {
  const navigate = useNavigate();
  const trustScore = 94;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#E8F8F0] via-[#D8F1E7] to-white pb-8">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-gray-100/50 px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
        <button
          onClick={() => navigate('/home')}
          className="p-2 hover:bg-gray-100 rounded-xl transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-[#111827]" strokeWidth={2.5} />
        </button>
        <h2 className="text-lg font-bold text-[#111827]">
          Analysis Result
        </h2>
      </div>

      <div className="px-6 py-6">
        {/* Status Badge */}
        <motion.div
          className="bg-white rounded-[24px] shadow-2xl shadow-emerald-500/18 border-2 border-[#0F4F36] p-8 mb-6 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/70 to-transparent pointer-events-none" />
          
          <motion.div
            className="flex items-center justify-center mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-green-500 rounded-full blur-2xl opacity-30"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <div className="relative w-20 h-20 bg-gradient-to-br from-green-50 to-green-100 rounded-full flex items-center justify-center shadow-lg">
                <ShieldCheck className="w-11 h-11 text-[#16A34A]" strokeWidth={2.5} />
              </div>
            </div>
          </motion.div>
          
          <motion.div
            className="text-center mb-6 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold text-[#0F4F36] mb-3 tracking-tight">
              Safe
            </h1>
            <p className="text-[#3E5F4D] font-semibold">
              No threats detected
            </p>
          </motion.div>

          {/* Trust Score Bar */}
          <motion.div
            className="mb-2 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <div className="flex justify-between text-sm mb-3">
              <span className="text-[#6B7280] font-bold">Trust Score</span>
              <span className="text-[#16A34A] font-bold text-lg">{trustScore}%</span>
            </div>
            <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80] rounded-full shadow-lg"
                initial={{ width: 0 }}
                animate={{ width: `${trustScore}%` }}
                transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Explanation Box */}
        <motion.div
          className="bg-white rounded-[20px] shadow-lg shadow-black/5 border border-gray-100/50 p-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-green-50 rounded-[14px] flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-6 h-6 text-[#16A34A]" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="font-bold text-[#111827] mb-2 text-lg">
                All Clear
              </h3>
              <p className="text-[#6B7280] leading-relaxed">
                No suspicious patterns detected. This content appears to be legitimate 
                and doesn't show any common signs of scams or phishing attempts.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Safety Indicators */}
        <motion.div
          className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-[20px] border border-green-100/80 p-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <h3 className="font-bold text-[#111827] mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#16A34A]" strokeWidth={2.5} />
            Safety Indicators
          </h3>
          <ul className="space-y-3">
            {[
              'No urgent language detected',
              'Verified sender information',
              'Secure URL structure',
              'No requests for sensitive data'
            ].map((indicator, index) => (
              <motion.li
                key={index}
                className="flex items-start gap-3 text-sm text-[#6B7280]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
              >
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" strokeWidth={2.5} />
                </div>
                <span className="font-medium">{indicator}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Info Box */}
        <motion.div
          className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-[20px] border border-green-100/80 p-5 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <p className="text-sm text-[#0F4F36] font-medium">
            <span className="font-bold">Tip:</span> Even safe content should be verified. 
            Always be cautious with personal information.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <motion.button
            onClick={() => navigate('/home')}
            className="w-full bg-gradient-to-r from-[#16A34A] to-[#059669] text-white py-5 rounded-[18px] font-bold shadow-xl shadow-green-500/25 hover:shadow-2xl hover:shadow-green-500/30 transition-all flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Repeat className="w-5 h-5" strokeWidth={2.5} />
            Analyze Another
          </motion.button>
          
          <motion.button
            onClick={() => navigate('/education')}
            className="w-full bg-gradient-to-br from-gray-50 to-white text-[#111827] py-5 rounded-[18px] font-bold shadow-md shadow-black/5 border border-gray-200 hover:shadow-lg transition-all flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <BookOpen className="w-5 h-5" strokeWidth={2.5} />
            Learn More About Safety
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
