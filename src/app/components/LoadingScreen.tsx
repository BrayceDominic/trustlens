import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Shield, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function LoadingScreen() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Randomly decide between safe and high-risk result for demo
      const isHighRisk = Math.random() > 0.5;
      navigate(isHighRisk ? '/result-risk' : '/result-safe', {
        state: { content: location.state?.content }
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate, location]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F9FAFB] to-white flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background Effects */}
      <motion.div
        className="absolute top-1/4 left-10 w-64 h-64 bg-green-200/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <div className="flex flex-col items-center relative z-10">
        {/* Animated Shield */}
        <motion.div
          className="mb-8 relative"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-[#16A34A] to-[#059669] rounded-full blur-2xl opacity-30"
            animate={{
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="relative w-24 h-24 bg-gradient-to-br from-[#16A34A] to-[#059669] rounded-[24px] flex items-center justify-center shadow-2xl shadow-green-500/30"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <Shield className="w-12 h-12 text-white" strokeWidth={2.5} />
          </motion.div>
        </motion.div>
        
        <motion.h2
          className="text-2xl font-bold text-[#111827] mb-3 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          Analyzing content with AI…
        </motion.h2>
        
        <motion.p
          className="text-[#6B7280] text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          This may take a few seconds
        </motion.p>

        {/* Progress Steps */}
        <motion.div
          className="w-full max-w-xs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <div className="bg-white/80 backdrop-blur-xl rounded-[20px] p-5 shadow-lg shadow-black/5 border border-gray-100/50">
            {[
              { text: 'Scanning content', delay: 0 },
              { text: 'Checking patterns', delay: 0.8 },
              { text: 'Verifying sources', delay: 1.6 },
            ].map((step, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3 py-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: step.delay, duration: 0.5 }}
              >
                <motion.div
                  className="w-5 h-5 rounded-full bg-gradient-to-br from-[#16A34A] to-[#059669] flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: step.delay + 0.3, type: "spring" }}
                >
                  <Sparkles className="w-3 h-3 text-white" strokeWidth={3} />
                </motion.div>
                <span className="text-sm font-medium text-[#6B7280]">{step.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
