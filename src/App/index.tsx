import React, { StrictMode } from 'react';
import { BrowserRouter } from 'react-router';
import AppRouting from './AppRouting';

export default function App() {
  return (
    <StrictMode>
      <BrowserRouter>
        <AppRouting />
      </BrowserRouter>
    </StrictMode>
  );
}
