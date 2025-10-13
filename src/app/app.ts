import { Component, signal, inject } from '@angular/core';
import { NgIf, NgFor, SlicePipe, NgClass } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router, NavigationEnd } from '@angular/router';
import { NoticeService } from './notice.service';

@Component({
  selector: 'app-root',
  imports: [NgIf, NgFor, SlicePipe, NgClass, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public readonly title = signal('সাহেবাবাদ ইসলামিয়া কামিল (স্নাতকোত্তর) মাদরাসা');
  
  // Language state
  public readonly lang = signal<'bn' | 'en'>('bn');
  
  // Active section tracking
  public readonly activeSection = signal<string>('home');
  
  // Contact form status
  public readonly contactStatus = signal<'idle' | 'success' | 'error' | 'sending'>('idle');

  // Detail view state
  public readonly isDetailView = signal<boolean>(false);

  // Notices are now provided by NoticeService
  private noticeService = inject(NoticeService);
  private router = inject(Router);
  public notices() { return this.noticeService.all(); }
  
  // Translation data - মাদরাসা কেন্দ্রিক কন্টেন্ট
  private readonly translations: Record<'bn' | 'en', Record<string, string>> = {
    bn: {
      // Brand and Navigation
      'brand': 'সাহেবাবাদ মাদরাসা',
      'nav.home': 'হোম',
      'nav.about': 'আমাদের সম্পর্কে',
      'nav.departments': 'বিভাগসমূহ',
      'nav.features': 'সুবিধাসমূহ',
      'nav.contact': 'যোগাযোগ',
      // Notice nav will be added dynamically if needed
      'nav.notices': 'নোটিশ',
      
      // Hero Section
      'hero.title': 'সাহেবাবাদ ইসলামিয়া কামিল (স্নাতকোত্তর) মাদরাসা',
      'hero.subtitle': 'ইসলামিক শিক্ষার আলোয় আলোকিত হোন',
      'hero.description': 'কুরআন ও হাদিসের শিক্ষার পাশাপাশি আধুনিক জ্ঞান-বিজ্ঞানে দক্ষ ইসলামি স্কলার তৈরির প্রতিশ্রুতি',
      'hero.cta.about': 'আরও জানুন',
      'hero.cta.contact': 'যোগাযোগ করুন',
      
  // Statistics (updated years based on establishment 1915 → ~১১০ বছর)
  'stats.students': '১৫০০+',
  'stats.studentsLabel': 'শিক্ষার্থী',
  'stats.teachers': '৮০+',
  'stats.teachersLabel': 'শিক্ষক',
  'stats.years': '১১০+',
  'stats.yearsLabel': 'বছরের ঐতিহ্য',
  'stats.graduates': '৫০০০+',
  'stats.graduatesLabel': 'স্নাতক',
      
      // About Section
      'about.title': 'আমাদের সম্পর্কে',
      'about.description': 'সাহেবাবাদ ইসলামিয়া কামিল মাদরাসা একটি ঐতিহ্যবাহী ইসলামিক শিক্ষা প্রতিষ্ঠান। আমরা কুরআন-হাদিসের জ্ঞানের পাশাপাশি আধুনিক শিক্ষার সমন্বয়ে যোগ্য আলেম ও মুফতি তৈরি করি।',
      'about.feature1.title': 'কুরআনিক শিক্ষা',
      'about.feature1.desc': 'হিফজ, তাজবিদ ও তাফসির',
      'about.feature2.title': 'হাদিস শাস্ত্র',
      'about.feature2.desc': 'সহিহ হাদিসের চর্চা',
      'about.feature3.title': 'দক্ষ শিক্ষকমণ্ডলী',
      'about.feature3.desc': 'অভিজ্ঞ আলেম ও মুফতিগণ',
      'about.feature4.title': 'আধুনিক সুবিধা',
      'about.feature4.desc': 'ডিজিটাল লাইব্রেরি ও ল্যাব',
      
      // Departments
      'departments.title': 'শিক্ষা বিভাগসমূহ',
      'departments.subtitle': 'আমাদের মাদরাসায় বিভিন্ন স্তরের ইসলামিক শিক্ষা প্রদান করা হয়',
      
      'departments.d1.title': 'হিফজুল কুরআন বিভাগ',
      'departments.d1.desc': 'পবিত্র কুরআন মুখস্থকরণ ও তাজবিদের সহিহ উচ্চারণ শিক্ষা',
      'departments.d1.f1': 'কুরআন হিফজ (৫-১৫ বছর)',
      'departments.d1.f2': 'তাজবিদ ও কিরাত শিক্ষা',
      'departments.d1.f3': 'নাজেরা ও তিলাওয়াত',
      
      'departments.d2.title': 'কিতাব বিভাগ (দরস)',
      'departments.d2.desc': 'আরবি ব্যাকরণ, হাদিস, তাফসির ও ফিকহ শাস্ত্রের উচ্চশিক্ষা',
      'departments.d2.f1': 'মিজানুস সরফ ও নাহু',
      'departments.d2.f2': 'সহিহ বুখারি ও মুসলিম',
      'departments.d2.f3': 'তাফসিরে জালালাইন',
      
      'departments.d3.title': 'কামিল (স্নাতকোত্তর) বিভাগ',
      'departments.d3.desc': 'উচ্চতর ইসলামিক গবেষণা ও ইফতা কোর্স',
      'departments.d3.f1': 'তুলনামূলক ফিকহ',
      'departments.d3.f2': 'ইফতা ও গবেষণা',
      'departments.d3.f3': 'ইসলামি অর্থনীতি',
      
      // Features
      'features.title': 'আমাদের সুবিধাসমূহ',
      'features.subtitle': 'আধুনিক প্রযুক্তি ও ঐতিহ্যবাহী শিক্ষার সমন্বয়',
      
      'features.f1.title': 'ডিজিটাল লাইব্রেরি',
      'features.f1.desc': 'হাজারো ইসলামিক বই ও গবেষণা গ্রন্থ',
      'features.f2.title': 'অনলাইন ক্লাস',
      'features.f2.desc': 'দূরবর্তী ছাত্রদের জন্য অনলাইন শিক্ষা',
      'features.f3.title': 'গবেষণা কেন্দ্র',
      'features.f3.desc': 'ইসলামিক আইন ও অর্থনীতি গবেষণা',
      'features.f4.title': 'আবাসিক সুবিধা',
      'features.f4.desc': 'নিরাপদ ও স্বাস্থ্যকর আবাসন ব্যবস্থা',
      
      // Notices Section
      'notices.title': 'নোটিশ বোর্ড',
      'notices.subtitle': 'সর্বশেষ গুরুত্বপূর্ণ নোটিশ ও ঘোষণা',
      'notices.all': 'সমস্ত নোটিশ',
      'notices.type.admission': 'ভর্তি',
      'notices.type.exam': 'পরীক্ষা',
      'notices.type.general': 'সাধারণ',
      'notices.readMore': 'বিস্তারিত',
      'notices.empty': 'কোনো নোটিশ পাওয়া যায়নি',
      'notices.dateLabel': 'তারিখ',
  'notices.back': '← ফিরে যান',
  'notices.related': 'অন্যান্য নোটিশ',
  'notices.notFound': 'নোটিশ পাওয়া যায়নি',
      
      // Contact Section
      'contact.title': 'যোগাযোগ করুন',
      'contact.subtitle': 'ভর্তি ও অন্যান্য তথ্যের জন্য আমাদের সাথে যোগাযোগ করুন',
      'contact.name': 'নাম',
      'contact.phone': 'মোবাইল নম্বর',
      'contact.email': 'ইমেইল',
      'contact.subject': 'বিষয়',
      'contact.message': 'বার্তা',
      'contact.selectSubject': 'বিষয় নির্বাচন করুন',
      'contact.subjects.admission': 'ভর্তি সংক্রান্ত',
      'contact.subjects.academic': 'একাডেমিক তথ্য',
      'contact.subjects.general': 'সাধারণ প্রশ্ন',
      'contact.send': 'পাঠান',
      'contact.sending': 'পাঠানো হচ্ছে...',
      'contact.sent': 'আপনার বার্তা সফলভাবে পাঠানো হয়েছে। শীঘ্রই আমরা যোগাযোগ করব।',
      'contact.failed': 'দুঃখিত, বার্তা পাঠাতে সমস্যা হয়েছে। পরে চেষ্টা করুন।',
      
  // Contact Info (updated)
  'contact.address.title': 'ঠিকানা',
  'contact.address.text': 'ডাকঘর: সাহেবাবাদ, ব্রাহ্মণপাড়া, কুমিলা',
  'contact.phone.title': 'মোবাইল',
  'contact.phone.primary': '০১৮২১-৫১৫৯৪৮',
  'contact.phone.secondary': '০১৭১৭-৯৯৩৩০৫',
  'contact.email.title': 'ইমেইল',
  'contact.email.text': 'shahebabadfm@gmail.com',
  'contact.website.title': 'ওয়েব',
  'contact.website.text': 'www.shahebabadfm.edu.bd',
  'contact.codes.madrasah': 'মাদরাসা কোড',
  'contact.codes.madrasah.value': '১৮১৯০',
  'contact.codes.eiin': 'EIIN',
  'contact.codes.eiin.value': '105229',
  'institution.established': 'স্থাপিত: ১৯১৫ ইং',
      
  // Footer
  'footer.description': 'ইসলামিক শিক্ষার আলোয় আলোকিত সমাজ গঠনে আমরা প্রতিশ্রুতিবদ্ধ। যোগ্য আলেম ও দক্ষ ইসলামি স্কলার তৈরিই আমাদের মূল লক্ষ্য।',
  'footer.established': 'স্থাপিত: ১৯১৫ ইং',
      'footer.quickLinks': 'দ্রুত লিংক',
      'footer.departments': 'বিভাগসমূহ',
      'footer.contact': 'যোগাযোগ',
      'footer.copy': '© ২০২৫ সাহেবাবাদ ইসলামিয়া কামিল (স্নাতকোত্তর) মাদরাসা। সকল অধিকার সংরক্ষিত।',
      'footer.developed': 'ডেভেলপ করেছেন: প্রারম্ভ টিম'
    },
    en: {
      // Brand and Navigation  
      'brand': 'Shahebabad Madrasah',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.departments': 'Departments',
      'nav.features': 'Features', 
      'nav.contact': 'Contact',
      'nav.notices': 'Notices',
      
      // Hero Section
      'hero.title': 'Shahebabad Islamia Kamil (Post Graduate) Madrasah',
      'hero.subtitle': 'Be enlightened by the light of Islamic education',
      'hero.description': 'Committed to creating skilled Islamic scholars combining Quran & Hadith education with modern knowledge & science',
      'hero.cta.about': 'Learn More',
      'hero.cta.contact': 'Contact Us',
      
  // Statistics (updated years from establishment 1915 → ~110 years)
  'stats.students': '1500+',
  'stats.studentsLabel': 'Students',
  'stats.teachers': '80+',
  'stats.teachersLabel': 'Teachers',
  'stats.years': '110+',
  'stats.yearsLabel': 'Years of Heritage',
  'stats.graduates': '5000+',
  'stats.graduatesLabel': 'Graduates',
      
      // About Section
      'about.title': 'About Us',
      'about.description': 'Shahebabad Islamia Kamil Madrasah is a traditional Islamic educational institution. We create qualified Alems and Muftis by combining knowledge of Quran-Hadith with modern education.',
      'about.feature1.title': 'Quranic Education',
      'about.feature1.desc': 'Hifz, Tajweed & Tafseer',
      'about.feature2.title': 'Hadith Studies',
      'about.feature2.desc': 'Practice of authentic Hadith',
      'about.feature3.title': 'Skilled Faculty',
      'about.feature3.desc': 'Experienced Alems & Muftis',
      'about.feature4.title': 'Modern Facilities',
      'about.feature4.desc': 'Digital library & labs',
      
      // Departments
      'departments.title': 'Academic Departments',
      'departments.subtitle': 'Various levels of Islamic education are provided in our madrasah',
      
      'departments.d1.title': 'Hifzul Quran Department',
      'departments.d1.desc': 'Memorization of Holy Quran and correct pronunciation of Tajweed',
      'departments.d1.f1': 'Quran Hifz (5-15 years)',
      'departments.d1.f2': 'Tajweed & Qirat education',
      'departments.d1.f3': 'Nazera & Recitation',
      
      'departments.d2.title': 'Kitab Department (Dars)',
      'departments.d2.desc': 'Higher education in Arabic grammar, Hadith, Tafseer and Fiqh',
      'departments.d2.f1': 'Mizanus Sarf & Nahu',
      'departments.d2.f2': 'Sahih Bukhari & Muslim',
      'departments.d2.f3': 'Tafseer Jalalain',
      
      'departments.d3.title': 'Kamil (Post Graduate) Department',
      'departments.d3.desc': 'Advanced Islamic research and Ifta course',
      'departments.d3.f1': 'Comparative Fiqh',
      'departments.d3.f2': 'Ifta & Research',
      'departments.d3.f3': 'Islamic Economics',
      
      // Features
      'features.title': 'Our Facilities',
      'features.subtitle': 'Combining modern technology with traditional education',
      
      'features.f1.title': 'Digital Library',
      'features.f1.desc': 'Thousands of Islamic books & research works',
      'features.f2.title': 'Online Classes',
      'features.f2.desc': 'Online education for distant students',
      'features.f3.title': 'Research Center',
      'features.f3.desc': 'Islamic law & economics research',
      'features.f4.title': 'Residential Facility',
      'features.f4.desc': 'Safe & healthy accommodation',
      
      // Notices Section
      'notices.title': 'Notice Board',
      'notices.subtitle': 'Latest important notices and announcements',
      'notices.all': 'All Notices',
      'notices.type.admission': 'Admission',
      'notices.type.exam': 'Exam',
      'notices.type.general': 'General',
      'notices.readMore': 'Read More',
      'notices.empty': 'No notices found',
      'notices.dateLabel': 'Date',
  'notices.back': '← Back',
  'notices.related': 'Related Notices',
  'notices.notFound': 'Notice not found',
      
      // Contact Section
      'contact.title': 'Contact Us',
      'contact.subtitle': 'Contact us for admission and other information',
      'contact.name': 'Name',
      'contact.phone': 'Phone Number',
      'contact.email': 'Email',
      'contact.subject': 'Subject',
      'contact.message': 'Message',
      'contact.selectSubject': 'Select Subject',
      'contact.subjects.admission': 'Admission Related',
      'contact.subjects.academic': 'Academic Information',
      'contact.subjects.general': 'General Inquiry',
      'contact.send': 'Send',
      'contact.sending': 'Sending...',
      'contact.sent': 'Your message has been sent successfully. We will contact you soon.',
      'contact.failed': 'Sorry, there was a problem sending the message. Please try again later.',
      
  // Contact Info (updated)
  'contact.address.title': 'Address',
  'contact.address.text': 'Post Office: Shahebabad, Brahmanpara, Cumilla',
  'contact.phone.title': 'Mobile',
  'contact.phone.primary': '01821-515948',
  'contact.phone.secondary': '01717-993305',
  'contact.email.title': 'Email',
  'contact.email.text': 'shahebabadfm@gmail.com',
  'contact.website.title': 'Web',
  'contact.website.text': 'www.shahebabadfm.edu.bd',
  'contact.codes.madrasah': 'Madrasah Code',
  'contact.codes.madrasah.value': '18190',
  'contact.codes.eiin': 'EIIN',
  'contact.codes.eiin.value': '105229',
  'institution.established': 'Established: 1915',
      
  // Footer
  'footer.description': 'We are committed to building an enlightened society with the light of Islamic education. Our main goal is to create qualified Alems and skilled Islamic scholars.',
  'footer.established': 'Established: 1915',
      'footer.quickLinks': 'Quick Links',
      'footer.departments': 'Departments',
      'footer.contact': 'Contact',
      'footer.copy': '© 2025 Shahebabad Islamia Kamil (Post Graduate) Madrasah. All rights reserved.',
      'footer.developed': 'Developed by: Praromvo Team'
    }
  };

  // Methods
  public setLang(language: 'bn' | 'en') {
    this.lang.set(language);
  }

  public t(key: string): string {
    return this.translations[this.lang()][key] || key;
  }

  public scrollTo(id: string, event?: Event): void {
    event?.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      this.activeSection.set(id);
    }
  }

  public async onContactSubmit(event: Event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    
    this.contactStatus.set('sending');
    
    // Simulate API call (replace with actual endpoint)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      this.contactStatus.set('success');
      form.reset();
    } catch (error) {
      this.contactStatus.set('error');
    } finally {
      setTimeout(() => this.contactStatus.set('idle'), 5000);
    }
  }

  ngOnInit() {
    // Expose translation helper globally for detail component reuse (lightweight bridge)
    (window as any).appTranslate = (key: string, lang: 'bn' | 'en') => {
      return this.translations[lang][key] || key;
    };

    // Router detail detection
    this.router.events.subscribe(ev => {
      if (ev instanceof NavigationEnd) {
        this.isDetailView.set(ev.urlAfterRedirects.startsWith('/notice/'));
      }
    });
    // Initial state
    this.isDetailView.set(this.router.url.startsWith('/notice/'));

    // Intersection observer for section tracking
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '-100px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.id) {
          if (['home', 'about', 'departments', 'features', 'contact', 'notices'].includes(entry.target.id)) {
            this.activeSection.set(entry.target.id);
          }
        }
      });
    }, observerOptions);

    // Reveal animation observer
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // Animate once
        }
      });
    }, { threshold: 0.15 });

    // Start observing sections and reveal elements
    setTimeout(() => {
      document.querySelectorAll('section[id]').forEach(el => observer.observe(el));
      document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    }, 100);
  }
}