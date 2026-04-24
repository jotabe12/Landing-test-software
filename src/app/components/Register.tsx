import { useState } from 'react';

interface RegisterProps {
  onSwitchToLogin: () => void;
  onBackToHome: () => void;
}

type UserType = 'joven' | 'padre' | null;

export default function Register({ onSwitchToLogin, onBackToHome }: RegisterProps) {
  const [userType, setUserType] = useState<UserType>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
    edad: '',
    telefono: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }
    console.log('Register:', { userType, ...formData });
    // Aquí iría la lógica de registro
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-lg">
      <button
        onClick={onBackToHome}
        className="mb-6 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Volver al inicio
      </button>
      <div className="mb-8">
        <h1 className="mb-2">Crear Cuenta</h1>
        <p className="text-muted-foreground">
          Únete y comienza tu viaje hacia una mejor nutrición
        </p>
      </div>

      {!userType ? (
        <div className="space-y-4">
          <h3 className="mb-4">¿Cómo te describes mejor?</h3>

          <button
            onClick={() => setUserType('joven')}
            className="w-full p-6 border-2 border-border rounded-xl hover:border-primary hover:bg-accent transition-all text-left group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="mb-1">Joven (18-25 años)</h3>
                <p className="text-sm text-muted-foreground">
                  Estudiante o profesional joven buscando mejorar hábitos alimenticios, mantener energía y alcanzar objetivos fitness
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setUserType('padre')}
            className="w-full p-6 border-2 border-border rounded-xl hover:border-primary hover:bg-accent transition-all text-left group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="mb-1">Padre/Familiar (25-45 años)</h3>
                <p className="text-sm text-muted-foreground">
                  Padre o responsable familiar que busca planificar comidas saludables para toda la familia y optimizar el presupuesto
                </p>
              </div>
            </div>
          </button>

          <div className="mt-6 text-center">
            <span className="text-muted-foreground">¿Ya tienes cuenta? </span>
            <button
              onClick={onSwitchToLogin}
              className="text-primary hover:underline"
            >
              Inicia sesión aquí
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="p-4 bg-accent rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">
                {userType === 'joven' ? '⚡' : '👨‍👩‍👧‍👦'}
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Registrándote como:</p>
                <p>{userType === 'joven' ? 'Joven (18-25 años)' : 'Padre/Familiar (25-45 años)'}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setUserType(null)}
              className="text-sm text-primary hover:underline"
            >
              Cambiar
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="nombre" className="block mb-2">
                Nombre completo
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                value={formData.nombre}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Juan Pérez"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2">
                Correo electrónico
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="tu@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="telefono" className="block mb-2">
                Teléfono
              </label>
              <input
                id="telefono"
                name="telefono"
                type="tel"
                value={formData.telefono}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="+52 123 456 7890"
                required
              />
            </div>

            <div>
              <label htmlFor="edad" className="block mb-2">
                Edad
              </label>
              <input
                id="edad"
                name="edad"
                type="number"
                min={userType === 'joven' ? '18' : '25'}
                max={userType === 'joven' ? '25' : '45'}
                value={formData.edad}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder={userType === 'joven' ? '18-25' : '25-45'}
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-2">
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary pr-12"
                  placeholder="••••••••"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block mb-2">
                Confirmar contraseña
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary pr-12"
                  placeholder="••••••••"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showConfirmPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <input
              id="terms"
              type="checkbox"
              className="mt-1"
              required
            />
            <label htmlFor="terms" className="text-sm text-muted-foreground">
              Acepto los{' '}
              <a href="#" className="text-primary hover:underline">
                términos y condiciones
              </a>{' '}
              y la{' '}
              <a href="#" className="text-primary hover:underline">
                política de privacidad
              </a>
            </label>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setUserType(null)}
              className="flex-1 px-6 py-3 border-2 border-border rounded-lg hover:bg-accent transition-colors"
            >
              Atrás
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
            >
              Crear Cuenta
            </button>
          </div>

          <div className="text-center">
            <span className="text-muted-foreground">¿Ya tienes cuenta? </span>
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-primary hover:underline"
            >
              Inicia sesión aquí
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
