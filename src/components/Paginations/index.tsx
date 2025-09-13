import { Button, Flex } from '@radix-ui/themes'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
	pageNumber: number
	onChangePage: (numberPage: number) => void
}

const Pagination = ({ pageNumber, onChangePage }: PaginationProps) => {
	return (
		<div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
			<Flex gap="2" align="center">
				<Button disabled={pageNumber === 0} variant="outline" color="gray" onClick={() => onChangePage(pageNumber - 1)}>
					<ChevronLeft size={16} />
				</Button>

				<Button variant="outline" color="gray" onClick={() => onChangePage(pageNumber + 1)}>
					<ChevronRight size={16} />
				</Button>
			</Flex>
		</div>
	)
}

export default Pagination
