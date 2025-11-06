// src/services/authService.ts
import axios from 'axios';

// Obtiene la URL de la API desde las variables de entorno
const API_URL = import.meta.env.VITE_API_URL;

// Datos que esperamos del formulario de login
interface LoginCredentials {
  username: string;
  password: string;
}

// Respuesta esperada del backend (debe incluir el token)
interface AuthResponse {
  access_token: string;
  // Agrega aquí otros datos del usuario que devuelva tu backend
  // (ej. username, role)
}

/**
 * Llama al endpoint de login del backend.
 * Si tiene éxito, almacena el JWT en localStorage.
 */
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  try {
    const response = await axios.post<AuthResponse>(
      `${API_URL}/auth/login`, 
      credentials
    );
    
    // Almacenamos el token si la respuesta es exitosa
    if (response.data.access_token) {
      localStorage.setItem('jwt_token', response.data.access_token);
    }
    
    return response.data;
  } catch (error) {
    // Manejo de errores (ej. credenciales incorrectas)
    console.error("Error en el login:", error);
    throw error;
  }
};

/**
 * Elimina el JWT de localStorage para cerrar la sesión.
 */
export const logout = () => {
  localStorage.removeItem('jwt_token');
  // Opcional: Redirigir al login
  window.location.href = '/login';
};

/**
 * Obtiene el token actual de localStorage.
 */
export const getCurrentToken = (): string | null => {
  return localStorage.getItem('jwt_token');
};