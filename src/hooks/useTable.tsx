import React from 'react'
interface TableProp {
	source: string
	page: number
}

export const useTable = ({ source, page }: TableProp) => {
	const [dataSource, setDataSource] = React.useState([])

	React.useEffect(() => {
		async function fetchData() {
			const res = await fetch(`https://jsonplaceholder.typicode.com/${source}?_limit=5&_page=${page}`)
			const data = await res.json()
			setDataSource(data)
		}

		fetchData()
	}, [page, source])

	return {
		dataSource,
	}
}
