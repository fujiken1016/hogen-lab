/**
 * 効果判定中（J667/J669/J671/J687/J688）と対照の面。
 * 判定日（12/08・12/09・12/22）まで、HTML・見た目・挙動を変えない。
 * J918 の見た目・操作の改善は、ここに載っていない面だけに当てる（載っている面は従来のまま）。
 * 台帳＝副業/seo_loop/changes_log.md
 */
const JUDGED_TRANSLATE = [
  // 判定
  "kyoto", "kansai", "hakata", "miyazaki", "tohoku", "kyushu", "oita", "kobe",
  "iwate", "tottori", "hida", "awa", "fukushima", "nagoya",
  // 対照
  "kumamoto", "kagoshima", "okinawa", "hiroshima", "okayama", "tosa", "tsugaru",
];
const JUDGED_BLOG = ["hitei-kei-chiiki"];

export const JUDGED_TRANSLATE_SLUGS: ReadonlySet<string> = new Set(JUDGED_TRANSLATE);
export const JUDGED_BLOG_SLUGS: ReadonlySet<string> = new Set(JUDGED_BLOG);

export const isJudgedTranslate = (slug?: string) => !!slug && JUDGED_TRANSLATE_SLUGS.has(slug);
export const isJudgedBlog = (slug?: string) => !!slug && JUDGED_BLOG_SLUGS.has(slug);
