import { Table } from '@radix-ui/themes'

import { useTable } from '../../hooks/useTable'
import TableBasic from '../Table'

import type { Post } from '../../types'

interface PostContentProps {
	pageNumber: number
	sourceTab: string
}

const PostContent = ({ pageNumber, sourceTab }: PostContentProps) => {
	const { dataSource } = useTable({
		source: sourceTab,
		page: pageNumber,
	})

	return (
		<TableBasic<Post>
			headers={['title', 'body']}
			dataSource={dataSource ?? []}
			renderComponent={(posts, index) => (
				<Table.Row key={index}>
					<Table.RowHeaderCell>{posts.title}</Table.RowHeaderCell>
					<Table.Cell>{posts.body}</Table.Cell>
				</Table.Row>
			)}
		/>
	)
}

export default PostContent
