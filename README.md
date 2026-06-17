# React + TypeScript + Vite

I did it using these techniques:

- **Zustand:** For state management to have access to values across components.
- **LocalStorage:** For saving data and having access to it at any time.

I organized the constant data type and generated random data based on this structure:

```typescript
export interface LocalizedString {
	en: string
	ru: string
	uz: string
}

export interface TechProduct {
	id: string
	brand: string
	modelName: string
	isFlagship: boolean
	media: {
		thumbnailUrl: string
		galleryUrl: string
		imageAlt: LocalizedString
	}
	features: {
		price: { value: number; displayValue: LocalizedString }
		screenSize: {
			value: number
			displayValue: LocalizedString
			panelType: string
		}
		batteryCapacity: {
			value: number
			displayValue: LocalizedString
			chargingSpeedWatts: number
		}
		storageBase: { value: number; displayValue: LocalizedString }
		cameraMegapixels: {
			value: number
			displayValue: LocalizedString
			sensorCount: number
		}
		hasHeadphoneJack: { value: boolean; displayValue: LocalizedString }
		refreshRate: { value: number; displayValue: LocalizedString }
		includedInBox: LocalizedString
	}
}
```

The main, most important part is in the `useCompare` hook:

```typescript
import type { TechProduct } from '@/constants/products'

const useCompare = (products: TechProduct[]) => {
	const prices = products.map(prod => prod.features.price.value)
	const screenSizes = products.map(prod => prod.features.screenSize.value)
	const batteryCapacities = products.map(
		prod => prod.features.batteryCapacity.value,
	)
	const storeBases = products.map(prod => prod.features.storageBase.value)
	const cameras = products.map(prod => prod.features.cameraMegapixels.value)
	const refreshRates = products.map(prod => prod.features.refreshRate.value)

	// Functions
	const checkVariance = (values: number[]) => {
		if (products.length < 2) return false
		return !values.every(val => val === values[0])
	}

	const findWinner = (values: number[], isInverse: boolean) => {
		if (products.length < 2) return undefined

		if (values.every(val => val === values[0])) return undefined

		const target = isInverse ? Math.min(...values) : Math.max(...values)
		const targetProduct = products.find(p => {
			if (isInverse) return p.features.price.value === target
			return (
				p.features.screenSize.value === target ||
				p.features.batteryCapacity.value === target ||
				p.features.refreshRate.value === target ||
				p.features.cameraMegapixels.value === target
			)
		})

		return targetProduct?.id
	}

	return {
		price: {
			hasVariance: checkVariance(prices),
			winnerProductId: findWinner(prices, true),
		},
		screenSize: {
			hasVariance: checkVariance(screenSizes),
			winnerProductId: findWinner(screenSizes, false),
		},
		batteryCapacity: {
			hasVariance: checkVariance(batteryCapacities),
			winnerProductId: findWinner(batteryCapacities, false),
		},
		refreshRate: {
			hasVariance: checkVariance(refreshRates),
			winnerProductId: findWinner(refreshRates, false),
		},
		cameraMegapixels: {
			hasVariance: checkVariance(cameras),
			winnerProductId: findWinner(cameras, false),
		},
		storageBase: {
			hasVariance: checkVariance(storeBases),
			winnerProductId: findWinner(storeBases, false),
		},
	}
}

export default useCompare
```

#What does this hook do?
This hook filters and checks products by each feature, returning the targeted ID of each product.
