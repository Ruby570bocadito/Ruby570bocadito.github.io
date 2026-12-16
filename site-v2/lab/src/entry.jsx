import { createRoot } from 'react-dom/client';
import { LangProvider } from './i18n.jsx';

export const mount = Page => createRoot(document.getElementById('root')).render(<LangProvider><Page /></LangProvider>);
