import { Language, Product, TranslationKey } from './types';

export const TRANSLATIONS: Record<Language, Record<TranslationKey, string>> = {
  [Language.EN]: {
    nav_home: "Home",
    nav_shop: "Shop Collections",
    nav_quiz: "Skin AI Consultant",
    hero_title: "Radiance from Within",
    hero_subtitle: "Discover the perfect harmony of science and nature for your skin.",
    hero_cta: "Start Analysis",
    shop_title: "Curated Essentials",
    search_placeholder: "Search for serums, lipsticks...",
    filter_all: "All Products",
    quiz_title: "Personalized Skin Analysis",
    quiz_intro: "Let our Gemini-powered AI analyze your needs to curate the perfect routine.",
    quiz_start: "Begin Consultation",
    quiz_submit: "Analyze My Skin",
    quiz_analyzing: "Gemini is thinking...",
    quiz_result_title: "Your Custom Routine",
    skin_type_q: "What is your skin type?",
    skin_concern_q: "What is your primary concern?",
    age_range_q: "Select your age range",
    rec_title: "AI Recommendation",
    add_to_cart: "Add to Cart",
    price: "Price"
  },
  [Language.ZH]: {
    nav_home: "首页",
    nav_shop: "选购产品",
    nav_quiz: "智能测肤",
    hero_title: "焕发自然光彩",
    hero_subtitle: "探索科学与自然的完美融合，为您的肌肤注入活力。",
    hero_cta: "开始测试",
    shop_title: "精选系列",
    search_placeholder: "搜索精华液、口红...",
    filter_all: "全部商品",
    quiz_title: "个性化肌肤诊断",
    quiz_intro: "让我们的 Gemini AI 分析您的需求，为您定制完美护肤方案。",
    quiz_start: "开始咨询",
    quiz_submit: "分析我的肌肤",
    quiz_analyzing: "Gemini 正在思考...",
    quiz_result_title: "您的专属方案",
    skin_type_q: "您的肤质是？",
    skin_concern_q: "您最主要的肌肤困扰？",
    age_range_q: "您的年龄段",
    rec_title: "AI 推荐建议",
    add_to_cart: "加入购物车",
    price: "价格"
  }
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Lumina Glow Serum',
    description: 'Vitamin C enriched serum for morning radiance.',
    price: 85,
    category: 'skincare',
    image: 'https://picsum.photos/400/400?random=1'
  },
  {
    id: '2',
    name: 'Velvet Rose Matte Lipstick',
    description: 'Long-lasting hydration with intense pigment.',
    price: 32,
    category: 'makeup',
    image: 'https://picsum.photos/400/400?random=2'
  },
  {
    id: '3',
    name: 'Midnight Repair Cream',
    description: 'Deep restorative night cream with retinol.',
    price: 95,
    category: 'skincare',
    image: 'https://picsum.photos/400/400?random=3'
  },
  {
    id: '4',
    name: 'Ethereal Mist Fragrance',
    description: 'Notes of jasmine, sandalwood, and pear.',
    price: 120,
    category: 'fragrance',
    image: 'https://picsum.photos/400/400?random=4'
  },
  {
    id: '5',
    name: 'Hydra-Boost Cleanser',
    description: 'Gentle foaming cleanser for all skin types.',
    price: 28,
    category: 'skincare',
    image: 'https://picsum.photos/400/400?random=5'
  },
  {
    id: '6',
    name: 'Silk Foundation',
    description: 'Medium coverage with a natural dewy finish.',
    price: 45,
    category: 'makeup',
    image: 'https://picsum.photos/400/400?random=6'
  },
];