import { Button } from '#components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '#components/ui/dropdown-menu'
import { LanguageList } from '@/constants/lang'
import { useLanguage } from '@/hooks/useLanguage.ts'
import { Check, Globe } from 'lucide-react'
import { Link, Outlet } from 'react-router'

export const Layout = () => {
	const { currentLang, supportedLanguages, changeLanguage } = useLanguage()
	return (
		<div className='bg-background'>
			<nav className='bg-white backdrop-blur-md sticky top-0 border-b border-slate-100'>
				<div className='max-w-7xl mx-auto px-4'>
					<div className='w-full flex items-center justify-between py-4 px-2'>
						<Link to={'/'}>
							<span className='text-lg font-sans'>
								Aero
								<span className='text-primary'>Store</span>
							</span>
						</Link>
						<div className='flex items-center space-x-1 rounded-lg bg-slate-100 p-1'>
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button
										variant='outline'
										size='sm'
										className='h-9 px-3 gap-2 font-medium bg-card border-border hover:bg-accent hover:text-accent-foreground rounded-md shadow-premium-sm transition-colors text-xs'
									>
										<Globe className='h-3.5 w-3.5 text-muted-foreground' />
										<span>{LanguageList[currentLang][currentLang]}</span>
									</Button>
								</DropdownMenuTrigger>

								<DropdownMenuContent
									align='end'
									className='w-40 bg-card border-border shadow-premium-md rounded-md p-1'
								>
									<DropdownMenuGroup>
										{supportedLanguages.map(lang => {
											const isSelected = currentLang === lang
											const itemLabel =
												LanguageList[currentLang]?.[lang] || lang.toUpperCase()

											return (
												<DropdownMenuItem
													key={lang} // Mandatory key prop for React reconciliation performance
													onClick={() => changeLanguage(lang)}
													className={`flex items-center justify-between px-2.5 py-1.5 text-xs rounded-sm cursor-pointer transition-colors
                  ${
										isSelected
											? 'bg-primary-muted text-primary font-medium'
											: 'text-foreground hover:bg-muted/50'
									}`}
												>
													<span>{itemLabel}</span>

													{/* Visual feedback mark showing which language is currently active */}
													{isSelected && (
														<Check className='h-3 w-3 text-primary stroke-3' />
													)}
												</DropdownMenuItem>
											)
										})}
									</DropdownMenuGroup>
								</DropdownMenuContent>
							</DropdownMenu>
						</div>
					</div>
				</div>
			</nav>

			<main>
				<Outlet />
			</main>
		</div>
	)
}
