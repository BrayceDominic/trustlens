import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Camera, MessageSquare, Link as LinkIcon, AlertTriangle, Mic, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

// HomeScreen: Main user dashboard for text/link input, quick actions, and navigation.
// Includes animated elements and high-contrast calls-to-action for premium UX.
export function HomeScreen() {
  const navigate = useNavigate();
  const [input, setInput] = useState('');

  const handleAnalyze = () => {
    if (input.trim()) {
      navigate('/loading', { state: { content: input } });
    }
  };

  const handleTryExample = () => {
    const exampleText = "URGENT: Your account has been suspended! Click here immediately to verify your identity and avoid permanent closure: bit.ly/verify-account-now. Act within 24 hours or lose access forever!";
    setInput(exampleText);
    setTimeout(() => {
      navigate('/loading', { state: { content: exampleText } });
    }, 500);
  };

  const quickActions = [
    {
      icon: MessageSquare,
      label: 'Check SMS',
      color: 'bg-gradient-to-br from-[#E9F7ED] to-[#CAF0DC]',
      iconColor: 'text-[#0F5A3F]',
      action: () => navigate('/check-sms')
    },
    {
      icon: LinkIcon,
      label: 'Check Link',
      color: 'bg-gradient-to-br from-[#E9F7ED] to-[#CAF0DC]',
      iconColor: 'text-[#0F5A3F]',
      action: () => navigate('/check-link')
    },
    {
      icon: AlertTriangle,
      label: 'Report Scam',
      color: 'bg-gradient-to-br from-[#E9F7ED] to-[#CAF0DC]',
      iconColor: 'text-[#0F5A3F]',
      action: () => navigate('/report-scam')
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EFFBF4] via-[#D9F0E2] to-white px-6 py-8">
      {/* Header */}
      <motion.div 
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-3xl font-bold text-[#0F3E2D] mb-1 tracking-tight">
              Hello, User
            </h1>
            <p className="text-[#264F3A] font-medium">
              Secure threat analysis and AI risk detection
            </p>
          </div>
          <motion.button
            onClick={() => navigate('/voice')}
            className="w-12 h-12 bg-gradient-to-br from-[#16A34A] to-[#059669] rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/30 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Mic className="w-5 h-5 text-white" strokeWidth={2.5} />
          </motion.button>
        </div>
      </motion.div>

      {/* Main Input Area */}
      <motion.div 
        className="mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <div className="bg-white rounded-[20px] shadow-lg shadow-black/5 border border-gray-100/50 overflow-hidden backdrop-blur-xl">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste message or URL here…"
            className="w-full h-40 px-5 py-5 text-[#111827] placeholder-[#9CA3AF] resize-none focus:outline-none bg-transparent"
          />
          {input && (
            <div className="px-5 pb-4">
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI-powered analysis ready</span>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Primary Button */}
      <motion.button
        onClick={handleAnalyze}
        className="w-full bg-gradient-to-r from-[#16A34A] to-[#059669] text-white py-4 rounded-[16px] font-semibold shadow-xl shadow-green-500/25 hover:shadow-2xl hover:shadow-green-500/30 transition-all mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!input.trim()}
        whileHover={{ scale: input.trim() ? 1.02 : 1 }}
        whileTap={{ scale: input.trim() ? 0.98 : 1 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Analyze Now
      </motion.button>

      {/* Secondary Buttons */}
      <motion.div 
        className="grid grid-cols-2 gap-3 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <motion.button 
          onClick={() => navigate('/scan-camera')}
          className="flex items-center justify-center gap-2 bg-white text-[#111827] py-4 rounded-[16px] font-semibold shadow-md shadow-black/5 border border-gray-100/50 hover:shadow-lg hover:border-gray-200 transition-all backdrop-blur-xl"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Camera className="w-5 h-5" strokeWidth={2.5} />
          Scan Camera
        </motion.button>
        <motion.button
          onClick={handleTryExample}
          className="flex items-center justify-center gap-2 bg-gradient-to-br from-[#F3F4F6] to-white text-[#111827] py-4 rounded-[16px] font-semibold shadow-md shadow-black/5 border border-gray-100/50 hover:shadow-lg hover:border-gray-200 transition-all backdrop-blur-xl"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Sparkles className="w-5 h-5" strokeWidth={2.5} />
          Try Example
        </motion.button>
      </motion.div>

      {/* Quick Actions */}
      <motion.div 
        className="mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <h3 className="text-xs font-bold text-[#6B7280] mb-4 uppercase tracking-wider">
          Quick Actions
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {quickActions.map((action, index) => (
            <motion.button
              key={index}
              onClick={action.action}
              className="flex flex-col items-center gap-3 bg-white p-5 rounded-[18px] shadow-md shadow-black/5 border border-gray-100/50 hover:shadow-lg hover:border-gray-200 transition-all backdrop-blur-xl"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`w-14 h-14 ${action.color} rounded-[14px] flex items-center justify-center shadow-sm`}>
                <action.icon className={`w-6 h-6 ${action.iconColor}`} strokeWidth={2.5} />
              </div>
              <span className="text-xs font-semibold text-[#111827] text-center leading-tight">
                {action.label}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Footer Badge */}
      <motion.div 
        className="text-center pt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-full border border-green-100/50">
          <Sparkles className="w-3.5 h-3.5 text-[#16A34A]" />
          <p className="text-xs font-semibold text-[#059669]">
            Powered by Advanced AI
          </p>
        </div>
      </motion.div>
    </div>
  );
}
