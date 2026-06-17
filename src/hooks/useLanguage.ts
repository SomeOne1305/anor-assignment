import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router'

const SUPPORTED_LANGUAGES = ['uz', 'ru', 'en'] as const
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]

export const useLanguage = () => {
	const { lang } = useParams<{ lang: string }>()
	const { i18n } = useTranslation()
	const navigate = useNavigate()

	const currentLang = (lang as SupportedLanguage) || 'en'

	useEffect(() => {
		if (currentLang && currentLang !== i18n.language) {
			i18n.changeLanguage(currentLang)
		}
	}, [currentLang, i18n])

	const changeLanguage = (newLang: SupportedLanguage) => {
		const pathWithoutLang = window.location.pathname.replace(/^\/[a-z]{2}/, '')
		navigate(`/${newLang}${pathWithoutLang || '/'}`)
		i18n.changeLanguage(newLang)
	}

	return {
		currentLang,
		supportedLanguages: SUPPORTED_LANGUAGES,
		changeLanguage,
	}
}
