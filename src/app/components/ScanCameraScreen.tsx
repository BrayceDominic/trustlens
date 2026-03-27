import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Camera, ScanLine, Image as ImageIcon, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export function ScanCameraScreen() {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      navigate('/loading', { state: { content: 'Scanned content from camera' } });
    }, 2000);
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
          Scan with Camera
        </h2>
      </div>

      <div className="px-6 py-8">
        {/* Camera Preview Area */}
        <motion.div
          className="relative mb-8 rounded-[24px] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-50 border-2 border-dashed border-gray-300"
          style={{ aspectRatio: '3/4' }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Camera Placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
            {isScanning ? (
              <motion.div
                className="text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <ScanLine className="w-16 h-16 text-[#16A34A] mx-auto mb-4" strokeWidth={2} />
                </motion.div>
                <p className="text-[#6B7280] font-semibold">Scanning...</p>
              </motion.div>
            ) : (
              <div className="text-center">
                <Camera className="w-20 h-20 text-gray-400 mx-auto mb-4" strokeWidth={1.5} />
                <p className="text-[#6B7280] font-medium">Camera preview</p>
                <p className="text-sm text-[#9CA3AF]">Position QR code or text in frame</p>
              </div>
            )}
          </div>

          {/* Scan Frame Overlay */}
          {!isScanning && (
            <div className="absolute inset-0 flex items-center justify-center p-12">
              <div className="w-full h-full border-4 border-[#16A34A] rounded-[20px] relative">
                {/* Corner decorations */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white -translate-x-1 -translate-y-1 rounded-tl-lg" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white translate-x-1 -translate-y-1 rounded-tr-lg" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white -translate-x-1 translate-y-1 rounded-bl-lg" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white translate-x-1 translate-y-1 rounded-br-lg" />
              </div>
            </div>
          )}
        </motion.div>

        {/* Scan Button */}
        <motion.button
          onClick={handleScan}
          disabled={isScanning}
          className="w-full bg-gradient-to-r from-[#16A34A] to-[#059669] text-white py-5 rounded-[18px] font-bold shadow-xl shadow-green-500/25 hover:shadow-2xl hover:shadow-green-500/30 transition-all mb-4 disabled:opacity-50 flex items-center justify-center gap-2"
          whileHover={{ scale: isScanning ? 1 : 1.02 }}
          whileTap={{ scale: isScanning ? 1 : 0.98 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Camera className="w-5 h-5" strokeWidth={2.5} />
          {isScanning ? 'Scanning...' : 'Capture & Analyze'}
        </motion.button>

        {/* Alternative Option */}
        <motion.button
          onClick={() => {}}
          className="w-full bg-white text-[#111827] py-5 rounded-[18px] font-bold shadow-md shadow-black/5 border border-gray-100/50 hover:shadow-lg transition-all flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <ImageIcon className="w-5 h-5" strokeWidth={2.5} />
          Upload from Gallery
        </motion.button>

        {/* Instructions */}
        <motion.div
          className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-[20px] p-6 border border-blue-100/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-blue-600" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="font-bold text-[#111827] mb-2">
                How to Scan
              </h3>
              <ul className="space-y-2 text-sm text-[#6B7280]">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">1.</span>
                  Point camera at suspicious message or QR code
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">2.</span>
                  Ensure text is clear and well-lit
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">3.</span>
                  Tap 'Capture & Analyze' button
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
