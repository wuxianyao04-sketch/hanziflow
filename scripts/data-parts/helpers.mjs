// Helper to build compact, strongly-typed 6-language character records.
// Tuple layout:
// [char, pinyin, radical, strokes, [zh, en, ru, ja, ko, th], words, example, idioms?]
// where word = [word, pinyin, [zh, en, ru, ja, ko, th]]
// and example = [zh, pinyin, [zh, en, ru, ja, ko, th]]

export function loc([zh, en, ru, ja, ko, th]) {
  return { zh, en, ru, ja, ko, th };
}

export function stripTone(pinyin) {
  return pinyin
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ü/g, 'v')
    .toLowerCase();
}

export function makeEntry([char, pinyin, radical, strokes, meaningArr, wordArrs, exArr, idiomArrs]) {
  const entry = {
    char,
    pinyin,
    pinyinPlain: stripTone(pinyin),
    hskLevel: 1,
    radical,
    strokes,
    meanings: loc(meaningArr),
    words: wordArrs.map(([w, p, t]) => ({
      word: w,
      pinyin: p,
      translations: loc(t),
    })),
    examples: [
      {
        zh: exArr[0],
        pinyin: exArr[1],
        translations: loc(exArr[2]),
      },
    ],
    confusables: [],
  };

  if (idiomArrs && idiomArrs.length > 0) {
    entry.idioms = idiomArrs.map(([w, p, t]) => ({
      word: w,
      pinyin: p,
      translations: loc(t),
    }));
  }
  return entry;
}
