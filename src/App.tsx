import React, { useEffect } from 'react';
import { MapPin, Phone, Scissors, ShoppingBag, Star, MessageCircle, ArrowRight, Palette, Tag, ShieldCheck, Clock } from 'lucide-react';
import { motion } from 'motion/react';

// --- Structured Data (JSON-LD) ---
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "name": "प्रिया ब्युटिक (Priya Boutique)",
      "image": "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&q=80&w=1200",
      "@id": "https://ais-pre-63anmbev3pokcnubas74ay-951642009730.asia-southeast1.run.app/",
      "url": "https://ais-pre-63anmbev3pokcnubas74ay-951642009730.asia-southeast1.run.app/",
      "telephone": "+919794004965",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "व्येंकटराव शाळेसमोर",
        "addressLocality": "इचलकरंजी",
        "addressRegion": "Maharashtra",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 16.6917,
        "longitude": 74.4616
      },
      "priceRange": "$$",
      "description": "इचलकरंजी मधील प्रसिद्ध प्रिया ब्युटिक. रेडीमेड ब्लाऊज स्टॉक, डिझायनर साड्या आणि ब्लाऊज स्टिचिंगसाठी होलसेल दालन."
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "प्रिया ब्युटिक कुठे आहे?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "प्रिया ब्युटिक व्येंकटराव शाळेसमोर, इचलकरंजी येथे आहे."
          }
        },
        {
          "@type": "Question",
          "name": "प्रिया ब्युटिकमध्ये कोणत्या सेवा मिळतात?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "रेडीमेड ब्लाऊज स्टॉक, साड्या, डिझायनर ड्रेसेस आणि ब्लाऊज स्टिचिंग सेवा आकर्षक होलसेल दरात उपलब्ध आहेत."
          }
        }
      ]
    }
  ]
};

