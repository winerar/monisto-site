import { hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { routeFor } from './routes'
import './styles.css'

hydrateRoot(document.getElementById('root')!, <App route={routeFor(location.pathname)} />)
