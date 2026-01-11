
export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';

export interface Content {
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  contact: {
    title: string;
    email: string;
    phone: string;
    address: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    send: string;
  };
  footer: string;
}
