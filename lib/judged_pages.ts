/**
 * 効果判定中の面（J671 の東北弁・九州弁だけ。判定日 12/08・12/22 の後に J926 が解除する）。
 * それ以外の判定・対照面は J925（K89）で見た目と操作の改善を当てたので載せない。
 * 台帳＝副業/seo_loop/changes_log.md
 */
const JUDGED_TRANSLATE = ["tohoku", "kyushu"];
const JUDGED_BLOG: string[] = [];

export const JUDGED_TRANSLATE_SLUGS: ReadonlySet<string> = new Set(JUDGED_TRANSLATE);
export const JUDGED_BLOG_SLUGS: ReadonlySet<string> = new Set(JUDGED_BLOG);

export const isJudgedTranslate = (slug?: string) => !!slug && JUDGED_TRANSLATE_SLUGS.has(slug);
export const isJudgedBlog = (slug?: string) => !!slug && JUDGED_BLOG_SLUGS.has(slug);
