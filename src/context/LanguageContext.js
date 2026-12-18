import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export const translations = {
  ru: {
    'tab.today': 'Сегодня', 'tab.tasks': 'Все задачи', 'tab.add': 'Добавить', 'tab.settings': 'Настройки', 'tab.account': 'Аккаунт',
    'today.kicker': 'ТВОЙ УЧЕБНЫЙ ПЛАН', 'today.hero': 'Маленькие шаги —\nбольшой результат', 'today.encouragement': 'Ты справишься. Планируй в своём темпе.',
    'today.progress': 'Прогресс сегодня', 'today.completed': 'выполнено', 'today.schedule': 'Расписание', 'today.taskCount': 'задач',
    'today.emptyTitle': 'Сегодня пока свободно', 'today.emptyText': 'Добавь задачу во вкладке «Добавить», чтобы составить план.', 'common.today': 'Сегодня',
    'tasks.kicker': 'НЕ ТЕРЯЙ НИЧЕГО ИЗ ВИДУ', 'tasks.title': 'Мои задачи', 'tasks.search': 'Найти задачу или предмет', 'tasks.all': 'Все', 'tasks.active': 'Активные', 'tasks.done': 'Готово', 'tasks.taskCount': 'задач',
    'tasks.notFound': 'Ничего не найдено', 'tasks.notFoundText': 'Попробуй изменить поиск или фильтр.', 'tasks.empty': 'Задач пока нет', 'tasks.emptyText': 'Добавь первую задачу, и она появится здесь.', 'task.delete': 'Удалить задачу',
    'add.kicker': 'НЕБОЛЬШОЙ ШАГ К ЦЕЛИ', 'add.title': 'Новая задача', 'add.prompt': 'Что нужно сделать?', 'add.titlePlaceholder': 'Например, повторить лекцию', 'add.subject': 'Предмет', 'add.date': 'Дата', 'add.time': 'Время', 'add.note': 'Заметка', 'add.optional': '(необязательно)', 'add.notePlaceholder': 'Добавь важные детали', 'add.save': 'Сохранить задачу', 'add.badTitle': 'Напиши название задачи (минимум 2 символа).', 'add.badDate': 'Проверь дату. Формат: ГГГГ-ММ-ДД.', 'add.badTime': 'Проверь время. Формат: ЧЧ:ММ.',
    'settings.kicker': 'ПОДСТРОЙ ПЛАНИРОВЩИК ПОД СЕБЯ', 'settings.title': 'Настройки', 'settings.language': 'Язык приложения', 'settings.languageHint': 'Выбери язык интерфейса', 'settings.russian': 'Русский', 'settings.english': 'English', 'settings.saved': 'Выбор сохраняется на этом устройстве.',
    'settings.appearance': 'Оформление', 'settings.appearanceHint': 'Выбери светлую или тёмную тему', 'settings.white': 'Белая тема', 'settings.black': 'Чёрная тема',
    'account.kicker': 'ТВОЙ ПРОФИЛЬ', 'account.title': 'Аккаунт', 'account.signIn': 'Войти', 'account.register': 'Создать аккаунт', 'account.email': 'Электронная почта', 'account.phone': 'Номер телефона', 'account.phoneOptional': 'Номер телефона (необязательно)', 'account.password': 'Пароль', 'account.currentPassword': 'Текущий пароль', 'account.newPassword': 'Новый пароль', 'account.emailPlaceholder': 'name@example.com', 'account.phonePlaceholder': '+7 700 123 45 67', 'account.passwordPlaceholder': 'Не менее 8 символов', 'account.create': 'Зарегистрироваться', 'account.login': 'Войти в аккаунт', 'account.emailSection': 'Изменить почту', 'account.phoneSection': 'Изменить номер', 'account.passwordSection': 'Изменить пароль', 'account.saveEmail': 'Сохранить почту', 'account.savePhone': 'Сохранить номер', 'account.savePassword': 'Обновить пароль', 'account.logout': 'Выйти из аккаунта', 'account.testInfo': 'Учебный тестовый сервер. Подтверждение почты не отправляется.', 'account.saved': 'Изменения сохранены.', 'account.loginRequired': 'Сначала войди в аккаунт.', 'account.validation': 'Проверь введённые данные.', 'account.gatePrompt': 'Чтобы добавлять задачи, войди или создай аккаунт.',
    'auth.error.server_unavailable': 'Не удаётся связаться с сервером. Проверь, что он запущен и адрес API указан правильно.', 'auth.error.request_timeout': 'Сервер не ответил за 8 секунд. Проверь подключение и попробуй ещё раз.', 'auth.error.invalid_email': 'Введи корректный адрес электронной почты.', 'auth.error.invalid_phone': 'Введи корректный номер телефона или оставь поле пустым.', 'auth.error.weak_password': 'Пароль должен содержать от 8 до 128 символов.', 'auth.error.invalid_credentials': 'Неверная почта или пароль.', 'auth.error.account_conflict': 'Такая почта или номер телефона уже используются.', 'auth.error.current_password_invalid': 'Текущий пароль введён неверно.', 'auth.error.session_expired': 'Сеанс истёк. Войди снова.', 'auth.error.bad_json': 'Не удалось прочитать запрос.', 'auth.error.request_too_large': 'Запрос слишком большой.', 'auth.error.server_error': 'Ошибка сервера. Попробуй ещё раз.', 'auth.error.not_found': 'Запрошенный адрес не найден.',
    'subject.math': 'Математика', 'subject.english': 'Английский', 'subject.programming': 'Программирование', 'subject.history': 'История', 'subject.other': 'Другое',
  },
  en: {
    'tab.today': 'Today', 'tab.tasks': 'All tasks', 'tab.add': 'Add', 'tab.settings': 'Settings', 'tab.account': 'Account',
    'today.kicker': 'YOUR STUDY PLAN', 'today.hero': 'Small steps lead to\nbig results', 'today.encouragement': 'You can do it. Plan at your own pace.',
    'today.progress': 'Today’s progress', 'today.completed': 'completed', 'today.schedule': 'Schedule', 'today.taskCount': 'tasks',
    'today.emptyTitle': 'Your day is clear', 'today.emptyText': 'Add a task in the Add tab to build your plan.', 'common.today': 'Today',
    'tasks.kicker': 'KEEP EVERYTHING IN VIEW', 'tasks.title': 'My tasks', 'tasks.search': 'Search tasks or subjects', 'tasks.all': 'All', 'tasks.active': 'Active', 'tasks.done': 'Done', 'tasks.taskCount': 'tasks',
    'tasks.notFound': 'Nothing found', 'tasks.notFoundText': 'Try changing your search or filter.', 'tasks.empty': 'No tasks yet', 'tasks.emptyText': 'Add your first task and it will appear here.', 'task.delete': 'Delete task',
    'add.kicker': 'ONE SMALL STEP TOWARD YOUR GOAL', 'add.title': 'New task', 'add.prompt': 'What do you need to do?', 'add.titlePlaceholder': 'For example, review a lecture', 'add.subject': 'Subject', 'add.date': 'Date', 'add.time': 'Time', 'add.note': 'Note', 'add.optional': '(optional)', 'add.notePlaceholder': 'Add a few details', 'add.save': 'Save task', 'add.badTitle': 'Enter a task title (at least 2 characters).', 'add.badDate': 'Check the date. Format: YYYY-MM-DD.', 'add.badTime': 'Check the time. Format: HH:MM.',
    'settings.kicker': 'MAKE THE PLANNER YOURS', 'settings.title': 'Settings', 'settings.language': 'App language', 'settings.languageHint': 'Choose your interface language', 'settings.russian': 'Русский', 'settings.english': 'English', 'settings.saved': 'Your choice is saved on this device.',
    'settings.appearance': 'Appearance', 'settings.appearanceHint': 'Choose a light or dark theme', 'settings.white': 'White theme', 'settings.black': 'Black theme',
    'account.kicker': 'YOUR PROFILE', 'account.title': 'Account', 'account.signIn': 'Sign in', 'account.register': 'Create account', 'account.email': 'Email address', 'account.phone': 'Phone number', 'account.phoneOptional': 'Phone number (optional)', 'account.password': 'Password', 'account.currentPassword': 'Current password', 'account.newPassword': 'New password', 'account.emailPlaceholder': 'name@example.com', 'account.phonePlaceholder': '+1 555 123 4567', 'account.passwordPlaceholder': 'At least 8 characters', 'account.create': 'Create account', 'account.login': 'Sign in', 'account.emailSection': 'Change email', 'account.phoneSection': 'Change phone number', 'account.passwordSection': 'Change password', 'account.saveEmail': 'Save email', 'account.savePhone': 'Save phone number', 'account.savePassword': 'Update password', 'account.logout': 'Sign out', 'account.testInfo': 'Test server for coursework. Email verification is not sent.', 'account.saved': 'Changes saved.', 'account.loginRequired': 'Sign in to continue.', 'account.validation': 'Check the information you entered.', 'account.gatePrompt': 'Sign in or create an account to add tasks.',
    'auth.error.server_unavailable': 'Cannot reach the server. Check that it is running and the API address is correct.', 'auth.error.request_timeout': 'The server did not respond within 8 seconds. Check the connection and try again.', 'auth.error.invalid_email': 'Enter a valid email address.', 'auth.error.invalid_phone': 'Enter a valid phone number or leave the field blank.', 'auth.error.weak_password': 'Password must be between 8 and 128 characters.', 'auth.error.invalid_credentials': 'Email or password is incorrect.', 'auth.error.account_conflict': 'That email or phone number is already in use.', 'auth.error.current_password_invalid': 'Current password is incorrect.', 'auth.error.session_expired': 'Your session expired. Please sign in again.', 'auth.error.bad_json': 'Could not read the request.', 'auth.error.request_too_large': 'The request is too large.', 'auth.error.server_error': 'Server error. Please try again.', 'auth.error.not_found': 'The requested address was not found.',
    'subject.math': 'Math', 'subject.english': 'English', 'subject.programming': 'Programming', 'subject.history': 'History', 'subject.other': 'Other',
  },
};

const STORAGE_KEY = 'study-planner/language-v1';
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('ru');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((saved) => {
      if (saved === 'ru' || saved === 'en') setLanguageState(saved);
    }).catch((error) => console.warn('Не удалось загрузить язык', error)).finally(() => setReady(true));
  }, []);

  const setLanguage = (value) => {
    if (value !== 'ru' && value !== 'en') return;
    setLanguageState(value);
    AsyncStorage.setItem(STORAGE_KEY, value).catch((error) => console.warn('Не удалось сохранить язык', error));
  };

  const value = useMemo(() => ({ language, setLanguage, t: (key) => translations[language][key] ?? key }), [language]);
  return <LanguageContext.Provider value={value}>{ready ? children : null}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
