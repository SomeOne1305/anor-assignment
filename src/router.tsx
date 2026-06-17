import { Layout } from '@/components/layouts/Layout'
import { ComparePage, HomePage } from '@/components/pages'
import { createBrowserRouter } from 'react-router'

export const router = createBrowserRouter([
	{
		path: '/:lang',
		element: <Layout />,
		children: [
			{
				index: true,
				element: <HomePage />,
			},
			{
				path: 'compare',
				element: <ComparePage />,
			},
		],
	},
	{
		path: '/',
		element: <Layout />,
		children: [
			{
				index: true,
				element: <HomePage />,
			},
		],
	},
])
