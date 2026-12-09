import React from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { MainLayout } from '../templates/MainLayout'
import { SectionTitle } from '../atoms/SectionTitle'
import { SolarIcon } from '../atoms/SolarIcon'
import { services } from '../../data/services'

export default function ServicesList() {
  return (
    <>
      <Helmet>
        <title>Servicios de Energía Solar y Agua Caliente | AYA Ingeniería S.A.S</title>
        <meta
          name="description"
          content="Sistemas solares con colectores, termotanques en acero inoxidable, calderas a gas y eléctricas, climatización de piscinas, generadores de vapor y sistemas fotovoltaicos en Bogotá y Colombia."
        />
        <link rel="canonical" href="https://ayaingenieriasas.com/servicios" />
      </Helmet>

      <MainLayout>
        <div className="pt-28 pb-20 min-h-screen">
          <div className="container-custom">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 font-body text-sm mb-10" aria-label="Breadcrumb"
              style={{ color: 'var(--text-faint)' }}>
              <Link to="/" style={{ color: 'var(--text-faint)' }}>Inicio</Link>
              <span>/</span>
              <span style={{ color: 'var(--text-muted)' }}>Servicios</span>
            </nav>

            <SectionTitle
              eyebrow="Nuestros Servicios"
              title="Soluciones en"
              highlight="energía solar y agua caliente"
              align="left"
              className="mb-6"
            />

            <p className="font-body text-base leading-relaxed max-w-3xl mb-12"
              style={{ color: 'var(--text-muted)' }}>
              En AYA Ingeniería S.A.S diseñamos, fabricamos e instalamos sistemas de agua caliente y
              energía solar para hogares, hoteles, clínicas, colegios y empresas en Bogotá y toda
              Colombia. Conozca cada servicio, los proyectos en los que lo hemos aplicado y solicite
              una cotización sin costo.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(service => (
                <Link
                  key={service.slug}
                  to={`/servicios/${service.slug}`}
                  className="group glass-card solar-border p-6 flex flex-col"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: 'rgba(41,182,246,0.10)', border: '1px solid rgba(41,182,246,0.20)' }}
                  >
                    <SolarIcon name={service.icon} size={26} className="text-solar-400" />
                  </div>
                  <h2 className="font-heading font-bold text-lg mb-3" style={{ color: 'var(--text-primary)' }}>
                    {service.title}
                  </h2>
                  <p className="font-body text-sm leading-relaxed mb-5 flex-1" style={{ color: 'var(--text-muted)' }}>
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 font-heading font-semibold text-sm"
                    style={{ color: 'var(--accent-primary)' }}>
                    Ver servicio <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>

          </div>
        </div>
      </MainLayout>
    </>
  )
}