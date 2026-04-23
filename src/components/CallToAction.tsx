import { motion } from 'motion/react';
import { useState } from 'react';
import { OrderModal } from './OrderModal';

export function CallToAction() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1661316652267-c3d97b942336?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHBhbG0lMjBmb3Jlc3QlMjBzdW5zZXR8ZW58MXx8fHwxNzcwMDUzMzMwfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl mb-6 bg-linear-to-r from-amber-400 via-amber-200 to-amber-400 bg-clip-text text-transparent">
              ลิ้มรสความหวานแห่งธรรมชาติ
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-zinc-300 mb-12 leading-relaxed"
          >
            สัมผัสความหวานบริสุทธิ์จากน้ำตาลโตนดแท้<br />
            ที่ผสานความอร่อย คุณค่า และความพรีเมียม
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="px-10 py-4 bg-linear-to-r from-amber-600 to-amber-500 rounded-full text-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-shadow w-full sm:w-auto"
            >
              สั่งซื้อเลย
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="px-10 py-4 bg-zinc-800/50 border border-zinc-700 rounded-full text-lg hover:border-amber-500/50 transition-all backdrop-blur-sm w-full sm:w-auto"
            >
              ติดต่อเรา
            </motion.button>
          </motion.div>

          {/* Decorative elements */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '100%', label: 'ธรรมชาติ' },
              { number: '0', label: 'สารเคมี' },
              { number: 'GI ต่ำ', label: 'ดีต่อสุขภาพ' },
              { number: 'พรีเมียม', label: 'คุณภาพ' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              >
                <div className="text-3xl md:text-4xl text-amber-400 mb-2">{stat.number}</div>
                <div className="text-zinc-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 1 }}
        className="container mx-auto px-6 relative z-10 mt-32"
      >
        <div className="border-t border-zinc-800 pt-8 text-center">
          <div className="text-2xl mb-4 bg-linear-to-r from-amber-500 to-amber-200 bg-clip-text text-transparent">
            ตาลทอง
          </div>
          <p className="text-zinc-500 text-sm">
            © 2026 ตาลทอง - นมข้นหวานจากน้ำตาลโตนด. All rights reserved.
          </p>
        </div>
      </motion.div>

      {/* Order Modal */}
      <OrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}