import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  uz: {
    translation: {
      "slogan": "Ekologiyani o‘rgan, tilni rivojlantir, dunyoni asra!",
      "games": "O'yinlar",
      "lessons": "Videodarslar",
      "resources": "Resurslar",
      "forum": "Forum",
      "leadership": "Liderlik",
      "hero_title": "EcoWorld loyihasiga xush kelibsiz",
      "hero_subtitle": "Tabiatni birgalikda asraymiz",
      "start_playing": "O'yinlarni boshlash",
      "watch_lessons": "Darslarni tomosha qilish",
      "waste_title": "Chiqindini to'g'ri ajrat",
      "quiz_title": "Ekologik viktorina",
      "hero_btn": "Qahramon bo'l",
      "leaderboard": "Reyting jadvali",
      "footer_text": "© 2024 EcoWorld. Barcha huquqlar himoyalangan."
    }
  },
  ru: {
    translation: {
      "slogan": "Изучай экологию, развивай язык, береги мир!",
      "games": "Игры",
      "lessons": "Видеоуроки",
      "resources": "Ресурсы",
      "forum": "Форум",
      "leadership": "Лидерство",
      "hero_title": "Добро пожаловать в EcoWorld",
      "hero_subtitle": "Сохраним природу вместе",
      "start_playing": "Начать играть",
      "watch_lessons": "Смотреть уроки",
      "waste_title": "Разделяй отходы правильно",
      "quiz_title": "Экологическая викторина",
      "hero_btn": "Стань героем",
      "leaderboard": "Таблица рейтинга",
      "footer_text": "© 2024 EcoWorld. Все права защищены."
    }
  },
  en: {
    translation: {
      "slogan": "Learn ecology, develop language, save the world!",
      "games": "Games",
      "lessons": "Video Lessons",
      "resources": "Resources",
      "forum": "Forum",
      "leadership": "Leadership",
      "hero_title": "Welcome to EcoWorld",
      "hero_subtitle": "Let's save nature together",
      "start_playing": "Start Playing",
      "watch_lessons": "Watch Lessons",
      "waste_title": "Sort the Waste Correctly",
      "quiz_title": "Eco Quiz",
      "hero_btn": "Be a Hero",
      "leaderboard": "Leaderboard",
      "footer_text": "© 2024 EcoWorld. All rights reserved."
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'uz',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
