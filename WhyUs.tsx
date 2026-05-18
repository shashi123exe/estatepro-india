import { ShieldCheck, Search, Headphones, FileText, TrendingUp, MapPin } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'RERA Verified Listings',
    desc: 'Every property is verified against RERA registration. Zero fake listings, zero scams.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
  {
    icon: Search,
    title: 'AI-Powered Search',
    desc: 'Our smart search understands your needs and surfaces the most relevant properties instantly.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: MapPin,
    title: 'Hyperlocal Insights',
    desc: 'Neighbourhood scores, metro distance, school ratings, and price trends for every locality.',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  {
    icon: TrendingUp,
    title: 'Live Market Data',
    desc: 'Real-time price indices and investment returns data so you always make informed decisions.',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
  },
  {
    icon: Headphones,
    title: '24/7 Expert Support',
    desc: 'Dedicated relationship managers for premium properties. We\'re with you every step.',
    color: 'text-cyan-600',
    bg: 'bg-cyan-50',
  },
  {
    icon: FileText,
    title: 'Zero Paperwork Hassle',
    desc: 'Digital agreements, e-stamping, and home loan assistance — all under one roof.',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
  },
];

export default function WhyUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-amber-600 text-sm font-semibold uppercase tracking-widest mb-2">
            Why EstatePro India
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
            The Smarter Way to Find Home
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto">
            We combine technology, trust, and transparency to make your real estate journey effortless.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300 bg-white"
              >
                <div className={`w-12 h-12 ${f.bg} ${f.color} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
