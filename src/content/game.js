import { degrees } from './shared'
import sealcoating from '../assets/sealcoating.webp'
import shadowbound from '../assets/shadowbound.webp'
import noctis from '../assets/noctis.webp'
import unmagic from '../assets/unmagic.webp'
import shotterOtters from '../assets/shotter-otters.webp'
import robInTheHood from '../assets/rob-in-the-hood.webp'
import carpinchoSmasher from '../assets/carpincho-smasher.webp'

export const hero = {
  role: 'Game Developer',
  title: {
    es: 'Hago juegos, del prototipo a la producción.',
    en: 'I make games, from prototype to production.',
  },
  intro: {
    es: 'Soy Santino, game developer de Buenos Aires. Trabajo con Unity, Unreal Engine y sistemas multijugador, y cofundé Ace 87 Studio, donde desarrollamos Sealcoating Simulator.',
    en: 'I’m Santino, a game developer from Buenos Aires. I work with Unity, Unreal Engine and multiplayer systems, and I cofounded Ace 87 Studio, where we’re making Sealcoating Simulator.',
  },
}

export const featured = {
  title: 'Sealcoating Simulator',
  engine: 'Unity',
  status: { es: 'En desarrollo', en: 'In development' },
  image: sealcoating,
  alt: {
    es: 'Partida de Sealcoating Simulator: una manguera echa sellador sobre una entrada de autos.',
    en: 'Sealcoating Simulator gameplay: a hose pouring sealant onto a driveway.',
  },
  text: {
    es: 'Un juego en primera persona sobre lo satisfactorio que es sellar asfalto. El sellador fluye, se acumula y se asienta como un líquido real, así que ninguna entrada queda igual. Lidero el desarrollo técnico y hago los shaders en HLSL y compute shaders.',
    en: 'A first-person game about how satisfying it is to seal asphalt. The sealant flows, pools and settles like a real liquid, so no two driveways look the same. I lead technical development and write the shaders in HLSL and compute shaders.',
  },
  links: [
    { href: 'https://store.steampowered.com/app/5027030/Sealcoating_Simulator/', label: { es: 'Ver en Steam', en: 'View on Steam' } },
    { href: 'https://ace87.itch.io/sealcoating-simulator', label: { es: 'Ver en itch.io', en: 'View on itch.io' } },
  ],
}

const onGooglePlay = { es: 'Ver en Google Play', en: 'View on Google Play' }
const onItch = { es: 'Ver en itch.io', en: 'View on itch.io' }

export const games = [
  {
    // TODO: href, image and text when it leaves closed testing
    title: { es: 'Vecinos Ruidosos', en: 'Loud Neighbors' },
    info: { es: 'Android, en prueba cerrada', en: 'Android, in closed testing' },
    text: { es: 'Próximamente.', en: 'Coming soon.' },
  },
  {
    title: { es: 'NOCTIS: Defensa Espacial', en: 'NOCTIS: Space Defense' },
    info: 'Android',
    image: noctis,
    alt: {
      es: 'Partida de NOCTIS: un núcleo de luz rodeado de enemigos geométricos de neón.',
      en: 'NOCTIS gameplay: a core of light surrounded by neon geometric enemies.',
    },
    text: {
      es: 'Defensa espacial incremental en pixel art. Guiás un campo de energía con un dedo, resistís oleadas y mejorás tu núcleo a lo largo de 3.087 galaxias.',
      en: 'An incremental pixel-art space defense game. Guide an energy field with one finger, hold back waves and upgrade your core across 3,087 galaxies.',
    },
    href: 'https://play.google.com/store/apps/details?id=com.ag87studios.noctis',
    link: onGooglePlay,
  },
]

