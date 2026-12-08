// ── Imágenes de proyectos (fotos reales en /public/proyects) ──
const proyect1  = '/proyects/image1.webp';                              // Clínica Cardio Infantil
const proyect2  = '/proyects/image2.webp';                              // Hotel Las Américas
const proyect3  = '/proyects/image3.webp';                              // San Agustino colegio Suba
const proyect4  = '/proyects/image4.webp';                              // Glamping Magiclove
const proyect5  = '/proyects/image5.webp';                              // Casa Vacacional Silvania
const proyect6  = '/proyects/image6.webp';                              // Finca El Fin del Afán
const proyect7  = '/proyects/image7.webp';                              // Méderi
const proyect8  = '/proyects/santa_teresa_yornet/yornet1.webp';         // Santa Teresa de Jornet
const proyect9  = '/proyects/clinica_americas_sur/america1.webp';       // Clínica Américas del Sur
const proyect10 = '/proyects/piscina_yerba_buena/yerba1.webp';          // Piscina Yerbabuena
const proyect11 = '/proyects/clinica_medellin/medellin1.webp';          // Clínica Américas Medellín
const proyect12 = '/proyects/hotel_chinauta/chinauta1.webp';            // Hotel Chinauta Real
const proyect13 = '/proyects/clinica-mederi/clinica-mederi.webp';       // Méderi (foto 2)

// Fotos adicionales de proyectos
const yornet2   = '/proyects/santa_teresa_yornet/yornet2.webp';
const yornet3   = '/proyects/santa_teresa_yornet/yornet3.webp';
const chinauta2 = '/proyects/hotel_chinauta/chinauta2.webp';
const agustino1 = '/proyects/san-agustino-colegio-suba/san-agustino-colegio-suba-01.webp';
const agustino2 = '/proyects/san-agustino-colegio-suba/san-agustino-colegio-suba-02.webp';

// ── Imágenes generales de la galería (/public/images) ──
const image1  = '/images/image1.webp';
const image2  = '/images/image2.webp';
const image3  = '/images/image3.webp';
const image4  = '/images/image4.webp';
const image5  = '/images/image5.webp';
const image6  = '/images/image6.webp';
const image7  = '/images/image7.webp';
const image8  = '/images/image8.webp';
const image9  = '/images/image9.webp';
const image10 = '/images/image10.webp';
const image11 = '/images/image11.webp';
const image12 = '/images/image12.webp';
const image13 = '/images/image13.webp';
const image14 = '/images/image14.webp';
const image15 = '/images/image15.webp';
const image16 = '/images/image16.webp';
const image17 = '/images/image17.webp';
const image18 = '/images/image18.webp';
const image19 = '/images/image19.webp';
const image20 = '/images/image20.webp';
const image21 = '/images/image21.webp';
const image22 = '/images/image22.webp';
const image23 = '/images/image23.webp';
const image24 = '/images/image24.webp';
const image25 = '/images/image25.webp';
const image26 = '/images/image26.webp';
const image27 = '/images/image27.webp';
const image28 = '/images/image28.webp';

// Construye la galería de un proyecto a partir de sus fotos reales
function realGallery(name, srcs) {
  return srcs.map((src, i) => ({
    id: i + 1,
    src,
    alt: `${name} - instalación de AYA Ingeniería, foto ${i + 1}`,
    caption: name,
  }))
}

