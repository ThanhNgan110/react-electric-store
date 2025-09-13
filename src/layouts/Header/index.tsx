import { Button, Flex } from '@radix-ui/themes'
import { Moon, ShoppingCart } from 'lucide-react'
import reactImage from '../../assets/react.svg'

const Header = () => {
	return (
		<Flex
			style={{
				background: '#eaf4ff',
				padding: '12px',
			}}
		>
			<Flex
				justify="between"
				align="center"
				style={{
					width: '100%',
					borderRadius: '50px',
					background: '#eff6fe',
					boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
					padding: '10px 20px',
				}}
			>
				<Flex align="center" gap="2">
					<img src={reactImage} alt="Logo" width={28} />
					<span style={{ fontWeight: 600 }}>Products</span>
				</Flex>

				<Flex align="center" gap="3">
					<Button variant="soft">Sign In</Button>
					<Button variant="solid">Sign Up</Button>
					<ShoppingCart size={20} />
					<Moon size={20} />
				</Flex>
			</Flex>
		</Flex>
	)
}

export default Header
