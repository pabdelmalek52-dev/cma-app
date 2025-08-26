import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import SmartMode from './components/SmartMode';
import GuidedMode from './components/GuidedMode';
import ProMode from './components/ProMode';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50">
          <Routes>
            <Route path="/" element={<SmartMode />} />
            <Route path="/guided" element={<GuidedMode />} />
            <Route path="/pro" element={<ProMode />} />
          </Routes>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
