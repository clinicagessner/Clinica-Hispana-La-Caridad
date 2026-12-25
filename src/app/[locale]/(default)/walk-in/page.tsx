import type { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { Phone, MapPin, Clock, CheckCircle, IdentificationCard, FirstAidKit, ArrowRight, Question } from "@phosphor-icons/react/dist/ssr";
import { SITE_CONFIG, CONTACT_INFO } from "@/lib/constants";
import { JsonLdBreadcrumb, JsonLdFAQ, JsonLdMedicalClinicRef } from "@/components/seo/json-ld";

import { metaUnica } from "@/lib/meta-unica";
type Props = {
  params: Promise<{ locale: string }>;
};

const COPY = {
  "es": {
    "title": "Clínica Sin Cita Houston Abierta 9 AM-9 PM | Walk-In",
    "description": "Clínica hispana abierta sin cita previa en Houston, todos los días de 9 AM a 9 PM. Atención en español, cerca de mí. Walk-in clinic en Fondren Rd.",
    "h1": "Clínica Hispana Sin Cita en Fondren Rd, Suroeste de Houston",
    "subtitle": "La Caridad recibe pacientes por orden de llegada de 9 AM a 9 PM, de lunes a domingo. Consulta en español y sin trámites previos.",
    "hoursHeading": "Horario walk-in",
    "hoursDays": [
      "Lunes",
      "Martes",
      "Miércoles",
      "Jueves",
      "Viernes",
      "Sábado",
      "Domingo"
    ],
    "hoursLabel": "9:00 AM – 9:00 PM",
    "hoursNote": "Dentro de ese horario puede presentarse cuando le convenga; no se reserva turno.",
    "servicesHeading": "Lo que resolvemos el mismo día",
    "servicesIntro": "Para estas consultas basta con llegar a la clínica de Fondren Rd; se le atiende y se le explica el plan en español:",
    "services": [
      {
        "name": "Rinitis, ronchas y alergias de temporada",
        "slug": "alergias"
      },
      {
        "name": "Resfriado, flu, tos y dolor de garganta",
        "slug": "enfermedades-respiratorias"
      },
      {
        "name": "Laboratorio: sangre, glucosa y colesterol",
        "slug": "examenes-sangre"
      },
      {
        "name": "Físico DOT para licencia comercial",
        "slug": "examen-dot"
      },
      {
        "name": "Físico para empleo, escuela o deporte",
        "slug": "examen-fisico-escolar"
      },
      {
        "name": "Vacuna de la influenza y refuerzo de tétanos",
        "slug": "vacunas"
      },
      {
        "name": "Ardor al orinar e infección de vías urinarias",
        "slug": "infecciones-urinarias"
      },
      {
        "name": "Seguimiento de azúcar, presión arterial y colesterol",
        "slug": "condiciones-cronicas"
      }
    ],
    "servicesNote": "Para estudios más especializados conviene llamar primero. El examen de inmigración I-693 está temporalmente pausado hasta nuevo aviso.",
    "howHeading": "Paso a paso de su visita",
    "howSteps": [
      "Preséntese en la clínica entre las 9 AM y las 9 PM, cualquier día.",
      "Entregue su identificación en recepción y diga el motivo de la consulta.",
      "El equipo médico lo revisa; si hacen falta estudios, se toman en la misma visita.",
      "Resultados de laboratorio rápidos y plan de tratamiento explicado en español."
    ],
    "bringHeading": "Conviene traer",
    "bringItems": [
      "Un documento con fotografía (licencia, pasaporte o ID del estado)",
      "Los nombres y dosis de sus medicamentos",
      "Su cartilla de vacunación, si la conserva",
      "Estudios o análisis que le hayan hecho hace poco"
    ],
    "bringNote": "El seguro médico no es requisito. El pago es directo y se le informa el precio de antemano.",
    "locationHeading": "Ubicación",
    "locationCta": "Cómo llegar",
    "callCta": "Llamar ahora",
    "finalCta": "Pase hoy por Fondren Rd",
    "finalCtaText": "Sin reservar y sin llenar nada antes de llegar: lo atiende personal que habla español.",
    "breadcrumbs": [
      {
        "name": "Inicio",
        "path": ""
      },
      {
        "name": "Walk-in / Sin cita",
        "path": "/walk-in"
      }
    ],
    "faqHeading": "Dudas comunes antes de venir",
    "faqs": [
      {
        "question": "¿Tengo que agendar para que me vean?",
        "answer": "No. La Caridad trabaja por llegada todos los días, de 9 AM a 9 PM; preséntese cuando pueda dentro de ese horario."
      },
      {
        "question": "¿Qué pasa si no tengo seguro?",
        "answer": "Se le atiende igual. El pago es directo, con precios accesibles, y antes de pasar a consulta le decimos cuánto cuesta."
      },
      {
        "question": "¿Abren sábado y domingo?",
        "answer": "Sí, el fin de semana tiene el mismo horario que entre semana: 9 AM a 9 PM."
      },
      {
        "question": "¿Me van a atender en español?",
        "answer": "Sí. Recepción y equipo médico hablan español e inglés, así que usted elige el idioma."
      },
      {
        "question": "¿Puedo llevar a mi hijo sin cita?",
        "answer": "Sí, atendemos niños y adultos walk-in. Si requiere atención pediátrica especializada, le recomendamos llamar antes para confirmar disponibilidad del equipo médico."
      },
      {
        "question": "¿Cómo se paga la consulta?",
        "answer": "Con efectivo o con tarjeta de crédito o débito. No hace falta seguro."
      },
      {
        "question": "¿Dónde queda La Caridad?",
        "answer": `Estamos en ${CONTACT_INFO.address}, ${CONTACT_INFO.city} ${CONTACT_INFO.state} ${CONTACT_INFO.zip}. Llame al ${CONTACT_INFO.phone} si necesita indicaciones.`
      }
    ]
  },
  "en": {
    "title": "Walk-in Clinic Houston Open 9 AM-9 PM | No Appointment",
    "description": "Hispanic walk-in clinic in Houston, open 7 days a week 9 AM - 9 PM. Spanish-speaking care near you, no appointment needed. Located on Fondren Rd.",
    "h1": "Hispanic Walk-in Clinic on Fondren Rd, Southwest Houston",
    "subtitle": "La Caridad sees patients in order of arrival from 9 AM to 9 PM, Monday through Sunday. Visits in Spanish with no paperwork ahead of time.",
    "hoursHeading": "Walk-in hours",
    "hoursDays": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "hoursLabel": "9:00 AM – 9:00 PM",
    "hoursNote": "Within those hours you may show up whenever suits you; turns aren't reserved.",
    "servicesHeading": "What we take care of the same day",
    "servicesIntro": "For these visits you only need to arrive at the Fondren Rd clinic; you are seen and the plan is explained to you:",
    "services": [
      {
        "name": "Rhinitis, hives and seasonal allergies",
        "slug": "alergias"
      },
      {
        "name": "Cold, flu, cough and sore throat",
        "slug": "enfermedades-respiratorias"
      },
      {
        "name": "Lab work: blood, glucose and cholesterol",
        "slug": "examenes-sangre"
      },
      {
        "name": "DOT physical for a commercial license",
        "slug": "examen-dot"
      },
      {
        "name": "Physicals for a job, school or sports",
        "slug": "examen-fisico-escolar"
      },
      {
        "name": "Influenza vaccine and tetanus booster",
        "slug": "vacunas"
      },
      {
        "name": "Burning urination and urinary tract infection",
        "slug": "infecciones-urinarias"
      },
      {
        "name": "Follow-up of sugar, blood pressure and cholesterol",
        "slug": "condiciones-cronicas"
      }
    ],
    "servicesNote": "For more specialized studies it's best to call first. The I-693 immigration medical exam is temporarily paused until further notice.",
    "howHeading": "Your visit, step by step",
    "howSteps": [
      "Arrive at the clinic between 9 AM and 9 PM, any day.",
      "Hand your ID to the front desk and say why you came.",
      "The medical team examines you; if studies are needed, they're taken during the same visit.",
      "Fast lab results and a care plan explained to you."
    ],
    "bringHeading": "Good to bring",
    "bringItems": [
      "A document with your photo (license, passport or state ID)",
      "The names and doses of your medications",
      "Your immunization card, if you still have it",
      "Studies or tests you've had done lately"
    ],
    "bringNote": "Health insurance isn't a requirement. Payment is direct and you're told the price beforehand.",
    "locationHeading": "Location",
    "locationCta": "Get directions",
    "callCta": "Call now",
    "finalCta": "Stop by Fondren Rd today",
    "finalCtaText": "No booking and nothing to fill out before arriving: Spanish-speaking staff takes care of you.",
    "breadcrumbs": [
      {
        "name": "Home",
        "path": ""
      },
      {
        "name": "Walk-in / No Appointment",
        "path": "/walk-in"
      }
    ],
    "faqHeading": "Common questions before you come",
    "faqs": [
      {
        "question": "Do I have to schedule to be seen?",
        "answer": "No. La Caridad works on arrival every day, 9 AM to 9 PM; show up whenever you can within those hours."
      },
      {
        "question": "What if I don't have insurance?",
        "answer": "You're seen all the same. Payment is direct, with affordable prices, and we tell you the cost before the visit."
      },
      {
        "question": "Are you open Saturday and Sunday?",
        "answer": "Yes, weekends have the same hours as weekdays: 9 AM to 9 PM."
      },
      {
        "question": "Will I be seen in Spanish?",
        "answer": "Yes. Front desk and medical team speak Spanish and English, so you choose the language."
      },
      {
        "question": "Can I bring my child without an appointment?",
        "answer": "Yes, we see children and adults as walk-ins. For specialized pediatric care, please call ahead to confirm the medical team's availability."
      },
      {
        "question": "How do I pay for the visit?",
        "answer": "With cash or a credit or debit card. Insurance isn't needed."
      },
      {
        "question": "Where is La Caridad?",
        "answer": `We are located at ${CONTACT_INFO.address}, ${CONTACT_INFO.city} ${CONTACT_INFO.state} ${CONTACT_INFO.zip}. Call ${CONTACT_INFO.phone} if you need directions.`
      }
    ]
  }
} as const;

async function metadataBase({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = COPY[locale as "es" | "en"] ?? COPY.es;
  const localePath = locale === "en" ? "/en" : "";
  return {
    title: c.title,
    description: c.description,
    alternates: {
      canonical: `${SITE_CONFIG.baseUrl}${localePath}/walk-in`,
      languages: {
        es: "/walk-in",
        en: "/en/walk-in",
        "x-default": "/walk-in",
      },
    },
    openGraph: {
      title: c.title,
      description: c.description,
      url: `${SITE_CONFIG.baseUrl}${localePath}/walk-in`,
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

export default async function WalkInPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = COPY[locale as "es" | "en"] ?? COPY.es;
  const localePath = locale === "en" ? "/en" : "";
  const breadcrumbs = c.breadcrumbs.map((b) => ({
    name: b.name,
    url: `${SITE_CONFIG.baseUrl}${localePath}${b.path}`,
  }));

  return (
    <>
      <JsonLdMedicalClinicRef />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="relative pt-28 pb-12 md:pt-32 md:pb-16 bg-linear-to-br from-blue-900 via-blue-primary to-blue-900 text-white overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-yellow-accent text-blue-primary font-bold text-sm md:text-base rounded-full px-4 py-2 mb-5 shadow-md">
                <Clock weight="bold" className="size-4" />
                {c.hoursLabel} — {locale === "en" ? "Open every day" : "Abierta todos los días"}
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-5 [text-shadow:0_2px_8px_rgb(0_0_0/45%)]">
                {c.h1}
              </h1>
              <p className="text-lg md:text-xl text-white mb-7 leading-relaxed font-medium [text-shadow:0_1px_4px_rgb(0_0_0/40%)]">
                {c.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="inline-flex items-center justify-center gap-2 bg-yellow-accent text-blue-primary font-bold text-base md:text-lg rounded-lg px-7 py-3.5 shadow-lg hover:shadow-xl hover:bg-yellow-accent/90 transition-all"
                >
                  <Phone weight="bold" className="size-5" />
                  {c.callCta} — {CONTACT_INFO.phoneFormatted}
                </a>
                <Link
                  href={`${localePath}/#location`}
                  className="inline-flex items-center justify-center gap-2 bg-white text-blue-primary font-bold text-base md:text-lg rounded-lg px-7 py-3.5 shadow-lg hover:shadow-xl hover:bg-white/95 transition-all"
                >
                  <MapPin weight="bold" className="size-5" />
                  {c.locationCta}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Hours grid */}
        <section className="py-12 md:py-16 bg-cyan-warm">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark mb-3 text-center">
                {c.hoursHeading}
              </h2>
              <p className="text-center text-muted-foreground mb-8">{c.hoursNote}</p>
              <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
                {c.hoursDays.map((day) => (
                  <div
                    key={day}
                    className="bg-white border border-slate-200 rounded-xl p-4 text-center shadow-sm"
                  >
                    <div className="text-sm font-semibold text-slate-dark mb-1">{day}</div>
                    <div className="text-xs text-blue-primary font-medium">{c.hoursLabel}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark mb-3 text-center">
                {c.servicesHeading}
              </h2>
              <p className="text-center text-muted-foreground mb-8">{c.servicesIntro}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {c.services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`${localePath}/services/${s.slug}`}
                    className="group flex items-center justify-between gap-3 p-4 bg-cyan-warm border border-cyan-200 rounded-xl hover:border-blue-primary hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle weight="fill" className="size-5 text-blue-primary shrink-0" />
                      <span className="font-medium text-slate-dark group-hover:text-blue-primary">
                        {s.name}
                      </span>
                    </div>
                    <ArrowRight weight="bold" className="size-4 text-blue-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
              <p className="text-sm text-muted-foreground text-center mt-6 italic">
                {c.servicesNote}
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-12 md:py-16 bg-cyan-warm">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark mb-8 text-center">
                {c.howHeading}
              </h2>
              <ol className="space-y-4">
                {c.howSteps.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
                  >
                    <span className="shrink-0 size-9 rounded-full bg-blue-primary text-white font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <p className="text-slate-dark pt-1">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* What to bring */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 mb-8 justify-center">
                <IdentificationCard weight="duotone" className="size-8 text-blue-primary" />
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark">
                  {c.bringHeading}
                </h2>
              </div>
              <ul className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
                {c.bringItems.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 p-4 bg-cyan-warm rounded-lg"
                  >
                    <CheckCircle weight="fill" className="size-5 text-blue-primary shrink-0 mt-0.5" />
                    <span className="text-slate-dark">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-center text-blue-primary font-semibold mt-6">
                {c.bringNote}
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 md:py-16 bg-cyan-warm">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center gap-3 mb-8 justify-center">
                <Question weight="duotone" className="size-8 text-blue-primary" />
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-slate-dark text-center">
                  {c.faqHeading}
                </h2>
              </div>
              <div className="space-y-3">
                {c.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
                  >
                    <summary className="flex items-center justify-between gap-4 cursor-pointer p-5 font-semibold text-slate-dark hover:bg-cyan-warm/50 list-none [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <ArrowRight
                        weight="bold"
                        className="size-4 text-blue-primary transition-transform group-open:rotate-90 shrink-0"
                      />
                    </summary>
                    <div className="px-5 pb-5 pt-0 text-slate-dark/90 leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-14 md:py-20 bg-linear-to-br from-red-accent to-red-700 text-white">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <FirstAidKit weight="duotone" className="size-12 mx-auto mb-4 text-yellow-accent" />
            <h2 className="text-2xl md:text-4xl font-heading font-bold mb-4">
              {c.finalCta}
            </h2>
            <p className="text-lg text-white/95 mb-7">{c.finalCtaText}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 bg-yellow-accent text-blue-primary font-bold rounded-lg px-7 py-3.5 shadow-md hover:shadow-lg transition-all text-lg"
              >
                <Phone weight="bold" className="size-5" />
                {CONTACT_INFO.phoneFormatted}
              </a>
              <Link
                href={`${localePath}/#location`}
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur border-2 border-white/40 text-white font-semibold rounded-lg px-7 py-3.5 hover:bg-white/20 transition-all"
              >
                <MapPin weight="bold" className="size-5" />
                {CONTACT_INFO.address}, {CONTACT_INFO.city}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <JsonLdBreadcrumb items={breadcrumbs} />
      <JsonLdFAQ questions={c.faqs.map((f) => ({ question: f.question, answer: f.answer }))} />
    </>
  );
}

export async function generateMetadata(props: Parameters<typeof metadataBase>[0]) {
  const { locale } = await props.params;
  return metaUnica(await metadataBase(props), "pagina", locale, "walk-in");
}
