import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Link as LinkIcon, Search, Globe, Lock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export function CheckLinkScreen() {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');

  const handleAnalyze = () => {
    if (url.trim()) {
      navigate('/loading', { state: { content: url } });
    }
  };

  const recentLinks = [
    {
      url: 'https://amazon.com/deals',
      domain: 'amazon.com',
      status: 'safe',
      time: '5m ago'
    },
    {
      url: 'http://amaz0n-verify.tk/login',
      domain: 'amaz0n-verify.tk',
      status: 'danger',
      time: '15m ago'
    },
    {
      url: 'https://github.com/trending',
      domain: 'github.com',
      status: 'safe',
      time: '1h ago'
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
          Check Link
        </h2>
      </div>

      <div className="px-6 py-8">
        {/* URL Input */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <label className="block text-sm font-bold text-[#111827] mb-3">
            Enter URL to Verify
          </label>
          <div className="relative">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full px-5 py-5 pl-12 bg-white rounded-[16px] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20 focus:border-[#16A34A] transition-all shadow-sm"
            />
            <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" strokeWidth={2.5} />
          </div>
        </motion.div>

        <motion.button
          onClick={handleAnalyze}
          disabled={!url.trim()}
          className="w-full bg-gradient-to-r from-[#16A34A] to-[#059669] text-white py-5 rounded-[18px] font-bold shadow-xl shadow-green-500/25 hover:shadow-2xl hover:shadow-green-500/30 transition-all mb-8 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          whileHover={{ scale: url.trim() ? 1.02 : 1 }}
          whileTap={{ scale: url.trim() ? 0.98 : 1 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Search className="w-5 h-5" strokeWidth={2.5} />
          Verify Link
        </motion.button>

        {/* Security Checks Preview */}
        <motion.div
          className="mb-8 bg-white rounded-[20px] p-6 shadow-md shadow-black/5 border border-gray-100/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h3 className="font-bold text-[#111827] mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#16A34A]" strokeWidth={2.5} />
            Security Checks
          </h3>
          <div className="space-y-3">
            {[
              'SSL Certificate validation',
              'Domain reputation analysis',
              'Phishing pattern detection',
              'Malware & virus scan',
              'Redirect chain verification'
            ].map((check, index) => (
              <div key={index} className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] flex-shrink-0" strokeWidth={2.5} />
                <span className="text-[#6B7280]">{check}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Checks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h3 className="text-xs font-bold text-[#6B7280] mb-4 uppercase tracking-wider">
            Recent Checks
          </h3>
          <div className="space-y-3">
            {recentLinks.map((link, index) => (
              <motion.button
                key={index}
                onClick={() => setUrl(link.url)}
                className="w-full bg-white rounded-[16px] p-4 shadow-md shadow-black/5 border border-gray-100/50 hover:shadow-lg transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <LinkIcon className="w-4 h-4 text-[#6B7280] flex-shrink-0" strokeWidth={2.5} />
                    <span className="text-sm font-bold text-[#111827] truncate">
                      {link.domain}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {link.status === 'safe' ? (
                      <div className="flex items-center gap-1 px-2 py-1 bg-green-50 rounded-lg">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" strokeWidth={2.5} />
                        <span className="text-xs font-bold text-[#16A34A]">Safe</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 px-2 py-1 bg-red-50 rounded-lg">
                        <AlertTriangle className="w-3.5 h-3.5 text-[#DC2626]" strokeWidth={2.5} />
                        <span className="text-xs font-bold text-[#DC2626]">Risk</span>
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-xs text-[#9CA3AF] truncate pl-6">
                  {link.url}
                </p>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Warning Card */}
        <motion.div
          className="mt-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-[20px] p-5 border border-amber-100/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-amber-600" strokeWidth={2.5} />
            </div>
            <div>
              <h4 className="font-bold text-[#111827] mb-1">
                Never Click Suspicious Links
              </h4>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                Always verify URLs before clicking. Scammers often use similar-looking domains to trick users.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