export const projects = [
  {
    id: 1, slug: 'clinica-cardio-infantil',
    name: 'Clínica Cardio Infantil', location: 'Bogotá, Colombia', category: 'Sector Salud',
    services: ['sistemas-solares-colectores', 'termotanques-acero-inoxidable'],
    description: 'Sistema solar térmico con colectores tipo Heat Pipe y seis termotanques en acero inoxidable, con 16.000 L de almacenamiento de agua caliente.',
    fullDescription: 'Proyecto de instalación de un sistema solar térmico de alta capacidad para la Clínica Cardio Infantil en Bogotá. Se instalaron colectores tipo Heat Pipe de alta eficiencia junto con seis termotanques de almacenamiento en acero inoxidable: dos de 2.500 litros, tres de 3.000 litros y uno de 2.000 litros, para una capacidad total de 16.000 litros. El sistema garantiza el suministro continuo de agua caliente sanitaria para las instalaciones clínicas y cumple con los estándares de higiene hospitalaria.',
    tags: ['Heat Pipe', 'Sistema Solar', '16.000 L'],
    color: 'from-sky-500/20 to-sky-600/10', year: '2023', client: 'Clínica Cardio Infantil',
    thumbnail: proyect1,
    gallery: realGallery('Clínica Cardio Infantil', [proyect1]),
  },
  {
    id: 2, slug: 'hotel-las-americas-san-andres',
    name: 'Hotel Las Américas', location: 'San Andrés, Colombia', category: 'Sector Hotelero',
    services: ['termotanques-acero-inoxidable', 'aislamiento-termico'],
    description: 'Suministro e instalación de dos termotanques de almacenamiento de agua caliente de 5.000 L cada uno, con aislamiento térmico.',
    fullDescription: 'Para el Hotel Las Américas en la isla de San Andrés se realizó el suministro e instalación de dos termotanques de almacenamiento de agua caliente de 5.000 litros cada uno, fabricados en acero inoxidable 304. El proyecto incluyó aislamiento térmico de alto rendimiento para minimizar pérdidas de calor en el ambiente costero tropical.',
    tags: ['Termotanques', 'Aislamiento Térmico', '10.000 L total'], icon: '🏨',
    color: 'from-solar-500/20 to-solar-600/10', year: '2023', client: 'Hotel Las Américas',
    thumbnail: proyect2,
    gallery: realGallery('Hotel Las Américas', [proyect2]),
  },
  {
    id: 3, slug: 'santa-teresa-de-jornet',
    name: 'Santa Teresa de Jornet', location: 'Colombia', category: 'Comunidad Religiosa',
    services: ['sistemas-solares-colectores'],
    description: 'Sistema central de agua caliente de 3.000 L con colectores tipo mariposa para suministro permanente de agua caliente sanitaria.',
    fullDescription: 'La comunidad religiosa Santa Teresa de Jornet contó con la instalación de un sistema central de agua caliente de alta eficiencia. Se instalaron colectores solares tipo mariposa junto con un sistema de almacenamiento de 3.000 litros. El sistema proporciona agua caliente sanitaria permanente para todas las dependencias de la comunidad, reduciendo considerablemente el consumo de gas.',
    tags: ['Colectores Mariposa', 'Agua Caliente Central', '3.000 L'], icon: '🏛️',
    color: 'from-eco-500/20 to-eco-400/10', year: '2022', client: 'Comunidad Santa Teresa de Jornet',
    thumbnail: proyect8,
    gallery: realGallery('Santa Teresa de Jornet', [proyect8, yornet2, yornet3]),
  },
  {
    id: 4, slug: 'colegio-agustinos-recoletos',
    name: 'San Agustino colegio Suba', location: 'Bogotá, Colombia', category: 'Sector Educativo',
    services: ['sistemas-solares-colectores'],
    description: 'Sistema solar de 1.000 L con colectores tipo placa plana para suministro de agua caliente en instalaciones deportivas y sanitarias.',
    fullDescription: 'En San Agustino colegio Suba se instaló un sistema solar de placa plana de 1.000 litros. Los colectores fueron seleccionados por su óptimo rendimiento en el clima bogotano. El sistema abastece de agua caliente las duchas de las instalaciones deportivas y los servicios sanitarios del colegio.',
    tags: ['Placa Plana', 'Sistema Solar', '1.000 L'], icon: '🎓',
    color: 'from-solar-400/20 to-solar-300/10', year: '2022', client: 'San Agustino colegio Suba',
    thumbnail: proyect3,
    gallery: realGallery('San Agustino colegio Suba', [proyect3, agustino1, agustino2]),
  },
  {
    id: 5, slug: 'finca-fin-del-afan-vergara',
    name: 'Finca El Fin del Afán', location: 'Vergara, Cundinamarca', category: 'Sector Rural',
    services: ['sistemas-solares-colectores'],
    description: 'Sistema solar térmico de 800 L con colectores tipo placa plana para agua caliente sanitaria en entorno rural.',
    fullDescription: 'En la Finca El Fin del Afán, ubicada en Vergara, Cundinamarca, se instaló un sistema solar térmico compacto de 800 litros con colectores tipo placa plana. La instalación es completamente autónoma y no depende de la red de gas, ideal para zonas donde el suministro de combustible es limitado.',
    tags: ['Placa Plana', 'Solar Térmico', '800 L'], icon: '🌿',
    color: 'from-eco-500/20 to-sky-500/10', year: '2023', client: 'Finca El Fin del Afán',
    thumbnail: proyect6,
    gallery: realGallery('Finca El Fin del Afán', [proyect6]),
  },
  {
    id: 6, slug: 'clinica-americas-del-sur-envigado',
    name: 'Clínica Américas del Sur', location: 'Envigado, Antioquia', category: 'Sector Salud',
    services: ['termotanques-acero-inoxidable'],
    description: 'Fabricación de 2 termotanques en acero inoxidable de 20.000 L cada uno para suministro de agua caliente hospitalaria.',
    fullDescription: 'Fabricación de 2 termotanques en acero inoxidable 316L de 20.000 litros cada uno para la Clínica Américas del Sur. Diseñados bajo estrictos estándares hospitalarios con acabados sanitarios internos y sistemas de control de temperatura integrados. Uno de los proyectos de mayor escala realizados por AYA Ingeniería.',
    tags: ['Acero Inoxidable', 'Gran Escala', '40.000 L total'], icon: '🏥',
    color: 'from-sky-400/20 to-sky-600/10', year: '2023', client: 'Clínica Américas del Sur',
    thumbnail: proyect9,
    gallery: realGallery('Clínica Américas del Sur', [proyect9]),
  },
  {
    id: 7, slug: 'mederi-hospital-universitario',
    name: 'Méderi Hospital Universitario', location: 'Barrios Unidos, Bogotá', category: 'Sector Salud',
    services: ['termotanques-acero-inoxidable'],
    description: 'Fabricación de termotanque en acero inoxidable de 5.000 L para almacenamiento de agua caliente en importante hospital universitario.',
    fullDescription: 'Para el Méderi Hospital Universitario en Bogotá, AYA Ingeniería fabricó un termotanque de alta calidad en acero inoxidable 304 con capacidad de 5.000 litros. El proyecto incluyó la instalación, pruebas hidráulicas y puesta en marcha del sistema de agua caliente sanitaria.',
    tags: ['Termotanque', 'Acero Inoxidable', '5.000 L'], icon: '🏨',
    color: 'from-solar-500/20 to-orange-500/10', year: '2022', client: 'Méderi Hospital Universitario',
    thumbnail: proyect7,
    gallery: realGallery('Méderi Hospital Universitario', [proyect7, proyect13]),
  },
  {
    id: 8, slug: 'glamping-magiclove-san-francisco',
    name: 'Glamping Magiclove', location: 'San Francisco, Cundinamarca', category: 'Ecoturismo',
    services: ['sistemas-solares-colectores'],
    description: 'Instalación de colectores solares para sistema de agua caliente en glamping ecológico.',
    fullDescription: 'El Glamping Magiclove integra la energía solar en su propuesta ecoturística. AYA Ingeniería instaló un sistema de colectores solares que abastece todas las unidades de alojamiento. El diseño mantiene armonía con el entorno natural y complementa la filosofía ecológica del establecimiento.',
    tags: ['Colectores Solares', 'Ecoturismo', 'Sostenible'], icon: '🏕️',
    color: 'from-eco-500/20 to-eco-400/10', year: '2023', client: 'Glamping Magiclove',
    thumbnail: proyect4,
    gallery: realGallery('Glamping Magiclove', [proyect4]),
  },
  {
    id: 9, slug: 'casa-vacacional-silvania',
    name: 'Casa Vacacional', location: 'Silvania, Cundinamarca', category: 'Residencial',
    services: ['sistemas-solares-colectores'],
    description: 'Sistema de colectores solares para calentamiento de agua en casa vacacional.',
    fullDescription: 'Para una casa vacacional en Silvania, Cundinamarca, se diseñó e instaló un sistema residencial de colectores solares compacto y eficiente. El municipio de Silvania cuenta con excelente radiación solar durante la mayor parte del año, haciendo de este sistema una inversión altamente rentable con retorno en menos de 3 años.',
    tags: ['Colectores Solares', 'Residencial', 'Eficiencia'], icon: '🏡',
    color: 'from-solar-300/20 to-solar-500/10', year: '2023', client: 'Propietario privado',
    thumbnail: proyect5,
    gallery: realGallery('Casa Vacacional Silvania', [proyect5]),
  },
  {
    id: 10, slug: 'piscina-yerbabuena-cundinamarca',
    name: 'Piscina Yerbabuena', location: 'Yerbabuena, Cundinamarca', category: 'Recreativo',
    services: ['climatizacion-piscinas'],
    description: 'Instalación de calentadores solares para climatización de piscina con energía limpia y renovable.',
    fullDescription: 'Climatización de piscina en Yerbabuena con calentadores solares de alta superficie para mantener temperatura confortable durante todo el año. El sistema aprovecha la irradiación solar del altiplano cundinamarqués. Resultado: piscina climatizada con energía 100% renovable, sin costos de gas y con mínimo mantenimiento.',
    tags: ['Calentadores Solares', 'Piscina', 'Climatización'], icon: '🏊',
    color: 'from-sky-500/20 to-sky-400/10', year: '2022', client: 'Club Campestre Yerbabuena',
    thumbnail: proyect10,
    gallery: realGallery('Piscina Yerbabuena', [proyect10]),
  },
  {
    id: 11, slug: 'clinica-americas-medellin',
    name: 'Clínica americas Medellín', location: 'Medellin, Envigado', category: 'Sector Salud',
    services: [],  // TODO: completar cuando se tengan los datos reales del proyecto
    description: 'Sistema solar térmico con colectores tipo Heat Pipe y termotanque de almacenamiento de agua caliente de 3.000 L.',
    fullDescription: 'Proyecto de instalación de sistema solar térmico de alta capacidad para la Clínica americas Medellín en Envigado. Se instalaron colectores tipo Heat Pipe de alta eficiencia junto con un termotanque de almacenamiento de 3.000 litros en acero inoxidable. El sistema garantiza suministro continuo de agua caliente sanitaria para las instalaciones clínicas, cumpliendo con todos los estándares de higiene hospitalaria.',
    tags: ['Heat Pipe', 'Sistema Solar', '3.000 L'],
    color: 'from-sky-500/20 to-sky-600/10', year: '2023', client: 'Clínica americas Medellín',
    thumbnail: proyect11,
    gallery: realGallery('Clínica Américas Medellín', [proyect11]),
  },
  {
    id: 12, slug: 'Hotel-chinauta-real',
    name: 'Hotel Chinauta Real', location: 'Chinauta, Cundinamarca', category: 'Sector Hotelero',
    services: [],  // TODO: completar cuando se tengan los datos reales del proyecto
    description: 'Sistema solar térmico con colectores tipo Heat Pipe y termotanque de almacenamiento de agua caliente de 3.000 L.',
    fullDescription: 'Proyecto de instalación de sistema solar térmico de alta capacidad para la Clínica americas Medellín en Envigado. Se instalaron colectores tipo Heat Pipe de alta eficiencia junto con un termotanque de almacenamiento de 3.000 litros en acero inoxidable. El sistema garantiza suministro continuo de agua caliente sanitaria para las instalaciones clínicas, cumpliendo con todos los estándares de higiene hospitalaria.',
    tags: ['Heat Pipe', 'Sistema Solar', '3.000 L'],
    color: 'from-sky-500/20 to-sky-600/10', year: '2023', client: 'Hotel Chinauta Real',
    thumbnail: proyect12,
    gallery: realGallery('Hotel Chinauta Real', [proyect12, chinauta2]),
  },
]

