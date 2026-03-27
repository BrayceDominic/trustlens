import { useNavigate } from 'react-router';
import { AlertTriangle, ShieldAlert, BookOpen, ArrowLeft, Ban, Flag, XCircle } from 'lucide-react';
import { motion } from 'motion/react';

// ResultRiskScreen: displays high-risk analysis with score bars, indicators and action buttons.
// Styled in premium green/white with subtle animations and accessible typography.
export function ResultRiskScreen() {
  const navigate = useNavigate();
  const riskScore = 87;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#E4F6EE] via-[#D4F0E6] to-white pb-8">
      {/* Header */}
      <div className="bg-white/85 backdrop-blur-xl border-b border-green-200/60 px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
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
          className="bg-white rounded-[24px] shadow-2xl shadow-emerald-500/20 border-2 border-[#0F4F36] p-8 mb-6 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 to-transparent pointer-events-none" />
          
          <motion.div
            className="flex items-center justify-center mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-red-500 rounded-full blur-2xl opacity-30"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <div className="relative w-20 h-20 bg-gradient-to-br from-red-50 to-red-100 rounded-full flex items-center justify-center shadow-lg">
                <ShieldAlert className="w-11 h-11 text-[#DC2626]" strokeWidth={2.5} />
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
              High Risk
            </h1>
            <p className="text-[#3E5F4D] font-semibold">
              Potential scam detected
            </p>
          </motion.div>

          {/* Risk Score Bar */}
          <motion.div
            className="mb-2 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <div className="flex justify-between text-sm mb-3">
              <span className="text-[#3E5F4D] font-bold">Risk Score</span>
              <span className="text-[#0F4F36] font-bold text-lg">{riskScore}%</span>
            </div>
            <div className="w-full h-4 bg-green-100 rounded-full overflow-hidden shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-[#0F4F36] via-[#10B981] to-[#6EE7B7] rounded-full shadow-lg"
                initial={{ width: 0 }}
                animate={{ width: `${riskScore}%` }}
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
            <div className="w-12 h-12 bg-red-50 rounded-[14px] flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-[#DC2626]" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="font-bold text-[#111827] mb-2 text-lg">
                Why is this risky?
              </h3>
              <p className="text-[#6B7280] leading-relaxed">
                This message uses urgency and requests money, which are common scam indicators. 
                The link appears suspicious and may lead to a phishing site designed to steal your information.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Risk Indicators */}
        <motion.div
          className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-[20px] border border-emerald-200 p-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <h3 className="font-bold text-[#0F4F36] mb-4 flex items-center gap-2">
            <XCircle className="w-5 h-5 text-[#0F4F36]" strokeWidth={2.5} />
            Risk Indicators
          </h3>
          <ul className="space-y-3">
            {[
              'Creates false sense of urgency',
              'Requests sensitive information',
              'Suspicious shortened URL',
              'Threatens account closure'
            ].map((flag, index) => (
              <motion.li
                key={index}
                className="flex items-start gap-3 text-sm text-[#3E5F4D]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
              >
                <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <XCircle className="w-4 h-4 text-[#0F4F36]" strokeWidth={2.5} />
                </div>
                <span className="font-medium">{flag}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <motion.button
            className="w-full bg-gradient-to-r from-[#0F4F36] to-[#10B981] text-white py-5 rounded-[18px] font-bold shadow-xl shadow-green-500/25 hover:shadow-2xl hover:shadow-green-500/35 transition-all flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Ban className="w-5 h-5" strokeWidth={2.5} />
            Block & Ignore
          </motion.button>
          
          <motion.button
            onClick={() => navigate('/report-scam')}
            className="w-full bg-white text-[#0F4F36] py-5 rounded-[18px] font-bold shadow-lg shadow-black/5 border-2 border-[#0F4F36] hover:bg-green-50 transition-all flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Flag className="w-5 h-5" strokeWidth={2.5} />
            Report Scam
          </motion.button>
          
          <motion.button
            onClick={() => navigate('/education')}
            className="w-full bg-gradient-to-br from-white to-[#F0FBF5] text-[#0F4F36] py-5 rounded-[18px] font-bold shadow-md shadow-black/5 border border-green-100 hover:shadow-lg transition-all flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <BookOpen className="w-5 h-5" strokeWidth={2.5} />
            Learn More
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
