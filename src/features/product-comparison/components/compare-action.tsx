import { Button } from '#components/ui/button'
import { useLanguage } from '#hooks/useLanguage'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { useSlots } from '../stores'

export const CompareActionGroup = () => {
	const { t } = useTranslation()
	const { clearSlots, slots } = useSlots()
	const { currentLang } = useLanguage()
	const navigate = useNavigate()
	return (
		<div className='flex items-center gap-3'>
			<Button
				variant='ghost'
				size='sm'
				className='text-xs text-slate-400 hover:text-white hover:bg-slate-800 font-medium h-9 px-3 cursor-pointer'
				onClick={() => clearSlots()}
			>
				{t('clear')}
			</Button>

			<Button
				size='sm'
				className='bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs h-9 px-5 rounded-xl tracking-wide shadow-sm flex items-center gap-1.5 cursor-pointer transition-all border-none disabled:bg-indigo-600/30 disabled:text-muted'
				disabled={slots.length < 2}
				onClick={() => navigate(`/${currentLang}/compare`)}
			>
				<span>{t('compare')}</span>
				<ArrowRight className='h-3.5 w-3.5' />
			</Button>
		</div>
	)
}
