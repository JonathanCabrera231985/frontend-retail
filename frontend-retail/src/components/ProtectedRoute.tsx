// src/components/ProtectedRoute.tsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { getCurrentToken } from '../services/authService';
import { jwtDecode } from 'jwt-decode'; // Asegúrate de instalar jwt-decode

interface DecodedToken {
  role: string; // Asegúrate que tu JWT tenga el campo "role"
  // ... otros campos del payload
}

interface ProtectedRouteProps {
  allowedRoles: string[]; // Roles permitidos para esta ruta
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const token = getCurrentToken();

  if (!token) {
    // Si no hay token, redirige a la ruta raíz "/" (LoginPage)
    return <Navigate to="/" replace />;
  }

  try {
    // Decodifica el token para obtener el rol
    const decodedToken = jwtDecode<DecodedToken>(token);
    const userRole = decodedToken.role; // Asumiendo que el rol está en el payload [fuente: 60]

    // Comprueba si el rol del usuario está en la lista de roles permitidos [fuente: 42, 123]
    const isAllowed = allowedRoles.includes(userRole);

    if (isAllowed) {
      return <Outlet />; // Renderiza el componente hijo (la ruta)
    } else {
      // Si el rol no está permitido, redirige a una página de "No Autorizado"
      return <Navigate to="/unauthorized" replace />;
    }

  } catch (error) {
    // Si el token es inválido (malformado, expirado)
    console.error("Token inválido:", error);
    // Redirige a la ruta raíz "/" (LoginPage)
    return <Navigate to="/" replace />;
  }
};