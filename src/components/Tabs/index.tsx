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
	console.log('sourceTab: ', sourceTab)
	return (
		<Tabs.Root value={sourceTab} onValueChange={onChangeTab}>
			<Tabs.List>
				<Tabs.Trigger value="todos">Todos</Tabs.Trigger>
				<Tabs.Trigger value="users">User</Tabs.Trigger>
				<Tabs.Trigger value="posts">Post</Tabs.Trigger>
			</Tabs.List>

			<Box pt="3">
				<Tabs.Content value="todos">
					{sourceTab === 'todos' && <TodoContent pageNumber={pageNumber} />}
				</Tabs.Content>

				<Tabs.Content value="users">
					{sourceTab === 'users' && <UserContent pageNumber={pageNumber} />}
				</Tabs.Content>

				<Tabs.Content value="posts">
					{sourceTab === 'posts' && <PostContent pageNumber={pageNumber} />}
				</Tabs.Content>
			</Box>
		</Tabs.Root>
	)
}

export default TabsContent
