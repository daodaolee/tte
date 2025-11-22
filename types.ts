export enum Language {
  EN = 'en',
  ZH = 'zh',
}

export type TranslationKey = 
  | 'nav_home' | 'nav_shop' | 'nav_quiz' 
  | 'hero_title' | 'hero_subtitle' | 'hero_cta'
  | 'shop_title' | 'search_placeholder' | 'filter_all'
  | 'quiz_title' | 'quiz_intro' | 'quiz_start' | 'quiz_submit' | 'quiz_analyzing' | 'quiz_result_title'
  | 'skin_type_q' | 'skin_concern_q' | 'age_range_q'
  | 'rec_title' | 'add_to_cart' | 'price';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'skincare' | 'makeup' | 'fragrance';
  image: string;
}

export interface QuizData {
  skinType: string;
  concerns: string[];
  ageRange: string;
}

export interface AppState {
  view: 'home' | 'shop' | 'quiz';
  lang: Language;
  cart: string[];
}