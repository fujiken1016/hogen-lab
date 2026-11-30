/**
 * 効果判定中の面の一覧（見た目・挙動を変えない面）。
 * J926（K89）で東北弁・九州弁（J671・RegionTranslatePage）にも組版・シェイクを当てたので、現在は空。
 * 台帳＝副業/seo_loop/changes_log.md
 */
const JUDGED_TRANSLATE: string[] = [];
const JUDGED_BLOG: string[] = [];

export const JUDGED_TRANSLATE_SLUGS: ReadonlySet<string> = new Set(JUDGED_TRANSLATE);
export const JUDGED_BLOG_SLUGS: ReadonlySet<string> = new Set(JUDGED_BLOG);

export const isJudgedTranslate = (slug?: string) => !!slug && JUDGED_TRANSLATE_SLUGS.has(slug);
export const isJudgedBlog = (slug?: string) => !!slug && JUDGED_BLOG_SLUGS.has(slug);
