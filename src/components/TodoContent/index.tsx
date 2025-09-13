import { Table } from '@radix-ui/themes'
import { useTable } from '../../hooks/useTable'
import TableBasic from '../Table'
import type { Todo } from '../../types'

interface TodoContentProps {
	pageNumber: number
	sourceTab: string
}

const TodoContent = ({ pageNumber, sourceTab }: TodoContentProps) => {
	const { dataSource } = useTable({
		source: sourceTab,
		page: pageNumber,
	})
	return (
		<TableBasic<Todo>
			headers={['id', 'title', 'completed']}
			dataSource={dataSource ?? []}
			renderComponent={(todos, index) => (
				<Table.Row key={index}>
					<Table.RowHeaderCell>{todos.id}</Table.RowHeaderCell>
					<Table.Cell>{todos.title}</Table.Cell>
					<Table.Cell>{todos.completed}</Table.Cell>
				</Table.Row>
			)}
		/>
	)
}

export default TodoContent
