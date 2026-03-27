import { useNavigate } from 'react-router';
import { 
  ArrowLeft, 
  Shield, 
  AlertCircle, 
  Lightbulb, 
  Lock,
  Eye,
  MessageSquare,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';

export function EducationScreen() {
  const navigate = useNavigate();

  const educationCards = [
    {
      icon: AlertCircle,
      title: 'How to Detect Scams',
      description: 'Learn the warning signs of phishing and fraudulent messages',
      color: 'from-red-50 to-rose-50',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
      borderColor: 'border-red-100'
    },
    {
      icon: Shield,
      title: 'Common Fraud Tricks',
      description: 'Understand tactics used by scammers to manipulate victims',
      color: 'from-orange-50 to-amber-50',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
      borderColor: 'border-orange-100'
    },
    {
      icon: Lightbulb,
      title: 'Tips for Online Safety',
      description: 'Best practices to protect yourself and your data online',
      color: 'from-green-50 to-emerald-50',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      borderColor: 'border-green-100'
    },
    {
      icon: Lock,
      title: 'Secure Your Accounts',
      description: 'Essential steps to keep your digital accounts protected',
      color: 'from-blue-50 to-cyan-50',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      borderColor: 'border-blue-100'
    },
    {
      icon: Eye,
      title: 'Spot Fake Websites',
      description: 'Identify phishing sites and malicious web pages',
      color: 'from-purple-50 to-violet-50',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      borderColor: 'border-purple-100'
    },
    {
      icon: MessageSquare,
      title: 'SMS & Email Scams',
      description: 'Recognize fraudulent messages and know how to respond',
      color: 'from-pink-50 to-rose-50',
      iconBg: 'bg-pink-100',
      iconColor: 'text-pink-600',
      borderColor: 'border-pink-100'
    }
  ];

  const quickTips = [
    'Never share passwords or PINs via email or text',
    'Verify sender identity before clicking links',
    'Use two-factor authentication whenever possible',
    'Keep your software and apps up to date',
    'Be skeptical of urgent or threatening messages'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F9FAFB] to-white pb-8">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-gray-100/50 px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-xl transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-[#111827]" strokeWidth={2.5} />
        </button>
        <h2 className="text-lg font-bold text-[#111827]">
          Learn to Stay Safe
        </h2>
      </div>

      <div className="px-6 py-6">
        {/* Hero Section */}
        <motion.div
          className="bg-gradient-to-br from-[#16A34A] via-[#059669] to-[#10B981] rounded-[24px] p-8 mb-6 text-white relative overflow-hidden shadow-2xl shadow-green-500/25"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <div className="flex items-start gap-4 mb-4 relative z-10">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-xl rounded-[16px] flex items-center justify-center flex-shrink-0 shadow-lg">
              <Shield className="w-7 h-7 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-2 tracking-tight">
                Stay Protected
              </h1>
              <p className="text-white/90 leading-relaxed font-medium">
                Knowledge is your best defense against online threats. 
                Explore our resources to become safer online.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Education Cards */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h3 className="text-xs font-bold text-[#6B7280] mb-4 uppercase tracking-wider">
            Security Topics
          </h3>
          <div className="space-y-3">
            {educationCards.map((card, index) => (
              <motion.button
                key={index}
                className={`w-full bg-gradient-to-br ${card.color} rounded-[18px] p-5 shadow-md shadow-black/5 border ${card.borderColor} hover:shadow-xl transition-all text-left`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.05, duration: 0.5 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 ${card.iconBg} rounded-[14px] flex items-center justify-center flex-shrink-0 shadow-sm`}>
                    <card.icon className={`w-7 h-7 ${card.iconColor}`} strokeWidth={2.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[#111827] mb-1.5">
                      {card.title}
                    </h4>
                    <p className="text-sm text-[#6B7280] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#9CA3AF] flex-shrink-0 mt-1" strokeWidth={2.5} />
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Quick Tips */}
        <motion.div
          className="bg-white rounded-[20px] shadow-lg shadow-black/5 border border-gray-100/50 p-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <h3 className="font-bold text-[#111827] mb-4 flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-[#F59E0B]" strokeWidth={2.5} />
            </div>
            Quick Safety Tips
          </h3>
          <ul className="space-y-3">
            {quickTips.map((tip, index) => (
              <motion.li
                key={index}
                className="flex items-start gap-3 text-sm text-[#6B7280]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.05, duration: 0.5 }}
              >
                <div className="w-7 h-7 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 text-[#16A34A] rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-sm">
                  {index + 1}
                </div>
                <span className="font-medium leading-relaxed pt-0.5">{tip}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-[20px] border border-blue-100/80 p-6 shadow-md shadow-black/5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div className="flex items-start gap-3 mb-5">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-blue-600" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="font-bold text-[#111827] mb-2">
                Need Help?
              </h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                If you've encountered a scam or suspicious content, report it immediately 
                to help protect others.
              </p>
            </div>
          </div>
          <motion.button
            onClick={() => navigate('/report-scam')}
            className="w-full bg-gradient-to-r from-[#16A34A] to-[#059669] text-white py-4 rounded-[14px] font-bold hover:shadow-xl hover:shadow-green-500/25 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Report a Scam
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
