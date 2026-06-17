import { useTranslation } from 'react-i18next'
import { useSlots } from '../stores'
import { CompareActionGroup } from './compare-action'
import { CompareSlotItem } from './compare-slot'

export const CompareBar = () => {
	const { t } = useTranslation()

	const { slots, removeSlot } = useSlots()
	const maxSlots = 3

	return (
		<div className='fixed bottom-0 left-0 right-0 z-50 bg-slate-900 border-t border-slate-800 text-white shadow-2xl py-4 px-6'>
			<div className='max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4'>
				<div className='flex items-center gap-3'>
					<div className='bg-indigo-600 text-white rounded-lg h-8 w-8 flex items-center justify-center text-xs font-bold shadow-sm'>
						{slots.length}
					</div>
					<div className='flex flex-col'>
						<h4 className='text-xs font-semibold tracking-wide text-white'>
							{t('mainTitle')}
						</h4>
						<p className='text-[11px] text-slate-400'>
							{t('filled').replace('$', slots.length.toString())}
						</p>
					</div>
				</div>

				<div className='hidden md:flex items-center gap-3'>
					{slots.map(item => (
						<CompareSlotItem
							key={item.id}
							name={item.modelName}
							isEmpty={false}
							onRemove={() => removeSlot(item.id)}
						/>
					))}

					{Array.from({ length: maxSlots - slots.length }).map((_, index) => (
						<CompareSlotItem key={`empty-${index}`} isEmpty={true} />
					))}
				</div>

				<CompareActionGroup />
			</div>
		</div>
	)
}

export default CompareBar
