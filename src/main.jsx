import {createRoot} from 'react-dom/client'
import App from './App'
import './index.css'
import './theme.css'
createRoot(document.getElementById('root')).render(<App/>)

// refresh always starts at the top
history.scrollRestoration='manual'
addEventListener('beforeunload',()=>scrollTo({top:0,behavior:'instant'}))
