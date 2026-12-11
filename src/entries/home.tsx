import { createRoot } from 'react-dom/client'
import '@/styles/global.css'
import { Home } from '@/pages/Home'

createRoot(document.getElementById('root')!).render(<Home />)
