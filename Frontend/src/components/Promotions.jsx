import { Gift, Percent, Zap } from 'lucide-react';

export default function Promotions() {
  const promotions = [
    {
      id: 1,
      title: 'Mua 1 Tặng 1',
      description: 'Mua vé thứ Hai, thứ Ba được tặng 50%',
      icon: Gift,
      color: 'from-pink-600 to-red-600',
    },
    {
      id: 2,
      title: 'Giảm 30%',
      description: 'Khách hàng thành viên được giảm 30%',
      icon: Percent,
      color: 'from-blue-600 to-purple-600',
    },
    {
      id: 3,
      title: 'Ưu Đãi Hàng Tuần',
      description: 'Giảm giá vé mỗi tuần, lên tới 40%',
      icon: Zap,
      color: 'from-yellow-600 to-orange-600',
    },
  ];

  return (
    <section className="bg-gradient-to-r from-gray-800 to-gray-900 py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Khuyến Mãi & Ưu Đãi
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {promotions.map((promo) => {
            const Icon = promo.icon;
            return (
              <div
                key={promo.id}
                className={`bg-gradient-to-br ${promo.color} rounded-lg p-6 text-white hover:shadow-2xl transition transform hover:scale-105`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold">{promo.title}</h3>
                </div>
                <p className="text-white text-sm opacity-90">{promo.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
