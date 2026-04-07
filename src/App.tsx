import { BrowserRouter } from 'react-router-dom';
import { AppRouter } from './routes/AppRouter';

/**
 * Root application component.
 * Integrates global router and provider contexts.
 */
function App() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}

export default App;