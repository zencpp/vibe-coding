
import React from 'react';
import { Content } from './types';

export const TRANSLATIONS: Record<'en' | 'ar', Content & { 
  aboutPage: { title: string; text: string }; 
  servicesPage: { title: string; items: { title: string; desc: string; price: string; type: 'diamond' | 'crystal' | 'quartz' }[] } 
}> = {
  en: {
    nav: {
      home: 'Home',
      services: 'Collections',
      about: 'Maison',
      contact: 'Concierge',
    },
    hero: {
      title: 'Aurora Gems',
      subtitle: 'Exquisite diamonds and rare geological crystals, curated for the discerning individual. Pure light, captured in form.',
      cta: 'View Collection',
    },
    contact: {
      title: 'Private Concierge',
      email: 'Inquiries',
      phone: 'Consultation',
      address: 'Boutique',
      formName: 'Name',
      formEmail: 'Email',
      formMessage: 'Private Message',
      send: 'Request Appointment',
    },
    footer: '© 2024 Aurora Gems Fine Jewelry. All rights reserved.',
    aboutPage: {
      title: 'Crafting Eternal Brilliance',
      text: 'Since its inception, Aurora Gems has been defined by the pursuit of rarity. We specialize in ethically sourced high-grade diamonds and untouched natural crystals. Each piece is a masterpiece of geological history, refined by master artisans.'
    },
    servicesPage: {
      title: 'The Permanent Collection',
      items: [
        { title: 'The Solitaire Quartz', desc: 'Precision-cut natural quartz set in a geometric architectural frame.', price: '$4,200', type: 'quartz' },
        { title: 'Apex Diamond Ring', desc: 'A 2-carat VVS1 clarity diamond, featuring our signature celestial cut.', price: '$28,500', type: 'diamond' },
        { title: 'Citrine Crystal Drop', desc: 'Unprocessed honey citrine crystal, raw yet elegantly suspended.', price: '$6,800', type: 'crystal' }
      ]
    }
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      services: 'المجموعات',
      about: 'الدار',
      contact: 'الكونسيرج',
    },
    hero: {
      title: 'أورورا جيمز',
      subtitle: 'ألماس رائع وبلورات جيولوجية نادرة، منسقة للفرد المتميز. ضوء نقي، يتجسد في شكل.',
      cta: 'عرض المجموعة',
    },
    contact: {
      title: 'كونسيرج خاص',
      email: 'الاستفسارات',
      phone: 'الاستشارة',
      address: 'البوتيك',
      formName: 'الاسم',
      formEmail: 'البريد الإلكتروني',
      formMessage: 'رسالة خاصة',
      send: 'طلب موعد',
    },
    footer: '© 2024 أورورا جيمز للمجوهرات الراقية. جميع الحقوق محفوظة.',
    aboutPage: {
      title: 'صياغة التألق الأبدي',
      text: 'منذ نشأتها، تميزت أورورا جيمز بالسعي وراء الندرة. نحن متخصصون في الألماس عالي الجودة المستخرج بطرق أخلاقية والبلورات الطبيعية البكر. كل قطعة هي تحفة من التاريخ الجيولوجي، صقلها كبار الحرفيين.'
    },
    servicesPage: {
      title: 'المجموعة الدائمة',
      items: [
        { title: 'كوارتز سوليتير', desc: 'كوارتز طبيعي مقطوع بدقة في إطار هندسي معماري.', price: '$4,200', type: 'quartz' },
        { title: 'خاتم ألماسة القمة', desc: 'ألماسة بوزن 2 قيراط ونقاء VVS1، تتميز بقطعنا السماوي الفريد.', price: '$28,500', type: 'diamond' },
        { title: 'قطرة كريستال السترين', desc: 'كريستال سترين عسلي غير معالج، خام ولكنه معلق بأناقة.', price: '$6,800', type: 'crystal' }
      ]
    }
  },
};
