import { AspectRatio } from '#components/ui/aspect-ratio'
import { Badge } from '#components/ui/badge'
import { Button } from '#components/ui/button'
import { Card, CardContent } from '#components/ui/card'
import { Separator } from '#components/ui/separator'
import { useLanguage } from '#hooks/useLanguage'
import type { TechProduct } from '@/constants/products'
import { useTranslation } from 'react-i18next'

type ProductCardProps = { product: TechProduct; onClick: () => void }

const ProductCard = ({ product, onClick }: ProductCardProps) => {
	const { t } = useTranslation()
	const { currentLang } = useLanguage()
	const { brand, features, isFlagship, media, modelName } = product

	return (
		<Card className='relative overflow-hidden group border-border bg-card shadow-sm rounded-xl transition-all duration-300 hover:shadow-md hover:border-muted-foreground/20'>
			{/* Absolute Top Badge */}
			<div className='absolute top-3 left-3 z-10'>
				{isFlagship && (
					<Badge
						variant='secondary'
						className='rounded-sm font-medium px-2 py-0.5 bg-indigo-100/40 backdrop-blur-sm text-primary border border-border text-xs'
					>
						{t('flagship').toUpperCase()}
					</Badge>
				)}
			</div>

			<CardContent className='p-4 flex flex-col gap-3'>
				{/* Media Container */}
				<AspectRatio
					ratio={4 / 3}
					className='rounded-lg overflow-hidden relative'
				>
					<img
						src={media.thumbnailUrl}
						alt={media.imageAlt[currentLang]}
						className='w-full h-full object-contain'
					/>
				</AspectRatio>
				{/* Content Block */}
				<div className='flex flex-col gap-0.5 pt-1'>
					<span className='text-[10px] font-bold tracking-wider text-foreground uppercase'>
						{brand}
					</span>
					<h3 className='text-base font-semibold tracking-tight text-foreground line-clamp-1'>
						{modelName}
					</h3>
				</div>

				<div className='w-1/2 h-0.5 bg-primary'></div>

				{/* Row: Display Size */}
				<div className='flex items-center justify-between group/row'>
					<div className='flex flex-col gap-0.5'>
						<span className='text-xs font-medium text-foreground transition-colors group-hover/row:text-foreground'>
							{t('labelScreen')}
						</span>
						<span className='text-[10px] text-muted-foreground/70'>
							{features.screenSize.panelType}
						</span>
					</div>
					<div className='flex flex-col items-end gap-1'>
						<span className='font-mono text-xs font-bold text-foreground'>
							{features.screenSize.displayValue[currentLang]}
						</span>
						{isFlagship && (
							<Badge className='h-4 px-1 text-[9px] font-medium rounded-sm bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-none pointer-events-none'>
								{t('badgeSmoothest')}
							</Badge>
						)}
					</div>
				</div>
				<Separator className='bg-border/60' />

				{/* Row: Battery Capacity */}
				<div className='flex items-center justify-between group/row'>
					<div className='flex flex-col gap-0.5'>
						<span className='text-xs font-medium text-foreground transition-colors group-hover/row:text-foreground'>
							{t('labelBattery')}
						</span>
						<span className='text-[10px] text-muted-foreground/70'>
							{features.batteryCapacity.chargingSpeedWatts}W{' '}
							{t('chargingLabel')}
						</span>
					</div>
					<span className='font-mono text-xs font-bold text-foreground'>
						{features.batteryCapacity.displayValue[currentLang]}
					</span>
				</div>
				<Separator className='bg-border/60' />

				{/* Row: Refresh Rate */}
				<div className='flex items-center justify-between group/row'>
					<div className='flex flex-col gap-0.5'>
						<span className='text-xs font-medium text-foreground transition-colors group-hover/row:text-foreground'>
							{t('labelRefresh')}
						</span>
						<span className='text-[10px] text-muted-foreground/70'>
							Adaptive Engine
						</span>
					</div>
					<span className='font-mono text-xs font-bold text-foreground'>
						{features.refreshRate.displayValue[currentLang]}
					</span>
				</div>
				<Separator className='bg-border/60' />

				{/* Row: Base Storage */}
				<div className='flex items-center justify-between group/row'>
					<div className='flex flex-col gap-0.5'>
						<span className='text-xs font-medium text-foreground transition-colors group-hover/row:text-foreground'>
							{t('labelStorage')}
						</span>
						<span className='text-[10px] text-muted-foreground/70'>
							High-speed Interconnect
						</span>
					</div>
					<span className='font-mono text-xs font-bold text-foreground'>
						{features.storageBase.displayValue[currentLang]}
					</span>
				</div>
				<Separator className='bg-border/60' />

				{/* Row: Camera Resolution */}
				<div className='flex items-center justify-between group/row'>
					<div className='flex flex-col gap-0.5'>
						<span className='text-xs font-medium text-foreground transition-colors group-hover/row:text-foreground'>
							{t('labelCamera')}
						</span>
						<span className='text-[10px] text-muted-foreground/70'>
							{features.cameraMegapixels.sensorCount} {t('sensorsLabel')}
						</span>
					</div>
					<span className='font-mono text-xs font-bold text-foreground'>
						{features.cameraMegapixels.displayValue[currentLang]}
					</span>
				</div>
				<Separator className='bg-border/60' />

				{/* Row: Headphone Jack */}
				<div className='flex items-center justify-between group/row'>
					<div className='flex flex-col gap-0.5'>
						<span className='text-xs font-medium text-foreground transition-colors group-hover/row:text-foreground'>
							{t('labelJack')}
						</span>
						<span className='text-[10px] text-muted-foreground/70'>
							Physical Port
						</span>
					</div>
					<span className='text-xs font-medium text-muted-foreground/60'>
						{features.hasHeadphoneJack.displayValue[currentLang]}
					</span>
				</div>
				<Separator className='bg-border/60' />

				{/* Row: Packaging Bundle Block */}
				<div className='flex flex-col gap-1.5 pt-0.5'>
					<span className='text-xs font-medium text-muted-foreground'>
						{t('labelBox')}
					</span>
					<p className='text-xs leading-relaxed text-foreground/80 font-normal'>
						{features.includedInBox[currentLang]}
					</p>
				</div>

				{/* Purchase/Action Row */}
				<div className='w-full pt-2 flex items-center justify-between border-t border-border/50 mt-1'>
					<span className='text-sm font-mono font-bold text-foreground'>
						{features.price.displayValue[currentLang]}
					</span>

					<Button
						size='sm'
						variant='outline'
						className='text-xs px-3 h-8 font-medium rounded-md transition-all gap-1.5 hover:bg-primary hover:text-primary-foreground border-primary/20 text-primary cursor-pointer'
						onClick={onClick}
					>
						<span>+ {t('badgeIncluded')}</span>
					</Button>
				</div>
			</CardContent>
		</Card>
	)
}

export default ProductCard
