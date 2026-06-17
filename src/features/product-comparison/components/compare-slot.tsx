import { X } from 'lucide-react'

interface CompareSlotItemProps {
	name?: string
	isEmpty: boolean
	onRemove?: () => void
}

export const CompareSlotItem = ({
	name,
	isEmpty,
	onRemove,
}: CompareSlotItemProps) => {
	if (isEmpty) {
		return (
			<div className='border border-dashed border-slate-700 px-3 py-1.5 rounded-lg text-xs text-slate-500 font-medium select-none'>
				+ Empty Slot
			</div>
		)
	}

	return (
		<div className='bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-lg text-xs flex items-center gap-2 group transition-colors hover:border-slate-600'>
			<span className='text-slate-300 font-medium'>{name}</span>
			<button
				onClick={onRemove}
				className='text-slate-500 hover:text-rose-400 transition-colors p-0.5 rounded cursor-pointer'
			>
				<X className='h-3 w-3' strokeWidth={2.5} />
			</button>
		</div>
	)
}
