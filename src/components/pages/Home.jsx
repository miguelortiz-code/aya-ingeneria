import React from 'react'
import { Helmet } from 'react-helmet-async'
import { MainLayout } from '../templates/MainLayout'
import { Hero } from '../organisms/Hero'
import { About } from '../organisms/About'
import { MissionVision } from '../organisms/MissionVision'
import { Services } from '../organisms/Services'
import { Stats } from '../organisms/Stats'
import { Projects } from '../organisms/Projects'
import { Testimonials } from '../organisms/Testimonials'
import { Contact } from '../organisms/Contact'

/**
 * Page: Home
 * Main landing page for AYA Ingeniería S.A.S
 * Assembles all organisms within the MainLayout template
 */
export default function Home() {
  return (
    <>
      {/* Dynamic SEO via react-helmet-async */}
      <Helmet>
        <title>AYA Ingeniería S.A.S | Sistemas Solares Térmicos y Energía Renovable en Colombia</title>
        <meta
          name="description"
          content="AYA Ingeniería S.A.S: sistemas solares térmicos, calentadores solares, termotanques en acero inoxidable, calderas y sistemas fotovoltaicos conectados a la red y aislados. Proyectos en Bogotá, Antioquia, Cundinamarca y San Andrés."
        />
        <meta
          name="keywords"
          content="AYA Ingeniería, energía solar Colombia, calentadores solares, colectores solares, termotanques acero inoxidable, sistemas centrales agua caliente, calderas a gas, climatización piscina solar, aislamiento térmico, mantenimiento sistemas solares, paneles solares Bogotá, sistemas fotovoltaicos conectados a la red, sistemas fotovoltaicos aislados"
        />
        <link rel="canonical" href="https://ayaingenieriasas.com/" />

        {/* Open Graph */}
        <meta property="og:type"        content="website" />
        <meta property="og:url"         content="https://ayaingenieriasas.com/" />
        <meta property="og:title"       content="AYA Ingeniería S.A.S | Energía Solar Colombia" />
        <meta property="og:description" content="Fabricamos e instalamos sistemas solares térmicos, calentadores, calderas y sistemas fotovoltaicos. Más de 10 años de experiencia en Colombia. Solicite su cotización gratuita." />
        <meta property="og:image"       content="https://ayaingenieriasas.com/images/image3.webp" />

        {/* Twitter */}
        <meta name="twitter:card"        content="summary_large_image" />
        <meta name="twitter:title"       content="AYA Ingeniería S.A.S | Energía Solar Colombia" />
        <meta name="twitter:description" content="Soluciones de energía solar térmica para hogares, hospitales y hoteles en Colombia." />
        <meta name="twitter:image"       content="https://ayaingenieriasas.com/images/image3.webp" />
      </Helmet>

      <MainLayout>
        {/* 1. Hero — Primera impresión */}
        <Hero />

        {/* 2. About — Quiénes somos */}
        <About />

        {/* 3. Mission & Vision */}
        <MissionVision />

        {/* 4. Services — ¿Qué realizamos? */}
        <Services />

        {/* 5. Stats — Números que hablan */}
        <Stats />

        {/* 6. Projects — Portafolio */}
        <Projects />

        {/* 7. Testimonials — Clientes */}
        <Testimonials />

        {/* 8. Contact — Formulario */}
        <Contact />
      </MainLayout>
    </>
  )
}