export const projects = [
  {
    title: 'Unmagic',
    info: { es: 'Vertical slice jugable, proyecto final de la carrera en UADE', en: 'Playable vertical slice, final degree project at UADE' },
    image: unmagic,
    alt: { es: 'Póster de Unmagic con un combate en una mazmorra voxel.', en: 'Unmagic poster showing a fight in a voxel dungeon.' },
    text: {
      es: 'Roguelite táctico por turnos en 3D, donde el tiempo solo avanza cuando actuás. Fusionás orbes sin conocer su efecto y elegís cuánta maldición cargar. Programé las mecánicas de juego, dentro del equipo EOG Games.',
      en: 'A 3D turn-based tactical roguelite where time only moves when you act. Fuse orbs without knowing their effect and choose how much curse to carry. I programmed the game mechanics as part of the EOG Games team.',
    },
    href: 'https://agusvila87.itch.io/unmagic',
    link: onItch,
  },
  {
    title: 'ShadowBound',
    info: { es: 'Unity, vertical slice jugable', en: 'Unity, playable vertical slice' },
    image: shadowbound,
    alt: { es: 'Logo de ShadowBound sobre un salón de mazmorra iluminado con antorchas.', en: 'ShadowBound logo over a torch-lit dungeon hall.' },
    text: {
      es: 'Gestión de mazmorras y acción en un mundo de fantasía oscura. Construís la guarida, ponés trampas y peleás en tercera persona. Hecho con GTP Studios.',
      en: 'Dungeon management and action in a dark fantasy world. Build your lair, lay traps and fight in third person. Made with GTP Studios.',
    },
    href: 'https://gtpstudios.itch.io/shadowbound',
    link: onItch,
  },
  {
    title: 'Shotter Otters',
    info: 'Windows',
    image: shotterOtters,
    alt: { es: 'Portada de Shotter Otters, con una nutria junto a un erizo de mar.', en: 'Shotter Otters cover, with an otter next to a sea urchin.' },
    text: {
      es: 'Party game de disparos con nutrias robóticas y armas marinas. Se juega en multijugador local o contra bots, todos contra todos o en equipos.',
      en: 'A party shooter with robotic otters and marine weapons. Play local multiplayer or against bots, free-for-all or in teams.',
    },
    href: 'https://sanntt.itch.io/shotter-otters',
    link: onItch,
  },
  {
    title: 'Rob In The Hood',
    info: { es: 'Unity, demo para navegador', en: 'Unity, browser demo' },
    image: robInTheHood,
    alt: { es: 'Facundo, el protagonista, con una capucha verde en una calle del barrio.', en: 'Facundo, the main character, in a green hood on a neighborhood street.' },
    text: {
      es: 'Novela visual que lleva la historia de Robin Hood a Laferrere, con Facundo como protagonista. La hicimos en equipo para la materia Guion y Narrativa.',
      en: 'A visual novel that moves the story of Robin Hood to Laferrere, Buenos Aires, with Facundo as its hero. A team project for a scriptwriting and narrative course.',
    },
    href: 'https://sanntt.itch.io/rob-in-the-hood',
    link: onItch,
  },
  {
    title: 'Carpincho Smasher',
    info: { es: 'Unity, para navegador', en: 'Unity, browser game' },
    image: carpinchoSmasher,
    alt: { es: 'Menú principal de Carpincho Smasher, con un carpincho de frente.', en: 'Carpincho Smasher main menu, with a capybara facing the camera.' },
    text: {
      es: 'Beat ’em up arcade: una horda de carpinchos invade Nordelta y Martincito sale a frenarla con un martillo.',
      en: 'An arcade beat ’em up: a horde of capybaras invades a gated community and young Martincito fights back with a hammer.',
    },
    href: 'https://sanntt.itch.io/carpincho-smasher',
    link: onItch,
  },
]

