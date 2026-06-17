export type SupportedLang = 'en' | 'ru' | 'uz'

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

export const LOCALIZATION_DICTIONARY: Record<string, LocalizedString> = {
	backLink: {
		en: '← Back to Smartphones',
		ru: '← Назад к смартфонам',
		uz: '← Smartfonlarga qaytish',
	},
	mainTitle: {
		en: 'Compare Models',
		ru: 'Сравнение моделей',
		uz: 'Modellarni solishtirish',
	},
	subtitle: {
		en: 'Find the device that fits your workflow perfectly.',
		ru: 'Найдите устройство, которое идеально подходит для вашей работы.',
		uz: 'Ishingizga mukammal darajada mos keladigan qurilmani toping.',
	},
	varianceFlag: {
		en: 'Variance Found',
		ru: 'Есть различия',
		uz: 'Tafovut aniqlandi',
	},

	// Technical Matrix Context Labels
	specHeading: {
		en: 'Technical Matrix',
		ru: 'Технические характеристики',
		uz: 'Texnik xususiyatlari',
	},
	chargingLabel: {
		en: 'Fast Charging',
		ru: 'Быстрая зарядка',
		uz: 'Tezkor quvvatlash',
	},
	sensorsLabel: {
		en: 'Rear Optic Sensors',
		ru: 'Сенсоры камеры',
		uz: 'Kamera datchiklari',
	},
	panelLabel: {
		en: 'Panel Engineering',
		ru: 'Технология панели',
		uz: 'Panel texnologiyasi',
	},

	labelPrice: { en: 'Retail Price', ru: 'Розничная цена', uz: 'Chakana narxi' },
	labelScreen: {
		en: 'Display Size',
		ru: 'Размер экрана',
		uz: "Ekran o'lchami",
	},
	labelBattery: { en: 'Battery', ru: 'Аккумулятор', uz: 'Akkumulyator' },
	labelStorage: {
		en: 'Base Storage',
		ru: 'Базовая память',
		uz: 'Asosiy xotira',
	},
	labelCamera: { en: 'Camera', ru: 'Камера', uz: 'Kamera' },
	labelJack: {
		en: '3.5mm Audio Port',
		ru: 'Разъем 3.5 мм',
		uz: '3.5 mm audio porti',
	},
	labelRefresh: {
		en: 'Refresh Rate',
		ru: 'Частота обновления',
		uz: 'Yangilanish chastotasi',
	},
	labelBox: { en: 'In the Box', ru: 'В комплекте', uz: 'Jamlanma tarkibi' },

	badgeValue: { en: 'Best Value', ru: 'Лучшая цена', uz: 'Eng yaxshi qiymat' },
	badgeHighest: { en: 'Highest', ru: 'Максимум', uz: 'Eng yuqori' },
	badgeMaxBase: { en: 'Max Base', ru: 'Макс. база', uz: 'Maksimal asos' },
	badgeHighestRes: {
		en: 'Highest Resolution',
		ru: 'Макс. разрешение',
		uz: 'Eng yuqori aniqlik',
	},
	badgeIncluded: { en: 'Included', ru: 'Есть', uz: 'Mavjud' },
	badgeSmoothest: {
		en: 'Smoothest',
		ru: 'Плавный экран',
		uz: 'Eng silliq ekran',
	},
	badgeComplete: {
		en: 'Most Comprehensive',
		ru: 'Полный комплект',
		uz: "Eng to'liq jamlanma",
	},
}

