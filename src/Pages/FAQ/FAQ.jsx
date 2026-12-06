import { useState } from 'react';
import { 
  FaChevronDown, 
  FaSearch, 
  FaQuestionCircle, 
  FaPhoneAlt, 
  FaWhatsapp,
  FaShippingFast,
  FaShieldAlt,
  FaWallet,
  FaUndoAlt
} from 'react-icons/fa';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { name: 'All', icon: <FaQuestionCircle className="w-4 h-4" /> },
    { name: 'Orders & Delivery', icon: <FaShippingFast className="w-4 h-4" /> },
    { name: 'Product Quality', icon: <FaShieldAlt className="w-4 h-4" /> },
    { name: 'Payments & Savings', icon: <FaWallet className="w-4 h-4" /> },
    { name: 'Returns & Refunds', icon: <FaUndoAlt className="w-4 h-4" /> },
  ];

  const faqData = [
    {
      category: 'Orders & Delivery',
      question: 'How fast will my monthly bazaar be delivered?',
      answer: 'Orders placed before 2:00 PM are delivered the very same day within city limits. Orders placed after 2:00 PM are scheduled for the next morning slot so your groceries arrive fresh and right on time.'
    },
    {
      category: 'Payments & Savings',
      question: 'How does WeBuy help me save 15% on my groceries?',
      answer: 'We source grains, spices, dates, and daily essentials directly from farms and trusted producers—cutting out middlemen and wholesale markups so you get authentic products at up to 15% lower prices than traditional retail markets.'
    },
    {
      category: 'Product Quality',
      question: 'Are your dates and organic products 100% natural and fresh?',
      answer: 'Yes. Every batch of our premium Khorma dates, pulses, and pantry staples undergoes strict quality and freshness checks before packaging. We never use artificial preservatives or polish.'
    },
    {
      category: 'Payments & Savings',
      question: 'What payment methods do you accept?',
      answer: 'We support Cash on Delivery (COD), bKash, Nagad, Rocket, and all major debit/credit cards. You can also pay digitally at your doorstep upon inspecting your order.'
    },
    {
      category: 'Returns & Refunds',
      question: 'What if I receive a damaged item or am unsatisfied with quality?',
      answer: 'Your satisfaction is guaranteed. You can check your items right at the time of delivery and return any product on the spot with zero questions asked—or contact our support team within 24 hours for an instant replacement or refund.'
    },
    {
      category: 'Orders & Delivery',
      question: 'Is there a minimum order amount for free delivery?',
      answer: 'Orders over ৳1,500 qualify for completely free doorstep delivery. For smaller orders, a flat minimal delivery charge applies depending on your zone.'
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const filteredFAQs = faqData.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-stone-50 text-slate-800 font-sans selection:bg-emerald-200">
      {/* Header / Search Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 text-white py-20 px-6">
        <div className="absolute top-0 right-1/4 w-[600px] h-[300px] bg-amber-400/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 text-sm font-medium mb-4">
            Help Center & Support
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-emerald-100/90 text-lg max-w-2xl mx-auto mb-8">
            Everything you need to know about ordering your monthly bazaar, product freshness, delivery timings, and savings with <strong className="text-white">WeBuy</strong>.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <FaSearch className="w-4 h-4 text-slate-400 absolute left-5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions (e.g., delivery, payment, returns)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-5 py-4 rounded-2xl bg-white text-slate-800 placeholder-slate-400 shadow-xl focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => {
                  setSelectedCategory(cat.name);
                  setActiveIndex(0);
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-800 text-white shadow-md shadow-emerald-900/20'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-emerald-300 hover:text-emerald-800'
                }`}
              >
                {cat.icon}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((item, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-white border-emerald-400 shadow-lg shadow-emerald-900/5'
                      : 'bg-white border-slate-200/80 hover:border-emerald-300'
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer"
                  >
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 block mb-1">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900">
                        {item.question}
                      </h3>
                    </div>
                    <div
                      className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-emerald-800 text-amber-300'
                          : 'bg-stone-100 text-slate-500'
                      }`}
                    >
                      <FaChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-100">
                      <p className="pt-4">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-14 bg-white rounded-2xl border border-slate-200">
              <p className="text-slate-500 text-lg mb-3">
                No matching questions found for "{searchQuery}".
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="text-emerald-700 font-semibold hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* Still Have Questions Card */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-emerald-900 to-teal-900 p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-2xl font-bold mb-2">Still have questions?</h3>
            <p className="text-emerald-100/90">
              Our support team is available daily from 9:00 AM to 10:00 PM to help with your order.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="tel:01700000000"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-6 py-3.5 rounded-full transition-all shadow-md"
            >
              <FaPhoneAlt className="w-4 h-4" />
              <span>Call Us</span>
            </a>
            <a
              href="https://wa.me/8801700000000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/20 font-semibold px-6 py-3.5 rounded-full transition-all backdrop-blur-sm"
            >
              <FaWhatsapp className="w-5 h-5 text-emerald-300" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;