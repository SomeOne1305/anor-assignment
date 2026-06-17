export interface Options {
	uz: string
	ru: string
	en: string
}
export interface LangList {
	uz: Options
	ru: Options
	en: Options
}
export const LanguageList = {
	uz: { uz: "O'zbek tili", ru: 'Rus tili', en: 'Ingliz tili' },
	en: { uz: 'Uzbek', ru: 'Russian', en: 'English' },
	ru: { uz: 'Узбекский', ru: 'Русский', en: 'Английский' },
}
