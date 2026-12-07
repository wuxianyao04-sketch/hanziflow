import type { LangCode } from '../types/hanzi';

export interface LanguageOption {
  code: LangCode;
  nativeName: string;
  shortLabel: string;
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'zh', nativeName: '简体中文', shortLabel: '中', flag: '🇨🇳' },
  { code: 'en', nativeName: 'English', shortLabel: 'EN', flag: '🇬🇧' },
  { code: 'ru', nativeName: 'Русский', shortLabel: 'RU', flag: '🇷🇺' },
  { code: 'ja', nativeName: '日本語', shortLabel: '日', flag: '🇯🇵' },
  { code: 'ko', nativeName: '한국어', shortLabel: '한', flag: '🇰🇷' },
  { code: 'th', nativeName: 'ภาษาไทย', shortLabel: 'ไทย', flag: '🇹🇭' },
];

export interface UiDictionary {
  brand: {
    name: string;
    subtitle: string;
    tagline: string;
    badge: string;
  };
  nav: {
    study: string;
    etymology: string;
    quiz: string;
  };
  home: {
    heroTitle: string;
  };
  study: {
    title: string;
    subtitle: string;
    filterAll: string;
    filterUnlearned: string;
    filterLearned: string;
    filterConfusable: string;
    filterVocab: string;
    radical: string;
    strokes: string;
    listenNormal: string;
    listenSlow: string;
    addToVocab: string;
    inVocab: string;
    markLearned: string;
    learned: string;
    strokeOrderTitle: string;
    animateStroke: string;
    practiceWrite: string;
    resetWrite: string;
    writingHint: string;
    writingSuccess: string;
    meaningTitle: string;
    wordsTitle: string;
    idiomsTitle: string;
    examplesTitle: string;
    confusablesTitle: string;
    viewEtymology: string;
    noResults: string;
    showingCount: string;
    allLanguagesPreview: string;
  };
  etymology: {
    title: string;
    subtitle: string;
    allCategories: string;
    catNature: string;
    catPlant: string;
    catHuman: string;
    catObject: string;
    catLife: string;
    playEvolution: string;
    pauseEvolution: string;
    replayEvolution: string;
    storyTitle: string;
    componentsTitle: string;
    formationTitle: string;
    formations: {
      pictograph: string;
      ideograph: string;
      compound: string;
      'phono-semantic': string;
    };
    stages: {
      oracle: string;
      bronze: string;
      seal: string;
      clerical: string;
      regular: string;
    };
    goToStudy: string;
    pronounce: string;
  };
  quiz: {
    title: string;
    subtitle: string;
    tabCheckIn: string;
    tabVocab: string;
    todayStatusDone: string;
    todayStatusPending: string;
    streakLabel: string;
    accuracyLabel: string;
    totalCheckedDays: string;
    calendarTitle: string;
    modeTitle: string;
    modePinyin: string;
    modePinyinDesc: string;
    modeConfusable: string;
    modeConfusableDesc: string;
    modeMixed: string;
    modeMixedDesc: string;
    scopeTitle: string;
    scopeHsk1: string;
    scopeConfusableOnly: string;
    questionCountLabel: string;
    startQuiz: string;
    questionProgress: string;
    promptChoosePinyin: string;
    promptChooseConfusable: string;
    correctFeedback: string;
    wrongFeedback: string;
    addedMistakeToVocab: string;
    nextQuestion: string;
    finishQuiz: string;
    resultTitle: string;
    resultCheckInDone: string;
    resultScore: string;
    resultAccuracy: string;
    retryQuiz: string;
    reviewVocab: string;
    vocabEmptyTitle: string;
    vocabEmptyDesc: string;
    vocabAll: string;
    vocabNeedReview: string;
    vocabMastered: string;
    vocabReasonMistake: string;
    vocabReasonManual: string;
    vocabToggleMastered: string;
    vocabRemove: string;
    vocabPracticeNow: string;
    mistakeCountLabel: string;
  };
  common: {
    hskLevel: string;
    hsk79: string;
    close: string;
  };
}

