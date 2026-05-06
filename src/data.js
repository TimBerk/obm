export const BLOCKS = [
  { key:'keyPartners',           emoji:'🤝', name:'Ключевые партнёры',        hint:'Кто наши ключевые партнёры и поставщики?',         cls:'block-partners'   },
  { key:'keyActivities',         emoji:'⚙️', name:'Ключевые активности',      hint:'Какие действия нужны для создания ценности?',      cls:'block-activities' },
  { key:'valuePropositions',     emoji:'💎', name:'Ценностные предложения',   hint:'В чём ценность продукта для заказчика?',           cls:'block-value'      },
  { key:'customerRelationships', emoji:'💬', name:'Отношения с клиентами',    hint:'Какие взаимоотношения ожидают пользователи?',      cls:'block-relations'  },
  { key:'customerSegments',      emoji:'👥', name:'Потребительские сегменты', hint:'Для кого мы делаем продукт?',                      cls:'block-segments'   },
  { key:'keyResources',          emoji:'🔧', name:'Ключевые ресурсы',         hint:'Какие ресурсы нужны для создания ценности?',       cls:'block-resources'  },
  { key:'channels',              emoji:'📦', name:'Каналы поставки',          hint:'Через какие каналы происходит поставка ценности?', cls:'block-channels'   },
  { key:'costStructure',         emoji:'💰', name:'Структура затрат',         hint:'Каковы самые значительные затраты?',               cls:'block-cost'       },
  { key:'revenueStreams',         emoji:'💵', name:'Источники доходов',        hint:'За что платят потребители?',                      cls:'block-revenue'    },
]

export const BLOCK_BG = {
  keyPartners:'#e8f4f5', keyActivities:'#e8f0fb', valuePropositions:'#fef3e2',
  customerRelationships:'#fce8f3', customerSegments:'#dff4f5', keyResources:'#eef6e8',
  channels:'#ece8fc', costStructure:'#fdeaea', revenueStreams:'#e8fae8',
}
export const BLOCK_BC = {
  keyPartners:'#9ed0d4', keyActivities:'#9ab8ef', valuePropositions:'#f8cc80',
  customerRelationships:'#eda8d4', customerSegments:'#9ed0d4', keyResources:'#9ed09a',
  channels:'#c0a8f0', costStructure:'#eda8a8', revenueStreams:'#9ed49e',
}

export const TEMPLATES = [
  { id:'empty', icon:'📋', name:'Пустой холст', desc:'Начать с чистого листа', data:{} },
  { id:'saas', icon:'🚀', name:'SaaS Стартап', desc:'B2B SaaS продукт для команд',
    data:{
      keyPartners:['Облачные провайдеры (AWS, GCP)','Платёжные системы (Stripe)','Технологические партнёры'],
      keyActivities:['Разработка и поддержка платформы','Маркетинг и продажи','Поддержка клиентов'],
      keyResources:['Команда разработчиков','Облачная инфраструктура','Бренд и IP'],
      valuePropositions:['Автоматизация рутинных процессов','Экономия времени команды','Единое рабочее пространство'],
      customerRelationships:['Self-service onboarding','Персональный менеджер (Enterprise)','Сообщество пользователей'],
      channels:['Сайт и SEO','Product Hunt / AppSumo','Партнёрские реферальные программы'],
      customerSegments:['Малый и средний бизнес','Команды 5–50 человек','Технологические компании'],
      costStructure:['Зарплата команды (~70%)','Облачная инфраструктура','Маркетинговый бюджет'],
      revenueStreams:['Ежемесячная подписка (SaaS)','Enterprise-лицензии','Профессиональные услуги'],
    }
  },
  { id:'marketplace', icon:'🏪', name:'Маркетплейс', desc:'Двусторонняя платформа',
    data:{
      keyPartners:['Поставщики и продавцы','Логистические партнёры','Платёжные провайдеры'],
      keyActivities:['Управление платформой','Онбординг продавцов','Маркетинг для покупателей'],
      keyResources:['Технологическая платформа','База продавцов','Данные и аналитика'],
      valuePropositions:['Широкий выбор для покупателей','Новый канал продаж','Безопасные транзакции'],
      customerRelationships:['Рейтинги и отзывы','Служба поддержки','Программа лояльности'],
      channels:['Мобильное приложение','Веб-сайт','Email и push-уведомления'],
      customerSegments:['Покупатели (B2C)','Продавцы (SMB)','Корпоративные клиенты'],
      costStructure:['Разработка и инфраструктура','Привлечение пользователей (CAC)','Логистика'],
      revenueStreams:['Комиссия с продаж','Продвижение листингов','Подписка для продавцов'],
    }
  },
  { id:'consulting', icon:'💼', name:'Консалтинг', desc:'Сервисный бизнес',
    data:{
      keyPartners:['Субподрядчики-эксперты','Профессиональные ассоциации','Технологические партнёры'],
      keyActivities:['Консультирование клиентов','Разработка методологий','Нетворкинг'],
      keyResources:['Экспертиза и знания','Репутация и портфолио','Сеть контактов'],
      valuePropositions:['Решение сложных задач','Ускорение трансформации','Снижение рисков'],
      customerRelationships:['Долгосрочные партнёрства','Регулярные ревью','Персональный подход'],
      channels:['Рекомендации клиентов','LinkedIn и контент','Конференции и выступления'],
      customerSegments:['Средний и крупный бизнес','Топ-менеджмент','Компании в стадии роста'],
      costStructure:['Зарплата консультантов','Офис и инструменты','Маркетинг и PR'],
      revenueStreams:['Почасовые/дневные ставки','Проектные контракты','Ретейнер (регулярный)'],
    }
  },
]
