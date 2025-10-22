import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [userData, setUserData] = useState({
    document_number: "",
    name: "",
    paternal_lastname: "", 
    maternal_lastname: "",
    email: "",
    phone: "", 
    user_name: "",
    password: "",
    last_session: new Date().toISOString().split('T')[0],
    account_statement: true,
    document_type_id: 1,
    country_id: 179
  });

  const [isHovered, setIsHovered] = useState(false);
  const [darkMode, setDarkMode] = useState(false); // Cambiado a light mode por defecto
  
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();
  
  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setUserData({
      ...userData,
      [e.target.name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('🔄 Intentando registrar usuario...');
      await register(userData);
      alert('✅ Usuario registrado exitosamente!');
      
      navigate('/login', { 
        replace: true,
        state: { registeredEmail: userData.email }
      });
      
    } catch (error) {
      console.error('💥 Error completo:', error);
      
      if (error.response?.data?.errors) {
        const errorMessages = Object.values(error.response.data.errors).flat();
        alert(`❌ Errores de validación:\n\n${errorMessages.join('\n')}`);
      } else {
        alert(`❌ Error: ${error.response?.data?.message || 'Error al registrar usuario'}`);
      }
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center transition-all duration-500 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-black to-gray-800' 
        : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50'
    } py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden`}>
      
      {/* Toggle Dark/Light Mode */}
      <button
        onClick={toggleDarkMode}
        className={`absolute top-6 right-6 z-10 p-3 rounded-2xl transition-all duration-500 ${
          darkMode 
            ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300' 
            : 'bg-gray-800 text-white hover:bg-gray-700'
        } shadow-2xl transform hover:scale-110`}
      >
        {darkMode ? (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        )}
      </button>

      {/* Elementos decorativos animados */}
      <div className={`absolute top-10 left-10 w-20 h-20 rounded-full opacity-20 animate-float ${
        darkMode ? 'bg-purple-500' : 'bg-indigo-200'
      }`}></div>
      <div className={`absolute bottom-20 right-16 w-16 h-16 rounded-full opacity-30 animate-float-delayed ${
        darkMode ? 'bg-blue-500' : 'bg-blue-200'
      }`}></div>
      <div className={`absolute top-1/3 right-1/4 w-12 h-12 rounded-full opacity-50 animate-pulse-slow ${
        darkMode ? 'bg-indigo-400' : 'bg-purple-200'
      }`}></div>
      
      <div className="max-w-4xl w-full space-y-8 transform transition-all duration-500">
        <div className={`backdrop-blur-sm rounded-3xl shadow-2xl p-8 border transition-all duration-500 ${
          darkMode 
            ? 'bg-gray-800/90 border-gray-700' 
            : 'bg-white/95 border-white/20'
        }`}>
          <div className="text-center mb-8">
            <div className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg mb-4 transform transition-transform duration-300 hover:rotate-12 ${
              darkMode 
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600' 
                : 'bg-gradient-to-r from-indigo-500 to-purple-600'
            }`}>
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h2 className={`mt-2 text-center text-4xl font-bold bg-gradient-to-r bg-clip-text text-transparent ${
              darkMode 
                ? 'from-purple-400 to-indigo-400' 
                : 'from-indigo-600 to-purple-600'
            }`}>
              Crear Cuenta
            </h2>
            <p className={`mt-2 text-lg font-medium transition-colors duration-300 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Completa todos los campos para registrarte
            </p>
          </div>
          
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Información Personal */}
              <div className="space-y-4">
                <h3 className={`text-lg font-semibold border-b pb-2 ${
                  darkMode ? 'text-purple-400 border-purple-600' : 'text-indigo-600 border-indigo-200'
                }`}>
                  Información Personal
                </h3>
                
                <div>
                  <label htmlFor="name" className={`block text-sm font-semibold mb-2 ${
                    darkMode ? 'text-gray-200' : 'text-gray-700'
                  }`}>
                    Nombre *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                      darkMode 
                        ? 'border-gray-600 bg-gray-700 text-white focus:border-purple-500 focus:ring-purple-900' 
                        : 'border-gray-300 bg-white text-gray-900 focus:border-indigo-500 focus:ring-indigo-200'
                    }`}
                    placeholder="Ingresa tu nombre"
                    value={userData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="paternal_lastname" className={`block text-sm font-semibold mb-2 ${
                      darkMode ? 'text-gray-200' : 'text-gray-700'
                    }`}>
                      Apellido Paterno *
                    </label>
                    <input
                      id="paternal_lastname"
                      name="paternal_lastname"
                      type="text"
                      required
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                        darkMode 
                          ? 'border-gray-600 bg-gray-700 text-white focus:border-purple-500 focus:ring-purple-900' 
                          : 'border-gray-300 bg-white text-gray-900 focus:border-indigo-500 focus:ring-indigo-200'
                      }`}
                      placeholder="Paterno"
                      value={userData.paternal_lastname}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label htmlFor="maternal_lastname" className={`block text-sm font-semibold mb-2 ${
                      darkMode ? 'text-gray-200' : 'text-gray-700'
                    }`}>
                      Apellido Materno *
                    </label>
                    <input
                      id="maternal_lastname"
                      name="maternal_lastname"
                      type="text"
                      required
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                        darkMode 
                          ? 'border-gray-600 bg-gray-700 text-white focus:border-purple-500 focus:ring-purple-900' 
                          : 'border-gray-300 bg-white text-gray-900 focus:border-indigo-500 focus:ring-indigo-200'
                      }`}
                      placeholder="Materno"
                      value={userData.maternal_lastname}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="document_number" className={`block text-sm font-semibold mb-2 ${
                    darkMode ? 'text-gray-200' : 'text-gray-700'
                  }`}>
                    Número de Documento *
                  </label>
                  <input
                    id="document_number"
                    name="document_number"
                    type="text"
                    required
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                      darkMode 
                        ? 'border-gray-600 bg-gray-700 text-white focus:border-purple-500 focus:ring-purple-900' 
                        : 'border-gray-300 bg-white text-gray-900 focus:border-indigo-500 focus:ring-indigo-200'
                    }`}
                    placeholder="Ej: 87654321"
                    value={userData.document_number}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Información de Contacto y Cuenta */}
              <div className="space-y-4">
                <h3 className={`text-lg font-semibold border-b pb-2 ${
                  darkMode ? 'text-purple-400 border-purple-600' : 'text-indigo-600 border-indigo-200'
                }`}>
                  Contacto y Cuenta
                </h3>

                <div>
                  <label htmlFor="email" className={`block text-sm font-semibold mb-2 ${
                    darkMode ? 'text-gray-200' : 'text-gray-700'
                  }`}>
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                      darkMode 
                        ? 'border-gray-600 bg-gray-700 text-white focus:border-purple-500 focus:ring-purple-900' 
                        : 'border-gray-300 bg-white text-gray-900 focus:border-indigo-500 focus:ring-indigo-200'
                    }`}
                    placeholder="usuario@ejemplo.com"
                    value={userData.email}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className={`block text-sm font-semibold mb-2 ${
                    darkMode ? 'text-gray-200' : 'text-gray-700'
                  }`}>
                    Teléfono *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="text"
                    required
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                      darkMode 
                        ? 'border-gray-600 bg-gray-700 text-white focus:border-purple-500 focus:ring-purple-900' 
                        : 'border-gray-300 bg-white text-gray-900 focus:border-indigo-500 focus:ring-indigo-200'
                    }`}
                    placeholder="Ej: 987654321"
                    value={userData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="user_name" className={`block text-sm font-semibold mb-2 ${
                    darkMode ? 'text-gray-200' : 'text-gray-700'
                  }`}>
                    Nombre de Usuario *
                  </label>
                  <input
                    id="user_name"
                    name="user_name"
                    type="text"
                    required
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                      darkMode 
                        ? 'border-gray-600 bg-gray-700 text-white focus:border-purple-500 focus:ring-purple-900' 
                        : 'border-gray-300 bg-white text-gray-900 focus:border-indigo-500 focus:ring-indigo-200'
                    }`}
                    placeholder="Ej: juanperez2024"
                    value={userData.user_name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="password" className={`block text-sm font-semibold mb-2 ${
                    darkMode ? 'text-gray-200' : 'text-gray-700'
                  }`}>
                    Contraseña *
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 ${
                      darkMode 
                        ? 'border-gray-600 bg-gray-700 text-white focus:border-purple-500 focus:ring-purple-900' 
                        : 'border-gray-300 bg-white text-gray-900 focus:border-indigo-500 focus:ring-indigo-200'
                    }`}
                    placeholder="Mínimo 8 caracteres"
                    value={userData.password}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Información Adicional */}
            <div className={`p-4 rounded-lg border ${
              darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-blue-50 border-blue-200'
            }`}>
              <p className={`text-sm ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                📝 <strong>Información adicional:</strong> País (Perú) y Tipo de Documento (DNI) se configuran automáticamente.
              </p>
            </div>

            {error && (
              <div className={`border-l-4 p-4 rounded-lg animate-shake ${
                darkMode 
                  ? 'bg-red-900/50 border-red-500' 
                  : 'bg-red-50 border-red-500'
              }`}>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <span className={`font-medium ${
                    darkMode ? 'text-red-300' : 'text-red-700'
                  }`}>
                    {error}
                  </span>
                </div>
              </div>
            )}

            <div className="transform transition-transform duration-300 hover:scale-[1.02]">
              <button
                type="submit"
                disabled={loading}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className={`group relative w-full flex justify-center py-4 px-4 border border-transparent text-lg font-bold rounded-2xl text-white focus:outline-none focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-500 shadow-lg hover:shadow-xl ${
                  darkMode 
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 focus:ring-purple-800' 
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:ring-indigo-200'
                }`}
              >
                <span className={`transform transition-transform duration-300 ${isHovered && !loading ? 'translate-x-1' : ''}`}>
                  {loading ? (
                    <div className="flex items-center">
                      <div className="w-5 h-5 border-t-2 border-white border-solid rounded-full animate-spin mr-3"></div>
                      Creando cuenta...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Crear Cuenta
                      <svg className={`w-5 h-5 ml-2 transform transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  )}
                </span>
              </button>
            </div>

            <div className={`text-center pt-4 border-t transition-colors duration-300 ${
              darkMode ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <Link 
                to="/login" 
                className={`inline-flex items-center font-semibold transition-all duration-300 hover:scale-105 group ${
                  darkMode ? 'text-purple-400 hover:text-purple-300' : 'text-indigo-600 hover:text-indigo-800'
                }`}
              >
                ¿Ya tienes cuenta? 
                <span className="ml-1 group-hover:underline">Inicia sesión aquí</span>
                <svg className="w-4 h-4 ml-1 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </form>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-5deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Register;