export const experience = [
  {
    company: 'Ace 87 Studio',
    role: { es: 'Cofundador y Lead Developer', en: 'Cofounder & Lead Developer' },
    dates: { es: 'May 2026 a hoy', en: 'May 2026 to present' },
    place: { es: 'Estudio indie (remoto)', en: 'Indie studio (remote)' },
    points: [
      { es: 'Cofundé un estudio independiente que desarrolla Sealcoating Simulator.', en: 'Cofounded an independent studio developing Sealcoating Simulator.' },
      { es: 'Lidero el desarrollo técnico, del concepto a la producción.', en: 'Lead technical development, from concept through production.' },
      { es: 'Creo y optimizo shaders con HLSL y compute shaders.', en: 'Create and optimize shaders with HLSL and compute shaders.' },
    ],
  },
  {
    company: 'Smartfense',
    role: 'Game Developer',
    dates: { es: 'Feb 2025 a sep 2026', en: 'Feb 2025 to Sep 2026' },
    place: { es: 'Córdoba, Argentina (remoto)', en: 'Córdoba, Argentina (remote)' },
    points: [
      { es: 'Diseñé y desarrollé juegos educativos web.', en: 'Designed and developed web-based educational games.' },
      { es: 'Lideré el diseño del flujo de trabajo para el desarrollo de juegos.', en: 'Led workflow design for the game development process.' },
      { es: 'Escribí la documentación de diseño (GDD) para el equipo.', en: 'Wrote the game design documentation (GDD) for the team.' },
    ],
  },
  {
    company: 'Legendaryum',
    role: 'Game Developer',
    dates: { es: 'Dic 2022 a feb 2025', en: 'Dec 2022 to Feb 2025' },
    place: { es: 'Portugal (remoto)', en: 'Portugal (remote)' },
    points: [
      { es: 'Hice el prototipo de una plataforma de juegos web en Babylon.js y después su primera versión de producción en Unity WebGL.', en: 'Prototyped a web game platform in Babylon.js, then built its first production version in Unity WebGL.' },
      { es: 'Diseñé y construí un servicio multijugador escalable con Mirror.', en: 'Designed and built a scalable multiplayer service with Mirror.' },
      { es: 'Desarrollé un constructor de entornos en el navegador para que los usuarios creen sus propios espacios de juego.', en: 'Built an in-browser environment builder so users can create their own game spaces.' },
      { es: 'Diseñé y desarrollé múltiples juegos web.', en: 'Designed and developed multiple web games.' },
    ],
  },
  {
    company: 'KID Agency',
    role: 'Fullstack & WebGL Developer',
    dates: { es: 'Mar 2021 a may 2022', en: 'Mar 2021 to May 2022' },
    place: 'Buenos Aires, Argentina',
    points: [
      { es: 'Combiné componentes 3D en Three.js con interfaces web responsive.', en: 'Combined 3D components in Three.js with responsive web interfaces.' },
      { es: 'Hice reproductores de video interactivos con decisiones del usuario.', en: 'Built interactive video players with user-driven choices.' },
    ],
  },
]

export const skills = [
  { name: { es: 'Motores y plataformas', en: 'Engines & platforms' }, items: ['Unity', 'Unreal Engine', 'Unity WebGL'] },
  { name: { es: 'Multijugador', en: 'Multiplayer' }, items: ['Netcode', 'Photon PUN', 'Mirror', 'Fishnet'] },
  { name: { es: 'Arte técnico', en: 'Technical art' }, items: ['HLSL', 'Shader Graph', 'VFX Graph', 'Niagara'] },
  { name: { es: 'Lenguajes', en: 'Languages' }, items: ['C++', 'C#', 'Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'] },
  { name: { es: 'Web y herramientas', en: 'Web & tools' }, items: ['HTML', 'SASS', 'PHP', 'Babylon.js', 'Three.js', 'Git', 'Addressables', 'Jira'] },
  { name: { es: 'Prácticas', en: 'Practices' }, items: [{ es: 'POO', en: 'OOP' }, 'Agile', 'Scrum', 'TDD', { es: 'Control de versiones', en: 'Version control' }] },
]

export const education = degrees

export const certifications = [
  { title: 'Unreal Engine Desde Cero: Crea 3 Juegos Con Blueprints y C++', place: 'Udemy' },
  { title: 'Three.js Journey' },
]

export const contact = {
  title: { es: '¿Hacemos un juego?', en: 'Shall we make a game?' },
  otherProfile: { es: 'También hago desarrollo web fullstack', en: 'I also do fullstack web development' },
}