export const UI_TRANSLATIONS: Record<LangCode, UiDictionary> = {
  zh: {
    brand: {
      name: '墨韵汉字',
      subtitle: 'HanziFlow',
      tagline: '面向全球汉语学习者的多语种汉字识记、字源探索与自测平台',
      badge: 'HSK 3.0 · 六语支持',
    },
    nav: {
      study: '汉字识记',
      etymology: '字源探索',
      quiz: '自我检测',
    },
    home: {
      heroTitle: '从字形演变到日常应用，让世界读懂每一个汉字',
    },
    study: {
      title: '汉字识记工作台',
      subtitle: '按 HSK 3.0 等级系统认读，结合笔顺描红、多语释义与形近字辨析',
      filterAll: '全部',
      filterUnlearned: '未掌握',
      filterLearned: '已掌握',
      filterConfusable: '含形近字',
      filterVocab: '生词本',
      radical: '部首',
      strokes: '笔画',
      listenNormal: '正常读音',
      listenSlow: '慢速跟读',
      addToVocab: '加入生词本',
      inVocab: '已在生词本',
      markLearned: '标记已掌握',
      learned: '已掌握',
      strokeOrderTitle: '笔顺演示与手写描红',
      animateStroke: '演示笔顺',
      practiceWrite: '描红练习',
      resetWrite: '重写',
      writingHint: '按正确笔顺在米字格内书写',
      writingSuccess: '书写完美！笔顺全部正确',
      meaningTitle: '多语言释义',
      wordsTitle: '常用词组搭配',
      idiomsTitle: '拓展成语',
      examplesTitle: '日常情景例句',
      confusablesTitle: '形近字对比辨析',
      viewEtymology: '查看该字动态字源演变',
      noResults: '没有找到匹配的汉字，试试清空筛选条件。',
      showingCount: '当前展示',
      allLanguagesPreview: '六语对照',
    },
    etymology: {
      title: '字源探索与部件图谱',
      subtitle: '以部件串联汉字家族，透过动态演变感受中华造字智慧',
      allCategories: '全部部件',
      catNature: '自然天象',
      catPlant: '草木自然',
      catHuman: '人体动作',
      catObject: '生活器物',
      catLife: '人文意象',
      playEvolution: '自动演变',
      pauseEvolution: '暂停演变',
      replayEvolution: '重播',
      storyTitle: '字源文化解说',
      componentsTitle: '构字部件拆解',
      formationTitle: '造字法',
      formations: {
        pictograph: '象形字',
        ideograph: '指事字',
        compound: '会意字',
        'phono-semantic': '形声字',
      },
      stages: {
        oracle: '甲骨文',
        bronze: '金文',
        seal: '小篆',
        clerical: '隶书',
        regular: '楷书',
      },
      goToStudy: '去识记模块练笔顺',
      pronounce: '朗读读音',
    },
    quiz: {
      title: '自我检测与学习打卡',
      subtitle: '通过生词本复习与趣味打卡测验，巩固读音与形近字辨析',
      tabCheckIn: '学习打卡测验',
      tabVocab: '我的生词本',
      todayStatusDone: '今日已完成打卡',
      todayStatusPending: '今日待打卡',
      streakLabel: '连续打卡',
      accuracyLabel: '历史正确率',
      totalCheckedDays: '累计打卡天数',
      calendarTitle: '近 14 天学习打卡记录',
      modeTitle: '选择打卡模式',
      modePinyin: '去拼音选读音',
      modePinyinDesc: '隐藏拼音，辨别正确声母、韵母与声调',
      modeConfusable: '形近字辨析挑战',
      modeConfusableDesc: '根据释义或例句语境，从形近字中选出正确汉字',
      modeMixed: '综合打卡模式',
      modeMixedDesc: '融合读音识别与形近字辨析，全面检验学习成果',
      scopeTitle: '选择出题范围',
      scopeHsk1: 'HSK 1 级全部常用字',
      scopeConfusableOnly: '高频易混形近字库',
      questionCountLabel: '每次题量',
      startQuiz: '开始本次打卡',
      questionProgress: '第 {current} / {total} 题',
      promptChoosePinyin: '请选择该汉字的正确读音：',
      promptChooseConfusable: '请根据释义与语境，选出正确的汉字：',
      correctFeedback: '回答正确！',
      wrongFeedback: '答错了，正确答案是：',
      addedMistakeToVocab: '已自动收入「生词本」，方便重点复习',
      nextQuestion: '下一题',
      finishQuiz: '查看打卡报告',
      resultTitle: '本次测验完成！',
      resultCheckInDone: '恭喜！今日学习打卡已点亮',
      resultScore: '答对题数',
      resultAccuracy: '本次正确率',
      retryQuiz: '再来一组打卡',
      reviewVocab: '去生词本复习错字',
      vocabEmptyTitle: '生词本还是空的',
      vocabEmptyDesc: '在「汉字识记」点击收藏，或测验中答错的易混字都会自动汇总到这里。',
      vocabAll: '全部生词',
      vocabNeedReview: '待巩固',
      vocabMastered: '已攻克',
      vocabReasonMistake: '错题自动收录',
      vocabReasonManual: '手动收藏',
      vocabToggleMastered: '标为已攻克',
      vocabRemove: '移出',
      vocabPracticeNow: '用生词本开始专项打卡',
      mistakeCountLabel: '错题次数',
    },
    common: {
      hskLevel: 'HSK {n} 级',
      hsk79: 'HSK 7-9 级',
      close: '关闭',
    },
  },

  en: {
    brand: {
      name: 'HanziFlow',
      subtitle: '墨韵汉字',
      tagline: 'Multilingual Chinese Character Recognition, Etymology & Self-Testing Platform',
      badge: 'HSK 3.0 · 6 Languages',
    },
    nav: {
      study: 'Character Study',
      etymology: 'Etymology',
      quiz: 'Self-Check',
    },
    home: {
      heroTitle: 'From Ancient Origins to Daily Fluency — Master Every Chinese Character',
    },
    study: {
      title: 'Character Study Workbench',
      subtitle: 'Learn systematically by HSK 3.0 level with stroke tracing, multilingual meanings & confusable comparisons',
      filterAll: 'All',
      filterUnlearned: 'Unmastered',
      filterLearned: 'Mastered',
      filterConfusable: 'Look-alikes',
      filterVocab: 'Wordbook',
      radical: 'Radical',
      strokes: 'Strokes',
      listenNormal: 'Normal',
      listenSlow: 'Slow (0.7×)',
      addToVocab: 'Save to Wordbook',
      inVocab: 'In Wordbook',
      markLearned: 'Mark Mastered',
      learned: 'Mastered',
      strokeOrderTitle: 'Stroke Order & Interactive Tracing',
      animateStroke: 'Animate',
      practiceWrite: 'Trace Quiz',
      resetWrite: 'Reset',
      writingHint: 'Draw each stroke in order inside the grid',
      writingSuccess: 'Excellent! All strokes written accurately.',
      meaningTitle: 'Multilingual Definitions',
      wordsTitle: 'Common Compounds',
      idiomsTitle: 'Idioms',
      examplesTitle: 'Daily Life Examples',
      confusablesTitle: 'Look-Alike Character Comparison',
      viewEtymology: 'Explore Dynamic Etymology',
      noResults: 'No matching characters found. Try clearing filters.',
      showingCount: 'Showing',
      allLanguagesPreview: '6-Language View',
    },
    etymology: {
      title: 'Etymology & Component Families',
      subtitle: 'Discover how radicals grow into character families through animated script evolution',
      allCategories: 'All Radicals',
      catNature: 'Nature',
      catPlant: 'Plants',
      catHuman: 'Human',
      catObject: 'Objects',
      catLife: 'Culture & Life',
      playEvolution: 'Play Evolution',
      pauseEvolution: 'Pause',
      replayEvolution: 'Replay',
      storyTitle: 'Etymology Story',
      componentsTitle: 'Components',
      formationTitle: 'Formation',
      formations: {
        pictograph: 'Pictograph (象形)',
        ideograph: 'Ideograph (指事)',
        compound: 'Compound Ideograph (会意)',
        'phono-semantic': 'Phono-Semantic (形声)',
      },
      stages: {
        oracle: 'Oracle Bone',
        bronze: 'Bronze',
        seal: 'Small Seal',
        clerical: 'Clerical',
        regular: 'Regular',
      },
      goToStudy: 'Practice Strokes in Study',
      pronounce: 'Listen',
    },
    quiz: {
      title: 'Self-Check & Daily Check-in',
      subtitle: 'Reinforce pronunciation and confusable distinctions with your wordbook and daily quizzes',
      tabCheckIn: 'Daily Check-in',
      tabVocab: 'My Wordbook',
      todayStatusDone: 'Checked in today',
      todayStatusPending: 'Not checked in yet',
      streakLabel: 'Current Streak',
      accuracyLabel: 'Overall Accuracy',
      totalCheckedDays: 'Total Check-in Days',
      calendarTitle: '14-Day Check-in Activity',
      modeTitle: 'Select Quiz Mode',
      modePinyin: 'Pinyin Recognition',
      modePinyinDesc: 'Hide pinyin and pick the exact reading and tone',
      modeConfusable: 'Look-Alike Challenge',
      modeConfusableDesc: 'Pick the right character among easily confused look-alikes',
      modeMixed: 'Mixed Daily Check-in',
      modeMixedDesc: 'Combines reading recognition and confusable discrimination',
      scopeTitle: 'Question Pool',
      scopeHsk1: 'All HSK 1 Characters',
      scopeConfusableOnly: 'Confusable Character Pairs',
      questionCountLabel: 'Questions',
      startQuiz: 'Start Check-in Quiz',
      questionProgress: 'Question {current} / {total}',
      promptChoosePinyin: 'Choose the correct pronunciation:',
      promptChooseConfusable: 'Choose the correct character matching the meaning & context:',
      correctFeedback: 'Correct!',
      wrongFeedback: 'Not quite. Correct answer:',
      addedMistakeToVocab: 'Automatically saved to your Wordbook for review',
      nextQuestion: 'Next',
      finishQuiz: 'View Summary',
      resultTitle: 'Quiz Complete!',
      resultCheckInDone: 'Awesome! Today’s check-in is complete.',
      resultScore: 'Score',
      resultAccuracy: 'Accuracy',
      retryQuiz: 'Practice Another Set',
      reviewVocab: 'Review Wordbook',
      vocabEmptyTitle: 'Your Wordbook is Empty',
      vocabEmptyDesc: 'Bookmark tricky characters in Character Study, or let missed quiz items appear here automatically.',
      vocabAll: 'All',
      vocabNeedReview: 'To Review',
      vocabMastered: 'Mastered',
      vocabReasonMistake: 'Missed in Quiz',
      vocabReasonManual: 'Bookmarked',
      vocabToggleMastered: 'Mark Mastered',
      vocabRemove: 'Remove',
      vocabPracticeNow: 'Quiz My Wordbook',
      mistakeCountLabel: 'Misses',
    },
    common: {
      hskLevel: 'HSK {n}',
      hsk79: 'HSK 7–9',
      close: 'Close',
    },
  },

  ru: {
    brand: {
      name: 'HanziFlow',
      subtitle: '墨韵汉字',
      tagline: 'Многоязычная платформа для изучения иероглифов, их этимологии и самопроверки',
      badge: 'HSK 3.0 · 6 языков',
    },
    nav: {
      study: 'Изучение',
      etymology: 'Этимология',
      quiz: 'Самопроверка',
    },
    home: {
      heroTitle: 'От древних начертаний к живому языку — поймите каждый иероглиф',
    },
    study: {
      title: 'Изучение иероглифов',
      subtitle: 'Системное обучение по уровням HSK 3.0: порядок черт, примеры и сравнение похожих знаков',
      filterAll: 'Все',
      filterUnlearned: 'Не изучены',
      filterLearned: 'Изучены',
      filterConfusable: 'Похожие',
      filterVocab: 'В словаре',
      radical: 'Ключ',
      strokes: 'Черты',
      listenNormal: 'Обычно',
      listenSlow: 'Медленно',
      addToVocab: 'В словарь',
      inVocab: 'В словаре',
      markLearned: 'Отметить изученным',
      learned: 'Изучено',
      strokeOrderTitle: 'Порядок черт и пропись',
      animateStroke: 'Анимация',
      practiceWrite: 'Тренировка',
      resetWrite: 'Сброс',
      writingHint: 'Пишите черты по порядку внутри сетки',
      writingSuccess: 'Отлично! Все черты написаны верно.',
      meaningTitle: 'Значение на 6 языках',
      wordsTitle: 'Частые словосочетания',
      idiomsTitle: 'Чэнъюй (идиомы)',
      examplesTitle: 'Повседневные примеры',
      confusablesTitle: 'Сравнение похожих иероглифов',
      viewEtymology: 'Смотреть эволюцию знака',
      noResults: 'Ничего не найдено. Попробуйте сбросить фильтры.',
      showingCount: 'Показано',
      allLanguagesPreview: 'Все 6 языков',
    },
    etymology: {
      title: 'Этимология и семейства знаков',
      subtitle: 'Изучайте связи иероглифов по общим компонентам и наблюдайте их эволюцию',
      allCategories: 'Все темы',
      catNature: 'Природа',
      catPlant: 'Растения',
      catHuman: 'Человек',
      catObject: 'Предметы',
      catLife: 'Культура',
      playEvolution: 'Запустить',
      pauseEvolution: 'Пауза',
      replayEvolution: 'Повтор',
      storyTitle: 'История происхождения',
      componentsTitle: 'Компоненты',
      formationTitle: 'Способ образования',
      formations: {
        pictograph: 'Пиктограмма (象形)',
        ideograph: 'Идеограмма (指事)',
        compound: 'Сложная идеограмма (会意)',
        'phono-semantic': 'Фоноидеограмма (形声)',
      },
      stages: {
        oracle: 'Цзягувэнь',
        bronze: 'Цзиньвэнь',
        seal: 'Сяочжуань',
        clerical: 'Лишу',
        regular: 'Кайшу',
      },
      goToStudy: 'Тренировать написание',
      pronounce: 'Озвучить',
    },
    quiz: {
      title: 'Самопроверка и чек-ин',
      subtitle: 'Проверяйте чтение и различение похожих иероглифов, закрепляя трудные слова',
      tabCheckIn: 'Ежедневный тест',
      tabVocab: 'Мой словарь',
      todayStatusDone: 'Чек-ин сегодня выполнен',
      todayStatusPending: 'Сегодня ещё не пройдено',
      streakLabel: 'Серия дней',
      accuracyLabel: 'Общая точность',
      totalCheckedDays: 'Всего дней чек-ина',
      calendarTitle: 'Активность за 14 дней',
      modeTitle: 'Режим теста',
      modePinyin: 'Выбор чтения (пиньинь)',
      modePinyinDesc: 'Определите верное чтение и тон без подсказки',
      modeConfusable: 'Похожие иероглифы',
      modeConfusableDesc: 'Выберите нужный иероглиф по значению и контексту',
      modeMixed: 'Смешанный чек-ин',
      modeMixedDesc: 'Сочетает задания на пиньинь и похожие иероглифы',
      scopeTitle: 'Источник заданий',
      scopeHsk1: 'Все иероглифы HSK 1',
      scopeConfusableOnly: 'Группы похожих знаков',
      questionCountLabel: 'Вопросов',
      startQuiz: 'Начать тест',
      questionProgress: 'Вопрос {current} / {total}',
      promptChoosePinyin: 'Выберите правильное чтение:',
      promptChooseConfusable: 'Выберите иероглиф по значению и контексту:',
      correctFeedback: 'Верно!',
      wrongFeedback: 'Ошибка. Правильный ответ:',
      addedMistakeToVocab: 'Автоматически добавлено в «Мой словарь»',
      nextQuestion: 'Далее',
      finishQuiz: 'Итоги теста',
      resultTitle: 'Тест завершён!',
      resultCheckInDone: 'Поздравляем! Ежедневный чек-ин засчитан.',
      resultScore: 'Правильных',
      resultAccuracy: 'Точность',
      retryQuiz: 'Пройти ещё раз',
      reviewVocab: 'Повторить словарь',
      vocabEmptyTitle: 'Словарь пока пуст',
      vocabEmptyDesc: 'Сохраняйте трудные знаки при изучении или повторяйте ошибки из тестов.',
      vocabAll: 'Все',
      vocabNeedReview: 'На повторении',
      vocabMastered: 'Освоено',
      vocabReasonMistake: 'Из ошибок',
      vocabReasonManual: 'Сохранено',
      vocabToggleMastered: 'Освоено',
      vocabRemove: 'Удалить',
      vocabPracticeNow: 'Тест по словарю',
      mistakeCountLabel: 'Ошибок',
    },
    common: {
      hskLevel: 'HSK {n}',
      hsk79: 'HSK 7–9',
      close: 'Закрыть',
    },
  },

  ja: {
    brand: {
      name: '墨韻漢字',
      subtitle: 'HanziFlow',
      tagline: '多言語対応の中国語漢字学習・字源探求・セルフチェックプラットフォーム',
      badge: 'HSK 3.0 · 6言語対応',
    },
    nav: {
      study: '漢字学習',
      etymology: '字源探求',
      quiz: 'セルフチェック',
    },
    home: {
      heroTitle: '字源の変遷から日常表現まで、すべての漢字を深く理解する',
    },
    study: {
      title: '漢字学習ワークベンチ',
      subtitle: 'HSK 3.0レベル別に筆順・多言語解説・例文・類似字比較をまとめて学習',
      filterAll: 'すべて',
      filterUnlearned: '未習得',
      filterLearned: '習得済',
      filterConfusable: '類似字あり',
      filterVocab: '単語帳',
      radical: '部首',
      strokes: '画数',
      listenNormal: '標準速度',
      listenSlow: 'ゆっくり',
      addToVocab: '単語帳に追加',
      inVocab: '単語帳に登録済',
      markLearned: '習得済みにする',
      learned: '習得済み',
      strokeOrderTitle: '筆順アニメ＆なぞり書き練習',
      animateStroke: '筆順再生',
      practiceWrite: '書き取り練習',
      resetWrite: 'やり直す',
      writingHint: '正しい筆順でマスの中になぞってください',
      writingSuccess: '素晴らしい！正しい筆順で書けました。',
      meaningTitle: '多言語の意味',
      wordsTitle: 'よく使う語彙',
      idiomsTitle: '成語',
      examplesTitle: '日常例文',
      confusablesTitle: '形が似ている漢字の比較',
      viewEtymology: 'この漢字の動的字源を見る',
      noResults: '該当する漢字が見つかりませんでした。',
      showingCount: '表示件数',
      allLanguagesPreview: '6言語一覧',
    },
    etymology: {
      title: '字源探求と部品ファミリー',
      subtitle: '共通の部品から広がる漢字のつながりと、古代からの字形変化を体感',
      allCategories: 'すべて',
      catNature: '自然・天象',
      catPlant: '草木',
      catHuman: '人体・動作',
      catObject: '器物・生活',
      catLife: '文化・意味',
      playEvolution: '自動再生',
      pauseEvolution: '一時停止',
      replayEvolution: 'もう一度',
      storyTitle: '字源・文化解説',
      componentsTitle: '構成部品',
      formationTitle: '造字法',
      formations: {
        pictograph: '象形文字',
        ideograph: '指事文字',
        compound: '会意文字',
        'phono-semantic': '形声文字',
      },
      stages: {
        oracle: '甲骨文字',
        bronze: '金文',
        seal: '小篆',
        clerical: '隷書',
        regular: '楷書',
      },
      goToStudy: '学習画面で筆順を練習',
      pronounce: '発音を聴く',
    },
    quiz: {
      title: 'セルフチェック＆毎日チェックイン',
      subtitle: '単語帳とクイズで発音と類似字の識別力を定着させましょう',
      tabCheckIn: 'チェックインテスト',
      tabVocab: 'マイ単語帳',
      todayStatusDone: '本日のチェックイン完了',
      todayStatusPending: '本日のチェックイン未完了',
      streakLabel: '連続チェックイン',
      accuracyLabel: '通算正答率',
      totalCheckedDays: '累計達成日数',
      calendarTitle: '直近14日間の記録',
      modeTitle: 'テストモード',
      modePinyin: 'ピンイン選択',
      modePinyinDesc: 'ピンインを隠して正しい発音と声調を選択',
      modeConfusable: '類似字チャレンジ',
      modeConfusableDesc: '意味と文脈から紛らわしい漢字を正しく選択',
      modeMixed: '総合チェックイン',
      modeMixedDesc: '発音問題と類似字問題をバランスよく出題',
      scopeTitle: '出題範囲',
      scopeHsk1: 'HSK 1級すべて',
      scopeConfusableOnly: '類似字セット',
      questionCountLabel: '問題数',
      startQuiz: 'テストを開始',
      questionProgress: '第 {current} / {total} 問',
      promptChoosePinyin: 'この漢字の正しい発音を選んでください：',
      promptChooseConfusable: '意味と文脈に合う正しい漢字を選んでください：',
      correctFeedback: '正解！',
      wrongFeedback: '不正解。正解は：',
      addedMistakeToVocab: '復習のため「マイ単語帳」へ自動登録しました',
      nextQuestion: '次へ',
      finishQuiz: '結果を見る',
      resultTitle: 'テスト完了！',
      resultCheckInDone: 'おめでとうございます！本日のチェックインを達成しました。',
      resultScore: '正解数',
      resultAccuracy: '正答率',
      retryQuiz: 'もう一度挑戦',
      reviewVocab: '単語帳で復習',
      vocabEmptyTitle: '単語帳はまだ空です',
      vocabEmptyDesc: '学習画面で保存した漢字や、テストで間違えた漢字がここに集まります。',
      vocabAll: 'すべて',
      vocabNeedReview: '要復習',
      vocabMastered: '克服済',
      vocabReasonMistake: '誤答から自動追加',
      vocabReasonManual: '手動保存',
      vocabToggleMastered: '克服済みにする',
      vocabRemove: '削除',
      vocabPracticeNow: '単語帳でテスト開始',
      mistakeCountLabel: '誤答回数',
    },
    common: {
      hskLevel: 'HSK {n}級',
      hsk79: 'HSK 7〜9級',
      close: '閉じる',
    },
  },

  ko: {
    brand: {
      name: '묵운한자',
      subtitle: 'HanziFlow',
      tagline: '외국인 중국어 학습자를 위한 다국어 한자 학습·자원 탐구·자가진단 플랫폼',
      badge: 'HSK 3.0 · 6개 언어',
    },
    nav: {
      study: '한자 학습',
      etymology: '자원 탐구',
      quiz: '자가 진단',
    },
    home: {
      heroTitle: '고대 자형의 변천부터 일상 회화까지, 한자의 매력을 온전히 익히다',
    },
    study: {
      title: '한자 학습 워크벤치',
      subtitle: 'HSK 3.0 등급별로 필순, 다국어 뜻풀이, 일상 예문과 유사 한자를 체계적으로 학습하세요',
      filterAll: '전체',
      filterUnlearned: '미완료',
      filterLearned: '학습 완료',
      filterConfusable: '유사 한자 있음',
      filterVocab: '단어장',
      radical: '부수',
      strokes: '획수',
      listenNormal: '보통 속도',
      listenSlow: '느리게 듣기',
      addToVocab: '단어장 저장',
      inVocab: '단어장에 있음',
      markLearned: '학습 완료 표시',
      learned: '학습 완료',
      strokeOrderTitle: '필순 애니메이션 & 따라 쓰기',
      animateStroke: '필순 보기',
      practiceWrite: '쓰기 연습',
      resetWrite: '다시 쓰기',
      writingHint: '격자 안에 올바른 필순대로 써 보세요',
      writingSuccess: '완벽합니다! 모든 획순이 정확해요.',
      meaningTitle: '다국어 뜻풀이',
      wordsTitle: '주요 어휘',
      idiomsTitle: '성어',
      examplesTitle: '일상 활용 예문',
      confusablesTitle: '유사 한자 비교',
      viewEtymology: '동적 자원 변천 보기',
      noResults: '조건에 맞는 한자가 없습니다.',
      showingCount: '표시 중',
      allLanguagesPreview: '6개 언어 비교',
    },
    etymology: {
      title: '자원 탐구 & 부품 계통도',
      subtitle: '같은 부품에서 파생된 한자 가족과 수천 년의 글자 변천사를 생생하게 경험하세요',
      allCategories: '전체 주제',
      catNature: '자연·천문',
      catPlant: '초목·식물',
      catHuman: '인체·동작',
      catObject: '사물·도구',
      catLife: '문화·생활',
      playEvolution: '자동 재생',
      pauseEvolution: '일시 정지',
      replayEvolution: '다시 보기',
      storyTitle: '자원 및 문화 해설',
      componentsTitle: '구성 부품',
      formationTitle: '조자 원리',
      formations: {
        pictograph: '상형자 (象形)',
        ideograph: '지사자 (指事)',
        compound: '회의자 (会意)',
        'phono-semantic': '형성자 (形声)',
      },
      stages: {
        oracle: '갑골문',
        bronze: '금문',
        seal: '소전',
        clerical: '예서',
        regular: '해서',
      },
      goToStudy: '학습 화면에서 필순 연습',
      pronounce: '발음 듣기',
    },
    quiz: {
      title: '자가 진단 & 출석 체크',
      subtitle: '단어장 복습과 출석 퀴즈로 성조·발음 및 유사 한자 변별력을 완성하세요',
      tabCheckIn: '출석 퀴즈',
      tabVocab: '내 단어장',
      todayStatusDone: '오늘 출석 완료',
      todayStatusPending: '오늘 출석 대기 중',
      streakLabel: '연속 출석',
      accuracyLabel: '누적 정답률',
      totalCheckedDays: '총 출석 일수',
      calendarTitle: '최근 14일 출석 현황',
      modeTitle: '퀴즈 모드 선택',
      modePinyin: '병음 맞히기',
      modePinyinDesc: '병음을 가리고 정확한 발음과 성조를 선택합니다',
      modeConfusable: '유사 한자 구별',
      modeConfusableDesc: '뜻과 문맥에 맞는 정확한 한자를 고릅니다',
      modeMixed: '종합 출석 모드',
      modeMixedDesc: '발음 문제와 유사 한자 문제를 함께 점검합니다',
      scopeTitle: '출제 범위',
      scopeHsk1: 'HSK 1급 전체',
      scopeConfusableOnly: '유사 한자 모음',
      questionCountLabel: '문항 수',
      startQuiz: '출석 퀴즈 시작',
      questionProgress: '{current} / {total}번 문제',
      promptChoosePinyin: '이 한자의 올바른 발음을 고르세요:',
      promptChooseConfusable: '뜻과 예문에 알맞은 한자를 고르세요:',
      correctFeedback: '정답입니다!',
      wrongFeedback: '아쉽네요. 정답은:',
      addedMistakeToVocab: '복습을 위해 「내 단어장」에 자동 저장되었습니다',
      nextQuestion: '다음 문제',
      finishQuiz: '결과 확인',
      resultTitle: '퀴즈 완료!',
      resultCheckInDone: '축하합니다! 오늘의 학습 출석이 완료되었습니다.',
      resultScore: '정답 수',
      resultAccuracy: '정답률',
      retryQuiz: '한 세트 더 풀기',
      reviewVocab: '단어장 복습하기',
      vocabEmptyTitle: '단어장이 비어 있습니다',
      vocabEmptyDesc: '한자 학습에서 저장하거나 퀴즈에서 틀린 한자가 이곳에 자동으로 모입니다.',
      vocabAll: '전체',
      vocabNeedReview: '복습 필요',
      vocabMastered: '정복 완료',
      vocabReasonMistake: '오답 자동 저장',
      vocabReasonManual: '직접 저장',
      vocabToggleMastered: '정복 완료',
      vocabRemove: '삭제',
      vocabPracticeNow: '단어장으로 퀴즈 시작',
      mistakeCountLabel: '오답 횟수',
    },
    common: {
      hskLevel: 'HSK {n}급',
      hsk79: 'HSK 7-9급',
      close: '닫기',
    },
  },

  th: {
    brand: {
      name: 'HanziFlow',
      subtitle: '墨韵汉字',
      tagline: 'แพลตฟอร์มเรียนอักษรจีนหลายภาษา สำรวจรากศัพท์ และทดสอบตนเอง',
      badge: 'HSK 3.0 · 6 ภาษา',
    },
    nav: {
      study: 'เรียนอักษรจีน',
      etymology: 'รากศัพท์',
      quiz: 'ทดสอบตนเอง',
    },
    home: {
      heroTitle: 'จากวิวัฒนาการอักษรโบราณสู่การใช้จริง เข้าใจอักษรจีนทุกตัวอย่างลึกซึ้ง',
    },
    study: {
      title: 'ห้องเรียนอักษรจีน',
      subtitle: 'เรียนตามระดับ HSK 3.0 พร้อมฝึกลำดับขีด ความหมาย 6 ภาษา และเปรียบเทียบอักษรคล้ายกัน',
      filterAll: 'ทั้งหมด',
      filterUnlearned: 'ยังไม่เชี่ยวชาญ',
      filterLearned: 'จำได้แล้ว',
      filterConfusable: 'มีอักษรคล้ายกัน',
      filterVocab: 'ในสมุดศัพท์',
      radical: 'หมวดนำ',
      strokes: 'จำนวนขีด',
      listenNormal: 'ความเร็วปกติ',
      listenSlow: 'ฟังช้าๆ',
      addToVocab: 'เก็บลงสมุดศัพท์',
      inVocab: 'อยู่ในสมุดศัพท์',
      markLearned: 'ทำเครื่องหมายว่าจำได้',
      learned: 'จำได้แล้ว',
      strokeOrderTitle: 'ลำดับขีดและฝึกคัดอักษร',
      animateStroke: 'เล่นลำดับขีด',
      practiceWrite: 'ฝึกเขียนตาม',
      resetWrite: 'เขียนใหม่',
      writingHint: 'ลากเส้นตามลำดับขีดที่ถูกต้องในช่องตาราง',
      writingSuccess: 'ยอดเยี่ยม! เขียนถูกลำดับขีดทั้งหมด',
      meaningTitle: 'ความหมายหลายภาษา',
      wordsTitle: 'คำประสมที่ใช้บ่อย',
      idiomsTitle: 'สำนวนจีน',
      examplesTitle: 'ประโยคตัวอย่างในชีวิตประจำวัน',
      confusablesTitle: 'เปรียบเทียบอักษรที่รูปร่างคล้ายกัน',
      viewEtymology: 'ดูวิวัฒนาการรากศัพท์ของอักษรนี้',
      noResults: 'ไม่พบอักษรที่ตรงกับเงื่อนไข',
      showingCount: 'กำลังแสดง',
      allLanguagesPreview: 'ดูทั้ง 6 ภาษา',
    },
    etymology: {
      title: 'สำรวจรากศัพท์และตระกูลส่วนประกอบ',
      subtitle: 'เชื่อมโยงอักษรที่มีส่วนประกอบร่วมกัน พร้อมชมวิวัฒนาการอักษรจีนแบบเคลื่อนไหว',
      allCategories: 'ทุกหมวดหมู่',
      catNature: 'ธรรมชาติ',
      catPlant: 'พืชพรรณ',
      catHuman: 'ร่างกายและกิริยา',
      catObject: 'สิ่งของเครื่องใช้',
      catLife: 'วิถีชีวิต',
      playEvolution: 'เล่นอัตโนมัติ',
      pauseEvolution: 'หยุดชั่วคราว',
      replayEvolution: 'เล่นซ้ำ',
      storyTitle: 'คำอธิบายรากศัพท์และวัฒนธรรม',
      componentsTitle: 'ส่วนประกอบอักษร',
      formationTitle: 'หลักการสร้างอักษร',
      formations: {
        pictograph: 'อักษรภาพ (象形)',
        ideograph: 'อักษรชี้ความหมาย (指事)',
        compound: 'อักษรประสมความหมาย (会意)',
        'phono-semantic': 'อักษรประสมรูป-เสียง (形声)',
      },
      stages: {
        oracle: 'กระดูกเสี่ยงทาย',
        bronze: 'อักษรสำริด',
        seal: 'อักษรตราเล็ก',
        clerical: 'อักษรลี่ซู',
        regular: 'อักษรตัวบรรจง',
      },
      goToStudy: 'ไปฝึกลำดับขีด',
      pronounce: 'ฟังเสียงอ่าน',
    },
    quiz: {
      title: 'ทดสอบตนเองและเช็กอินรายวัน',
      subtitle: 'ทบทวนคำศัพท์ที่จำยาก ฝึกเลือกพินอิน และแยกแยะอักษรที่คล้ายกัน',
      tabCheckIn: 'เช็กอินทำแบบทดสอบ',
      tabVocab: 'สมุดคำศัพท์ของฉัน',
      todayStatusDone: 'เช็กอินวันนี้เรียบร้อยแล้ว',
      todayStatusPending: 'ยังไม่ได้เช็กอินวันนี้',
      streakLabel: 'เช็กอินต่อเนื่อง',
      accuracyLabel: 'ความแม่นยำรวม',
      totalCheckedDays: 'จำนวนวันที่เช็กอิน',
      calendarTitle: 'บันทึกเช็กอิน 14 วันล่าสุด',
      modeTitle: 'เลือกโหมดทดสอบ',
      modePinyin: 'ทายเสียงอ่านพินอิน',
      modePinyinDesc: 'ซ่อนพินอินแล้วเลือกเสียงอ่านและวรรณยุกต์ที่ถูกต้อง',
      modeConfusable: 'แยกแยะอักษรคล้ายกัน',
      modeConfusableDesc: 'เลือกอักษรจีนที่ตรงกับความหมายและบริบท',
      modeMixed: 'โหมดเช็กอินแบบผสม',
      modeMixedDesc: 'ผสมทั้งการทายเสียงอ่านและการแยกแยะอักษรคล้ายกัน',
      scopeTitle: 'ขอบเขตคำถาม',
      scopeHsk1: 'อักษร HSK 1 ทั้งหมด',
      scopeConfusableOnly: 'ชุดอักษรคล้ายกัน',
      questionCountLabel: 'จำนวนข้อ',
      startQuiz: 'เริ่มทำแบบทดสอบ',
      questionProgress: 'ข้อที่ {current} / {total}',
      promptChoosePinyin: 'เลือกเสียงอ่านพินอินที่ถูกต้องของอักษรนี้:',
      promptChooseConfusable: 'เลือกอักษรจีนที่ตรงกับความหมายและประโยคตัวอย่าง:',
      correctFeedback: 'ถูกต้อง!',
      wrongFeedback: 'ยังไม่ถูก คำตอบที่ถูกต้องคือ:',
      addedMistakeToVocab: 'บันทึกเข้าสู่「สมุดคำศัพท์」เพื่อทบทวนโดยอัตโนมัติแล้ว',
      nextQuestion: 'ข้อถัดไป',
      finishQuiz: 'ดูสรุปผล',
      resultTitle: 'ทำแบบทดสอบเสร็จสิ้น!',
      resultCheckInDone: 'ยินดีด้วย! คุณเช็กอินการเรียนวันนี้สำเร็จแล้ว',
      resultScore: 'ตอบถูก',
      resultAccuracy: 'ความแม่นยำ',
      retryQuiz: 'ทำแบบทดสอบอีกครั้ง',
      reviewVocab: 'ทบทวนสมุดคำศัพท์',
      vocabEmptyTitle: 'สมุดคำศัพท์ยังว่างอยู่',
      vocabEmptyDesc: 'กดเก็บอักษรที่จำยาก หรืออักษรที่ตอบผิดในแบบทดสอบจะถูกเพิ่มเข้ามาที่นี่อัตโนมัติ',
      vocabAll: 'ทั้งหมด',
      vocabNeedReview: 'ต้องทบทวน',
      vocabMastered: 'จำได้แล้ว',
      vocabReasonMistake: 'เพิ่มจากข้อที่ผิด',
      vocabReasonManual: 'บันทึกด้วยตนเอง',
      vocabToggleMastered: 'จำได้แล้ว',
      vocabRemove: 'ลบออก',
      vocabPracticeNow: 'ทดสอบจากสมุดศัพท์',
      mistakeCountLabel: 'ตอบผิด',
    },
    common: {
      hskLevel: 'HSK ระดับ {n}',
      hsk79: 'HSK ระดับ 7-9',
      close: 'ปิด',
    },
  },
};
