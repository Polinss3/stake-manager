import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FundProvider } from './context/FundContext';
import { Layout } from './components/Layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { DealFlow } from './pages/DealFlow';
import { Portfolio } from './pages/Portfolio';
import { Investors } from './pages/Investors';
import { Reports } from './pages/Reports';

function App() {
  return (
    <FundProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="deals" element={<DealFlow />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="investors" element={<Investors />} />
            <Route path="reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FundProvider>
  );
}

export default App;
