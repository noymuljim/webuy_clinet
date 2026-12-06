import { 
  FaShoppingBag, 
  FaClock, 
  FaPercentage, 
  FaLeaf, 
  FaShieldAlt, 
  FaTruck, 
  FaArrowRight 
} from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi2';

const About = () => {
  const stats = [
    { label: 'Time Saved', value: '90%', description: 'Compared to traditional market visits' },
    { label: 'Average Savings', value: '15%', description: 'On your monthly grocery budget' },
    { label: 'Organic & Fresh', value: '100%', description: 'Sourced directly from trusted farms' },
    { label: 'Happy Families', value: '10K+', description: 'Relying on us for monthly essentials' },
  ];

  const values = [
    {
      icon: <FaClock className="w-6 h-6 text-emerald-600" />,
      title: 'Save 90% of Your Time',
      description: 'Skip traffic, long queues, and heavy bags. Order your entire monthly bazaar in just a single click.'
    },
    {
      icon: <FaPercentage className="w-6 h-6 text-amber-500" />,
      title: 'Save 15% on Every Order',
      description: 'Direct sourcing allows us to pass real wholesale savings straight to your household budget.'
    },
    {
      icon: <FaLeaf className="w-6 h-6 text-emerald-600" />,
      title: 'Pure & Authentic Quality',
      description: 'From premium Khorma dates to daily staples, every item undergoes strict freshness checks.'
    },
    {
      icon: <FaTruck className="w-6 h-6 text-emerald-600" />,
      title: 'Doorstep Reliability',
      description: 'Carefully packed and delivered right on schedule, ensuring zero hassle for your family.'
    }
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-slate-800 font-sans selection:bg-emerald-200">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 text-white py-24 px-6">
        {/* Subtle decorative background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-amber-300 text-sm font-medium mb-6">
            <HiSparkles className="w-4 h-4" />
            <span>এক ক্লিকেই মাসের বাজার • Your Monthly Bazaar in One Click</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
            Reimagining Everyday <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-200">
              Grocery Shopping
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-emerald-100/90 leading-relaxed mb-10">
            At <strong className="text-white font-semibold">WeBuy</strong>, we believe shopping for your home shouldn’t cost your precious time or hard-earned money. We bring pure, fresh, and affordable essentials straight to your doorstep.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-8 py-3.5 rounded-full transition-all shadow-lg shadow-amber-400/20 cursor-pointer">
              <FaShoppingBag className="w-4 h-4" />
              <span>Explore Popular Products</span>
            </button>
            <button className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-8 py-3.5 rounded-full transition-all backdrop-blur-sm cursor-pointer">
              <span>How It Works</span>
              <FaArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="max-w-6xl mx-auto px-6 -mt-12 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/60 border border-slate-100 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="text-3xl md:text-4xl font-black text-emerald-700 mb-1">
                {stat.value}
              </div>
              <div className="text-base font-bold text-slate-900 mb-1">
                {stat.label}
              </div>
              <p className="text-sm text-slate-500">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story / Mission Section */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-tr from-emerald-800 to-teal-700 p-8 text-white shadow-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-300/30 flex items-center justify-center">
                  <FaShieldAlt className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Our Quality Promise</h3>
                  <p className="text-emerald-200 text-sm">100% Natural & Fresh</p>
                </div>
              </div>

              <blockquote className="text-xl font-medium leading-relaxed text-emerald-50 mb-8">
                "We started WeBuy with a simple goal: give families back their weekends while ensuring every grain, spice, and fruit on their table is pure and fairly priced."
              </blockquote>

              <div className="pt-6 border-t border-white/15 flex items-center justify-between text-sm text-emerald-200">
                <span>Trusted across Bangladesh</span>
                <span className="font-semibold text-amber-300">Est. WeBuy</span>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              Smarter Shopping Built Around Your Busy Life
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Managing a household takes effort, and traditional grocery runs eat up hours of valuable family time. WeBuy bridges the gap between farm-fresh quality and modern convenience.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              By partnering directly with growers and trusted producers, we eliminate unnecessary middlemen—keeping prices consistently lower while maintaining strict quality standards on everything from daily pantry staples to seasonal specialties.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="bg-white py-24 px-6 border-t border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">
              Designed for Value, Freshness & Speed
            </h2>
            <p className="text-slate-600">
              Every part of our experience is crafted to make your monthly shopping effortless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((item, idx) => (
              <div 
                key={idx} 
                className="flex gap-5 p-7 rounded-2xl bg-stone-50 border border-stone-200/70 hover:border-emerald-300 hover:bg-emerald-50/30 transition-colors"
              >
                <div className="shrink-0 w-12 h-12 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="rounded-3xl bg-gradient-to-r from-emerald-900 to-emerald-800 p-10 md:p-14 text-center text-white shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Save Time & Money on Your Next Bazaar?
          </h2>
          <p className="text-emerald-100 max-w-xl mx-auto mb-8 text-lg">
            Join thousands of smart shoppers enjoying fresh groceries delivered straight to their door.
          </p>
          <button className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-8 py-4 rounded-full transition-all shadow-lg cursor-pointer">
            Start Shopping Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;