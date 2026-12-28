import { Chooser } from './pages/Chooser'
import { Join } from './pages/Join'
import { NotFound } from './pages/NotFound'
import { HomePage } from './pages/home/HomePage'
import { LegalPage } from './pages/legal/LegalPage'
import type { Route } from './routes'

export function App({ route }: { route: Route }) {
  switch (route.kind) {
    case 'home': return <HomePage lang={route.lang} />
    case 'privacy':
    case 'delete': return <LegalPage kind={route.kind} lang={route.lang} />
    case 'redirect': return <p className="p-10 text-center text-lg"><a href={route.to} className="link">Monisto</a></p>
    case 'notFound': return <NotFound />
    case 'join': return <Join />
    default: return <Chooser />
  }
}
