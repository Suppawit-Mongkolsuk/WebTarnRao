import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import qrCode from '@/assets/53f3a683d00799ebf49531ae1479a45a63107a4a.png';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OrderModal({ isOpen, onClose }: OrderModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative bg-zinc-900 border border-amber-500/30 rounded-2xl p-8 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-zinc-800 hover:bg-zinc-700 transition-colors"
              >
                <X className="w-5 h-5 text-zinc-400" />
              </button>

              {/* Content */}
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-3xl mb-2 bg-linear-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
                    สั่งซื้อ ตาลเรา
                  </h3>
                  <p className="text-zinc-400 mb-6">
                    สแกน QR Code เพื่อสั่งซื้อผ่าน LINE OA
                  </p>
                </motion.div>

                {/* QR Code */}
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3, type: 'spring' }}
                  className="relative mb-6"
                >
                  <div className="relative inline-block">
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-amber-500/20 blur-2xl rounded-2xl" />

                    {/* QR Code Image */}
                    <div className="relative bg-white p-4 rounded-2xl">
                      <img
                        src={qrCode}
                        alt="LINE OA QR Code"
                        className="w-full max-w-xs mx-auto"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Instructions */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-3"
                >
                  <p className="text-zinc-300">
                    📱 เปิดแอป LINE แล้วสแกน QR Code
                  </p>
                  <p className="text-zinc-400 text-sm">
                    หรือค้นหา ID:{' '}
                    <span className="text-amber-400">@talrao</span>
                  </p>
                </motion.div>

                {/* Decorative elements */}
                <div className="mt-6 pt-6 border-t border-zinc-800">
                  <div className="flex items-center justify-center gap-2 text-sm text-zinc-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span>พร้อมให้บริการ</span>
                  </div>
                </div>
              </div>

              {/* Animated corner decorations */}
              <motion.div
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-amber-500/30 rounded-tl-2xl"
              />
              <motion.div
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1,
                }}
                className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-amber-500/30 rounded-br-2xl"
              />
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
