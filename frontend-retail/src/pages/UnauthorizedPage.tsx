// src/pages/UnauthorizedPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';

export const UnauthorizedPage: React.FC = () => {
  return (
    <div>
      <h1>Acceso Denegado (403)</h1>
      <p>No tienes permisos para ver esta página.</p>
      <Link to="/">Volver al Inicio</Link>
    </div>
  );
};