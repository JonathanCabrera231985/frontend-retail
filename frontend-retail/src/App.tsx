// src/App.tsx
// Se ha quitado "BrowserRouter" de esta línea
import { Routes, Route } from 'react-router-dom'; 
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { UnauthorizedPage } from './pages/UnauthorizedPage';
import { ProtectedRoute } from './components/ProtectedRoute';


// Roles definidos en el backend [fuente: 60]
const ROLES = {
  MF_ADMIN: 'MF-Admin',
  MF_FINANZAS: 'MF-Finanzas',
  DUEÑO_TIENDA: 'Dueño-Tienda',
  STAFF_TIENDA: 'Staff-Tienda',
  PROVEEDOR: 'Proveedor',
};

function App() {
  return (
    // Se ha quitado el <BrowserRouter> que envolvía esto
    <Routes>
        
        {/* --- Rutas Públicas --- */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        
        {/* --- Rutas Protegidas --- */}
        
        {/* Ruta para el Dashboard principal */}
        <Route element={<ProtectedRoute allowedRoles={[
          ROLES.MF_ADMIN, 
          ROLES.DUEÑO_TIENDA, 
          ROLES.STAFF_TIENDA
        ]} />}>
          <Route path="/dashboard" element={<DashboardPage />} />
        </Route>

        {/* Ejemplo de ruta solo para Admins [fuente: 75, 126] */}
        <Route element={<ProtectedRoute allowedRoles={[ROLES.MF_ADMIN, ROLES.MF_FINANZAS]} />}>
          <Route path="/proveedores" element={<div>Página de Proveedores (Solo Admin/Finanzas)</div>} />
        </Route>

        {/* Ejemplo de ruta solo para Dueños de Tienda */}
        <Route element={<ProtectedRoute allowedRoles={[ROLES.DUEÑO_TIENDA]} />}>
          <Route path="/aprobaciones" element={<div>Página de Aprobaciones (Solo Dueños)</div>} />
        </Route>

        {/* Ruta para cualquier otra URL no definida (Opcional) */}
        <Route path="*" element={<div>404 - Página no encontrada</div>} />
      
    </Routes>
  );
}

export default App;