export const MULTI_LANG_PRODUCTS: TechProduct[] = [
	{
		id: 'iphone-16-pro',
		brand: 'Apple',
		modelName: 'iPhone 16 Pro',
		isFlagship: true,
		media: {
			thumbnailUrl:
				'https://macbro.uz/cdn/shop/files/88_710926ce-588a-431d-876d-fff7afa7001a_298x_crop_center.png?v=1747049099',
			galleryUrl:
				'https://macbro.uz/cdn/shop/files/88_710926ce-588a-431d-876d-fff7afa7001a_345x_crop_center.png?v=1747049099',
			imageAlt: {
				en: 'Apple iPhone 16 Pro Desert Titanium',
				ru: 'Apple iPhone 16 Pro Desert Titanium',
				uz: 'Apple iPhone 16 Pro Desert Titanium',
			},
		},
		features: {
			price: {
				value: 22299000,
				displayValue: {
					en: '22,299,000 UZS',
					ru: '22 299 000 сум',
					uz: "22 299 000 so'm",
				},
			},
			screenSize: {
				value: 6.3,
				panelType: 'LTPO Super Retina XDR OLED',
				displayValue: {
					en: '6.3" OLED',
					ru: '6.3" OLED',
					uz: '6.3" OLED',
				},
			},
			batteryCapacity: {
				value: 3582,
				chargingSpeedWatts: 27,
				displayValue: {
					en: '3,582 mAh',
					ru: '3 582 мАч',
					uz: '3 582 mAs',
				},
			},
			storageBase: {
				value: 256,
				displayValue: {
					en: '256 GB NVMe',
					ru: '256 ГБ NVMe',
					uz: '256 GB NVMe',
				},
			},
			cameraMegapixels: {
				value: 48,
				sensorCount: 3,
				displayValue: {
					en: '48 MP Triple Camera',
					ru: '48 МП (3 камеры)',
					uz: '48 MP Uch kamerali',
				},
			},
			hasHeadphoneJack: {
				value: false,
				displayValue: { en: 'No', ru: 'Нет', uz: "Yo'q" },
			},
			refreshRate: {
				value: 120,
				displayValue: {
					en: '120 Hz ProMotion',
					ru: '120 Гц ProMotion',
					uz: '120 Gts ProMotion',
				},
			},
			includedInBox: {
				en: 'USB-C Cable, Documentation',
				ru: 'USB-C кабель, Документация',
				uz: 'USB-C kabeli, Hujjatlar',
			},
		},
	},
	{
		id: 'galaxy-s25-ultra',
		brand: 'Samsung',
		modelName: 'Galaxy S25 Ultra',
		isFlagship: true,
		media: {
			thumbnailUrl:
				'https://macbro.uz/cdn/shop/files/samsung_s_26_ultra_black_2_298x_crop_center.png?v=1772282600',
			galleryUrl:
				'https://macbro.uz/cdn/shop/files/samsung_s_26_ultra_black_7_345x_crop_center.png?v=1772282600',
			imageAlt: {
				en: 'Samsung Galaxy S25 Ultra Titanium Blue',
				ru: 'Samsung Galaxy S25 Ultra Titanium Blue',
				uz: 'Samsung Galaxy S25 Ultra Titanium Blue',
			},
		},
		features: {
			price: {
				value: 16199000,
				displayValue: {
					en: '16,199,000 UZS',
					ru: '16 199 000 сум',
					uz: "16 199 000 so'm",
				},
			},
			screenSize: {
				value: 6.9,
				panelType: 'Dynamic AMOLED 2X',
				displayValue: {
					en: '6.9" Dynamic AMOLED 2X',
					ru: '6.9" Dynamic AMOLED 2X',
					uz: '6.9" Dynamic AMOLED 2X',
				},
			},
			batteryCapacity: {
				value: 5000,
				chargingSpeedWatts: 45,
				displayValue: {
					en: '5,000 mAh',
					ru: '5 000 мАч',
					uz: '5 000 mAs',
				},
			},
			storageBase: {
				value: 256,
				displayValue: {
					en: '256 GB UFS 4.0',
					ru: '256 ГБ UFS 4.0',
					uz: '256 GB UFS 4.0',
				},
			},
			cameraMegapixels: {
				value: 200,
				sensorCount: 4,
				displayValue: {
					en: '200 MP Quad Camera',
					ru: '200 МП (4 камеры)',
					uz: "200 MP To'rt kamerali",
				},
			},
			hasHeadphoneJack: {
				value: false,
				displayValue: { en: 'No', ru: 'Нет', uz: "Yo'q" },
			},
			refreshRate: {
				value: 120,
				displayValue: {
					en: '120 Hz LTPO',
					ru: '120 Гц LTPO',
					uz: '120 Gts LTPO',
				},
			},
			includedInBox: {
				en: 'USB-C Cable, Documentation',
				ru: 'USB-C кабель, Документация',
				uz: 'USB-C kabeli, Hujjatlar',
			},
		},
	},
	{
		id: 'xiaomi-15',
		brand: 'Xiaomi',
		modelName: 'Xiaomi 15',
		isFlagship: true,
		media: {
			thumbnailUrl:
				'https://minapi.beemarket.uz/prod-media/productImages/1781089421K2HoA7ElCfxW.webp',
			galleryUrl:
				'https://minapi.beemarket.uz/prod-media/productImages/1781089422HtBmohM8Np2q.webp',
			imageAlt: {
				en: 'Xiaomi 15 Black',
				ru: 'Xiaomi 15 Black',
				uz: 'Xiaomi 15 Black',
			},
		},
		features: {
			price: {
				value: 11999000,
				displayValue: {
					en: '11,999,000 UZS',
					ru: '11 999 000 сум',
					uz: "11 999 000 so'm",
				},
			},
			screenSize: {
				value: 6.36,
				panelType: 'AMOLED',
				displayValue: {
					en: '6.36" AMOLED',
					ru: '6.36" AMOLED',
					uz: '6.36" AMOLED',
				},
			},
			batteryCapacity: {
				value: 5400,
				chargingSpeedWatts: 90,
				displayValue: {
					en: '5,400 mAh',
					ru: '5 400 мАч',
					uz: '5 400 mAs',
				},
			},
			storageBase: {
				value: 256,
				displayValue: {
					en: '256 GB UFS 4.0',
					ru: '256 ГБ UFS 4.0',
					uz: '256 GB UFS 4.0',
				},
			},
			cameraMegapixels: {
				value: 50,
				sensorCount: 3,
				displayValue: {
					en: '50 MP Triple Camera',
					ru: '50 МП (3 камеры)',
					uz: '50 MP Uch kamerali',
				},
			},
			hasHeadphoneJack: {
				value: false,
				displayValue: { en: 'No', ru: 'Нет', uz: "Yo'q" },
			},
			refreshRate: {
				value: 120,
				displayValue: {
					en: '120 Hz AMOLED',
					ru: '120 Гц AMOLED',
					uz: '120 Gts AMOLED',
				},
			},
			includedInBox: {
				en: 'USB-C Cable, Documentation',
				ru: 'USB-C кабель, Документация',
				uz: 'USB-C kabeli, Hujjatlar',
			},
		},
	},
	{
		id: 'redmi-note-14-pro-plus',
		brand: 'Redmi',
		modelName: 'Note 14 Pro+',
		isFlagship: false,
		media: {
			thumbnailUrl:
				'https://cdn.mediapark.uz/imgs/bea00b8a-70dd-46f1-bcc4-21df2b0ee68e_Artboard-1.webp',
			galleryUrl:
				'https://cdn.mediapark.uz/imgs/011452f9-2170-4f9b-9c62-5a9cdbf9de00_Artboard-3.webp',
			imageAlt: {
				en: 'Redmi Note 14 Pro Plus',
				ru: 'Redmi Note 14 Pro Plus',
				uz: 'Redmi Note 14 Pro Plus',
			},
		},
		features: {
			price: {
				value: 6499000,
				displayValue: {
					en: '6,499,000 UZS',
					ru: '6 499 000 сум',
					uz: "6 499 000 so'm",
				},
			},
			screenSize: {
				value: 6.67,
				panelType: 'AMOLED',
				displayValue: {
					en: '6.67" AMOLED',
					ru: '6.67" AMOLED',
					uz: '6.67" AMOLED',
				},
			},
			batteryCapacity: {
				value: 6200,
				chargingSpeedWatts: 120,
				displayValue: {
					en: '6,200 mAh',
					ru: '6 200 мАч',
					uz: '6 200 mAs',
				},
			},
			storageBase: {
				value: 256,
				displayValue: {
					en: '256 GB',
					ru: '256 ГБ',
					uz: '256 GB',
				},
			},
			cameraMegapixels: {
				value: 200,
				sensorCount: 3,
				displayValue: {
					en: '200 MP Camera',
					ru: '200 МП камера',
					uz: '200 MP Kamera',
				},
			},
			hasHeadphoneJack: {
				value: false,
				displayValue: { en: 'No', ru: 'Нет', uz: "Yo'q" },
			},
			refreshRate: {
				value: 120,
				displayValue: {
					en: '120 Hz',
					ru: '120 Гц',
					uz: '120 Gts',
				},
			},
			includedInBox: {
				en: 'USB-C Cable, Charger, Case',
				ru: 'USB-C кабель, Зарядка, Чехол',
				uz: "USB-C kabeli, Quvvatlagich, G'ilof",
			},
		},
	},
	{
		id: 'tecno-camon-40-pro',
		brand: 'Tecno',
		modelName: 'Camon 40 Pro',
		isFlagship: false,
		media: {
			thumbnailUrl:
				'https://asset.openshop.uz/uploads/products/photos/202602/LmSunszvXL6PXKH5AVUvpafdc0MZE2gD.jpg',
			galleryUrl:
				'https://asset.openshop.uz/uploads/products/photos/202602/Y159hHfVOpCB6HiTZn4dwUrwmuozYUbU.jpg',
			imageAlt: {
				en: 'Tecno Camon 40 Pro',
				ru: 'Tecno Camon 40 Pro',
				uz: 'Tecno Camon 40 Pro',
			},
		},
		features: {
			price: {
				value: 4499000,
				displayValue: {
					en: '4,499,000 UZS',
					ru: '4 499 000 сум',
					uz: "4 499 000 so'm",
				},
			},
			screenSize: {
				value: 6.78,
				panelType: 'AMOLED',
				displayValue: {
					en: '6.78" AMOLED',
					ru: '6.78" AMOLED',
					uz: '6.78" AMOLED',
				},
			},
			batteryCapacity: {
				value: 5200,
				chargingSpeedWatts: 70,
				displayValue: {
					en: '5,200 mAh',
					ru: '5 200 мАч',
					uz: '5 200 mAs',
				},
			},
			storageBase: {
				value: 256,
				displayValue: {
					en: '256 GB',
					ru: '256 ГБ',
					uz: '256 GB',
				},
			},
			cameraMegapixels: {
				value: 50,
				sensorCount: 2,
				displayValue: {
					en: '50 MP Dual Camera',
					ru: '50 МП (2 камеры)',
					uz: '50 MP Ikki kamerali',
				},
			},
			hasHeadphoneJack: {
				value: false,
				displayValue: { en: 'No', ru: 'Нет', uz: "Yo'q" },
			},
			refreshRate: {
				value: 120,
				displayValue: {
					en: '120 Hz AMOLED',
					ru: '120 Гц AMOLED',
					uz: '120 Gts AMOLED',
				},
			},
			includedInBox: {
				en: 'USB-C Cable, Charger, Case',
				ru: 'USB-C кабель, Зарядка, Чехол',
				uz: "USB-C kabeli, Quvvatlagich, G'ilof",
			},
		},
	},
]
