import { createRoot } from 'react-dom/client'
import '@/styles/global.css'
import SamplePage from '@/pages/coulomb-story/SamplePage'
import { purgeLegacyCredentials } from '@/shared/legacy'

// 进任何一页都清旧凭据（gewu:ai / gewu-ai），进度键一个不碰
purgeLegacyCredentials()

createRoot(document.getElementById('root')!).render(<SamplePage />)
