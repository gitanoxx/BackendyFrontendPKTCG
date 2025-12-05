import { createContext, useContext, useState, useEffect } from 'react';
import { API_ENDPOINTS } from '../config/api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe usarse dentro de AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('pokemartCurrentUser');
        if(storedUser) {
            try{
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error('Error cargando al usuario:', error);
                localStorage.removeItem('pokemartCurrentUser');
            }
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        if (user) {
            localStorage.setItem('pokemartCurrentUser', JSON.stringify(user));
        } else {
            localStorage.removeItem('pokemartCurrentUser');
        }
    }, [user]);



    // REGISTRO DE USUARIO Y VALIDACIONES
    const register = async (username, password, confirmPassword) => {
        if (!username || !password || !confirmPassword) {
            return { success: false, message: 'Todos los campos son obligatorios.' };
        }

        //Validación: username mínimo de 3 caracteres
        if (username.length < 3) {
            return { success: false, message: 'El nombre de usuario debe tener al menos 3 caracteres.' };
        }

        // Validación: password mínimo de 4 caracteres
        if (password.length < 4) {
            return { success: false, message: 'La contraseña debe tener al menos 4 caracteres.' };
        }

        // Validación: passwords deben coincidir
        if (password !== confirmPassword) {
            return { success: false, message: 'Las contraseñas no coinciden.' };
        }

        try {
            const response = await fetch(API_ENDPOINTS.REGISTER, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password, confirmPassword })
            });

            const data = await response.json();

            if (response.ok && data.success) {
                const userSession = { 
                    id: data.user.id, 
                    username: data.user.username, 
                    dinero: data.user.dinero
                };
                setUser(userSession);
                return { success: true, message: data.message };
            } else {
                return { success: false, message: data.message || 'Error al registrar usuario.' };
            }
        } catch (error) {
            console.error('Error en registro:', error);
            return { success: false, message: 'Error de conexión con el servidor.' };
        }
    };

    // LOGIN DE USUARIO
    const login = async (username, password) => {
        if (!username || !password) {
            return { success: false, message: 'Por favor, complete todos los campos.' };
        }

        try {
            const response = await fetch(API_ENDPOINTS.LOGIN, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (response.ok && data.success) {
                const userSession = {
                    id: data.user.id,
                    username: data.user.username,
                    dinero: data.user.dinero
                };
                setUser(userSession);
                return { success: true, message: data.message };
            } else {
                return { success: false, message: data.message || 'Usuario o contraseña incorrectos.' };
            }
        } catch (error) {
            console.error('Error en login:', error);
            return { success: false, message: 'Error de conexión con el servidor.' };
        }
    };

    // LOGOUT
    const logout = () => {
        setUser(null);
    };

    // ACTUALIZAR DINERO
    const updateMoney = (newAmount) => {
        if (!user) return false;

        // Actualizar sesión actual localmente
        setUser({ ...user, dinero: newAmount });

        return true;
    };

    //VALORES DEL CONTEXT
    const value = {
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateMoney
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading ? children : <div>Cargando...</div>}
        </AuthContext.Provider>
    );
};