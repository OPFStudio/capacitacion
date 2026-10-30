import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, BriefcaseBusiness, ChartNoAxesColumnIncreasing, GraduationCap, MessageSquareText, Monitor, Settings2, UsersRound } from "lucide-react";

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre."),
  company: z.string().trim().min(2, "Escribe el nombre de tu empresa."),
  email: z.string().trim().email("Ingresa un correo válido."),
  phone: z.string().optional(),
  organization: z.string().min(1, "Selecciona el tipo de organización."),
  topic: z.string().min(1, "Selecciona un tema de interés."),
  participants: z.string().min(1, "Selecciona un rango de participantes."),
  modality: z.string().min(1, "Selecciona una modalidad."),
  message: z.string().trim().min(10, "Comparte un poco más sobre tus necesidades."),
});
type InquiryValues = z.infer<typeof inquirySchema>;

const benefits = [
  { icon: Settings2, title: "Programas a la medida", text: "Alineados con objetivos y necesidades de cada equipo." },
  { icon: BriefcaseBusiness, title: "Enfoque práctico", text: "Contenidos conectados con desafíos del sector." },
  { icon: GraduationCap, title: "Especialización energética", text: "Temas técnicos relevantes para la industria." },
  { icon: Monitor, title: "Modalidad flexible", text: "Alternativas de formación según el contexto del equipo." },
  { icon: ChartNoAxesColumnIncreasing, title: "Evaluación de competencias", text: "Objetivos formativos definidos junto con cada organización." },
];
const solutions = [
  { icon: ZapIcon, title: "Capacitación técnica", text: "Cursos y rutas sobre mercados eléctricos, sistemas de potencia y transición energética." },
  { icon: Settings2, title: "Programas a la medida", text: "Contenidos estructurados a partir de las necesidades de tu organización." },
  { icon: Monitor, title: "Formación en herramientas", text: "Aprendizaje aplicado a herramientas de análisis y modelación energética." },
  { icon: UsersRound, title: "Talleres y seminarios", text: "Espacios de aprendizaje enfocados en temas actuales del sector." },
];
function ZapIcon() { return <ChartNoAxesColumnIncreasing />; }
const organizations = ["Generadores de electricidad", "Empresas de energías renovables", "Reguladores e instituciones públicas", "Consultoras", "Universidades", "Empresas industriales", "Desarrolladores de proyectos energéticos"];

