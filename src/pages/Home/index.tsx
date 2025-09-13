import React from 'react'
import Pagination from '../../components/Paginations'
import TabsContent from '../../components/Tabs'

import Header from '../../layouts/Header'

import type { TabKeys } from '../../types'

const Home = () => {
	const [pages, setPages] = React.useState({
		todos: { key: 'todos', page: 1 },
		posts: { key: 'posts', page: 1 },
		users: { key: 'users', page: 1 },
	})

	const [activeKey, setActiveKey] = React.useState<TabKeys>('todos')

	const handleTab = (keyTab: string) => {
		setActiveKey(keyTab as TabKeys)
	}

	const handleChangePage = (key: string, newPage: number) => {
		setPages(prev => ({
			...prev,
			[key]: { ...prev[key as keyof typeof prev], page: newPage },
		}))
	}

	return (
		<>
			<Header />
			<TabsContent pageNumber={pages[activeKey].page} sourceTab={activeKey} onChangeTab={handleTab} />
			<Pagination pageNumber={pages[activeKey].page} onChangePage={newPage => handleChangePage(activeKey, newPage)} />
		</>
	)
}

export default Home
