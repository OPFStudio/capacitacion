import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const loginSchema = z.object({ email: z.string().trim().email("Ingresa un correo válido."), password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres.") });
const registrationSchema = z.object({ name: z.string().trim().min(2, "Ingresa tu nombre."), email: z.string().trim().email("Ingresa un correo válido."), password: z.string().min(8, "Usa al menos 8 caracteres."), confirmPassword: z.string().min(8, "Confirma tu contraseña."), acceptTerms: z.literal(true, { error: "Debes aceptar los términos para continuar." }) }).refine((data) => data.password === data.confirmPassword, { message: "Las contraseñas no coinciden.", path: ["confirmPassword"] });
type LoginValues = z.infer<typeof loginSchema>;
type RegistrationValues = z.infer<typeof registrationSchema>;

export default function Account() {
  const { pathname } = useLocation();
  const isRegistration = pathname === "/registro";
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState("");
  const loginForm = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });
  const registerForm = useForm<RegistrationValues>({ resolver: zodResolver(registrationSchema) });
  const finish = () => setStatus(isRegistration ? "El registro de usuarios estará disponible próximamente." : "El inicio de sesión aún no está habilitado. No se inició ninguna sesión.");
  return <section className="account-page"><div className="account-art" style={{ backgroundImage: "linear-gradient(0deg,rgba(4,24,48,.75),rgba(4,24,48,.14)),url(https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F7fc4761cda1f455faa2fc4852941c4a6?format=webp&width=1200)" }}><Link to="/" className="account-art-logo">OPF <span>STUDIO</span></Link><div><span className="hero-kicker"><span className="kicker-line" /> OPF STUDIO</span><h2>El conocimiento impulsa el cambio.</h2><p>Formación especializada para el futuro del sector energético.</p></div></div><div className="account-panel"><div className="account-form-wrap"><Link to="/" className="account-back">← Volver al inicio</Link><span className="section-kicker">{isRegistration ? "CREA TU CUENTA" : "BIENVENIDO DE NUEVO"}</span><h1>{isRegistration ? "Únete a OPF Studio" : "Inicia sesión"}</h1><p className="account-description">{isRegistration ? "El registro de usuarios estará disponible próximamente." : "Accede a tu espacio de aprendizaje cuando la plataforma esté disponible."}</p>
    {isRegistration ? <form onSubmit={registerForm.handleSubmit(finish)} noValidate>
      <label className="account-field"><span>Nombre completo</span><div><UserRound size={17} /><input autoComplete="name" placeholder="Tu nombre" {...registerForm.register("name")} /></div>{registerForm.formState.errors.name && <small>{registerForm.formState.errors.name.message}</small>}</label>
      <label className="account-field"><span>Correo electrónico</span><div><Mail size={17} /><input type="email" autoComplete="email" placeholder="nombre@correo.com" {...registerForm.register("email")} /></div>{registerForm.formState.errors.email && <small>{registerForm.formState.errors.email.message}</small>}</label>
      <label className="account-field"><span>Contraseña</span><div><LockKeyhole size={17} /><input type={visible ? "text" : "password"} autoComplete="new-password" placeholder="Mínimo 8 caracteres" {...registerForm.register("password")} /><button type="button" className="password-toggle" aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>{registerForm.formState.errors.password && <small>{registerForm.formState.errors.password.message}</small>}</label>
      <label className="account-field"><span>Confirmar contraseña</span><div><LockKeyhole size={17} /><input type={visible ? "text" : "password"} autoComplete="new-password" placeholder="Repite tu contraseña" {...registerForm.register("confirmPassword")} /></div>{registerForm.formState.errors.confirmPassword && <small>{registerForm.formState.errors.confirmPassword.message}</small>}</label>
      <label className="terms-check"><input type="checkbox" {...registerForm.register("acceptTerms")} /><span>Acepto los <Link to="/terminos">términos y condiciones</Link> y el <Link to="/privacidad">aviso de privacidad</Link>.</span></label>{registerForm.formState.errors.acceptTerms && <small className="account-error">{registerForm.formState.errors.acceptTerms.message}</small>}
      <button className="button button-primary account-submit" type="submit">Crear cuenta <ArrowRight size={16} /></button>
    </form> : <form onSubmit={loginForm.handleSubmit(finish)} noValidate>
      <label className="account-field"><span>Correo electrónico</span><div><Mail size={17} /><input type="email" autoComplete="email" placeholder="nombre@correo.com" {...loginForm.register("email")} /></div>{loginForm.formState.errors.email && <small>{loginForm.formState.errors.email.message}</small>}</label>
      <label className="account-field"><span>Contraseña</span><div><LockKeyhole size={17} /><input type={visible ? "text" : "password"} autoComplete="current-password" placeholder="Tu contraseña" {...loginForm.register("password")} /><button type="button" className="password-toggle" aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>{loginForm.formState.errors.password && <small>{loginForm.formState.errors.password.message}</small>}</label>
      <button className="button button-primary account-submit" type="submit">Iniciar sesión <ArrowRight size={16} /></button>
    </form>}
    {status && <p role="status" className="account-status">{status}</p>}<p className="account-switch">{isRegistration ? "¿Ya tienes una cuenta?" : "¿Aún no tienes cuenta?"} <Link to={isRegistration ? "/iniciar-sesion" : "/registro"}>{isRegistration ? "Inicia sesión" : "Crear cuenta"}</Link></p><p className="account-safety">Tus credenciales no se guardan ni se transmiten. La autenticación aún no está configurada.</p></div></div></section>;
}
