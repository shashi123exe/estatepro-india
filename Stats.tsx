import { Building2, Users, TrendingUp, Award } from 'lucide-react';

const stats = [
  {
    icon: Building2,
    value: '2.5L+',
    label: 'Properties Listed',
    sub: 'Across 500+ Indian cities',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    icon: Users,
    value: '15L+',
    label: 'Happy Families',
    sub: 'Found their dream home',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
  {
    icon: TrendingUp,
    value: '₹48,000 Cr+',
    label: 'Transaction Value',
    sub: 'Facilitated in 2024',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
  {
    icon: Award,
    value: '#1',
    label: 'Trusted Platform',
    sub: 'India\'s most awarded PropTech',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
  },
];

export default function Stats() {
  return (
    <section className="py-16 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12">
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-2">By the Numbers</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            India's Real Estate Leader
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/8 transition-colors"
              >
                <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm font-semibold text-gray-300 mb-1">{stat.label}</p>
                <p className="text-xs text-gray-500">{stat.sub}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
