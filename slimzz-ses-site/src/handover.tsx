import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Handover from './components/Handover'
import './index.css'
import './App.css'
import './handover.css'

createRoot(document.getElementById('root')!).render(<StrictMode><Handover /></StrictMode>)
