export function translateAuthError(message: string): string {
  if (/invalid login credentials/i.test(message)) {
    return "Correo o contraseña incorrectos."
  }
  if (/email not confirmed/i.test(message)) {
    return "Debes confirmar tu correo antes de iniciar sesión."
  }
  if (/user already registered/i.test(message)) {
    return "Ya existe una cuenta registrada con este correo."
  }
  if (/password should be at least/i.test(message)) {
    return "La contraseña debe tener al menos 6 caracteres."
  }
  if (/unable to validate email/i.test(message)) {
    return "El correo electrónico no es válido."
  }
  if (/email rate limit exceeded|over_email_send_rate_limit/i.test(message)) {
    return "Demasiados intentos. Espera unos minutos antes de volver a intentarlo."
  }
  if (/signups not allowed/i.test(message)) {
    return "El registro de nuevos usuarios está deshabilitado en este proyecto."
  }
  return "No se pudo completar la operación. Inténtalo de nuevo."
}
