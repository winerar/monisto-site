import { Chooser } from './pages/Chooser'
import { HomePage } from './pages/home/HomePage'
import { LegalPage } from './pages/legal/LegalPage'
import type { Route } from './routes'

export function App({ route }: { route: Route }) {
  switch (route.kind) {
    case 'home': return <HomePage lang={route.lang} />
    case 'privacy':
    case 'delete': return <LegalPage kind={route.kind} lang={route.lang} />
    default: return <Chooser />
  }
}
