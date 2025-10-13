import { Injectable, signal } from '@angular/core';

export interface Notice {
  id: number;
  date: string; // ISO date string
  title: { bn: string; en: string };
  summary: { bn: string; en: string };
  body?: { bn: string; en: string }; // extended content optional
  type: 'general' | 'admission' | 'exam';
}

@Injectable({ providedIn: 'root' })
export class NoticeService {
  private readonly _notices = signal<Notice[]>([
    {
      id: 1,
      date: '2025-09-15',
      title: { bn: 'ভর্তি পরীক্ষার ফলাফল প্রকাশ', en: 'Admission Test Results Published' },
      summary: { bn: '২০২৫ শিক্ষাবর্ষের প্রাথমিক ভর্তি পরীক্ষার ফলাফল ও পরবর্তী করণীয় দেখুন।', en: 'View the 2025 primary admission test results and next steps.' },
      body: { bn: 'সম্পূর্ণ ফলাফল তালিকা মাদরাসার নোটিশ বোর্ডে টাঙানো হয়েছে এবং অনলাইনে প্রকাশ করা হয়েছে। নির্বাচিত শিক্ষার্থীদের সাক্ষাৎকারের তারিখ ২৫ সেপ্টেম্বর। প্রয়োজনীয় কাগজপত্র সঙ্গে আনবেন।', en: 'The complete merit list has been posted on the campus notice board and published online. Selected candidates must attend viva on 25 Sept with required documents.' },
      type: 'admission'
    },
    {
      id: 2,
      date: '2025-09-10',
      title: { bn: 'মহররম উপলক্ষে বিশেষ আলোচনা', en: 'Special Seminar on Muharram' },
      summary: { bn: 'আগামী বৃহস্পতিবার বিকেল ৪টায় মাদরাসা মিলনায়তনে আয়োজিত হবে।', en: 'Will be held at 4 PM this Thursday in the auditorium.' },
      body: { bn: 'বিষয়: মাহে মুহাররমের শিক্ষা। বক্তা: প্রধান মুহাদ্দিস সাহেব ও অতিথি আলেমগণ। সকল ছাত্রছাত্রীদের উপস্থিতি আবশ্যক।', en: 'Topic: Lessons of Muharram. Speakers: Chief Muhaddith and guest scholars. Attendance mandatory for all students.' },
      type: 'general'
    },
    {
      id: 3,
      date: '2025-08-30',
      title: { bn: 'বার্ষিক কুরআন তিলাওয়াত প্রতিযোগিতা', en: 'Annual Quran Recitation Competition' },
      summary: { bn: 'হিফজ ও নাজেরা দুই বিভাগে নিবন্ধন চলছে। শেষ তারিখ ৫ সেপ্টেম্বর।', en: 'Registration open for Hifz & Nazera categories. Deadline Sept 5.' },
      body: { bn: 'প্রতিযোগিতা তিনটি রাউন্ডে অনুষ্ঠিত হবে। প্রাথমিক বাছাই ৭ সেপ্টেম্বর, চূড়ান্ত পর্ব ১২ সেপ্টেম্বর। পুরস্কার বিতরণী সমাপনীতে।', en: 'Competition will have three rounds. Preliminary on Sept 7, finals on Sept 12. Prize distribution at closing ceremony.' },
      type: 'general'
    },
    {
      id: 4,
      date: '2025-08-20',
      title: { bn: 'কামিল পরীক্ষার রুটিন প্রকাশ', en: 'Kamil Exam Routine Released' },
      summary: { bn: 'কামিল (স্নাতকোত্তর) ১ম ও ২য় বর্ষের পরীক্ষার সময়সূচী প্রকাশিত হয়েছে।', en: 'Exam schedule for Kamil (Post Graduate) 1st & 2nd year is released.' },
      body: { bn: 'রুটিন অনুযায়ী পরীক্ষা শুরু ১০ অক্টোবর। প্রবেশপত্র বিতরণ শুরু হবে ১ অক্টোবর থেকে। দেরিতে উপস্থিত হলে অতিরিক্ত সময় দেওয়া হবে না।', en: 'Exams begin 10 Oct. Admit cards available from 1 Oct. Late arrivals will not receive extra time.' },
      type: 'exam'
    }
  ]);

  all() { return this._notices(); }
  getById(id: number) { return this._notices().find(n => n.id === id); }
  getRelated(id: number, limit = 3) { return this._notices().filter(n => n.id !== id).slice(0, limit); }
}
