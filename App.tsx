
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TRANSLATIONS } from './constants';
import { Language, Theme } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import ProductDetails from './components/ProductDetails';

type Page = 'home' | 'about' | 'services' | 'product-detail';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('dark');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductIdx, setSelectedProductIdx] = useState<number | null>(null);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleLanguage = () => setLang(prev => (prev === 'en' ? 'ar' : 'en'));
  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  const content = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  const navigateToProduct = (idx: number) => {
    setSelectedProductIdx(idx);
    setCurrentPage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pageVariants = {
    initial: { opacity: 0 },
    enter: { opacity: 1, transition: { duration: 1, ease: "easeOut" } },
    exit: { opacity: 0, transition: { duration: 0.5 } }
  };

  const sectionReveal = {
    initial: { opacity: 0, y: 15 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <motion.div key="home" variants={pageVariants} initial="initial" animate="enter" exit="exit">
            <Hero content={content.hero} />
            
            {/* Featured Products Section */}
            <motion.section 
              {...sectionReveal}
              className="max-w-7xl mx-auto px-6 lg:px-12 py-24"
            >
              <div className="relative mb-20 text-center overflow-hidden py-12">
                <div className="ui-gold-block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-24 opacity-30 dark:opacity-50"></div>
                <h2 className="text-3xl lg:text-5xl font-light tracking-[0.2em] uppercase text-luxuryBlack dark:text-luxuryWhite">
                  {lang === 'en' ? 'Masterpiece Highlights' : 'أبرز التحف'}
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {content.servicesPage.items.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ 
                      scale: 1.02, 
                      boxShadow: "0 20px 40px rgba(201, 162, 77, 0.1)",
                      borderColor: "rgba(201, 162, 77, 0.4)" 
                    }}
                    viewport={{ once: true }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 300, 
                      damping: 20,
                      opacity: { duration: 0.5, delay: idx * 0.1 } 
                    }}
                    onClick={() => navigateToProduct(idx)}
                    className="content-block p-8 flex flex-col group relative overflow-hidden cursor-pointer"
                  >
                    <div className="h-64 flex items-center justify-center mb-8 relative">
                       {item.type === 'diamond' && <div className="gem-diamond scale-150 group-hover:rotate-12 transition-transform duration-700"></div>}
                       {item.type === 'crystal' && <div className="gem-crystal scale-150 group-hover:-rotate-12 transition-transform duration-700"></div>}
                       {item.type === 'quartz' && <div className="gem-quartz scale-150 group-hover:scale-110 transition-transform duration-700"></div>}
                    </div>
                    
                    <div className="relative z-10">
                      <div className="ui-gold-block absolute -left-4 top-0 w-24 h-8 -z-10 opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                      <h3 className="text-xl font-light tracking-widest uppercase mb-2 text-luxuryBlack dark:text-luxuryWhite">
                        {item.title}
                      </h3>
                      <p className="text-luxuryGold font-bold tracking-widest text-sm mb-4">
                        {item.price}
                      </p>
                      <motion.p 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 0.8 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: 0.3 + (idx * 0.1), duration: 0.8 }}
                        className="text-luxuryGrey text-xs font-light leading-relaxed mb-8 italic h-10"
                      >
                        {item.desc}
                      </motion.p>
                      <button className="btn-luxury w-full py-4 text-[9px] group-hover:bg-luxuryGold group-hover:text-white dark:group-hover:text-black transition-all duration-500">
                        {lang === 'en' ? 'View Details' : 'عرض التفاصيل'}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            <motion.div {...sectionReveal}>
              <ContactSection content={content.contact} />
            </motion.div>
          </motion.div>
        );
      case 'product-detail':
        const product = selectedProductIdx !== null ? content.servicesPage.items[selectedProductIdx] : null;
        return (
          <motion.div key="product-detail" variants={pageVariants} initial="initial" animate="enter" exit="exit">
            {product && (
              <ProductDetails 
                product={product} 
                lang={lang} 
                onBack={() => setCurrentPage('home')} 
              />
            )}
          </motion.div>
        );
      case 'about':
        return (
          <motion.div key="about" variants={pageVariants} initial="initial" animate="enter" exit="exit" className="max-w-7xl mx-auto py-40 px-6 lg:px-12">
            <motion.div {...sectionReveal} className="content-block p-12 lg:p-24 mb-12">
              <div className="text-center mb-16 relative py-10 overflow-hidden">
                 <div className="ui-gold-block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 !my-0 opacity-40 dark:opacity-60"></div>
                 <p className="text-luxuryGold uppercase tracking-[0.5em] text-[10px] font-bold mb-8">Heritage</p>
                 <h1 className="text-5xl lg:text-7xl font-light text-luxuryBlack dark:text-luxuryWhite tracking-tight uppercase leading-tight relative z-10">{content.aboutPage.title}</h1>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                 <div className="space-y-12">
                    <p className="text-2xl lg:text-3xl font-light leading-relaxed text-luxuryBlack dark:text-luxuryGrey italic opacity-80">
                      "{content.aboutPage.text}"
                    </p>
                    <div className="grid grid-cols-2 gap-12 pt-10 border-t border-luxuryGold/10">
                       <div className="content-block p-8 relative overflow-hidden">
                          <div className="ui-gold-block absolute inset-0 -z-10 opacity-5"></div>
                          <h4 className="text-luxuryGold font-bold mb-3 uppercase tracking-widest text-[9px]">Location</h4>
                          <p className="text-lg font-light text-luxuryBlack dark:text-luxuryWhite">Geneva | Dubai</p>
                       </div>
                       <div className="content-block p-8 relative overflow-hidden">
                          <div className="ui-gold-block absolute inset-0 -z-10 opacity-5"></div>
                          <h4 className="text-luxuryGold font-bold mb-3 uppercase tracking-widest text-[9px]">Since</h4>
                          <p className="text-lg font-light text-luxuryBlack dark:text-luxuryWhite">MMV</p>
                       </div>
                    </div>
                 </div>
                 <div className="relative flex justify-center py-20">
                    <div className="content-block w-80 h-80 flex items-center justify-center relative p-16">
                       <div className="gem-diamond scale-[2.5] opacity-20 rotate-12"></div>
                       <div className="absolute inset-0 border border-luxuryGold/5 scale-110 rotate-[-8deg]"></div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        );
      case 'services':
        return (
          <motion.div key="services" variants={pageVariants} initial="initial" animate="enter" exit="exit" className="max-w-7xl mx-auto py-40 px-6 lg:px-12">
            <motion.div {...sectionReveal} className="content-block p-12 lg:p-24 mb-16 text-center relative overflow-hidden">
               <div className="ui-gold-block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 !my-0 opacity-40 dark:opacity-60"></div>
               <p className="text-luxuryGold uppercase tracking-[0.5em] text-[10px] font-bold mb-8">Collections</p>
               <h1 className="text-4xl lg:text-6xl font-light text-luxuryBlack dark:text-luxuryWhite uppercase tracking-widest leading-tight relative z-10">{content.servicesPage.title}</h1>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {content.servicesPage.items.map((item, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, scale: 0.98, y: 10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ scale: 1.01, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                  transition={{ delay: idx * 0.05, duration: 0.6, ease: "easeOut" }}
                  onClick={() => navigateToProduct(idx)}
                  className="content-block p-12 flex flex-col items-center group cursor-pointer relative"
                >
                  <div className="mb-20 relative flex items-center justify-center h-56 w-full">
                    <div className="content-block absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
                    {item.type === 'diamond' && (
                       <div className="gem-diamond scale-150 rotate-12 group-hover:scale-125 group-hover:rotate-45 transition-all duration-1000"></div>
                    )}
                    {item.type === 'crystal' && (
                       <div className="gem-crystal rotate-[-15deg] group-hover:rotate-0 transition-transform duration-1000 scale-125"></div>
                    )}
                    {item.type === 'quartz' && (
                       <div className="gem-quartz group-hover:scale-110 transition-transform duration-1000"></div>
                    )}
                    <div className="absolute inset-0 bg-luxuryGold/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                  </div>
                  
                  <div className="text-center w-full relative">
                    <div className="ui-gold-block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-16 opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
                    <h3 className="text-xl font-light mb-4 text-luxuryBlack dark:text-luxuryWhite tracking-[0.2em] uppercase relative z-10">{item.title}</h3>
                    <p className="text-luxuryGold font-bold mb-6 tracking-widest text-xs">{item.price}</p>
                    <motion.p 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 0.8 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ delay: 0.4 + (idx * 0.1), duration: 0.8 }}
                      className="text-luxuryGrey text-sm font-light leading-relaxed mb-12 italic h-12 overflow-hidden"
                    >
                      {item.desc}
                    </motion.p>
                    
                    <button className="btn-luxury w-full py-5 rounded-sm group-hover:bg-luxuryGold group-hover:text-white dark:group-hover:text-black transition-colors duration-500">
                      Details
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div 
      className={`min-h-screen flex flex-col transition-all duration-1000 ${
        isRtl ? 'font-ar text-right' : 'font-en text-left'
      } bg-transparent overflow-x-hidden`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <Navbar 
        lang={lang} 
        theme={theme} 
        onToggleLang={toggleLanguage} 
        onToggleTheme={toggleTheme} 
        content={content.nav}
        onNavigate={setCurrentPage}
        currentPage={currentPage}
      />
      
      <main className="flex-grow flex flex-col z-10 pt-10">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
      </main>

      <ChatBot lang={lang} />
      <Footer content={content.footer} />
    </div>
  );
};

export default App;
