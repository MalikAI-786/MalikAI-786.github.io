// Authoring only. Reads two local numbered Tanzil downloads as UTF-8.
// Uthmani: https://tanzil.net/pub/download/index.php?quranType=uthmani&outType=txt-2&agree=true&marks=true&sajdah=true&tatweel=true
// Pickthall: https://tanzil.net/trans/?transID=en.pickthall&type=txt-2
// Usage: node generate-nur.js [--check] UTHMANI-NUMBERED.txt PICKTHALL-NUMBERED.txt
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const destination = path.resolve(__dirname, '../../../../mizan/nur');
const sources = {
  ar: '6933e133dd56db778c801bf738848454e43648105a151e8d84d86a7cae39ec5f',
  en: '4aabbfa9d96796f5a6b0217d2c39dce1a3084f772bf6f2650e37082a774e3cc7',
};

function readEdition(file, language) {
  const input = fs.readFileSync(file);
  if (createHash('sha256').update(input).digest('hex') !== sources[language]) {
    throw new Error(language + ': source download differs from the reviewed edition; check its text and notice');
  }
  return parseNumberedText(new TextDecoder('utf-8', { fatal: true }).decode(input), language);
}

function parseNumberedText(source, label) {
  const startOfNotice = source.indexOf('\n#');
  if (startOfNotice < 0) throw new Error(label + ': missing source notice');
  const notice = source.slice(startOfNotice + 1);
  if (notice.includes('*/')) throw new Error(label + ': notice cannot be quoted verbatim');
  const rows = source.slice(0, startOfNotice).replace(/\n+$/, '').split('\n');
  const chapters = [];
  for (const [index, row] of rows.entries()) {
    const verse = /^([1-9]\d*)\|([1-9]\d*)\|(.+)$/u.exec(row);
    if (!verse) throw new Error(label + ': invalid numbered verse at line ' + (index + 1));
    const [, surah, ayah, words] = verse;
    if (Number(surah) === chapters.length + 1 && ayah === '1') chapters.push([]);
    const chapter = chapters[chapters.length - 1];
    if (!chapter || Number(surah) !== chapters.length || Number(ayah) !== chapter.length + 1) {
      throw new Error(label + ': unexpected verse ' + surah + ':' + ayah);
    }
    chapter.push(words);
  }
  if (chapters.length !== 114 || rows.length !== 6236) {
    throw new Error(label + ': expected 114 surahs and 6,236 verses');
  }
  return { chapters, notice };
}

function sourceComment(notice) {
  return '/*\n' + notice + (notice.endsWith('\n') ? '' : '\n') + '*/\n';
}

function generate(arabicFile, englishFile, checkOnly) {
  const arabic = readEdition(arabicFile, 'ar');
  const english = readEdition(englishFile, 'en');
  if (arabic.chapters.some((chapter, i) => chapter.length !== english.chapters[i].length)) {
    throw new Error('Arabic and English verse counts differ by surah');
  }

  const arabicNotice = sourceComment(arabic.notice);
  const englishNotice = sourceComment(
    'The preceding Tanzil Quran Text notice applies to the Arabic source.\n' +
    'Pickthall, 1930, a working translation. Tanzil provides this English download\n' +
    'for non-commercial use. Translation terms: https://tanzil.net/trans/\n'
  ) + sourceComment(english.notice);

  const editions = [
    ['ar', arabic.chapters, arabicNotice],
    ['en', english.chapters, arabicNotice + englishNotice],
  ];
  if (!checkOnly) fs.mkdirSync(destination, { recursive: true });
  for (const [language, chapters, notice] of editions) {
    const file = path.join(destination, 'quran-' + language + '.js');
    const globalName = 'window.MIZAN_QURAN_' + language.toUpperCase();
    const content = notice + '\n' + globalName + ' = ' + JSON.stringify(chapters, null, 2) + ';\n';
    if (checkOnly) {
      if (fs.readFileSync(file, 'utf8') !== content) throw new Error(file + ' differs from its source');
    } else {
      const temporary = file + '.' + process.pid + '.tmp';
      fs.writeFileSync(temporary, content, { flag: 'wx' });
      try {
        fs.renameSync(temporary, file);
      } finally {
        fs.rmSync(temporary, { force: true });
      }
    }
  }
}

const args = process.argv.slice(2);
const checkOnly = args[0] === '--check';
if (checkOnly) args.shift();
if (args.length !== 2) {
  console.error('Usage: node generate-nur.js [--check] UTHMANI-NUMBERED.txt PICKTHALL-NUMBERED.txt');
  process.exitCode = 2;
} else {
  try {
    generate(args[0], args[1], checkOnly);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