export default function Corporate() {
  const [status, setStatus] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm<InquiryValues>({ resolver: zodResolver(inquirySchema) });
  const onSubmit = () => setStatus("La recepción de solicitudes todavía no está habilitada. No se enviaron tus datos.");
  return <>
    <section className="corporate-hero" style={{ backgroundImage: "linear-gradient(90deg,rgba(4,24,48,.96) 0%,rgba(4,24,48,.77) 43%,rgba(4,24,48,.05) 100%),url(https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F34f126cc1aeb4d5ebe78c4380fdbbd09?format=webp&width=1600)" }}><div className="page-width corporate-hero-content"><span className="hero-kicker"><span className="kicker-line" /> FORMACIÓN PARA EMPRESAS</span><h1>Desarrollamos talento para los desafíos del <em>sector energético</em></h1><p>Programas de capacitación y soluciones de aprendizaje diseñados para fortalecer las capacidades técnicas y estratégicas de tu equipo.</p><button className="button button-primary" type="button" onClick={() => document.getElementById("solicitar-propuesta")?.scrollIntoView({ behavior: "smooth" })}>Solicitar propuesta <ArrowRight size={17} /></button></div></section>
    <section className="corp-benefit-band"><div className="page-width corp-benefit-grid">{benefits.map(({ icon: Icon, title, text }) => <article key={title}><span><Icon size={20} /></span><div><h2>{title}</h2><p>{text}</p></div></article>)}</div></section>
    <section className="page-width corporate-solutions"><div className="section-heading"><div><span className="section-kicker">FORMACIÓN CORPORATIVA</span><h2>Soluciones para desarrollar capacidades</h2><p>Opciones de aprendizaje para fortalecer las competencias de quienes impulsan la transformación energética.</p></div></div><div className="solution-grid">{solutions.map(({ icon: Icon, title, text }, index) => <article key={title} className="solution-card"><div className="solution-image" style={{ backgroundImage: `linear-gradient(0deg,rgba(4,29,57,.58),transparent),url(${[
      "https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F34f126cc1aeb4d5ebe78c4380fdbbd09?format=webp&width=800",
      "https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F34f126cc1aeb4d5ebe78c4380fdbbd09?format=webp&width=800",
      "https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F7fc4761cda1f455faa2fc4852941c4a6?format=webp&width=800",
      "https://cdn.builder.io/api/v1/image/assets%2Faccd7237c6a84cafa47dd3ceba3c2d27%2F3e3c7493e3834ead90a2a7d9dae411b8?format=webp&width=800",
    ][index]})` }}><span><Icon size={18} /></span></div><div className="solution-copy"><span className="eyebrow">OPF STUDIO · {String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
    <section className="organization-section"><div className="page-width organization-layout"><div><span className="section-kicker">A QUIÉN ACOMPAÑAMOS</span><h2>Formación para organizaciones que hacen avanzar la energía</h2><p>Adaptamos el enfoque formativo al contexto y los desafíos de cada organización.</p></div><div className="organization-tags">{organizations.map((item) => <span key={item}><span className="tag-dot" />{item}</span>)}</div></div></section>
    <section className="corp-process"><div className="page-width"><span className="section-kicker">COLABORACIÓN PASO A PASO</span><h2>Cómo trabajamos contigo</h2><div className="process-grid">{[
      ["01", "Definimos tus necesidades", "Conversamos sobre los objetivos de aprendizaje y el contexto del equipo."],
      ["02", "Diseñamos la propuesta", "Estructuramos un programa formativo alineado con los temas de interés."],
      ["03", "Ejecutamos la capacitación", "Acordamos modalidad, contenidos y dinámica de aprendizaje."],
      ["04", "Revisamos los resultados", "Contrastamos los objetivos definidos y los aprendizajes del programa."],
    ].map(([number, title, text]) => <article key={number}><span className="process-number">{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="inquiry-section" id="solicitar-propuesta"><div className="page-width inquiry-layout"><div className="inquiry-intro"><span className="section-kicker light-kicker">CAPACITACIÓN PARA TU EQUIPO</span><h2>Cuéntanos qué necesita tu organización</h2><p>Comparte algunos datos para orientar una futura propuesta de formación. El formulario aún no envía información.</p><div className="inquiry-assurance"><MessageSquareText /><span>Sin compromiso · Información usada solo para preparar tu consulta cuando el canal esté habilitado.</span></div></div><form className="inquiry-form" onSubmit={handleSubmit(onSubmit)} noValidate><div className="form-grid"><Field label="Nombre" name="name" register={register} error={errors.name?.message} placeholder="Tu nombre" /><Field label="Empresa" name="company" register={register} error={errors.company?.message} placeholder="Nombre de tu organización" /><Field label="Correo electrónico" name="email" register={register} error={errors.email?.message} placeholder="nombre@empresa.com" type="email" /><Field label="Teléfono (opcional)" name="phone" register={register} placeholder="+52" /><SelectField label="Tipo de organización" name="organization" register={register} error={errors.organization?.message} options={organizations} /><SelectField label="Tema de interés" name="topic" register={register} error={errors.topic?.message} options={["Mercados eléctricos", "Sistemas de potencia", "Energías renovables", "Almacenamiento de energía", "Optimización y planeación", "Datos y software", "Otro"]} /><SelectField label="Participantes estimados" name="participants" register={register} error={errors.participants?.message} options={["1–10", "11–25", "26–50", "Más de 50", "Por definir"]} /><SelectField label="Modalidad preferida" name="modality" register={register} error={errors.modality?.message} options={["En línea", "Presencial", "Híbrida", "Por definir"]} /></div><label className="form-field full-field"><span>Mensaje</span><textarea {...register("message")} placeholder="Cuéntanos sobre tus objetivos de capacitación" rows={4} aria-invalid={Boolean(errors.message)} />{errors.message && <small className="field-error">{errors.message.message}</small>}</label><button className="button button-primary form-submit" type="submit">Revisar solicitud <ArrowRight size={16} /></button>{status && <p className="form-status" role="status">{status}</p>}<p className="form-disclaimer">El envío de este formulario no está habilitado todavía; los datos no se almacenan ni transmiten.</p></form></div></section>
  </>;
}

function Field({ label, name, register, error, placeholder, type = "text" }: { label: string; name: keyof InquiryValues; register: ReturnType<typeof useForm<InquiryValues>>["register"]; error?: string; placeholder: string; type?: string }) {
  return <label className="form-field"><span>{label}</span><input type={type} {...register(name)} placeholder={placeholder} aria-invalid={Boolean(error)} />{error && <small className="field-error">{error}</small>}</label>;
}
function SelectField({ label, name, register, error, options }: { label: string; name: keyof InquiryValues; register: ReturnType<typeof useForm<InquiryValues>>["register"]; error?: string; options: string[] }) {
  return <label className="form-field"><span>{label}</span><select defaultValue="" {...register(name)} aria-invalid={Boolean(error)}><option value="" disabled>Selecciona una opción</option>{options.map((option) => <option value={option} key={option}>{option}</option>)}</select>{error && <small className="field-error">{error}</small>}</label>;
}
