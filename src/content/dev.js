import jotter from '../assets/jotter.webp'
import relay from '../assets/relay.webp'
import updraft from '../assets/updraft.webp'
import demos from '../../demos.json'
import { degrees } from './shared'

const demo = (slug) => {
  const online = demos.find((item) => item.slug === slug).api || location.hostname === 'localhost'
  return online
    ? { links: [{ href: `${import.meta.env.BASE_URL}dev/${slug}/`, label: { es: 'Probar la demo', en: 'Try the demo' } }] }
    : { note: { es: 'Demo online próximamente', en: 'Online demo coming soon' } }
}

export const hero = {
  role: 'Fullstack Developer',
  title: {
    es: 'Llevo plataformas web del prototipo a producción.',
    en: 'I take web platforms from prototype to production.',
  },
  intro: {
    es: 'Soy Santino, fullstack developer de Buenos Aires con unos 5 años de experiencia. Hago frontends en React y Vue.js, y microservicios en Node.js y .NET 8 sobre MongoDB y MySQL.',
    en: 'I’m Santino, a fullstack developer from Buenos Aires with about 5 years of experience. I build frontends in React and Vue.js, and microservices in Node.js and .NET 8 on MongoDB and MySQL.',
  },
}

export const work = [
  {
    figure: { es: '1.000+', en: '1,000+' },
    unit: { es: 'organizaciones usan la plataforma', en: 'organizations use the platform' },
    title: { es: 'Paneles y rankings para un SaaS de ciberseguridad', en: 'Dashboards and leaderboards for a cybersecurity SaaS' },
    place: 'Smartfense',
    text: {
      es: 'Paneles de administración en React para cargar contenido y manejar usuarios, permisos y configuración. Los rankings son microservicios en .NET 8, separados por juego, empresa y campaña.',
      en: 'React admin dashboards to upload content and manage users, permissions and configuration. Leaderboards run on .NET 8 microservices, split by game, company and campaign.',
    },
    stack: ['React', '.NET 8', 'NUnit', 'React Testing Library'],
  },
  {
    figure: { es: '1.000', en: '1,000' },
    unit: { es: 'jugadores simultáneos en la demo pública', en: 'concurrent players in the public demo' },
    title: { es: 'Servidores online de Sealcoating Simulator', en: 'Online servers for Sealcoating Simulator' },
    place: 'Ace 87 Studio',
    text: {
      es: 'Backend en C# y .NET, en contenedores Docker sobre Google Cloud, que escala con la cantidad de jugadores. Incluye guardado de datos y salas integradas con Steamworks y Steam Cloud.',
      en: 'A C# and .NET backend in Docker containers on Google Cloud that scales with player count. It covers data storage and rooms integrated with Steamworks and Steam Cloud.',
    },
    stack: ['C#', '.NET', 'Docker', 'Google Cloud', 'Steamworks'],
    link: {
      href: 'https://store.steampowered.com/app/5027030/Sealcoating_Simulator/',
      label: { es: 'Ver en Steam', en: 'View on Steam' },
    },
  },
  {
    figure: { es: '50.000+', en: '50,000+' },
    unit: { es: 'visitantes en el mes de lanzamiento', en: 'visitors in the launch month' },
    title: { es: 'Sitio de campaña con video interactivo', en: 'Campaign site with interactive video' },
    place: 'KID Agency',
    text: {
      es: 'El sitio de campaña más exitoso de la agencia, hecho en Three.js. El reproductor seguía productos en tiempo real y dejaba elegir cómo continuaba la historia.',
      en: 'The agency’s most successful campaign site, built in Three.js. Its player tracked products in real time and let viewers choose how the story continued.',
    },
    stack: ['Three.js', 'JavaScript', 'PHP', 'MySQL'],
  },
]