export default function App() {
  const phoneNumber = "+919794004965";
  const callLink = `tel:${phoneNumber}`;

  const services = [
    {
      title: "रेडीमेड ब्लाऊज स्टॉक",
      englishSubtitle: "Readymade Blouse Stock",
      description: "सर्व मापांमध्ये आणि नवीन पॅटर्नमधील रेडी-टू-वेअर ब्लाऊजची भव्य व्हरायटी.",
      icon: <ShoppingBag className="w-6 h-6 text-[#9A7B4F]" />,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=70&w=600"
    },
    {
      title: "ब्लाऊज स्टिचिंग",
      englishSubtitle: "Custom Stitching",
      description: "अनुभवी कारागिरांकडून परफेक्ट फिटिंग आणि कस्टमाईज्ड डिझायनर टेलरिंग.",
      icon: <Scissors className="w-6 h-6 text-[#9A7B4F]" />,
      image: "https://images.unsplash.com/photo-1628102491629-778571d893a3?auto=format&fit=crop&q=70&w=600"
    },
    {
      title: "साडी मॅन्युफॅक्चरर",
      englishSubtitle: "Saree Manufacturer",
      description: "थेट मॅन्युफॅक्चररकडून. प्रत्येक खास प्रसंगासाठी प्रीमियम दर्जाच्या साड्या.",
      icon: <Star className="w-6 h-6 text-[#9A7B4F]" />,
      image: "https://images.unsplash.com/photo-1550426735-c33c7ec3205a?auto=format&fit=crop&q=70&w=600"
    },
    {
      title: "डिझायनर ड्रेसेस",
      englishSubtitle: "Designer Outfits",
      description: "तुमच्या खास स्टाईलनुसार कस्टमाईज केलेले एक्सक्लुझिव्ह डिझायनर वेअर.",
      icon: <Palette className="w-6 h-6 text-[#9A7B4F]" />,
      image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=70&w=600"
    }
  ];

  // Inject structured data safely
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FCFBF8] font-sans text-gray-800 selection:bg-[#9A7B4F]/20 selection:text-[#5C162E]">
      
      {/* Navigation (Glassmorphism) */}
      <nav className="fixed w-full z-50 top-0 bg-[#FCFBF8]/80 backdrop-blur-lg border-b border-[#5C162E]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 md:h-24">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col"
            >
              <span className="font-serif text-3xl md:text-4xl font-bold text-[#5C162E] tracking-tight">
                प्रिया ब्युटिक
              </span>
              <span className="text-[10px] md:text-xs font-medium tracking-[0.2em] text-[#9A7B4F] uppercase mt-1">
                इचलकरंजी
              </span>
            </motion.div>
            
            <motion.a 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              href={callLink}
              className="hidden md:flex items-center gap-2 bg-[#5C162E] hover:bg-[#3d0e12] text-white px-6 py-3 rounded-none transition-all duration-300 font-medium tracking-wide shadow-sm hover:shadow-md"
            >
              <Phone className="w-5 h-5" />
              कॉल करा
            </motion.a>
            {/* Mobile Contact Icon */}
            <motion.a 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              href={callLink}
              className="md:hidden flex items-center justify-center bg-[#5C162E] text-white p-3 rounded-none shadow-sm"
              aria-label="कॉल करा"
            >
              <Phone className="w-5 h-5" />
            </motion.a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 lg:pt-56 lg:pb-40 overflow-hidden">
        {/* Background Image with elegant overlay */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1585914924626-15ad71ed70ca?auto=format&fit=crop&q=70&w=1200" 
            alt="प्रिमियम भारतीय साड्या" 
            className="w-full h-full object-cover opacity-[0.25]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FCFBF8]/70 via-[#FCFBF8]/90 to-[#FCFBF8]"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-none bg-[#5C162E]/5 text-[#5C162E] font-medium text-sm md:text-base mb-8 border border-[#5C162E]/10 tracking-wide">
              <Star className="w-4 h-4 text-[#9A7B4F]" /> प्रीमियम मॅन्युफॅक्चरर आणि ब्युटिक
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-[#2A2A2A] mb-8 leading-[1.1]"
          >
            तुमचा पारंपारिक साज <br className="hidden md:block" />
            <span className="text-[#5C162E] italic">अधिक खुलवा</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-3xl mx-auto text-lg md:text-2xl text-gray-600 mb-12 leading-relaxed font-light"
          >
            डिझायनर साड्या, उत्कृष्ट ब्लाऊज स्टिचिंग आणि रेडीमेड ब्युटिक कलेक्शनसाठी इचलकरंजीतील एक खास ठिकाण, आता आकर्षक होलसेल दरात.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-5"
          >
            <a 
              href="#collections"
              className="px-8 py-4 bg-[#5C162E] hover:bg-[#3d0e12] text-white rounded-none font-medium text-lg transition-all shadow-xl flex items-center justify-center gap-2 group tracking-wide"
            >
              कलेक्शन पहा <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="tel:+919794004965"
              className="px-8 py-4 bg-white border border-[#9A7B4F]/30 hover:border-[#9A7B4F] text-[#2A2A2A] rounded-none font-medium text-lg transition-all shadow-sm hover:shadow flex items-center justify-center gap-3 tracking-wide"
            >
              <Phone className="w-5 h-5 text-[#9A7B4F]" /> +९१ ९७९४००४९६५
            </a>
          </motion.div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="bg-[#5C162E] py-16 relative overflow-hidden border-y border-[#3d0e12]">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-white text-center md:text-left flex-1">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">विश्वसनीय होलसेल मॅन्युफॅक्चरर</h2>
              <p className="text-[#E8DCC4] text-lg md:text-xl font-light">आम्ही साड्या आणि रेडीमेड ब्लाऊजचा घाऊक (होलसेल) पुरवठा अतिशय किफायती दरात करतो. उच्च गुणवत्ता आणि वेळेवर सेवा.</p>
            </div>
            <div className="shrink-0 flex items-center gap-6 bg-[#FCFBF8]/10 backdrop-blur px-8 py-6 rounded-none border border-white/10">
              <ShieldCheck className="w-14 h-14 text-[#9A7B4F]" />
              <div className="text-left">
                <div className="text-sm text-[#E8DCC4] font-medium tracking-[0.15em] mb-1">सर्वोत्तम दराची</div>
                <div className="text-2xl text-white font-serif font-bold">१००% खात्री</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Products */}
      <section id="collections" className="py-28 bg-[#FCFBF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[#9A7B4F] font-semibold tracking-widest text-sm uppercase mb-3 block">आमची वैशिष्ट्ये</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#2A2A2A] mb-6">आधुनिक डिझाईन आणि<br />उत्कृष्ट कारागिरी</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
            {services.map((service, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-none border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:border-[#9A7B4F]/50 flex flex-col"
              >
                <div className="aspect-[4/5] overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                  <div className="absolute top-5 right-5 z-20 bg-white/90 backdrop-blur p-3 rounded-none shadow-sm text-[#5C162E]">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-[#9A7B4F] uppercase tracking-wider mb-2">{service.englishSubtitle}</span>
                  <h3 className="font-serif text-2xl font-bold text-[#2A2A2A] mb-4">{service.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed mb-6 font-light flex-1">{service.description}</p>
                  <a href={callLink} className="text-base font-medium text-[#5C162E] flex items-center gap-2 hover:text-[#9A7B4F] transition-colors group/link mt-auto w-fit">
                    चौकशी करा <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact - Luxury Layout */}
      <section className="py-24 bg-white border-t border-gray-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FCFBF8] border border-[#5C162E]/10 shadow-sm flex flex-col lg:flex-row relative">
            <div className="lg:w-1/2 p-12 md:p-20 flex flex-col justify-center z-10">
              <span className="text-[#9A7B4F] font-semibold tracking-widest uppercase text-sm mb-4">आमच्या दुकानाला भेट द्या</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#5C162E] mb-12">संपर्क आणि पत्ता</h2>
              
              <div className="space-y-10">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-white border border-gray-200 flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin className="w-6 h-6 text-[#9A7B4F]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-500 text-sm tracking-wider uppercase mb-2">पत्ता</h4>
                    <p className="text-[#2A2A2A] text-xl md:text-2xl font-serif font-medium leading-snug">व्येंकटराव शाळेसमोर,<br />इचलकरंजी</p>
                    <p className="text-gray-500 text-sm mt-2">Opposite Venkatrao School, Ichalkaranji, Maharashtra</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-white border border-gray-200 flex items-center justify-center shrink-0 shadow-sm">
                    <Phone className="w-6 h-6 text-[#9A7B4F]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-500 text-sm tracking-wider uppercase mb-2">संपर्क क्रमांक</h4>
                    <a href="tel:+919794004965" className="text-[#2A2A2A] text-2xl font-serif font-medium hover:text-[#5C162E] transition-colors">+९१ ९७९४००४९६५</a>
                  </div>
                </div>
              </div>

              <div className="mt-14 pt-10 border-t border-gray-200">
                <p className="text-gray-600 mb-6 font-medium">होलसेल ऑर्डर किंवा स्टिचिंग सर्व्हिस हवी आहे?</p>
                <a 
                  href={callLink}
                  className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-4 bg-[#5C162E] hover:bg-[#3d0e12] text-white font-medium transition-all shadow-md tracking-wide"
                >
                  <Phone className="w-5 h-5" />
                  आम्हाला कॉल करा
                </a>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative min-h-[400px] lg:min-h-full bg-[#FCFBF8]">
              <img 
                src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=70&w=1200" 
                alt="ब्युटिक इंटेरियर" 
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover grayscale-[20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FCFBF8] to-transparent lg:w-1/3"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-16 border-t-[4px] border-[#5C162E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <span className="font-serif text-3xl font-bold text-white block mb-4">प्रिया ब्युटिक</span>
              <p className="text-gray-400 font-light max-w-sm leading-relaxed mb-6">
                इचलकरंजी मधील रेडीमेड ब्लाऊज, डिझायनर साड्या आणि स्टिचिंगचे एक विश्वसनीय आणि प्रीमियम दालन.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-lg text-white mb-4">आमच्या सेवा</h4>
              <ul className="space-y-3 text-gray-400 font-light">
                <li>रेडीमेड ब्लाऊज स्टॉक</li>
                <li>ब्लाऊज स्टिचिंग</li>
                <li>साडी होलसेल मॅन्युफॅक्चरर</li>
                <li>डिझायनर ड्रेसेस</li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-lg text-white mb-4">वेळ</h4>
              <ul className="space-y-3 text-gray-400 font-light">
                <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#9A7B4F]" /> सोमवार - शनिवार</li>
                <li className="text-white">सकाळी १०:०० ते रात्री ८:३०</li>
                <li className="text-red-400 mt-2">रविवार बंद</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm font-light text-center md:text-left">
              © {new Date().getFullYear()} प्रिया ब्युटिक. सर्व हक्क सुरक्षित.
            </p>
            <p className="text-gray-600 text-xs">
              Ichalkaranji, Maharashtra, India
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Call Button (Mobile only) */}
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
        href={callLink}
        className="md:hidden fixed bottom-6 right-6 z-50 bg-[#5C162E] text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-transform"
        aria-label="कॉल करा"
      >
        <Phone className="w-7 h-7" />
      </motion.a>
    </div>
  );
}
