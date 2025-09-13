import { Table } from '@radix-ui/themes'
import { useTable } from '../../hooks/useTable'
import TableBasic from '../Table'
import type { User } from '../../types'

interface UserContentProps {
	pageNumber: number
	sourceTab: string
}

const UserContent = ({ pageNumber, sourceTab }: UserContentProps) => {
	const { dataSource } = useTable({
		source: sourceTab,
		page: pageNumber,
	})

	return (
		<TableBasic<User>
			headers={['id', 'name', 'username', 'email']}
			dataSource={dataSource ?? []}
			renderComponent={(users, index) => (
				<Table.Row key={index}>
					<Table.RowHeaderCell>{users.id}</Table.RowHeaderCell>
					<Table.Cell>{users.name}</Table.Cell>
					<Table.Cell>{users.username}</Table.Cell>
					<Table.Cell>{users.email}</Table.Cell>
				</Table.Row>
			)}
		/>
	)
}

export default UserContent
