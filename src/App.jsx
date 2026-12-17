import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import Properties from './pages/Properties';
import ContractsPage from './pages/ContractsPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
    return (
    <BrowserRouter>
        <Routes>
        <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="properties" element={<Properties />} />
            <Route path="contracts" element={<ContractsPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Route>
        </Routes>
    </BrowserRouter>
    );
}

export default App;