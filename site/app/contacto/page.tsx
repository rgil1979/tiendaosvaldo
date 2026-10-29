import { Metadata } from "next"
import Image from "next/image"
import { siteConfig } from "@/config/site.config"
import LegalLayout from "@/components/LegalLayout"
import styles from "../legal.module.css"

export const metadata: Metadata = {
  title:       "Contacto",
  description: "¿Tenés una pregunta o sugerencia? Escribinos. Respondemos en 24 a 48 horas hábiles.",
  alternates: { canonical: "/contacto" },
  openGraph:   { title: "Contacto — Tienda Osvaldo" },
}

// El mail llega a hola@ y Cloudflare Email Routing lo reenvía (S1-07, AD-07).
const MAILTO = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Consulta desde tiendaosvaldo.com.ar")}`

export default function ContactoPage() {
  return (
    <LegalLayout
      active="contacto"
      title="Hablemos"
      subtitle="¿Tenés una pregunta o sugerencia? Escribinos."
      eyebrow="✉️ Contacto"
      showUpdated={false}
    >
      <div className={styles.contactLayout}>

        {/* Mail: reemplaza al formulario, que nunca se configuró (S1-11) */}
        <div>
          <h2 className={styles.formTitle}>Escribinos por mail</h2>
          <div className={styles.highlight}>
            <p>
              Mandá tu consulta, una sugerencia de producto o un error que hayas visto en el sitio a{" "}
              <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
            </p>
          </div>
          <a href={MAILTO} className="btn btn-fill">✉️ Escribir un mail</a>
        </div>

        {/* Sidebar */}
        <div className={styles.infoCards}>
          <div className={styles.infoCard}>
            <div className={styles.infoCardIcon}>📸</div>
            <h3>Instagram</h3>
            <p>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener">
                {siteConfig.social.instagramHandle}
              </a>
            </p>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoCardIcon}>⏱️</div>
            <h3>Tiempo de respuesta</h3>
            <p>Respondemos en 24 a 48 horas hábiles.</p>
          </div>
          <div className={styles.osvaldoNote}>
            <div className={styles.osvaldoNoteHeader}>
              <div className={styles.osvaldoNoteAvatar}>
                <Image src={siteConfig.logo} alt="Osvaldo" fill style={{ objectFit: "cover" }} />
              </div>
              <span className={styles.noteName}>Osvaldo dice:</span>
            </div>
            <p style={{ fontSize: "13px", color: "var(--muted)", fontWeight: 500, lineHeight: 1.6 }}>
              Si tenés una sugerencia de producto o una duda que te gustaría ver resuelta en una guía, escribinos. Mi humano lee todos los mensajes.
            </p>
          </div>
          <div className={styles.noteMsgNoML}>
            <h4>Para qué NO somos el contacto correcto</h4>
            <ul>
              <li>Problemas con una compra en ML</li>
              <li>Seguimiento de envíos</li>
              <li>Devoluciones o garantías</li>
              <li>Contactar a un vendedor</li>
            </ul>
            <p style={{ fontSize: "12px", color: "var(--muted)", marginTop: "12px", fontWeight: 500 }}>
              Para esto usá el{" "}
              <a href="https://www.mercadolibre.com.ar/ayuda" style={{ color: "var(--orange)", fontWeight: 600 }} target="_blank" rel="noopener">
                soporte de Mercado Libre →
              </a>
            </p>
          </div>
        </div>
      </div>
    </LegalLayout>
  )
}
