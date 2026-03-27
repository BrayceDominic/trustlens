import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MessageSquare, Send, Shield, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function CheckSMSScreen() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');

  const handleAnalyze = () => {
    if (message.trim()) {
      navigate('/loading', { state: { content: message } });
    }
  };

  const recentSMS = [
    {
      sender: '+1 (555) 123-4567',
      preview: 'Your package delivery is scheduled for...',
      status: 'safe',
      time: '2m ago'
    },
    {
      sender: 'BANK-ALERT',
      preview: 'URGENT: Verify your account immediately...',
      status: 'danger',
      time: '1h ago'
    },
    {
      sender: '+1 (555) 987-6543',
      preview: 'Hi! Are we still meeting for lunch?',
      status: 'safe',
      time: '3h ago'
    }
  ];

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
          Check SMS
        </h2>
      </div>

      <div className="px-6 py-8">
        {/* Input Section */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <label className="block text-sm font-bold text-[#111827] mb-3">
            Sender's Number (Optional)
          </label>
          <input
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="w-full px-5 py-4 bg-white rounded-[16px] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20 focus:border-[#16A34A] transition-all shadow-sm"
          />
        </motion.div>

        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <label className="block text-sm font-bold text-[#111827] mb-3">
            Message Content
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Paste the SMS message here..."
            className="w-full h-40 px-5 py-4 bg-white rounded-[16px] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20 focus:border-[#16A34A] transition-all resize-none shadow-sm"
          />
        </motion.div>

        <motion.button
          onClick={handleAnalyze}
          disabled={!message.trim()}
          className="w-full bg-gradient-to-r from-[#16A34A] to-[#059669] text-white py-5 rounded-[18px] font-bold shadow-xl shadow-green-500/25 hover:shadow-2xl hover:shadow-green-500/30 transition-all mb-8 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          whileHover={{ scale: message.trim() ? 1.02 : 1 }}
          whileTap={{ scale: message.trim() ? 0.98 : 1 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Send className="w-5 h-5" strokeWidth={2.5} />
          Analyze SMS
        </motion.button>

        {/* Recent SMS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h3 className="text-xs font-bold text-[#6B7280] mb-4 uppercase tracking-wider">
            Recent SMS Analysis
          </h3>
          <div className="space-y-3">
            {recentSMS.map((sms, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setMessage(sms.preview);
                  setPhoneNumber(sms.sender);
                }}
                className="w-full bg-white rounded-[16px] p-4 shadow-md shadow-black/5 border border-gray-100/50 hover:shadow-lg transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#6B7280]" strokeWidth={2.5} />
                    <span className="text-sm font-bold text-[#111827]">
                      {sms.sender}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {sms.status === 'safe' ? (
                      <Shield className="w-4 h-4 text-[#16A34A]" strokeWidth={2.5} />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-[#DC2626]" strokeWidth={2.5} />
                    )}
                    <span className="text-xs text-[#9CA3AF]">{sms.time}</span>
                  </div>
                </div>
                <p className="text-sm text-[#6B7280] truncate">
                  {sms.preview}
                </p>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Info Card */}
        <motion.div
          className="mt-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-[20px] p-5 border border-green-100/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-green-600" strokeWidth={2.5} />
            </div>
            <div>
              <h4 className="font-bold text-[#111827] mb-1">
                Stay Protected
              </h4>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                Our AI analyzes message patterns, sender information, and content to detect potential scams and phishing attempts.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