export const projects = [
  {
    title: 'Jotter',
    text: {
      es: 'App de notas y tareas con listas, vencimientos, etiquetas e imágenes. Guarda sola y combina los cambios si editás la misma nota en dos lugares.',
      en: 'Notes and tasks app with checklists, due dates, labels and images. It saves by itself and merges changes when the same note is edited in two places.',
    },
    stack: ['Vue', 'Tailwind CSS', '.NET 8', 'Entity Framework Core', 'PostgreSQL'],
    image: jotter,
    alt: {
      es: 'Pantalla principal de Jotter, con tres notas fijadas.',
      en: 'Jotter main screen, with three pinned notes.',
    },
    ...demo('todoapp'),
  },
  {
    title: 'Relay',
    text: {
      es: 'Tablero kanban para equipos chicos, con backlog, historias de usuario y roles. Los cambios de los demás aparecen en el momento.',
      en: 'A kanban board for small teams, with a backlog, user stories and roles. Everyone’s changes show up as they happen.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'MongoDB'],
    image: relay,
    alt: {
      es: 'Un tablero de Relay con cuatro columnas de tarjetas.',
      en: 'A Relay board with four columns of cards.',
    },
    ...demo('kanban'),
  },
  {
    title: 'Updraft',
    text: {
      es: 'Tienda online de barriletes con carrito, cupones, seguimiento de pedidos y panel de administración. Se puede probar como cliente o como admin, sin registrarse.',
      en: 'Online kite shop with cart, coupons, order tracking and an admin panel. You can try it as a customer or as an admin, no sign-up needed.',
    },
    stack: ['Vue', 'Bootstrap', 'Express', 'PostgreSQL'],
    image: updraft,
    alt: {
      es: 'Portada de Updraft, con cinco barriletes en vuelo.',
      en: 'Updraft home page, with five kites in the air.',
    },
    ...demo('ecommerce'),
  },
]

export const experience = [
  {
    company: 'Smartfense',
    role: 'Software Developer',
    dates: { es: 'Feb 2025 a sep 2026', en: 'Feb 2025 to Sep 2026' },
    place: { es: 'Córdoba, Argentina (remoto)', en: 'Córdoba, Argentina (remote)' },
    points: [
      {
        es: 'Desarrollé y mantuve los paneles en React con los que el equipo de contenido administraba la plataforma.',
        en: 'Built and maintained the React dashboards the content team used to run the platform.',
      },
      {
        es: 'Microservicios de API con tests automatizados en NUnit, y tests de frontend en React Testing Library.',
        en: 'API microservices with automated tests in NUnit, and frontend tests in React Testing Library.',
      },
      {
        es: '10 juegos educativos web, la mayoría en Unity WebGL, integrados en la vista de usuario en React.',
        en: '10 web-based educational games, most in Unity WebGL, embedded in the React end-user view.',
      },
      {
        es: 'Rediseñé el flujo de desarrollo de juegos: menos bugs, entregas más rápidas y clientes más satisfechos en las encuestas.',
        en: 'Redesigned the game development workflow: fewer bugs, faster releases and higher client satisfaction in surveys.',
      },
    ],
  },
  {
    company: 'Legendaryum',
    role: 'Software Developer',
    dates: { es: 'Dic 2022 a feb 2025', en: 'Dec 2022 to Feb 2025' },
    place: { es: 'Portugal (remoto)', en: 'Portugal (remote)' },
    points: [
      {
        es: 'Diseñé y construí un chat por WebSocket y un sistema de salas que soportaron 25.000 usuarios simultáneos en un evento privado.',
        en: 'Designed and built a WebSocket chat and a room system that handled 25,000 concurrent users during a private event.',
      },
      {
        es: 'Microservicios en TypeScript con Node.js, Express.js y MongoDB: usuarios, avatares, salas, puntajes y conexión de wallets.',
        en: 'TypeScript microservices with Node.js, Express.js and MongoDB: users, avatars, rooms, scores and wallet connection.',
      },
      {
        es: 'Propuse migrar la plataforma de Babylon.js a Unity WebGL, lo que aceleró el desarrollo y mejoró el rendimiento y la escalabilidad.',
        en: 'Proposed migrating the platform from Babylon.js to Unity WebGL, which sped up development and improved performance and scalability.',
      },
      {
        es: 'Paneles en Vue.js para usuarios, permisos y contenido, y otro para agregar o quitar entornos 3D en tiempo real.',
        en: 'Vue.js panels for users, permissions and content, plus one to add and remove 3D environments in real time.',
      },
      {
        es: 'Un constructor de entornos en el navegador que usaron más de 3.000 personas.',
        en: 'An in-browser environment builder used by 3,000+ people.',
      },
    ],
  },
  {
    company: 'KID Agency',
    role: 'Fullstack & WebGL Developer',
    dates: { es: 'Mar 2021 a may 2022', en: 'Mar 2021 to May 2022' },
    place: 'Buenos Aires, Argentina',
    points: [
      {
        es: '5 experiencias fullstack de campaña para marcas.',
        en: '5 fullstack campaign experiences for brand clients.',
      },
      {
        es: 'Mantuve un framework de ecommerce propio en PHP y MySQL, usado en más de 4 tiendas de clientes.',
        en: 'Maintained a custom ecommerce framework in PHP and MySQL, used in 4+ client stores.',
      },
    ],
  },
]

export const skills = [
  { name: { es: 'Lenguajes', en: 'Languages' }, items: ['TypeScript', 'JavaScript', 'C#', 'Python', 'Java', 'SQL', 'PHP'] },
  { name: 'Frontend', items: ['React', 'Vue.js', 'HTML', 'SASS', 'Three.js', 'Babylon.js'] },
  { name: 'Backend', items: ['Node.js', 'Express.js', '.NET 8', 'ASP.NET Core', 'REST APIs', { es: 'Microservicios', en: 'Microservices' }, 'WebSocket'] },
  { name: { es: 'Bases de datos', en: 'Databases' }, items: ['MongoDB', 'MySQL', 'PostgreSQL'] },
  { name: 'Cloud & DevOps', items: ['Docker', 'Google Cloud', 'Git'] },
  { name: { es: 'Testing y prácticas', en: 'Testing & practices' }, items: ['NUnit', 'React Testing Library', 'SOLID', { es: 'POO', en: 'OOP' }, 'Agile', 'Scrum', 'Jira'] },
  { name: { es: 'Desarrollo con IA', en: 'AI-assisted development' }, items: ['Claude Code', 'Skills', { es: 'Subagentes', en: 'Subagents' }, 'Hooks', { es: 'Servidores MCP', en: 'MCP servers' }] },
]

export const education = degrees

export const certifications = [
  { title: 'Three.js Journey' },
  { title: 'B2 First', place: 'Cambridge English' },
  { title: 'Programador Java', place: 'Edutin Academy' },
  { title: 'Introducción al Desarrollo Web: HTML y CSS (1/2)', place: 'Google' },
]

export const contact = {
  title: { es: '¿Tenés una plataforma para construir o hacer crecer?', en: 'Have a platform to build or scale?' },
  otherProfile: { es: 'También hago videojuegos', en: 'I also make games' },
}
