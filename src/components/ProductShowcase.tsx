import { motion } from 'motion/react';
import { useState } from 'react';
import productImage from '@/assets/3a99aaa88720a17393d73a70eac83dcbcd0b491b.png';
import { OrderModal } from './OrderModal';

export function ProductShowcase() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="product" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-linear-to-b from-zinc-950 via-zinc-900 to-zinc-950" />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-amber-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl mb-6 bg-linear-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
            ผลิตภัณฑ์ของเรา
          </h2>
          <p className="text-xl text-zinc-400">
            นมข้นหวานพรีเมียมจากน้ำตาลโตนดแท้
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Product Display */}
            <div className="relative">
              <img
                src={productImage}
                alt="ตาลทอง - นมข้นหวานจากน้ำตาลโตนด"
                className="w-full max-w-md mx-auto drop-shadow-2xl"
              />
            </div>

            {/* Product Details */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="inline-block px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full mb-4"
                >
                  <span className="text-amber-400">Premium Quality</span>
                </motion.div>

                <h3 className="text-4xl md:text-5xl mb-4 text-amber-300">
                  ตาลทอง
                </h3>
                <p className="text-2xl text-amber-500 mb-6">
                  นมข้นหวานจากน้ำตาลโตนด
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-2xl text-zinc-300">รายละเอียดผลิตภัณฑ์</h4>
                <div className="space-y-3 text-zinc-400">
                  <p className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-amber-500 rounded-full" />
                    ส่วนผสมหลัก: น้ำตาลโตนดแท้ 100%
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-amber-500 rounded-full" />
                    ไม่มีสารกันเสีย ไม่มีสีผสม
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-amber-500 rounded-full" />
                    เนื้อนุ่ม เข้มข้น ละมุนลิ้น
                  </p>
                  <p className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-amber-500 rounded-full" />
                    เหมาะสำหรับทำขนม เครื่องดื่ม หรือรับประทานโดยตรง
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'ขนาด', value: '200g' },
                  { label: 'GI Index', value: 'ต่ำ' },
                  { label: 'อายุ', value: '12 เดือน' },
                ].map((spec, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 text-center"
                  >
                    <div className="text-amber-400 text-sm mb-1">
                      {spec.label}
                    </div>
                    <div className="text-zinc-200 text-lg">{spec.value}</div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <button
                  className="w-full py-4 bg-linear-to-r from-amber-600 to-amber-500 rounded-xl text-lg hover:shadow-lg hover:shadow-amber-500/50 transition-shadow"
                  onClick={() => setIsModalOpen(true)}
                >
                  สอบถามข้อมูลเพิ่มเติม
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* How to use */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32"
        >
          <h3 className="text-3xl md:text-4xl text-center mb-12 text-amber-400">
            วิธีใช้งาน
          </h3>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { title: 'เครื่องดื่ม', desc: 'ผสมกับกาแฟ ชา หรือนมสด' },
              { title: 'ขนมหวาน', desc: 'ทำเค้ก คุกกี้ หรือของหวานไทย' },
              { title: 'ท็อปปิ้ง', desc: 'ราดบนขนมปัง แพนเค้ก หรือไอศกรีม' },
              { title: 'รับประทานตรง', desc: 'ชิมรสชาติเข้มข้นโดยตรง' },
            ].map((usage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-6 text-center hover:border-amber-500/50 transition-all"
              >
                <div className="w-12 h-12 bg-linear-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                  {index + 1}
                </div>
                <h4 className="text-xl text-amber-300 mb-2">{usage.title}</h4>
                <p className="text-zinc-400 text-sm">{usage.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Order Modal */}
      <OrderModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
