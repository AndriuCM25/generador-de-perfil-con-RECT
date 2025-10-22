import React, { useState } from 'react';
import { useProfile } from '../hooks/useProfile';
import { useAuth } from '../../auth/context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { profile, loading, error } = useProfile();
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logout();
    navigate('/login');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-all duration-500 ${
        darkMode ? 'bg-gray-900' : 'bg-gray-50'
      }`}>
        <div className={`text-center ${
          darkMode ? 'text-white' : 'text-gray-700'
        }`}>
          <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg font-medium">Cargando perfil...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-all duration-500 ${
        darkMode ? 'bg-gray-900' : 'bg-gray-50'
      }`}>
        <div className={`border-l-4 p-4 rounded-lg animate-shake max-w-md ${
          darkMode 
            ? 'bg-red-900/50 border-red-500 text-red-200' 
            : 'bg-red-50 border-red-500 text-red-700'
        }`}>
          <div className="flex items-center">
            <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="font-semibold">Error al cargar el perfil</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-black to-gray-800' 
        : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50'
    } py-12 px-4 sm:px-6 lg:px-8 relative`}>
      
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

      <div className="max-w-4xl mx-auto transform transition-all duration-500">
        <div className={`backdrop-blur-sm rounded-3xl shadow-2xl border transition-all duration-500 overflow-hidden ${
          darkMode 
            ? 'bg-gray-800/80 border-gray-700' 
            : 'bg-white/80 border-white/20'
        }`}>
          
          {/* Header del Perfil */}
          <div className={`px-8 py-6 border-b transition-colors duration-300 ${
            darkMode ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center space-x-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                  darkMode 
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-600' 
                    : 'bg-gradient-to-r from-indigo-500 to-purple-600'
                } transform transition-transform duration-300 hover:rotate-12`}>
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h1 className={`text-3xl font-bold bg-gradient-to-r bg-clip-text text-transparent ${
                    darkMode 
                      ? 'from-purple-400 to-indigo-400' 
                      : 'from-indigo-600 to-purple-600'
                  }`}>
                    Perfil de Usuario
                  </h1>
                  <p className={`mt-1 transition-colors duration-300 ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Gestiona tu información personal
                  </p>
                </div>
              </div>
              
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className={`flex items-center px-6 py-3 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${
                  darkMode 
                    ? 'bg-red-600 hover:bg-red-700 text-white' 
                    : 'bg-red-500 hover:bg-red-600 text-white'
                } shadow-lg hover:shadow-xl`}
              >
                {isLoggingOut ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Cerrando...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Cerrar Sesión
                  </>
                )}
              </button>
            </div>
          </div>
          
          {/* Contenido del Perfil */}
          <div className="p-8">
            {profile && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Información Personal */}
                <div className={`p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] ${
                  darkMode 
                    ? 'bg-gray-700/50 hover:bg-gray-700/70' 
                    : 'bg-white hover:bg-gray-50'
                } shadow-lg border ${
                  darkMode ? 'border-gray-600' : 'border-gray-200'
                }`}>
                  <div className="flex items-center mb-6">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                      darkMode ? 'bg-purple-500/20' : 'bg-indigo-100'
                    }`}>
                      <svg className={`w-5 h-5 ${darkMode ? 'text-purple-400' : 'text-indigo-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <h3 className={`text-xl font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      Información Personal
                    </h3>
                  </div>
                  
                  <dl className="space-y-4">
                    <div className={`p-4 rounded-xl transition-colors duration-300 ${
                      darkMode ? 'bg-gray-600/30 hover:bg-gray-600/50' : 'bg-gray-50 hover:bg-gray-100'
                    }`}>
                      <dt className={`text-sm font-medium mb-1 ${
                        darkMode ? 'text-purple-300' : 'text-indigo-600'
                      }`}>
                        Nombre completo
                      </dt>
                      <dd className={`text-lg font-semibold ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {profile.name} {profile.paternal_lastname} {profile.maternal_lastname}
                      </dd>
                    </div>
                    
                    <div className={`p-4 rounded-xl transition-colors duration-300 ${
                      darkMode ? 'bg-gray-600/30 hover:bg-gray-600/50' : 'bg-gray-50 hover:bg-gray-100'
                    }`}>
                      <dt className={`text-sm font-medium mb-1 ${
                        darkMode ? 'text-purple-300' : 'text-indigo-600'
                      }`}>
                        Email
                      </dt>
                      <dd className={`text-lg font-semibold ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {profile.email}
                      </dd>
                    </div>
                    
                    <div className={`p-4 rounded-xl transition-colors duration-300 ${
                      darkMode ? 'bg-gray-600/30 hover:bg-gray-600/50' : 'bg-gray-50 hover:bg-gray-100'
                    }`}>
                      <dt className={`text-sm font-medium mb-1 ${
                        darkMode ? 'text-purple-300' : 'text-indigo-600'
                      }`}>
                        Nombre de usuario
                      </dt>
                      <dd className={`text-lg font-semibold ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {profile.user_name}
                      </dd>
                    </div>
                    
                    <div className={`p-4 rounded-xl transition-colors duration-300 ${
                      darkMode ? 'bg-gray-600/30 hover:bg-gray-600/50' : 'bg-gray-50 hover:bg-gray-100'
                    }`}>
                      <dt className={`text-sm font-medium mb-1 ${
                        darkMode ? 'text-purple-300' : 'text-indigo-600'
                      }`}>
                        Teléfono
                      </dt>
                      <dd className={`text-lg font-semibold ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {profile.phone}
                      </dd>
                    </div>
                  </dl>
                </div>
                
                {/* Información Adicional */}
                <div className={`p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] ${
                  darkMode 
                    ? 'bg-gray-700/50 hover:bg-gray-700/70' 
                    : 'bg-white hover:bg-gray-50'
                } shadow-lg border ${
                  darkMode ? 'border-gray-600' : 'border-gray-200'
                }`}>
                  <div className="flex items-center mb-6">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                      darkMode ? 'bg-blue-500/20' : 'bg-blue-100'
                    }`}>
                      <svg className={`w-5 h-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className={`text-xl font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      Información Adicional
                    </h3>
                  </div>
                  
                  <dl className="space-y-4">
                    <div className={`p-4 rounded-xl transition-colors duration-300 ${
                      darkMode ? 'bg-gray-600/30 hover:bg-gray-600/50' : 'bg-gray-50 hover:bg-gray-100'
                    }`}>
                      <dt className={`text-sm font-medium mb-1 ${
                        darkMode ? 'text-blue-300' : 'text-blue-600'
                      }`}>
                        Rol
                      </dt>
                      <dd className={`text-lg font-semibold ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {profile.role?.name || 'Usuario'}
                      </dd>
                    </div>
                    
                    <div className={`p-4 rounded-xl transition-colors duration-300 ${
                      darkMode ? 'bg-gray-600/30 hover:bg-gray-600/50' : 'bg-gray-50 hover:bg-gray-100'
                    }`}>
                      <dt className={`text-sm font-medium mb-1 ${
                        darkMode ? 'text-blue-300' : 'text-blue-600'
                      }`}>
                        País
                      </dt>
                      <dd className={`text-lg font-semibold ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {profile.country?.name || 'Perú'}
                      </dd>
                    </div>
                    
                    <div className={`p-4 rounded-xl transition-colors duration-300 ${
                      darkMode ? 'bg-gray-600/30 hover:bg-gray-600/50' : 'bg-gray-50 hover:bg-gray-100'
                    }`}>
                      <dt className={`text-sm font-medium mb-1 ${
                        darkMode ? 'text-blue-300' : 'text-blue-600'
                      }`}>
                        ID de usuario
                      </dt>
                      <dd className={`text-lg font-semibold ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {profile.id}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            )}
          </div>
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
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Profile;