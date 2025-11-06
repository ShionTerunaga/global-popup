import { Link } from '@tanstack/react-router'
import { Box, Heading } from '@/components/ui'
import { ja } from '@/shared/lang/ja'
import { OpenPopupButton } from './button'

function HomeLayout() {
  return (
    <Box as="main">
      <Heading>{ja.app.home.title}</Heading>

      <Box>
        <Link to="/single-dynamic-fetch">
          {ja.app.home.toSingleDynamicPotter}
        </Link>
        <OpenPopupButton />
      </Box>
    </Box>
  )
}

export default HomeLayout
