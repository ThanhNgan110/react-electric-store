import { Tabs, Box } from '@radix-ui/themes'
import UserContent from '../UserContent'
import TodoContent from '../TodoContent'
import PostContent from '../PostContent'

interface TabsContentProps {
	pageNumber: number
	sourceTab: string
	onChangeTab: (keyTab: string) => void
}

const TabsContent = ({ sourceTab, pageNumber, onChangeTab }: TabsContentProps) => {
	return (
		<Tabs.Root value={sourceTab} onValueChange={onChangeTab}>
			<Tabs.List>
				<Tabs.Trigger value="todos">Todos</Tabs.Trigger>
				<Tabs.Trigger value="users">User</Tabs.Trigger>
				<Tabs.Trigger value="posts">Post</Tabs.Trigger>
			</Tabs.List>

			<Box pt="3">
				<Tabs.Content value="todos">
					<TodoContent pageNumber={pageNumber} sourceTab={sourceTab} />
				</Tabs.Content>

				<Tabs.Content value="users">
					<UserContent pageNumber={pageNumber} sourceTab={sourceTab} />
				</Tabs.Content>

				<Tabs.Content value="posts">
					<PostContent pageNumber={pageNumber} sourceTab={sourceTab} />
				</Tabs.Content>
			</Box>
		</Tabs.Root>
	)
}

export default TabsContent