export const projectStats = [
  { value: 50, suffix: '+', label: 'Proyectos Completados' },
  { value: 10, suffix: '+', label: 'Años de Experiencia' },
  { value: 15, suffix: '+', label: 'Departamentos en Colombia' },
  { value: 100, suffix: '%', label: 'Clientes Satisfechos' },
]

export const galleryImages = [
  // ── Fotos de proyectos ──
  { id: 1, src: proyect1, alt: 'Clínica Cardio Infantil - Sistema Heat Pipe', categories: ['Proyectos', 'Termotanques'], projectSlug: 'clinica-cardio-infantil' },
  { id: 2, src: proyect2, alt: 'Hotel Las Américas - Termotanques San Andrés', categories: ['Proyectos', 'Termotanques'], projectSlug: 'hotel-las-americas-san-andres' },
  { id: 3, src: proyect3, alt: 'San Agustino colegio Suba - Placa Plana', categories: ['Proyectos', 'Termotanques'], projectSlug: 'colegio-agustinos-recoletos' },
  { id: 4, src: proyect4, alt: 'Glamping Magiclove - Colectores Solares', categories: ['Proyectos', 'Termotanques'], projectSlug: 'glamping-magiclove-san-francisco' },
  { id: 5, src: proyect5, alt: 'Casa Vacacional Silvania - Colectores', categories: ['Proyectos', 'Termotanques'], projectSlug: 'casa-vacacional-silvania' },
  { id: 6, src: proyect6, alt: 'Finca El Fin del Afán - Solar Térmico', categories: ['Proyectos', 'Termotanques'], projectSlug: 'finca-fin-del-afan-vergara' },
  { id: 7, src: proyect7, alt: 'Méderi Hospital Universitario - Acero Inoxidable', categories: ['Proyectos', 'Termotanques'], projectSlug: 'mederi-hospital-universitario' },
  // ── Fotos generales ──
  { id: 8, src: image1, alt: 'Termotanque horizontal en acero inoxidable instalado sobre cubierta', categories: ['Termotanques'] },
  { id: 9, src: image2, alt: 'Termotanque horizontal en acero inoxidable en cuarto de máquinas', categories: ['Termotanques'] },
  { id: 10, src: image3, alt: 'Termotanque horizontal con aislamiento térmico en terraza al atardecer', categories: ['Termotanques'] },
  { id: 11, src: image4, alt: 'Tablero eléctrico de control para sistema de agua caliente', categories: ['Instalaciones'] },
  { id: 12, src: image5, alt: 'Colectores solares de placa plana con tanque de almacenamiento en terraza', categories: ['Colectores', 'Instalaciones'] },
  { id: 13, src: image6, alt: 'Campo de colectores solares de tubos al vacío en cubierta de edificio', categories: ['Colectores'] },
  { id: 14, src: image7, alt: 'Calentadores solares de tubos al vacío instalados en zona rural', categories: ['Colectores'] },
  { id: 15, src: image8, alt: 'Paneles solares fotovoltaicos instalados en cubierta', categories: ['Paneles'] },
  { id: 16, src: image9, alt: 'Termotanque vertical en acero inoxidable', categories: ['Termotanques'] },
  { id: 17, src: image10, alt: 'Caldera vertical en acero inoxidable en cuarto de máquinas', categories: ['Calderas'] },
  { id: 18, src: image11, alt: 'Termotanques en acero inoxidable listos para izaje en obra', categories: ['Termotanques', 'Instalaciones'] },
  { id: 19, src: image12, alt: 'Izaje con grúa de termotanque en acero inoxidable a edificio', categories: ['Termotanques', 'Instalaciones'] },
  { id: 20, src: image13, alt: 'Equipo técnico de AYA Ingeniería instalando sistema en terraza', categories: ['Instalaciones'] },
  { id: 21, src: image14, alt: 'Termotanque horizontal con aislamiento térmico sobre cubierta', categories: ['Termotanques'] },
  { id: 22, src: image15, alt: 'Montaje de estructura para colectores solares en cubierta', categories: ['Instalaciones'] },
  { id: 23, src: image16, alt: 'Colectores solares de tubos al vacío con termotanques en cubierta', categories: ['Colectores'] },
  { id: 24, src: image17, alt: 'Termotanque horizontal en acero inoxidable con aislamiento en cubierta', categories: ['Termotanques'] },
  { id: 25, src: image18, alt: 'Caldera a gas compacta para agua caliente', categories: ['Calderas'] },
  { id: 26, src: image19, alt: 'Gran campo de colectores solares de tubos al vacío en cubierta', categories: ['Colectores'] },
  { id: 27, src: image20, alt: 'Colectores solares de placa plana con termotanque en jardín', categories: ['Colectores'] },
  { id: 28, src: image21, alt: 'Colectores solares de tubos al vacío sobre techo de teja', categories: ['Colectores'] },
  { id: 29, src: image22, alt: 'Fila de colectores solares de placa plana en terraza', categories: ['Colectores'] },
  { id: 30, src: image23, alt: 'Calentadores de paso a gas con termotanque de respaldo', categories: ['Calderas', 'Termotanques'] },
  { id: 31, src: image24, alt: 'Batería de calentadores a gas conectados a termotanque', categories: ['Calderas', 'Termotanques'] },
  { id: 32, src: image25, alt: 'Colectores solares de placa plana con tanque en cubierta', categories: ['Colectores'] },
  { id: 33, src: image26, alt: 'Termotanque vertical con calentadores a gas en cuarto de máquinas', categories: ['Termotanques', 'Calderas'] },
  { id: 34, src: proyect13, alt: 'Méderi Hospital Universitario - Termotanque', categories: ['Termotanques', 'Instalaciones'], projectSlug: 'mederi-hospital-universitario' },
  { id: 35, src: agustino1, alt: 'San Agustino colegio Suba - Paneles solares', categories: ['Paneles', 'Instalaciones'], projectSlug: 'colegio-agustinos-recoletos' },
  { id: 36, src: agustino2, alt: 'San Agustino colegio Suba - Paneles solares', categories: ['Paneles', 'Instalaciones'], projectSlug: 'colegio-agustinos-recoletos' },
  { id: 37, src: image27, alt: 'Calentador solar compacto de tubos al vacío en terraza', categories: ['Colectores'] },
  { id: 38, src: image28, alt: 'Calentador solar compacto de tubos al vacío sobre cubierta', categories: ['Colectores'] },
]

