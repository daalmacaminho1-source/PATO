import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import RegisterScreen from './screens/RegisterScreen';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/pesquisar" element={<SearchScreen />} />
          <Route path="/cadastrar" element={<RegisterScreen />} />
        </Routes>
      </HashRouter>
    </div>
  );
}

export default App;
