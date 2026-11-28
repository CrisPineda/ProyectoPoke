import { BrowserRouter } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { AppRouter } from './routes/AppRouter';

export function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar />
        <main className="main-content">
          <AppRouter />
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;