import { motion } from 'motion/react';
import { Leaf, Heart, Sparkles, Shield } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: Leaf,
      title: 'ธรรมชาติ 100%',
      desc: 'ไม่มีสารเจือปน ไม่มีน้ำตาลทรายเติม ได้จากน้ำตาลโตนดแท้',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Heart,
      title: 'ดีต่อสุขภาพ',
      desc: 'GI ต่ำ อุดมด้วยวิตามินและแร่ธาตุ เหมาะสำหรับผู้ที่ใส่ใจสุขภาพ',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: Sparkles,
      title: 'รสชาติเป็นเอกลักษณ์',
      desc: 'ความหวานละมุนพร้อมกลิ่นหอมคาราเมลธรรมชาติจากน้ำตาล',
      color: 'from-amber-500 to-yellow-500',
    },
    {
      icon: Shield,
      title: 'คุณภาพพรีเมียม',
      desc: 'ผ่านมาตรฐานการผลิต ปลอดภัย สะอาด ตรวจสอบได้',
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <section id="benefits" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-b from-zinc-950 via-amber-950/10 to-zinc-950" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl mb-6 bg-linear-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
            คุณค่าที่เหนือกว่า
          </h2>
          <p className="text-xl text-zinc-400">
            ประโยชน์ของน้ำตาลโตนดที่คุณควรรู้
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="relative bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-8 h-full hover:border-amber-500/50 transition-all duration-300">
                  {/* Glow effect on hover */}
                  <div
                    className={`absolute inset-0 bg-linear-to-br ${benefit.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}
                  />

                  <div
                    className={`w-16 h-16 bg-linear-to-br ${benefit.color} rounded-xl flex items-center justify-center mb-6 relative z-10`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl mb-4 text-amber-300">
                    {benefit.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional benefits section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1715941873444-e8ec67753c98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2NvbnV0JTIwc3VnYXIlMjBuYXR1cmFsJTIwb3JnYW5pY3xlbnwxfHx8fDE3NzAwNTMzMzB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="ประโยชน์ของน้ำตาลโตนด"
                className="w-full h-100 object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-transparent to-transparent" />
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl text-amber-400">
                ทำไมต้องเลือกน้ำตาลโตนด?
              </h3>

              <div className="space-y-4">
                {[
                  'ดัชนีน้ำตาล (GI) ต่ำกว่าน้ำตาลทรายธรรมดา',
                  'อุดมไปด้วยวิตามิน B, C และแร่ธาตุ',
                  'มีสารต้านอนุมูลอิสระ',
                  'ช่วยเพิ่มพลังงานอย่างต่อเนื่อง',
                  'รักษาสิ่งแวดล้อม เป็นมิตรกับโลก',
                  'สนับสนุนเกษตรกรไทย',
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-6 h-6 bg-amber-500/20 rounded-full flex items-center justify-center shrink-0 mt-1">
                      <div className="w-2 h-2 bg-amber-500 rounded-full" />
                    </div>
                    <p className="text-zinc-300 text-lg">{item}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
