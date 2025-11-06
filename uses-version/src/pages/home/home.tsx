import { Link } from '@tanstack/react-router'
import { ja } from '@/shared/lang/ja'
import { OpenPopupButton } from './button'
import { Box } from '@/components/ui'

function HomeLayout() {
  return (
    <Box as="main">
      <h1>{ja.app.home.title}</h1>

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
