import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, AlertTriangle, Send, Upload, CheckCircle2, MessageSquare, Link as LinkIcon, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export function ReportScamScreen() {
  const navigate = useNavigate();
  const [scamType, setScamType] = useState('');
  const [description, setDescription] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (scamType && description) {
      setSubmitted(true);
      setTimeout(() => {
        navigate('/home');
      }, 3000);
    }
  };

  const scamTypes = [
    { value: 'phishing', label: 'Phishing Email/SMS', icon: Mail },
    { value: 'fake-link', label: 'Fake Website/Link', icon: LinkIcon },
    { value: 'impersonation', label: 'Impersonation', icon: MessageSquare },
    { value: 'financial', label: 'Financial Fraud', icon: AlertTriangle }
  ];

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#F9FAFB] to-white flex items-center justify-center px-6">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="w-24 h-24 bg-gradient-to-br from-[#16A34A] to-[#059669] rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-green-500/30"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={2.5} />
          </motion.div>
          <h2 className="text-2xl font-bold text-[#111827] mb-3">
            Report Submitted!
          </h2>
          <p className="text-[#6B7280] mb-2">
            Thank you for helping keep others safe
          </p>
          <p className="text-sm text-[#9CA3AF]">
            Redirecting to home...
          </p>
        </motion.div>
      </div>
    );
  }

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
          Report Scam
        </h2>
      </div>

      <div className="px-6 py-8">
        {/* Alert Banner */}
        <motion.div
          className="mb-6 bg-gradient-to-r from-red-50 to-orange-50 rounded-[20px] p-5 border border-red-100/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-red-600" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="font-bold text-[#111827] mb-1">
                Help Protect the Community
              </h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                Your report helps our AI learn and protect millions of users from similar threats.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Scam Type Selection */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <label className="block text-sm font-bold text-[#111827] mb-3">
            Type of Scam
          </label>
          <div className="grid grid-cols-2 gap-3">
            {scamTypes.map((type) => (
              <motion.button
                key={type.value}
                onClick={() => setScamType(type.value)}
                className={`p-4 rounded-[16px] border-2 transition-all text-left ${
                  scamType === type.value
                    ? 'border-[#16A34A] bg-green-50 shadow-lg shadow-green-500/10'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <type.icon
                  className={`w-6 h-6 mb-2 ${
                    scamType === type.value ? 'text-[#16A34A]' : 'text-[#6B7280]'
                  }`}
                  strokeWidth={2.5}
                />
                <span className={`text-sm font-bold ${
                  scamType === type.value ? 'text-[#16A34A]' : 'text-[#111827]'
                }`}>
                  {type.label}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Description */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <label className="block text-sm font-bold text-[#111827] mb-3">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the scam attempt in detail..."
            className="w-full h-40 px-5 py-4 bg-white rounded-[16px] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20 focus:border-[#16A34A] transition-all resize-none shadow-sm"
          />
        </motion.div>

        {/* Contact Info (Optional) */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <label className="block text-sm font-bold text-[#111827] mb-3">
            Contact Info (Optional)
          </label>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Email or phone number"
            className="w-full px-5 py-4 bg-white rounded-[16px] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20 focus:border-[#16A34A] transition-all shadow-sm"
          />
        </motion.div>

        {/* Attachment Button */}
        <motion.button
          className="w-full bg-white text-[#111827] py-4 rounded-[16px] font-bold shadow-md shadow-black/5 border border-gray-200 hover:shadow-lg transition-all mb-6 flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Upload className="w-5 h-5" strokeWidth={2.5} />
          Attach Screenshot (Optional)
        </motion.button>

        {/* Submit Button */}
        <motion.button
          onClick={handleSubmit}
          disabled={!scamType || !description}
          className="w-full bg-gradient-to-r from-[#16A34A] to-[#059669] text-white py-5 rounded-[18px] font-bold shadow-xl shadow-green-500/25 hover:shadow-2xl hover:shadow-green-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          whileHover={{ scale: scamType && description ? 1.02 : 1 }}
          whileTap={{ scale: scamType && description ? 0.98 : 1 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Send className="w-5 h-5" strokeWidth={2.5} />
          Submit Report
        </motion.button>

        {/* Privacy Notice */}
        <motion.div
          className="mt-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-[16px] p-4 border border-blue-100/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <p className="text-xs text-[#6B7280] text-center leading-relaxed">
            🔒 Your report is encrypted and anonymous. We never share personal information.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
