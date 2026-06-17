import CompareBar from '@/features/product-comparison/components/compare-bar'
import Products from '@/features/product-comparison/products'
import { useTranslation } from 'react-i18next'
const HomePage = () => {
	const { t } = useTranslation()
	return (
		<div className='max-w-7xl mx-auto px-6 py-12'>
			<header className='mb-12'>
				<span className='text-xs font-bold uppercase tracking-widest text-indigo-600'>
					{t('category')}
				</span>
				<h1 className='text-3xl font-light tracking-tight text-slate-900 sm:text-4xl mt-1'>
					{t('title')}
				</h1>
				<p className='mt-2 text-sm text-slate-500 max-w-lg'>
					{t('description')}
				</p>
			</header>

			<Products />
			<CompareBar />
		</div>
	)
}
export default HomePage
