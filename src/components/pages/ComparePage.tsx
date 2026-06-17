import { ArrowLeft, Database, Eye, Layers, X, Zap } from 'lucide-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'

import { Badge } from '#components/ui/badge'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '#components/ui/table'
import useCompare from '#hooks/useCompare'
import { useLanguage } from '#hooks/useLanguage'
import { useSlots } from '@/features/product-comparison/stores'

const ComparePage = () => {
	const navigate = useNavigate()
	const { t } = useTranslation()
	const { currentLang } = useLanguage()
	const { slots, removeSlot } = useSlots()

	// Guard rails: Redirect to gallery fallback layout if queue drops below minimum items
	useEffect(() => {
		if (slots.length < 2) {
			navigate('/')
		}
	}, [slots, navigate])

	const states = useCompare(slots)

	if (slots.length < 2) return null

	const totalColumns = slots.length + 1

	const hasAnyDiff = Object.values(states).some(row => row.hasVariance)

	return (
		<div className='max-w-7xl mx-auto px-4 py-12 lg:py-16'>
			<header className='mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4'>
				<div>
					<button
						onClick={() => navigate('/')}
						className='group inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground mb-3 transition-colors cursor-pointer'
					>
						<ArrowLeft className='h-3 w-3 transition-transform group-hover:-translate-x-0.5' />
						<span>{t('backLink')}</span>
					</button>
					<h1 className='text-3xl font-light tracking-tight text-foreground sm:text-4xl'>
						{t('mainTitle')}
					</h1>
					<p className='mt-2 text-sm text-muted-foreground max-w-xl'>
						{t('subtitle')}
					</p>
				</div>
				{hasAnyDiff && (
					<Badge
						variant='outline'
						className='self-start md:self-auto rounded-full px-3 py-1 text-xs font-medium border-amber-500/20 bg-amber-500/5 text-amber-600 dark:text-amber-400 gap-1.5'
					>
						<span className='h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse' />
						{t('varianceFlag')}
					</Badge>
				)}
			</header>

			{/* Styled Responsive Table Envelope Wrapper */}
			<div className='rounded-xl border border-border bg-card shadow-sm overflow-x-auto'>
				<Table className='min-w-[800px] table-fixed'>
					<TableHeader className='bg-muted/40'>
						<TableRow className='hover:bg-transparent'>
							<TableHead className='w-[220px] font-semibold text-foreground align-middle'>
								{t('specHeading')}
							</TableHead>
							{slots.map(product => {
								const isPriceWinner =
									states.price?.winnerProductId === product.id
								return (
									<TableHead
										key={product.id}
										className='py-5 text-left align-top relative group'
									>
										<div className='flex flex-col gap-1 pr-6'>
											<span className='text-[10px] font-bold tracking-wider text-muted-foreground uppercase'>
												{product.brand}
											</span>
											<span className='text-base font-bold text-foreground line-clamp-1'>
												{product.modelName}
											</span>
											<div className='flex flex-wrap items-center gap-1.5 mt-1'>
												<span className='text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400'>
													{product.features.price.displayValue[currentLang]}
												</span>
												{isPriceWinner && (
													<Badge className='px-2 py-1 text-xs font-semibold tracking-wide uppercase rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-none pointer-events-none'>
														{t('badgeValue')}
													</Badge>
												)}
											</div>
										</div>
										<button
											onClick={() => removeSlot(product.id)}
											className='absolute top-4 right-2 p-1 text-muted-foreground/40 hover:text-destructive rounded transition-colors cursor-pointer'
											aria-label={`Remove ${product.modelName}`}
										>
											<X className='h-4 w-4' />
										</button>
									</TableHead>
								)
							})}
						</TableRow>
					</TableHeader>

					<TableBody>
						<TableRow className='bg-muted/10 hover:bg-muted/10 font-medium border-none'>
							<TableCell
								colSpan={totalColumns}
								className='py-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80'
							>
								<span className='flex items-center gap-1.5'>
									<Layers className='h-3 w-3' /> {t('panelLabel')}
								</span>
							</TableCell>
						</TableRow>

						<TableRow>
							<TableCell className='font-medium text-sm text-foreground/90'>
								{t('panelLabel')}
							</TableCell>
							{slots.map(product => (
								<TableCell
									key={product.id}
									className='text-xs text-muted-foreground'
								>
									{product.features.screenSize.panelType}
								</TableCell>
							))}
						</TableRow>

						<TableRow
							className={
								states.screenSize?.hasVariance
									? 'bg-amber-500/[0.01]'
									: undefined
							}
						>
							<TableCell className='font-medium text-sm text-foreground/90'>
								{t('labelScreen')}
							</TableCell>
							{slots.map(product => {
								const isWinner =
									states.screenSize?.winnerProductId === product.id
								return (
									<TableCell
										key={product.id}
										className='text-sm font-semibold text-foreground'
									>
										<div className='flex items-center justify-between gap-2 min-h-5'>
											<span>
												{product.features.screenSize.displayValue[currentLang]}
											</span>
											{isWinner && (
												<Badge className='px-2 py-1 text-xs font-medium rounded-sm bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-none pointer-events-none'>
													{t('badgeHighest')}
												</Badge>
											)}
										</div>
									</TableCell>
								)
							})}
						</TableRow>

						<TableRow
							className={
								states.refreshRate?.hasVariance
									? 'bg-amber-500/[0.01]'
									: undefined
							}
						>
							<TableCell className='font-medium text-sm text-foreground/90'>
								{t('labelRefresh')}
							</TableCell>
							{slots.map(product => {
								const isWinner =
									states.refreshRate?.winnerProductId === product.id
								return (
									<TableCell
										key={product.id}
										className='text-xs font-mono text-foreground/80'
									>
										<div className='flex items-center justify-between gap-2 min-h-5'>
											<span>
												{product.features.refreshRate.displayValue[currentLang]}
											</span>
											{isWinner && (
												<Badge className='px-2 py-1 text-xs font-medium rounded-sm bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-none pointer-events-none'>
													{t('badgeSmoothest')}
												</Badge>
											)}
										</div>
									</TableCell>
								)
							})}
						</TableRow>
						<TableRow className='bg-muted/10 hover:bg-muted/10 font-medium border-none'>
							<TableCell
								colSpan={totalColumns}
								className='py-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80'
							>
								<span className='flex items-center gap-1.5'>
									<Zap className='h-3 w-3' /> {t('labelBattery')}
								</span>
							</TableCell>
						</TableRow>

						<TableRow
							className={
								states.batteryCapacity?.hasVariance
									? 'bg-amber-500/[0.01]'
									: undefined
							}
						>
							<TableCell className='font-medium text-sm text-foreground/90'>
								{t('labelBattery')}
							</TableCell>
							{slots.map(product => {
								const isWinner =
									states.batteryCapacity?.winnerProductId === product.id
								return (
									<TableCell
										key={product.id}
										className='text-sm font-mono text-foreground'
									>
										<div className='flex items-center justify-between gap-2 min-h-5'>
											<span>
												{
													product.features.batteryCapacity.displayValue[
														currentLang
													]
												}
											</span>
											{isWinner && (
												<Badge className='px-2 py-1 text-xs font-medium rounded-sm bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-none pointer-events-none'>
													{t('badgeHighest')}
												</Badge>
											)}
										</div>
									</TableCell>
								)
							})}
						</TableRow>

						<TableRow>
							<TableCell className='font-medium text-sm text-foreground/90'>
								{t('chargingLabel')}
							</TableCell>
							{slots.map(product => (
								<TableCell
									key={product.id}
									className='text-xs text-muted-foreground'
								>
									{product.features.batteryCapacity.chargingSpeedWatts}W
								</TableCell>
							))}
						</TableRow>

						<TableRow className='bg-muted/10 hover:bg-muted/10 font-medium border-none'>
							<TableCell
								colSpan={totalColumns}
								className='py-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80'
							>
								<span className='flex items-center gap-1.5'>
									<Eye className='h-3 w-3' /> {t('labelCamera')}
								</span>
							</TableCell>
						</TableRow>

						<TableRow
							className={
								states.cameraMegapixels?.hasVariance
									? 'bg-amber-500/[0.01]'
									: undefined
							}
						>
							<TableCell className='font-medium text-sm text-foreground/90'>
								{t('sensorsLabel')}
							</TableCell>
							{slots.map(product => {
								const isWinner =
									states.cameraMegapixels?.winnerProductId === product.id
								return (
									<TableCell
										key={product.id}
										className='text-sm text-foreground font-normal'
									>
										<div className='flex items-center justify-between gap-2 min-h-5'>
											<span className={isWinner ? 'font-semibold' : undefined}>
												{
													product.features.cameraMegapixels.displayValue[
														currentLang
													]
												}
											</span>
											{isWinner && (
												<Badge className='px-2 py-1 text-xs font-medium rounded-sm bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-none pointer-events-none'>
													{t('badgeHighestRes')}
												</Badge>
											)}
										</div>
									</TableCell>
								)
							})}
						</TableRow>

						<TableRow className='bg-muted/10 hover:bg-muted/10 font-medium border-none'>
							<TableCell
								colSpan={totalColumns}
								className='py-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80'
							>
								<span className='flex items-center gap-1.5'>
									<Database className='h-3 w-3' /> {t('labelStorage')}
								</span>
							</TableCell>
						</TableRow>
						<TableRow
							className={
								states.storageBase?.hasVariance
									? 'bg-amber-500/[0.01]'
									: undefined
							}
						>
							<TableCell className='font-medium text-sm text-foreground/90'>
								{t('labelStorage')}
							</TableCell>
							{slots.map(product => {
								const isWinner =
									states.storageBase?.winnerProductId === product.id
								return (
									<TableCell
										key={product.id}
										className='text-xs font-mono text-muted-foreground'
									>
										<div className='flex items-center justify-between gap-2 min-h-5'>
											<span>
												{product.features.storageBase.displayValue[currentLang]}
											</span>
											{isWinner && (
												<Badge className='px-2 py-1 text-xs font-medium rounded-sm bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-none pointer-events-none'>
													{t('badgeMaxBase')}
												</Badge>
											)}
										</div>
									</TableCell>
								)
							})}
						</TableRow>
						<TableRow>
							<TableCell className='font-medium text-sm text-foreground/90'>
								{t('labelJack')}
							</TableCell>
							{slots.map(product => (
								<TableCell
									key={product.id}
									className='text-xs text-muted-foreground/70'
								>
									{product.features.hasHeadphoneJack.displayValue[currentLang]}
								</TableCell>
							))}
						</TableRow>
						<TableRow>
							<TableCell className='font-medium text-sm text-foreground/90'>
								{t('labelBox')}
							</TableCell>
							{slots.map(product => (
								<TableCell
									key={product.id}
									className='text-xs text-muted-foreground max-w-[240px] leading-relaxed py-3'
								>
									{product.features.includedInBox[currentLang]}
								</TableCell>
							))}
						</TableRow>
					</TableBody>
				</Table>
			</div>
		</div>
	)
}

export default ComparePage
