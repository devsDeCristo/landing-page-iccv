import { createRoot } from 'react-dom/client'
import NoQueCremos from './NoQueCremos'
import Visite from './Visite'

/* Só para o npm run dev: no ar, as páginas vão prontas, sem JavaScript */
const Pagina = window.location.pathname.includes('no-que-cremos') ? NoQueCremos : Visite
createRoot(document.getElementById('root')).render(<Pagina />)
