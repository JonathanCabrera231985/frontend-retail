// src/pages/DashboardPage.tsx
import React from 'react';
import { logout } from '../services/authService';

export const DashboardPage: React.FC = () => {
  return (
    <div>
      <h1>Dashboard Principal</h1>
      <p>Bienvenido. Estás autenticado.</p>
      <button onClick={logout}>Cerrar Sesión</button>
    </div>
  );
};