export const galleryVideos = [
  {
    id: 'v1',
    type: 'local',
    src: '/videos/video1.mp4',
    thumbnail: image3,
    title: 'Instalación sistema solar térmico - AYA Ingeniería',
    description: 'Proceso de instalación de colectores solares tipo Heat Pipe en Bogotá.',
    duration: '0:50',
  },
  // {
  //   id: 'v2',
  //   type: 'youtube',
  //   videoId: 'oVW4qn9DTPM', // ← reemplaza con tu YouTube video ID real
  //   thumbnail: 'https://img.youtube.com/vi/oVW4qn9DTPM/hqdefault.jpg',
  //   title: 'Fabricación de termotanques en acero inoxidable',
  //   description: 'Así fabricamos nuestros termotanques de alta capacidad en nuestras instalaciones.',
  //   duration: '4:10',
  // },
  // {
  //   id: 'v3',
  //   type: 'youtube',
  //   videoId: 'h3mZ4KxFAWY', // ← reemplaza con tu YouTube video ID real
  //   thumbnail: 'https://img.youtube.com/vi/h3mZ4KxFAWY/hqdefault.jpg',
  //   title: 'Climatización de piscina con energía solar',
  //   description: 'Proyecto de climatización de piscina usando colectores solares en Cundinamarca.',
  //   duration: '2:55',
  // },
]