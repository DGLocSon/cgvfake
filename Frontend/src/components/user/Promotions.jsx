import { Gift, Percent, Lightning, ArrowRight } from '@phosphor-icons/react';
import { motion } from 'motion/react';

export default function Promotions() {
  const promotions = [
    {
      id: 1,
      title: 'Mua 1 Tặng 1',
      description: 'Mua vé thứ Hai, thứ Ba được tặng 50% giá trị vé tiếp theo.',
      icon: Gift,
      color: 'from-rose-500 to-rose-700',
      span: 'md:col-span-2 md:row-span-1',
    },
    {
      id: 2,
      title: 'Giảm 30%',
      description: 'Đặc quyền cho thành viên CGV Culture.',
      icon: Percent,
      color: 'from-blue-500 to-indigo-700',
      span: 'md:col-span-1 md:row-span-2',
    },
    {
      id: 3,
      title: 'Ưu Đãi Hàng Tuần',
      description: 'Flash sale mỗi thứ 4 hàng tuần.',
      icon: Lightning,
      color: 'from-amber-500 to-orange-700',
      span: 'md:col-span-2 md:row-span-1',
    },
  ];

  return (
    <section className="py-24 container mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="max-w-xl">
          <span className="text-brand font-bold tracking-widest uppercase text-xs mb-3 block">Ưu đãi độc quyền</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
            Khuyến Mãi <span className="text-white/40">& Ưu Đãi</span>
          </h2>
        </div>
        <button className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-medium group">
          XEM TẤT CẢ ƯU ĐÃI
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6">
        {promotions.map((promo) => {
          const Icon = promo.icon;
          return (
            <motion.div
              key={promo.id}
              whileHover={{ y: -5 }}
              className={`group relative overflow-hidden rounded-[2rem] p-8 text-white flex flex-col justify-between min-h-[240px] ${promo.span}`}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${promo.color} opacity-90 group-hover:opacity-100 transition-opacity`} />
              
              {/* Decorative Circle */}
              <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700" />

              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/20">
                  <Icon size={28} weight="fill" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-3">{promo.title}</h3>
                <p className="text-white/80 text-sm max-w-[240px] leading-relaxed">{promo.description}</p>
              </div>

              <div className="relative z-10 flex justify-end">
                <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20 hover:bg-white hover:text-brand transition-all active:scale-90">
                  <ArrowRight size={20} weight="bold" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
