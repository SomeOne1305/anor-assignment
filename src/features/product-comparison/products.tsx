import { MULTI_LANG_PRODUCTS } from '@/constants/products'
import ProductCard from './components/product-card'
import { useSlots } from './stores'

const Products = () => {
	const { setSlot } = useSlots()
	return (
		<main className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
			{MULTI_LANG_PRODUCTS.map(product => (
				<ProductCard
					key={product.id}
					product={product}
					onClick={() => setSlot(product)}
				/>
			))}
		</main>
	)
}

export default Products
