import type { Metadata } from "next";
import Link from "next/link";
import { Callout, PageIntro } from "@/components/page-intro";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { pageMetadata } from "@/lib/metadata";
import { whatsappHref } from "@/lib/whatsapp";

const languages = { en: "/jobs", es: "/es/jobs" };

export const metadata: Metadata = {
  ...pageMetadata(
    "Empleo de modelo webcam para adultos",
    "CamerStars acepta solicitudes para modelos webcam mayores de 18 años en Estados Unidos, Reino Unido, Sudáfrica y Filipinas. Consulta los requisitos y pregunta por las opciones y condiciones según tu ubicación.",
    "/es/jobs",
  ),
  alternates: {
    canonical: "/es/jobs",
    languages,
  },
};

const roles = [
  {
    title: "Modelos webcam",
    type: "Modelaje · Remoto o en estudio",
    description:
      "CamerStars busca modelos que quieran desarrollar una colaboración a largo plazo y aprovechar el apoyo de la agencia. También invita a creadores de contenido interesados en hacer transmisiones para marketing en TikTok.",
    requirements: [
      "Facilidad para conversar y conocer gente.",
      "Interés en desarrollar una oportunidad a largo plazo.",
      "Disposición para hablar sobre horarios, límites personales y condiciones de trabajo.",
    ],
  },
  {
    title: "Creadores de contenido",
    type: "Tiempo completo · Contenido y transmisiones en vivo",
    description:
      "Crea contenido atractivo, transmite a diario, interactúa con la audiencia y ayuda a desarrollar la marca.",
    requirements: [
      "Aro de luz.",
      "Buenas habilidades de conversación.",
      "Comodidad al aparecer ante el público.",
    ],
  },
  {
    title: "Líder de equipo / reclutador(a)",
    type: "Tiempo completo · Remoto",
    description:
      "Recluta modelos y acompaña a un equipo de creadores de contenido. El puesto es remoto y de tiempo completo.",
    requirements: [
      "Computadora portátil y teléfono inteligente.",
      "Nivel avanzado de inglés.",
      "Responsabilidad y habilidades de liderazgo.",
      "Experiencia en la industria y familiaridad con el marketing en TikTok como streamer.",
    ],
  },
  {
    title: "Streamer de marketing en TikTok",
    type: "Tiempo completo · 10:00 a. m.–7:00 p. m.",
    description:
      "Interactúa con la audiencia de la cuenta de CamerStars en TikTok mediante transmisiones en vivo y creación de contenido.",
    requirements: [
      "Aro de luz.",
      "Buenas habilidades de conversación.",
      "Comodidad al ser el centro de atención.",
      "El horario incluye una hora de descanso.",
    ],
  },
  {
    title: "Agente de chat",
    type: "Tiempo completo · Remoto",
    description:
      "Atiende conversaciones escritas con la audiencia. Este puesto requiere experiencia previa en el sector adulto.",
    requirements: [
      "Al menos un año de experiencia en la industria.",
      "Computadora portátil y teléfono inteligente.",
      "Nivel avanzado de inglés.",
      "Comunicación escrita ágil, atractiva y profesional.",
    ],
    pay: "10 % de las ganancias totales.",
  },
];

export default function SpanishJobsPage() {
  return (
    <main id="main-content" lang="es">
      <PageIntro
        description="CamerStars acepta solicitudes para modelos webcam mayores de 18 años en Estados Unidos, Reino Unido, Sudáfrica y Filipinas. Revisa los puestos y escríbenos por WhatsApp para confirmar las opciones y condiciones disponibles en tu ubicación."
        eyebrow="Empleo en CamerStars"
        homeLabel="Inicio"
        image={{ src: "/portrait-studio-editorial.jpg", alt: "Modelo en un retrato de estudio", position: "center top" }}
        title="Trabajo de modelo webcam para adultos."
      />
      <section className="content-section">
        <div className="content-wrap">
          <p className="eyebrow">Oportunidades actuales</p>
          <h2>Explora los puestos de CamerStars.</h2>
          <p>
            La confirmación de países se refiere específicamente a las solicitudes para modelos
            webcam. Pregunta por WhatsApp si los demás puestos están disponibles en tu ubicación.
            Todas las oportunidades son para personas mayores de 18 años.
          </p>
          <p><Link href="/jobs">Ver en inglés</Link></p>
          {roles.map((role, index) => (
            <article className="job-card" key={role.title}>
              <div>
                <span className="card-index">0{index + 1} / {role.type}</span>
                <h2>{role.title}</h2>
                <WhatsAppLink
                  className="button button-outline"
                  message={`Hola, me interesa la oportunidad de ${role.title.toLowerCase()} en CamerStars.`}
                >
                  Preguntar por este puesto <span aria-hidden="true">↗</span>
                </WhatsAppLink>
              </div>
              <div>
                <p>{role.description}</p>
                <h3>Requisitos</h3>
                <ul>{role.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}</ul>
                {role.pay ? <p className="info-note">{role.pay}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </section>
      <Callout
        description="Escríbele al equipo de CamerStars por WhatsApp para consultar los puestos y los siguientes pasos. Todas las oportunidades son para personas mayores de 18 años."
        eyebrow="Siguiente paso"
        external
        href={whatsappHref("Hola, quisiera consultar sobre oportunidades de trabajo en CamerStars.")}
        label="Chatear por WhatsApp"
        title="¿Quieres dar el primer paso?"
      />
    </main>
  );
}
