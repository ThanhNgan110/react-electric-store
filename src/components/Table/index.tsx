import { Table } from '@radix-ui/themes'

interface TableProps<T> {
	headers: string[]
	dataSource: T[]
	renderComponent: (item: T, index: number) => React.ReactNode
}

const TableBasic = <T,>({ headers, dataSource, renderComponent }: TableProps<T>) => {
	console.log(dataSource);
	
	return (
		<Table.Root>
			<Table.Header>
				<Table.Row>
					{headers.map(header => (
						<Table.ColumnHeaderCell key={header}>{header}</Table.ColumnHeaderCell>
					))}
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{dataSource.length > 0 ? (
					dataSource.map(renderComponent)
				) : (
					<Table.Row>
						<Table.Cell colSpan={headers.length} style={{ textAlign: 'center' }}>
							No content
						</Table.Cell>
					</Table.Row>
				)}
			</Table.Body>
		</Table.Root>
	)
}

export default TableBasic
