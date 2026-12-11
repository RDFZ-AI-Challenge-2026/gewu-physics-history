import { createRoot } from 'react-dom/client'
import '@/styles/global.css'
import { Chapters } from '@/pages/Chapters'
import { purgeLegacyCredentials } from '@/shared/legacy'

purgeLegacyCredentials()

createRoot(document.getElementById('root')!).render(<Chapters />)
