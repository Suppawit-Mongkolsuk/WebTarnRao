import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import productImage from '@/assets/3a99aaa88720a17393d73a70eac83dcbcd0b491b.png';

export function OriginStory() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const timelineData = [
    {
      time: 'เช้าตรู่',
      title: 'กรีดน้ำตาล',
      desc: 'กรีดดอกตาลในช่วงเวลาที่น้ำหวานมีคุณภาพดีที่สุด',
      image:
        'https://images.unsplash.com/photo-1717964291724-9fa92f4a6fb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWxtJTIwdHJlZSUyMHRhcHBpbmclMjBwcm9jZXNzJTIwd29ya2VyfGVufDF8fHx8MTc3MDczMTY0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      time: 'เช้า',
      title: 'เก็บเกี่ยว',
      desc: 'นำน้ำหวานที่ได้มาผ่านการคัดสรรคุณภาพ',
      image:
        'https://images.unsplash.com/photo-1583184442258-1ae42ba36ebc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWxtJTIwc3VnYXIlMjB0cmFkaXRpb25hbCUyMGhhcnZlc3Rpbmd8ZW58MXx8fHwxNzcwNzMxNjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      time: 'กลางวัน',
      title: 'แปรรูป',
      desc: 'กระบวนการผลิตที่ทันสมัย รักษาคุณค่าทางโภชนาการ',
      image:
        'https://images.unsplash.com/photo-1565882916152-4e9c2cba84e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwcG90JTIwdHJhZGl0aW9uYWwlMjBzdWdhciUyMG1ha2luZ3xlbnwxfHx8fDE3NzA3MzE2NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      time: 'ถึงมือคุณ',
      title: 'ตาลทอง',
      desc: 'นมข้นหวานพรีเมียมที่พร้อมมอบความอร่อยให้คุณ',
      image: productImage,
    },
  ];

  return (
    <section
      id="origin"
      ref={containerRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle, #f59e0b 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div style={{ opacity }} className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl mb-6 bg-linear-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
              ต้นกำเนิดแห่งความหวาน
            </h2>
            <p className="text-xl text-zinc-400">จากต้นตาลโตนดอันทรงคุณค่า</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative overflow-hidden rounded-2xl">
                <motion.img
                  style={{ y }}
                  src="https://images.unsplash.com/photo-1639805855046-818d9159387b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWxtJTIwdHJlZSUyMHBsYW50YXRpb24lMjB0cm9waWNhbHxlbnwxfHx8fDE3NzAwNTMzMjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="สวนตาลโตนด"
                  className="w-full h-200 object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-transparent to-transparent" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <h3 className="text-3xl text-amber-400">ต้นตาลโตนด</h3>
                <p className="text-zinc-300 text-lg leading-relaxed">
                  ต้นตาลโตนดเป็นพืชเศรษฐกิจที่มีคุณค่าทางวัฒนธรรมและโภชนาการมายาวนาน
                  ทุกส่วนของต้นตาลสามารถนำมาใช้ประโยชน์ได้
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-3xl text-amber-400">น้ำหวานบริสุทธิ์</h3>
                <p className="text-zinc-300 text-lg leading-relaxed">
                  น้ำตาลโตนดได้จากการกรีดดอกตาลเพศผู้ในช่วงเช้าตรู่
                  เมื่อน้ำหวานไหลลงมาในภาชนะจะมีสีใสและรสชาติหวานธรรมชาติ
                  ที่บริสุทธิ์ที่สุด
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-3xl text-amber-400">กระบวนการพิถีพิถัน</h3>
                <p className="text-zinc-300 text-lg leading-relaxed">
                  เราคัดสรรเฉพาะน้ำตาลโตนดคุณภาพเยี่ยม นำมาผ่านกระบวนการผลิต
                  ที่ละเอียดอ่อน เพื่อสร้างสรรค์นมข้นหวานพรีเมียมที่เต็มไปด้วย
                  เอกลักษณ์และคุณค่า
                </p>
              </div>
            </motion.div>
          </div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Desktop: centered line, Mobile: left-aligned line */}
            <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 h-full w-px bg-linear-to-b from-amber-500 via-amber-600 to-transparent" />

            <div className="space-y-16">
              {timelineData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center gap-4 md:gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Mobile: content always on the right, Desktop: alternating sides */}
                  <div
                    className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} order-2 md:order-0`}
                  >
                    <div className="inline-block px-4 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full mb-3">
                      <span className="text-amber-400 text-sm">
                        {item.time}
                      </span>
                    </div>
                    <h4 className="text-2xl text-amber-300 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-zinc-400 mb-4">{item.desc}</p>

                    {/* Image for each timeline item */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="relative overflow-hidden rounded-xl mt-4 group"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-zinc-950/80 via-transparent to-transparent" />
                      <div className="absolute inset-0 border-2 border-amber-500/0 group-hover:border-amber-500/30 transition-all duration-300 rounded-xl" />
                    </motion.div>
                  </div>

                  {/* Timeline dot */}
                  <div className="relative order-1 md:order-0 shrink-0">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-4 h-4 bg-amber-500 rounded-full border-4 border-zinc-950 relative z-10"
                    />
                  </div>

                  {/* Desktop: empty space for alternating layout, Mobile: hidden */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
