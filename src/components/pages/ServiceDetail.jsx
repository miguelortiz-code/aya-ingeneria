import React from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { MainLayout } from '../templates/MainLayout'
import { SolarIcon } from '../atoms/SolarIcon'
import { ProjectCard } from '../molecules/ProjectCard'
import { GalleryGrid } from '../molecules/GalleryGrid'
import { services } from '../../data/services'
import { projects, galleryImages } from '../../data/projects'

const WHATSAPP_NUMBER = '573192312726'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find(s => s.slug === slug)

  // Servicio que no existe
  if (!service) {
    return (
      <MainLayout>
        <div className="pt-28 pb-20 min-h-screen container-custom text-center">
          <h1 className="font-heading font-bold text-3xl mb-4" style={{ color: 'var(--text-primary)' }}>
            Servicio no encontrado
          </h1>
          <Link to="/servicios" className="btn-primary inline-flex" style={{ color: '#FFFFFF' }}>
            Ver todos los servicios
          </Link>
        </div>
      </MainLayout>
    )
  }

  const relatedProjects = projects.filter(p => p.services?.includes(service.slug))
  const galleryPhotos = galleryImages
    .filter(img => img.categories.includes(service.galleryCategory))
    .slice(0, 6)
  const otherServices = services.filter(s => s.slug !== service.slug)
  const whatsappText = encodeURIComponent(
    `Hola, me interesa una cotización de ${service.title}`
  )

  return (
    <>
      <Helmet>
        <title>{`${service.seoTitle} | AYA Ingeniería S.A.S`}</title>
        <meta name="description" content={service.metaDescription} />
        <link rel="canonical" href={`https://ayaingenieriasas.com/servicios/${service.slug}`} />
        <meta property="og:title" content={`${service.seoTitle} | AYA Ingeniería S.A.S`} />
        <meta property="og:description" content={service.metaDescription} />
        <meta property="og:url" content={`https://ayaingenieriasas.com/servicios/${service.slug}`} />
      </Helmet>

      <MainLayout>
        <div className="pt-28 pb-20 min-h-screen">
          <div className="container-custom">

            {/* Breadcrumb */}
            <nav className="flex flex-wrap items-center gap-2 font-body text-sm mb-10" aria-label="Breadcrumb"
              style={{ color: 'var(--text-faint)' }}>
              <Link to="/" style={{ color: 'var(--text-faint)' }}>Inicio</Link>
              <span>/</span>
              <Link to="/servicios" style={{ color: 'var(--text-faint)' }}>Servicios</Link>
              <span>/</span>
              <span style={{ color: 'var(--text-muted)' }}>{service.title}</span>
            </nav>

            {/* Encabezado */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(41,182,246,0.10)', border: '1px solid rgba(41,182,246,0.20)' }}>
                <SolarIcon name={service.icon} size={30} className="text-solar-400" />
              </div>
              <h1 className="font-heading font-bold text-3xl sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                {service.title}
              </h1>
            </div>

            <div className="grid lg:grid-cols-3 gap-10 mb-16">
              {/* Texto */}
              <div className="lg:col-span-2 space-y-4">
                {service.intro.map((paragraph, i) => (
                  <p key={i} className="font-body text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {paragraph}
                  </p>
                ))}

                <h2 className="font-heading font-bold text-xl pt-4" style={{ color: 'var(--text-primary)' }}>
                  Beneficios
                </h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {service.benefits.map(benefit => (
                    <li key={benefit} className="flex items-start gap-3 font-body text-sm" style={{ color: 'var(--text-muted)' }}>
                      <CheckCircle size={18} className="text-solar-400 shrink-0 mt-0.5" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tarjeta lateral */}
              <aside className="glass-card solar-border p-6 h-fit">
                {service.idealFor.length > 0 && (
                  <>
                    <h2 className="font-heading font-bold text-base mb-4" style={{ color: 'var(--text-primary)' }}>
                      Ideal para
                    </h2>
                    <ul className="space-y-2 mb-6">
                      {service.idealFor.map(item => (
                        <li key={item} className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <p className="font-body text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
                  ¿Necesita este servicio? Reciba asesoría y cotización sin costo.
                </p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center"
                  style={{ color: '#FFFFFF' }}
                >
                  Solicitar Cotización
                </a>
              </aside>
            </div>

            {/* Proyectos relacionados o fotos de la galería */}
            {relatedProjects.length > 0 ? (
              <section className="mb-16" aria-labelledby="proyectos-relacionados">
                <h2 id="proyectos-relacionados" className="font-heading font-bold text-2xl mb-6"
                  style={{ color: 'var(--text-primary)' }}>
                  Proyectos con este servicio
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedProjects.map((project, i) => (
                    <ProjectCard key={project.id} {...project} index={i} />
                  ))}
                </div>
              </section>
            ) : galleryPhotos.length > 0 ? (
              <section className="mb-16" aria-labelledby="fotos-servicio">
                <h2 id="fotos-servicio" className="font-heading font-bold text-2xl mb-6"
                  style={{ color: 'var(--text-primary)' }}>
                  Fotos de nuestros trabajos
                </h2>
                <GalleryGrid images={galleryPhotos} columns={3} />
              </section>
            ) : null}

            {/* Otros servicios */}
            <section aria-labelledby="otros-servicios">
              <h2 id="otros-servicios" className="font-heading font-bold text-2xl mb-6"
                style={{ color: 'var(--text-primary)' }}>
                Otros servicios
              </h2>
              <div className="flex flex-wrap gap-3">
                {otherServices.map(s => (
                  <Link
                    key={s.slug}
                    to={`/servicios/${s.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-body text-sm glass-card solar-border"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {s.title} <ArrowRight size={14} />
                  </Link>
                ))}
              </div>
            </section>

          </div>
        </div>
      </MainLayout>
    </>
  )
}