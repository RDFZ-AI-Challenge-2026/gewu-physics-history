import { createRoot } from 'react-dom/client'
import '@/styles/global.css'
import FrictionDeck from '@/pages/friction'
import { purgeLegacyCredentials } from '@/shared/legacy'

// 进任何一页都清旧凭据，但一个进度键都不碰
purgeLegacyCredentials()

createRoot(document.getElementById('root')!).render(<FrictionDeck />)
