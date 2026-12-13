import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { AcademyId, AppLanguage, GraphicsQuality } from '../types/world';
import { NPCSystem } from '../systems/NPCSystem';
import { WORLD_RELICS } from '../systems/InteractionSystem';
import { ProceduralTextureSet, createSignTexture } from './ProceduralTextures';
import { PortalArch3D } from './PortalArch3D';
import { NPCMesh } from './NPCMesh';
import { WorldRuntimeState } from './RuntimeBridge';

interface ThemedWorldsSceneProps {
  worldId: AcademyId;
  language: AppLanguage;
  textures: ProceduralTextureSet;
  runtimeRef: React.MutableRefObject<WorldRuntimeState>;
  graphicsQuality: GraphicsQuality;
  isSoftwareGl: boolean;
  collectedRelics: string[];
}

interface WorldThemePalette {
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  fogColor: string;
  fogDensity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  sunColor: string;
  sunIntensity: number;
  sunPos: [number, number, number];
  accentHex: string;
  particleColor: string;
}

const WORLD_PALETTES: Record<AcademyId, WorldThemePalette> = {
  ku: {
    skyTop: '#163b8a',
    skyMid: '#3b82f6',
    skyHorizon: '#d8f0ff',
    fogColor: '#bfe3ff',
    fogDensity: 0.0055,
    hemiSky: '#e0f2fe',
    hemiGround: '#334155',
    hemiIntensity: 1.05,
    sunColor: '#fffbeb',
    sunIntensity: 1.55,
    sunPos: [26, 42, 20],
    accentHex: '#38bdf8',
    particleColor: '#bae6fd',
  },
  doinu: {
    skyTop: '#331559',
    skyMid: '#be587b',
    skyHorizon: '#fde68a',
    fogColor: '#f3b794',
    fogDensity: 0.0058,
    hemiSky: '#fef3c7',
    hemiGround: '#5c3829',
    hemiIntensity: 1.02,
    sunColor: '#ffd28a',
    sunIntensity: 1.5,
    sunPos: [-28, 30, -24],
    accentHex: '#f59e0b',
    particleColor: '#fde047',
  },
  bira: {
    skyTop: '#041f22',
    skyMid: '#0d4f49',
    skyHorizon: '#5eead4',
    fogColor: '#0e3d3a',
    fogDensity: .015,
    hemiSky: '#a7f3d0',
    hemiGround: '#1a2e22',
    hemiIntensity: 0.92,
    sunColor: '#d9f99d',
    sunIntensity: 1.2,
    sunPos: [20, 34, -22],
    accentHex: '#34d399',
    particleColor: '#fde047',
  },
  zientzia: {
    skyTop: '#020617',
    skyMid: '#0c1c3d',
    skyHorizon: '#164e63',
    fogColor: '#071529',
    fogDensity: 0.0042,
    hemiSky: '#67e8f9',
    hemiGround: '#0f172a',
    hemiIntensity: 0.85,
    sunColor: '#cffafe',
    sunIntensity: 1.35,
    sunPos: [-24, 36, 26],
    accentHex: '#22d3ee',
    particleColor: '#67e8f9',
  },
  natura: {
    skyTop: '#0369a1',
    skyMid: '#38bdf8',
    skyHorizon: '#d8f6df',
    fogColor: '#bfead2',
    fogDensity: .013,
    hemiSky: '#ecfdf5',
    hemiGround: '#1e4d36',
    hemiIntensity: 1.08,
    sunColor: '#fffbeb',
    sunIntensity: 1.58,
    sunPos: [24, 38, 18],
    accentHex: '#10b981',
    particleColor: '#fde047',
  },
  historia: {
    skyTop: '#1e3a5f',
    skyMid: '#d97706',
    skyHorizon: '#fef3c7',
    fogColor: '#f5dcb4',
    fogDensity: .009,
    hemiSky: '#fef3c7',
    hemiGround: '#6b4226',
    hemiIntensity: 1.06,
    sunColor: '#fde68a',
    sunIntensity: 1.6,
    sunPos: [26, 34, 22],
    accentHex: '#d97706',
    particleColor: '#fef08a',
  },
};

type StationSignTuple = [string, string, string];

function getLocalizedStationSigns(
  worldId: AcademyId,
  lang: AppLanguage
): {
  north: StationSignTuple;
  east: StationSignTuple;
  west: StationSignTuple;
  astro: StationSignTuple;
  grid: StationSignTuple;
  returnPortal: StationSignTuple;
} {
  const ret: Record<AppLanguage, StationSignTuple> = {
    es: ['KIMU PLAZA', 'Regresar al Valle', '#34d399'],
    eu: ['KIMU PLAZA', 'Haranera Itzuli', '#34d399'],
    en: ['KIMU PLAZA', 'Return to Valley', '#34d399'],
  };
  const astro: Record<AppLanguage, StationSignTuple> = {
    es: ['PLANETARIO SOLAR', 'Astronomía y Fases Lunares', '#818cf8'],
    eu: ['EGUZKI PLANETARIOA', 'Astronomia eta Ilargia', '#818cf8'],
    en: ['SOLAR PLANETARIUM', 'Astronomy & Moon Phases', '#818cf8'],
  };
  const grid: Record<AppLanguage, StationSignTuple> = {
    es: ['RED INTELIGENTE', 'Juego de Energía 24h', '#34d399'],
    eu: ['SARE ADIMENTSUA', '24h Energia Jokoa', '#34d399'],
    en: ['SMART GRID', '24h Clean Energy Game', '#34d399'],
  };

  const table: Record<
    AcademyId,
    Record<AppLanguage, { north: StationSignTuple; east: StationSignTuple; west: StationSignTuple }>
  > = {
    ku: {
      es: {
        north: ['PUENTE MATEMÁTICO', 'Reto Principal de Ku', '#38bdf8'],
        east: ['MATES REALES', 'Máquina Explicativa 3D', '#facc15'],
        west: ['TORRE RELÁMPAGO', 'Minijuego de Cálculo', '#f472b6'],
      },
      eu: {
        north: ['ZUBI MATEMATIKOA', 'Ku Erronka Nagusia', '#38bdf8'],
        east: ['MATEMATIKA BIZIA', '3D Azalpen Makina', '#facc15'],
        west: ['TXIMISTA DORREA', 'Kalkulu Minijokoa', '#f472b6'],
      },
      en: {
        north: ['MATH BRIDGE', 'Ku Main Challenge', '#38bdf8'],
        east: ['REAL-WORLD MATH', '3D Interactive Machine', '#facc15'],
        west: ['LIGHTNING TOWER', 'Speed Math Mini-Game', '#f472b6'],
      },
    },
    doinu: {
      es: {
        north: ['PIANO GIGANTE', 'Reto Musical Principal', '#f59e0b'],
        east: ['PARTITURAS VIVAS', 'Máquina de Instrumentos', '#38bdf8'],
        west: ['OÍDO SINFÓNICO', 'Minijuego Auditivo', '#f472b6'],
      },
      eu: {
        north: ['PIANO ERRALDOIA', 'Musika Erronka Nagusia', '#f59e0b'],
        east: ['PARTITURA BIZIAK', 'Instrumentuen Makina', '#38bdf8'],
        west: ['BELARRI SINFONIKOA', 'Entzumen Minijokoa', '#f472b6'],
      },
      en: {
        north: ['GIANT PIANO', 'Main Music Challenge', '#f59e0b'],
        east: ['LIVING SCORES', 'Instrument Machine', '#38bdf8'],
        west: ['SYMPHONIC EAR', 'Listening Mini-Game', '#f472b6'],
      },
    },
    bira: {
      es: {
        north: ['MONOLITO EUSKERA', 'Taller de Frases', '#34d399'],
        east: ['MITOLOGÍA VASCA', 'Teatro de Mari y Basajaun', '#facc15'],
        west: ['MEMORIA MÁGICA', 'Minijuego de Parejas', '#f472b6'],
      },
      eu: {
        north: ['EUSKARA MONOLITOA', 'Esaldien Tailerra', '#34d399'],
        east: ['EUSKAL MITOLOGIA', 'Mari eta Basajaun', '#facc15'],
        west: ['OROIMEN MAGIKOA', 'Bikoteen Minijokoa', '#f472b6'],
      },
      en: {
        north: ['BASQUE MONOLITH', 'Sentence Workshop', '#34d399'],
        east: ['BASQUE MYTHOLOGY', 'Mari & Basajaun Theater', '#facc15'],
        west: ['MAGIC MEMORY', 'Pairs Mini-Game', '#f472b6'],
      },
    },
    zientzia: {
      es: {
        north: ['ENERGÍA LIMPIA', 'Simulador Principal', '#22d3ee'],
        east: ['MÁQUINA CIENCIA', 'Energía y Estaciones', '#facc15'],
        west: ['EXPLORADOR COSMOS', 'Reto Científico Rápido', '#f472b6'],
      },
      eu: {
        north: ['ENERGIA GARBIA', 'Simulatzaile Nagusia', '#22d3ee'],
        east: ['ZIENTZIA MAKINA', 'Energia eta Urtaroak', '#facc15'],
        west: ['KOSMOS ESPLORATZAILEA', 'Zientzia Erronka Azkarra', '#f472b6'],
      },
      en: {
        north: ['CLEAN ENERGY', 'Main Simulator', '#22d3ee'],
        east: ['SCIENCE MACHINE', 'Energy & Seasons', '#facc15'],
        west: ['COSMOS EXPLORER', 'Quick Science Arcade', '#f472b6'],
      },
    },
    natura: {
      es: {
        north: ['BIOSFERA VIVA', 'Guardián de la Biosfera', '#10b981'],
        east: ['MÁQUINA NATURA', 'Fotosíntesis y Agua', '#38bdf8'],
        west: ['FLORA Y FAUNA', 'Minijuego del Bosque', '#f472b6'],
      },
      eu: {
        north: ['BIOSFERA BIZIA', 'Biosferaren Zaindaria', '#10b981'],
        east: ['NATURA MAKINA', 'Fotosintesia eta Ura', '#38bdf8'],
        west: ['FLORA ETA FAUNA', 'Basoko Minijokoa', '#f472b6'],
      },
      en: {
        north: ['LIVING BIOSPHERE', 'Biosphere Guardian', '#10b981'],
        east: ['NATURE MACHINE', 'Photosynthesis & Water', '#38bdf8'],
        west: ['FLORA & FAUNA', 'Wildlife Mini-Game', '#f472b6'],
      },
    },
    historia: {
      es: {
        north: ['TELAR DEL TIEMPO', 'Ordena las Grandes Eras', '#f59e0b'],
        east: ['MÁQUINA HISTORIA', 'Viaje por las 5 Edades', '#38bdf8'],
        west: ['RELIQUIAS E INVENTOS', 'Detective Histórico', '#fb7185'],
      },
      eu: {
        north: ['DENBORAREN EHUNGAILUA', 'Ordenatu Aro Handiak', '#f59e0b'],
        east: ['HISTORIA MAKINA', '5 Aroetako Bidaia', '#38bdf8'],
        west: ['ERLIKIAK ETA ASMAKIZUNAK', 'Detektibe Historikoa', '#fb7185'],
      },
      en: {
        north: ['TIMELINE LOOM', 'Order the Great Eras', '#f59e0b'],
        east: ['HISTORY MACHINE', 'Journey Through 5 Ages', '#38bdf8'],
        west: ['RELIC DETECTIVE', 'History Mini-Game', '#fb7185'],
      },
    },
  };

  return {
    ...table[worldId][lang],
    astro: astro[lang],
    grid: grid[lang],
    returnPortal: ret[lang],
  };
}

/**
 * ThemedWorldsScene: Renders 5 completely distinct open-air 3D educational worlds
 * reached through the dimensional portals in Kimu Plaza:
 *  - ku: Archipiélago Geométrico (Floating sky islands & giant Platonic solids)
 *  - doinu: Islas Sinfónicas (Sunset amphitheater over clouds, giant piano runway & golden harps)
 *  - bira: Bosque de las Leyendas (Enchanted Basque emerald oak forest, cromlech & fireflies)
 *  - zientzia: Observatorio Cósmico (Deep-space starfield, Northern Aurora & 3D Solar System orrery)
 *  - natura: Valle de la Biosfera (Sunlit botanical sanctuary, alpine pond, waterfall & greenhouse)
 */
export const ThemedWorldsScene: React.FC<ThemedWorldsSceneProps> = ({
  worldId,
  language,
  textures,
  runtimeRef,
  graphicsQuality,
  isSoftwareGl,
  collectedRelics,
}) => {
  const { scene } = useThree();
  const palette = WORLD_PALETTES[worldId];

  const particlesRef = useRef<THREE.Points>(null);
  const heroLandmarkRef = useRef<THREE.Group>(null);
  const planetOrbit1Ref = useRef<THREE.Group>(null);
  const planetOrbit2Ref = useRef<THREE.Group>(null);
  const planetOrbit3Ref = useRef<THREE.Group>(null);
  const turbineLRef = useRef<THREE.Group>(null);
  const turbineRRef = useRef<THREE.Group>(null);
  const stationSpinNorthRef = useRef<THREE.Group>(null);
  const stationSpinEastRef = useRef<THREE.Group>(null);
  const stationSpinWestRef = useRef<THREE.Group>(null);
  const stationSpinAstroRef = useRef<THREE.Group>(null);
  const stationSpinGridRef = useRef<THREE.Group>(null);
  const floatingIslandsRef = useRef<THREE.Group>(null);
  const worldRelicSpinRef = useRef<THREE.Group>(null);

  // Sync scene background & atmospheric fog cleanly per world
  useEffect(() => {
    scene.background = new THREE.Color(palette.fogColor);
    scene.fog = new THREE.FogExp2(palette.fogColor, palette.fogDensity);
  }, [scene, palette.fogColor, palette.fogDensity]);

  // Custom gradient sky dome shader for vivid atmosphere in each world
  const skyDomeMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color(palette.skyTop) },
        uMid: { value: new THREE.Color(palette.skyMid) },
        uHorizon: { value: new THREE.Color(palette.skyHorizon) },
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        varying vec3 vWorldDir;
        void main() {
          float h = clamp(vWorldDir.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.34, h));
          col = mix(col, uTop, smoothstep(0.28, 0.88, h));
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }
      `,
    });
  }, [palette.skyHorizon, palette.skyMid, palette.skyTop]);

  // Undulating Northern Aurora Borealis ribbon shader for Zientzia Cosmic Observatory
  const auroraMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 pos = position;
          pos.y += sin(uv.x * 9.0 + uTime * 0.9) * 2.2;
          pos.z += cos(uv.x * 6.0 - uTime * 0.7) * 1.8;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float vertFade = sin(vUv.y * 3.14159);
          float horizFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
          float bands = sin(vUv.x * 22.0 + uTime * 1.4) * 0.5 + 0.5;
          vec3 emerald = vec3(0.14, 0.92, 0.72);
          vec3 violet = vec3(0.45, 0.35, 0.95);
          vec3 col = mix(emerald, violet, vUv.y * 0.75 + bands * 0.25);
          float alpha = vertFade * horizFade * (0.28 + 0.34 * bands);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
  }, []);

  // Crisp localized sign textures for the stations + return portal
  const signs = useMemo(() => {
    const cfg = getLocalizedStationSigns(worldId, language);
    return {
      north: createSignTexture(cfg.north[0], cfg.north[1], cfg.north[2], 4),
      east: createSignTexture(cfg.east[0], cfg.east[1], cfg.east[2], 4),
      west: createSignTexture(cfg.west[0], cfg.west[1], cfg.west[2], 4),
      astro: createSignTexture(cfg.astro[0], cfg.astro[1], cfg.astro[2], 4),
      grid: createSignTexture(cfg.grid[0], cfg.grid[1], cfg.grid[2], 4),
      returnPortal: createSignTexture(
        cfg.returnPortal[0],
        cfg.returnPortal[1],
        cfg.returnPortal[2],
        4
      ),
    };
  }, [worldId, language]);

  // Ambient floating world motes (sparkles, music notes, fireflies, or cosmic dust)
  const particleGeo = useMemo(() => {
    const count = graphicsQuality === 'low' ? 60 : 120;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (i % 7) * 0.4;
      const r = 4 + ((i * 19) % 24);
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = 0.8 + ((i * 13) % 12) * 0.85;
      positions[i * 3 + 2] = Math.sin(a) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [graphicsQuality]);

  // Deep-space starfield dome for Zientzia
  const cosmicStarsGeo = useMemo(() => {
    const count = graphicsQuality === 'low' ? 220 : 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = ((i * 73.13) % 360) * (Math.PI / 180);
      const phi = Math.acos(0.05 + ((i * 17.7) % 95) / 100);
      const rad = 115 + (i % 15);
      positions[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = Math.abs(rad * Math.cos(phi)) + 4;
      positions[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [graphicsQuality]);

  // Shared PBR materials
  const mats = useMemo(
    () => ({
      marble: new THREE.MeshStandardMaterial({
        map: textures.plazaStone,
        bumpMap: textures.plazaStoneBump,
        bumpScale: 0.035,
        color: '#eef6ff',
        roughness: 0.45,
        metalness: 0.08,
      }),
      cobalt: new THREE.MeshStandardMaterial({
        color: '#1e40af',
        roughness: 0.34,
        metalness: 0.55,
      }),
      cyanGlow: new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#0ea5e9',
        emissiveIntensity: 1.15,
        roughness: 0.2,
      }),
      gold: new THREE.MeshStandardMaterial({
        color: '#f5c542',
        emissive: '#b45309',
        emissiveIntensity: 0.32,
        roughness: 0.24,
        metalness: 0.82,
      }),
      pinkGlow: new THREE.MeshStandardMaterial({
        color: '#f472b6',
        emissive: '#db2777',
        emissiveIntensity: 1.05,
        roughness: 0.22,
      }),
      warmOak: new THREE.MeshStandardMaterial({
        map: textures.timber,
        bumpMap: textures.timberBump,
        bumpScale: 0.045,
        color: '#c98a52',
        roughness: 0.6,
      }),
      darkOak: new THREE.MeshStandardMaterial({
        map: textures.timber,
        bumpMap: textures.timberBump,
        bumpScale: 0.05,
        color: '#5b3720',
        roughness: 0.74,
      }),
      sandstone: new THREE.MeshStandardMaterial({
        map: textures.limestone,
        bumpMap: textures.limestoneBump,
        bumpScale: 0.05,
        color: '#f3dec0',
        roughness: 0.72,
      }),
      cloud: new THREE.MeshStandardMaterial({
        color: '#fff1db',
        emissive: '#f59e0b',
        emissiveIntensity: 0.16,
        roughness: 0.95,
      }),
      pianoWhite: new THREE.MeshStandardMaterial({
        color: '#f8fafc',
        roughness: 0.22,
        metalness: 0.05,
      }),
      pianoBlack: new THREE.MeshStandardMaterial({
        color: '#161b26',
        roughness: 0.18,
        metalness: 0.25,
      }),
      mossGrass: new THREE.MeshStandardMaterial({
        map: textures.grass,
        color: '#2d7a4f',
        roughness: 0.9,
      }),
      ancientStone: new THREE.MeshStandardMaterial({
        map: textures.limestone,
        bumpMap: textures.limestoneBump,
        bumpScale: 0.08,
        color: '#8e968f',
        roughness: 0.88,
      }),
      oakLeaf: new THREE.MeshStandardMaterial({
        color: '#1f6e49',
        roughness: 0.82,
      }),
      oakLeafLight: new THREE.MeshStandardMaterial({
        color: '#389960',
        roughness: 0.78,
      }),
      emeraldGlow: new THREE.MeshStandardMaterial({
        color: '#34d399',
        emissive: '#10b981',
        emissiveIntensity: 1.25,
        roughness: 0.2,
      }),
      lanternGlow: new THREE.MeshStandardMaterial({
        color: '#fef08a',
        emissive: '#f59e0b',
        emissiveIntensity: 1.65,
        roughness: 0.18,
      }),
      titanium: new THREE.MeshStandardMaterial({
        color: '#243447',
        roughness: 0.32,
        metalness: 0.78,
      }),
      deckLight: new THREE.MeshStandardMaterial({
        color: '#cbd5e1',
        roughness: 0.42,
        metalness: 0.55,
      }),
      solarGlass: new THREE.MeshStandardMaterial({
        color: '#0c4a6e',
        emissive: '#0284c7',
        emissiveIntensity: 0.35,
        roughness: 0.16,
        metalness: 0.7,
      }),
      sunCore: new THREE.MeshStandardMaterial({
        color: '#fde047',
        emissive: '#f97316',
        emissiveIntensity: 1.9,
        roughness: 0.2,
      }),
      violetGlow: new THREE.MeshStandardMaterial({
        color: '#a78bfa',
        emissive: '#7c3aed',
        emissiveIntensity: 1.1,
        roughness: 0.22,
      }),
      sunMeadow: new THREE.MeshStandardMaterial({
        map: textures.grass,
        color: '#4ea854',
        roughness: 0.88,
      }),
      waterTurquoise: new THREE.MeshStandardMaterial({
        color: '#22d3ee',
        emissive: '#0891b2',
        emissiveIntensity: 0.45,
        roughness: 0.14,
        metalness: 0.18,
      }),
      glassGreenhouse: new THREE.MeshStandardMaterial({
        color: '#bbf7d0',
        emissive: '#10b981',
        emissiveIntensity: 0.28,
        roughness: 0.12,
        metalness: 0.2,
        transparent: true,
        opacity: 0.56,
      }),
      blossomPink: new THREE.MeshStandardMaterial({
        color: '#f472b6',
        emissive: '#be185d',
        emissiveIntensity: 0.3,
        roughness: 0.55,
      }),
      blossomGold: new THREE.MeshStandardMaterial({
        color: '#fde047',
        emissive: '#ca8a04',
        emissiveIntensity: 0.35,
        roughness: 0.5,
      }),
      basqueRock: new THREE.MeshStandardMaterial({
        map: textures.limestone,
        bumpMap: textures.limestoneBump,
        bumpScale: 0.08,
        color: '#7f8c82',
        roughness: 0.86,
      }),
      travertine: new THREE.MeshStandardMaterial({
        map: textures.limestone,
        bumpMap: textures.limestoneBump,
        bumpScale: 0.055,
        color: '#eadbc0',
        roughness: 0.68,
      }),
      terracottaTile: new THREE.MeshStandardMaterial({
        color: '#b85335',
        roughness: 0.72,
      }),
    }),
    [textures]
  );

  useEffect(() => {
    return () => {
      skyDomeMat.dispose();
      auroraMat.dispose();
      signs.north.dispose();
      signs.east.dispose();
      signs.west.dispose();
      signs.astro.dispose();
      signs.grid.dispose();
      signs.returnPortal.dispose();
      particleGeo.dispose();
      cosmicStarsGeo.dispose();
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [skyDomeMat, auroraMat, signs, particleGeo, cosmicStarsGeo, mats]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    auroraMat.uniforms.uTime.value = t;

    if (particlesRef.current) {
      particlesRef.current.rotation.y += dt * 0.06;
      particlesRef.current.position.y = Math.sin(t * 0.9) * 0.35;
    }

    if (heroLandmarkRef.current) {
      heroLandmarkRef.current.rotation.y += dt * (worldId === 'ku' ? 0.32 : 0.18);
      heroLandmarkRef.current.position.y =
        (worldId === 'zientzia' ? 12.5 : 11.2) + Math.sin(t * 0.8) * 0.45;
    }

    if (floatingIslandsRef.current) {
      floatingIslandsRef.current.children.forEach((child, idx) => {
        child.position.y = Math.sin(t * 0.75 + idx * 1.1) * 0.65;
      });
    }

    if (planetOrbit1Ref.current) planetOrbit1Ref.current.rotation.y = t * 0.48;
    if (planetOrbit2Ref.current) planetOrbit2Ref.current.rotation.y = -t * 0.3;
    if (planetOrbit3Ref.current) planetOrbit3Ref.current.rotation.y = t * 0.19;

    if (turbineLRef.current) turbineLRef.current.rotation.z -= dt * 1.65;
    if (turbineRRef.current) turbineRRef.current.rotation.z -= dt * 1.45;

    if (stationSpinNorthRef.current) {
      stationSpinNorthRef.current.rotation.y += dt * 0.9;
      stationSpinNorthRef.current.position.y = 2.85 + Math.sin(t * 2.2) * 0.14;
    }
    if (stationSpinEastRef.current) {
      stationSpinEastRef.current.rotation.y -= dt * 1.05;
      stationSpinEastRef.current.position.y = 2.75 + Math.sin(t * 2.5 + 1.2) * 0.14;
    }
    if (stationSpinWestRef.current) {
      stationSpinWestRef.current.rotation.y += dt * 1.15;
      stationSpinWestRef.current.position.y = 2.75 + Math.sin(t * 2.4 + 2.4) * 0.14;
    }
    if (stationSpinAstroRef.current) {
      stationSpinAstroRef.current.rotation.y += dt * 0.85;
      stationSpinAstroRef.current.position.y = 3.05 + Math.sin(t * 2.1 + 0.8) * 0.14;
    }
    if (stationSpinGridRef.current) {
      stationSpinGridRef.current.rotation.y -= dt * 1.25;
      stationSpinGridRef.current.position.y = 3.15 + Math.sin(t * 2.6 + 1.8) * 0.14;
    }
    if (worldRelicSpinRef.current) {
      worldRelicSpinRef.current.rotation.y += dt * 1.85;
      worldRelicSpinRef.current.position.y = 1.48 + Math.sin(t * 2.8) * 0.18;
    }
  });

  const npcs = useMemo(() => NPCSystem.getNPCsForScene(worldId), [worldId]);
  const worldRelic = useMemo(
    () => WORLD_RELICS.find((r) => r.worldId === worldId) ?? null,
    [worldId]
  );
  const isRelicCollected = worldRelic ? collectedRelics.includes(worldRelic.id) : true;
  const shadowsEnabled = !isSoftwareGl && graphicsQuality !== 'low';
  const shadowSize = graphicsQuality === 'high' ? 2048 : 1024;

  // Deterministic oak tree positions around Bira forest clearing
  const biraOaks = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + 0.18;
        // Leave opening at South portal
        const dist = 20.6 + (i % 3) * 1.6;
        return {
          x: Math.sin(a) * dist,
          z: Math.cos(a) * dist,
          scale: 0.92 + (i % 4) * 0.18,
          hasLantern: i % 2 === 0,
        };
      }).filter((tree) => !(tree.z > 13 && Math.abs(tree.x) < 7)),
    []
  );

  // Deterministic surrounding islets/clouds/satellites
  const outerRingNodes = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.35;
        const r = 34 + (i % 3) * 5;
        return {
          x: Math.sin(a) * r,
          z: Math.cos(a) * r,
          yOffset: (i % 2 === 0 ? 1 : -1) * (1.8 + (i % 3) * 1.2),
          scale: 0.85 + (i % 3) * 0.28,
        };
      }),
    []
  );

  return (
    <group name={`themed-world-${worldId}`}>
      {/* BESPOKE WORLD SKY DOME */}
      <mesh material={skyDomeMat}>
        <sphereGeometry args={[175, 24, 16]} />
      </mesh>

      {/* BESPOKE WORLD LIGHTING */}
      <hemisphereLight args={[palette.hemiSky, palette.hemiGround, palette.hemiIntensity]} />
      <directionalLight
        position={palette.sunPos}
        intensity={palette.sunIntensity}
        color={palette.sunColor}
        castShadow={shadowsEnabled}
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      {/* AMBIENT FLOATING WORLD PARTICLES */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial
          color={palette.particleColor}
          size={worldId === 'bira' ? .106 : .079}
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* RETURN DIMENSIONAL PORTAL (South edge — consistent across all 4 worlds) */}
      <PortalArch3D
        theme="return"
        position={[0, 0, 15.8]}
        rotationY={Math.PI}
        scale={0.94}
        signTexture={signs.returnPortal}
      />

      {/* =====================================================================
          WORLD 1: KU — ARCHIPIÉLAGO GEOMÉTRICO (MATEMÁTICAS)
         ===================================================================== */}
      {worldId === 'ku' && (
        <group>
          {/* Main hexagonal floating marble & cobalt sky island */}
          <mesh position={[0, -1.2, 0]} material={mats.marble} receiveShadow>
            <cylinderGeometry args={[22.8, 17.5, 2.4, 12]} />
          </mesh>
          <mesh position={[0, -3.4, 0]} material={mats.cobalt}>
            <coneGeometry args={[17.2, 5.2, 12]} />
          </mesh>
          {/* Glowing geometric compass rings & inlaid walkways */}
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.cyanGlow}>
            <ringGeometry args={[21.4, 22.1, 12]} />
          </mesh>
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.gold}>
            <ringGeometry args={[5.8, 6.25, 6]} />
          </mesh>
          {/* Cardinal blueprint walkways connecting the 3 math stations + portal */}
          <mesh position={[0, 0.025, 1.5]} rotation={[-Math.PI / 2, 0, 0]} material={mats.cobalt}>
            <planeGeometry args={[2.6, 26]} />
          </mesh>
          <mesh position={[0, 0.025, -2.5]} rotation={[-Math.PI / 2, 0, 0]} material={mats.cobalt}>
            <planeGeometry args={[23, 2.4]} />
          </mesh>

          {/* Monumental floating Platonic solid sculpture behind North rim */}
          <group ref={heroLandmarkRef} position={[0, 11.2, -26]}>
            <mesh material={mats.cyanGlow}>
              <icosahedronGeometry args={[3.4, 0]} />
            </mesh>
            <mesh rotation={[Math.PI / 3, 0.3, 0]} material={mats.gold}>
              <torusGeometry args={[5.4, 0.24, 10, 36]} />
            </mesh>
            <mesh rotation={[-Math.PI / 3, -0.4, 0]} material={mats.cobalt}>
              <torusGeometry args={[6.8, 0.18, 10, 36]} />
            </mesh>
          </group>

          {/* Floating satellite geometric islands around the archipelago */}
          <group ref={floatingIslandsRef}>
            {outerRingNodes.map((n, i) => (
              <group key={i} position={[n.x, n.yOffset, n.z]} scale={n.scale}>
                <mesh material={mats.marble}>
                  <cylinderGeometry args={[4.4, 2.8, 1.4, 6]} />
                </mesh>
                <mesh position={[0, -2.1, 0]} material={mats.cobalt}>
                  <coneGeometry args={[2.7, 3.0, 6]} />
                </mesh>
                <mesh position={[0, 2.2, 0]} material={i % 2 === 0 ? mats.gold : mats.cyanGlow}>
                  {i % 2 === 0 ? (
                    <octahedronGeometry args={[1.35, 0]} />
                  ) : (
                    <tetrahedronGeometry args={[1.5, 0]} />
                  )}
                </mesh>
              </group>
            ))}
          </group>

          {/* NORTH STATION: Puente Matemático (Main Challenge) */}
          <group position={[0, 0, -12.2]}>
            <mesh position={[0, 0.55, 0]} material={mats.cobalt} castShadow receiveShadow>
              <cylinderGeometry args={[2.2, 2.6, 1.1, 6]} />
            </mesh>
            {/* Mini glowing blueprint suspension bridge model */}
            <mesh position={[0, 1.45, 0]} material={mats.cyanGlow} castShadow>
              <boxGeometry args={[3.4, 0.22, 1.1]} />
            </mesh>
            {[-1.2, 1.2].map((bx, i) => (
              <mesh key={i} position={[bx, 2.15, 0]} material={mats.gold} castShadow>
                <boxGeometry args={[0.24, 1.5, 0.24]} />
              </mesh>
            ))}
            <group ref={stationSpinNorthRef} position={[0, 2.85, 0]}>
              <mesh material={mats.cyanGlow}>
                <octahedronGeometry args={[0.52, 0]} />
              </mesh>
            </group>
            <mesh position={[0, 4.15, 0.2]}>
              <planeGeometry args={[4.4, 1.28]} />
              <meshStandardMaterial map={signs.north} roughness={0.35} />
            </mesh>
          </group>

          {/* EAST STATION: Máquina de Mates Reales (Explainer) */}
          <group position={[12.2, 0, -2.5]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh position={[0, 0.6, 0]} material={mats.cobalt} castShadow receiveShadow>
              <boxGeometry args={[3.4, 1.2, 2.2]} />
            </mesh>
            <mesh position={[-0.85, 1.65, 0]} material={mats.gold} castShadow>
              <torusGeometry args={[0.55, 0.14, 8, 18]} />
            </mesh>
            <mesh position={[0.85, 1.65, 0]} material={mats.cyanGlow} castShadow>
              <dodecahedronGeometry args={[0.56, 0]} />
            </mesh>
            <group ref={stationSpinEastRef} position={[0, 2.75, 0]}>
              <mesh material={mats.gold}>
                <torusGeometry args={[0.72, 0.08, 8, 24]} />
              </mesh>
            </group>
            <mesh position={[0, 4.05, 0.2]}>
              <planeGeometry args={[4.4, 1.28]} />
              <meshStandardMaterial map={signs.east} roughness={0.35} />
            </mesh>
          </group>

          {/* WEST STATION: Torre de Cálculo Relámpago (New Mini-Game) */}
          <group position={[-12.2, 0, -2.5]} rotation={[0, Math.PI / 2, 0]}>
            <mesh position={[0, 0.45, 0]} material={mats.cobalt} castShadow receiveShadow>
              <boxGeometry args={[2.9, 0.9, 2.4]} />
            </mesh>
            {[0, 1, 2, 3].map((tier) => (
              <mesh
                key={tier}
                position={[0, 1.15 + tier * 0.48, 0]}
                material={tier % 2 === 0 ? mats.pinkGlow : mats.gold}
                castShadow
              >
                <boxGeometry args={[1.85 - tier * 0.26, 0.38, 1.45 - tier * 0.18]} />
              </mesh>
            ))}
            <group ref={stationSpinWestRef} position={[0, 3.25, 0]}>
              <mesh material={mats.pinkGlow}>
                <icosahedronGeometry args={[0.42, 0]} />
              </mesh>
            </group>
            <mesh position={[0, 4.35, 0.2]}>
              <planeGeometry args={[4.4, 1.28]} />
              <meshStandardMaterial map={signs.west} roughness={0.35} />
            </mesh>
          </group>
        </group>
      )}

      {/* =====================================================================
          WORLD 2: DOINU — ISLAS SINFÓNICAS (MÚSICA)
         ===================================================================== */}
      {worldId === 'doinu' && (
        <group>
          {/* Floating warm honey-oak & sandstone musical amphitheater */}
          <mesh position={[0, -1.1, 0]} material={mats.warmOak} receiveShadow>
            <cylinderGeometry args={[22.8, 19.2, 2.2, 32]} />
          </mesh>
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.gold}>
            <ringGeometry args={[21.5, 22.3, 40]} />
          </mesh>
          <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.sandstone}>
            <circleGeometry args={[16.5, 32]} />
          </mesh>

          {/* GIANT WALKABLE 3D PIANO KEYBOARD RUNWAY from Portal to Concert Stage */}
          <group position={[0, 0.05, 1.5]}>
            {Array.from({ length: 11 }, (_, i) => {
              const kz = -8.5 + i * 1.65;
              const hasSharp = i % 7 !== 2 && i % 7 !== 6 && i < 10;
              return (
                <group key={i} position={[0, 0, kz]}>
                  <mesh material={mats.pianoWhite} receiveShadow>
                    <boxGeometry args={[4.8, 0.1, 1.48]} />
                  </mesh>
                  {hasSharp && (
                    <mesh position={[-1.05, 0.09, 0.82]} material={mats.pianoBlack}>
                      <boxGeometry args={[2.55, 0.14, 0.62]} />
                    </mesh>
                  )}
                </group>
              );
            })}
          </group>

          {/* Sculptural Golden Harp Wing Arches around the amphitheater rim */}
          {[-17, 17].map((hx, side) => (
            <group key={side} position={[hx, 0, -10]} rotation={[0, side === 0 ? 0.55 : -0.55, 0]}>
              <mesh position={[0, 4.8, 0]} material={mats.darkOak} castShadow>
                <boxGeometry args={[0.9, 9.6, 1.1]} />
              </mesh>
              <mesh position={[2.2 * (side === 0 ? 1 : -1), 9.2, 0]} rotation={[0, 0, side === 0 ? -0.35 : 0.35]} material={mats.gold} castShadow>
                <boxGeometry args={[5.4, 0.7, 0.9]} />
              </mesh>
              {[1, 2, 3, 4, 5].map((s) => (
                <mesh
                  key={s}
                  position={[(side === 0 ? 1 : -1) * (0.75 * s), 4.4 - s * 0.22, 0]}
                  material={mats.gold}
                >
                  <cylinderGeometry args={[0.04, 0.04, 8.6 - s * 0.45, 6]} />
                </mesh>
              ))}
            </group>
          ))}

          {/* Monumental Golden Harmonic Sculpture behind the stage */}
          <group ref={heroLandmarkRef} position={[0, 11.2, -25]}>
            <mesh material={mats.gold}>
              <torusGeometry args={[4.4, 0.32, 12, 36]} />
            </mesh>
            <mesh rotation={[0, Math.PI / 2, 0]} material={mats.lanternGlow}>
              <torusGeometry args={[3.1, 0.2, 10, 32]} />
            </mesh>
            <mesh material={mats.lanternGlow}>
              <sphereGeometry args={[1.35, 16, 16]} />
            </mesh>
          </group>

          {/* Drifting golden-peach sunset cloud clusters around & below the island */}
          <group ref={floatingIslandsRef}>
            {outerRingNodes.map((n, i) => (
              <group key={i} position={[n.x, n.yOffset - 2.4, n.z]} scale={n.scale * 1.45}>
                <mesh material={mats.cloud}>
                  <sphereGeometry args={[3.6, 12, 10]} />
                </mesh>
                <mesh position={[2.6, -0.5, 0.6]} material={mats.cloud}>
                  <sphereGeometry args={[2.5, 10, 10]} />
                </mesh>
                <mesh position={[-2.5, -0.4, -0.6]} material={mats.cloud}>
                  <sphereGeometry args={[2.7, 10, 10]} />
                </mesh>
              </group>
            ))}
          </group>

          {/* NORTH STATION: Piano Gigante y Estudio Musical (Main Challenge) */}
          <group position={[0, 0, -12.2]}>
            <mesh position={[0, 0.35, 0]} material={mats.darkOak} castShadow receiveShadow>
              <cylinderGeometry args={[3.4, 3.8, 0.7, 24]} />
            </mesh>
            {/* Sculpted Concert Grand Piano */}
            <mesh position={[0, 1.35, -0.25]} material={mats.pianoBlack} castShadow>
              <boxGeometry args={[3.2, 0.55, 2.0]} />
            </mesh>
            <mesh position={[0, 2.05, -0.55]} rotation={[0.42, 0, 0]} material={mats.pianoBlack} castShadow>
              <boxGeometry args={[3.1, 0.1, 1.9]} />
            </mesh>
            <mesh position={[0, 1.25, 0.85]} material={mats.pianoWhite}>
              <boxGeometry args={[2.8, 0.18, 0.5]} />
            </mesh>
            <group ref={stationSpinNorthRef} position={[0, 3.05, 0]}>
              <mesh material={mats.gold}>
                <torusGeometry args={[0.68, 0.08, 8, 24]} />
              </mesh>
            </group>
            <mesh position={[0, 4.35, 0.25]}>
              <planeGeometry args={[4.4, 1.28]} />
              <meshStandardMaterial map={signs.north} roughness={0.35} />
            </mesh>
          </group>

          {/* EAST STATION: Máquina de Partituras e Instrumentos (Explainer) */}
          <group position={[12.2, 0, -2.5]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh position={[0, 0.55, 0]} material={mats.darkOak} castShadow receiveShadow>
              <boxGeometry args={[3.4, 1.1, 2.0]} />
            </mesh>
            {/* Glowing musical staff bars */}
            {[0, 1, 2, 3].map((row) => (
              <mesh key={row} position={[0, 1.45 + row * 0.28, 0]} material={mats.gold}>
                <boxGeometry args={[2.9, 0.05, 0.06]} />
              </mesh>
            ))}
            <group ref={stationSpinEastRef} position={[0, 2.75, 0]}>
              <mesh material={mats.cyanGlow}>
                <octahedronGeometry args={[0.48, 0]} />
              </mesh>
            </group>
            <mesh position={[0, 4.05, 0.2]}>
              <planeGeometry args={[4.4, 1.28]} />
              <meshStandardMaterial map={signs.east} roughness={0.35} />
            </mesh>
          </group>

          {/* WEST STATION: Oído Sinfónico — Basque Txalaparta & Sound Crystals (New Mini-Game) */}
          <group position={[-12.2, 0, -2.5]} rotation={[0, Math.PI / 2, 0]}>
            <mesh position={[0, 0.5, 0]} material={mats.darkOak} castShadow receiveShadow>
              <boxGeometry args={[3.4, 1.0, 2.0]} />
            </mesh>
            {[-1.0, -0.35, 0.35, 1.0].map((px, i) => (
              <mesh key={i} position={[px, 1.18, 0]} material={mats.warmOak} castShadow>
                <boxGeometry args={[0.42, 0.22, 1.75]} />
              </mesh>
            ))}
            <group ref={stationSpinWestRef} position={[0, 2.75, 0]}>
              <mesh material={mats.pinkGlow}>
                <dodecahedronGeometry args={[0.48, 0]} />
              </mesh>
            </group>
            <mesh position={[0, 4.05, 0.2]}>
              <planeGeometry args={[4.4, 1.28]} />
              <meshStandardMaterial map={signs.west} roughness={0.35} />
            </mesh>
          </group>
        </group>
      )}

      {/* =====================================================================
          WORLD 3: BIRA — BOSQUE DE LAS LEYENDAS (EUSKERA Y MITOLOGÍA)
         ===================================================================== */}
      {worldId === 'bira' && (
        <group>
          {/* Lush mossy emerald Basque sanctuary clearing */}
          <mesh position={[0, -0.9, 0]} material={mats.mossGrass} receiveShadow>
            <cylinderGeometry args={[24.5, 26.0, 1.8, 32]} />
          </mesh>
          {/* Ancient stone cromlech circle (Harrespilak) inlaid on clearing */}
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.ancientStone}>
            <ringGeometry args={[7.2, 8.1, 28]} />
          </mesh>
          <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.emeraldGlow}>
            <ringGeometry args={[2.1, 2.35, 24]} />
          </mesh>

          {/* Standing Cromlech Megaliths circling the outer clearing */}
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const mx = Math.sin(a) * 18.2;
            const mz = Math.cos(a) * 18.2;
            if (mz > 12.5 && Math.abs(mx) < 5.5) return null;
            return (
              <group key={i} position={[mx, 0, mz]} rotation={[0, -a, 0]}>
                <mesh position={[0, 1.55 + (i % 3) * 0.35, 0]} material={mats.ancientStone} castShadow>
                  <cylinderGeometry args={[0.42, 0.64, 3.1 + (i % 3) * 0.7, 6]} />
                </mesh>
                <mesh position={[0, 1.65, 0.45]} material={mats.emeraldGlow}>
                  <boxGeometry args={[0.12, 1.1, 0.08]} />
                </mesh>
              </group>
            );
          })}

          {/* Ancient Basque Oak Trees with glowing amber fairy lanterns */}
          {biraOaks.map((tree, idx) => (
            <group key={idx} position={[tree.x, 0, tree.z]} scale={tree.scale}>
              <mesh position={[0, 2.8, 0]} material={mats.darkOak} castShadow>
                <cylinderGeometry args={[0.42, 0.72, 5.6, 8]} />
              </mesh>
              <mesh position={[0, 6.2, 0]} material={mats.oakLeaf} castShadow>
                <dodecahedronGeometry args={[2.8, 1]} />
              </mesh>
              <mesh position={[1.4, 5.3, 0.9]} material={mats.oakLeafLight} castShadow>
                <dodecahedronGeometry args={[1.9, 1]} />
              </mesh>
              <mesh position={[-1.3, 5.5, -0.8]} material={mats.oakLeaf} castShadow>
                <dodecahedronGeometry args={[2.0, 1]} />
              </mesh>
              {tree.hasLantern && (
                <mesh position={[0, 3.6, 1.15]} material={mats.lanternGlow}>
                  <octahedronGeometry args={[0.24, 0]} />
                </mesh>
              )}
            </group>
          ))}

          {/* Distant Misty Anboto/Gorbeia Basque Mountain Silhouettes */}
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            const r = 64 + (i % 2) * 12;
            return (
              <mesh
                key={i}
                position={[Math.sin(a) * r, 10 + (i % 3) * 4, Math.cos(a) * r]}
                rotation={[0, a, 0]}
              >
                <coneGeometry args={[24 + (i % 3) * 6, 32 + (i % 3) * 9, 5]} />
                <meshStandardMaterial color="#0d3b34" roughness={0.95} />
              </mesh>
            );
          })}

          {/* Mystical floating Mari of Anboto Golden Sun Emblem high above North clearing */}
          <group ref={heroLandmarkRef} position={[0, 11.2, -23]}>
            <mesh material={mats.lanternGlow}>
              <octahedronGeometry args={[2.0, 0]} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.emeraldGlow}>
              <torusGeometry args={[3.6, 0.16, 8, 28]} />
            </mesh>
          </group>

          {/* NORTH STATION: Monolito de Euskera (Main Challenge) */}
          <group position={[0, 0, -12.2]}>
            <mesh position={[0, 1.35, 0]} material={mats.ancientStone} castShadow receiveShadow>
              <boxGeometry args={[3.2, 2.7, 1.2]} />
            </mesh>
            <mesh position={[0, 1.55, 0.64]} material={mats.emeraldGlow}>
              <planeGeometry args={[2.3, 1.3]} />
            </mesh>
            <group ref={stationSpinNorthRef} position={[0, 3.25, 0]}>
              <mesh material={mats.emeraldGlow}>
                <dodecahedronGeometry args={[0.48, 0]} />
              </mesh>
            </group>
            <mesh position={[0, 4.45, 0.2]}>
              <planeGeometry args={[4.4, 1.28]} />
              <meshStandardMaterial map={signs.north} roughness={0.35} />
            </mesh>
          </group>

          {/* EAST STATION: Teatro de Mitología Vasca (Explainer) */}
          <group position={[12.2, 0, -2.5]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh position={[0, 0.55, 0]} material={mats.darkOak} castShadow receiveShadow>
              <boxGeometry args={[3.6, 1.1, 2.2]} />
            </mesh>
            <mesh position={[-1.4, 1.85, 0]} material={mats.darkOak} castShadow>
              <cylinderGeometry args={[0.18, 0.22, 2.2, 8]} />
            </mesh>
            <mesh position={[1.4, 1.85, 0]} material={mats.darkOak} castShadow>
              <cylinderGeometry args={[0.18, 0.22, 2.2, 8]} />
            </mesh>
            <mesh position={[0, 2.95, 0]} material={mats.lanternGlow}>
              <torusGeometry args={[1.45, 0.14, 8, 24, Math.PI]} />
            </mesh>
            <group ref={stationSpinEastRef} position={[0, 2.45, 0]}>
              <mesh material={mats.lanternGlow}>
                <octahedronGeometry args={[0.5, 0]} />
              </mesh>
            </group>
            <mesh position={[0, 4.15, 0.2]}>
              <planeGeometry args={[4.4, 1.28]} />
              <meshStandardMaterial map={signs.east} roughness={0.35} />
            </mesh>
          </group>

          {/* WEST STATION: Memoria Mágica en Euskera (New Mini-Game) */}
          <group position={[-12.2, 0, -2.5]} rotation={[0, Math.PI / 2, 0]}>
            <mesh position={[0, 0.62, 0]} material={mats.ancientStone} castShadow receiveShadow>
              <cylinderGeometry args={[1.4, 1.8, 1.24, 8]} />
            </mesh>
            {[-1.1, 0, 1.1].map((rx, i) => (
              <mesh key={i} position={[rx, 1.85, 0]} material={i === 1 ? mats.pinkGlow : mats.emeraldGlow} castShadow>
                <boxGeometry args={[0.62, 0.95, 0.16]} />
              </mesh>
            ))}
            <group ref={stationSpinWestRef} position={[0, 2.95, 0]}>
              <mesh material={mats.pinkGlow}>
                <octahedronGeometry args={[0.46, 0]} />
              </mesh>
            </group>
            <mesh position={[0, 4.15, 0.2]}>
              <planeGeometry args={[4.4, 1.28]} />
              <meshStandardMaterial map={signs.west} roughness={0.35} />
            </mesh>
          </group>
        </group>
      )}

      {/* =====================================================================
          WORLD 4: ZIENTZIA — OBSERVATORIO CÓSMICO (CIENCIA Y ENERGÍA)
         ===================================================================== */}
      {worldId === 'zientzia' && (
        <group>
          {/* Deep-space twinkling starfield dome */}
          <points geometry={cosmicStarsGeo}>
            <pointsMaterial
              color="#e0f2fe"
              size={0.85}
              transparent
              opacity={0.92}
              sizeAttenuation
              depthWrite={false}
            />
          </points>

          {/* Two giant undulating Northern Aurora Borealis ribbons arching overhead */}
          <mesh position={[0, 36, -42]} rotation={[0.18, 0.15, 0]} material={auroraMat}>
            <planeGeometry args={[120, 18, 36, 4]} />
          </mesh>
          <mesh position={[12, 42, -55]} rotation={[0.25, -0.25, 0.08]} material={auroraMat}>
            <planeGeometry args={[110, 16, 32, 4]} />
          </mesh>

          {/* Sleek orbital titanium & solar-glass circular research deck */}
          <mesh position={[0, -1.1, 0]} material={mats.titanium} receiveShadow>
            <cylinderGeometry args={[22.8, 18.8, 2.2, 32]} />
          </mesh>
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.cyanGlow}>
            <ringGeometry args={[21.6, 22.3, 40]} />
          </mesh>
          <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.solarGlass}>
            <ringGeometry args={[7.0, 14.5, 32]} />
          </mesh>
          <mesh position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.violetGlow}>
            <ringGeometry args={[6.6, 7.0, 32]} />
          </mesh>

          {/* GIANT ANIMATED 3D SOLAR SYSTEM ORRERY floating beyond the North deck */}
          <group ref={heroLandmarkRef} position={[0, 12.5, -30]}>
            {/* Glowing Sun */}
            <mesh material={mats.sunCore}>
              <sphereGeometry args={[3.1, 20, 20]} />
            </mesh>
            {/* Orbit guide rings */}
            {[7.5, 12.2, 17.5].map((r, idx) => (
              <mesh key={idx} rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[r - 0.08, r + 0.08, 48]} />
                <meshBasicMaterial color="#38bdf8" transparent opacity={0.35} side={THREE.DoubleSide} />
              </mesh>
            ))}
            {/* Orbiting Planet 1: Blue Earth */}
            <group ref={planetOrbit1Ref}>
              <mesh position={[7.5, 0, 0]}>
                <sphereGeometry args={[1.15, 16, 16]} />
                <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.45} roughness={0.35} />
              </mesh>
            </group>
            {/* Orbiting Planet 2: Red Mars */}
            <group ref={planetOrbit2Ref}>
              <mesh position={[12.2, 0.4, 0]}>
                <sphereGeometry args={[0.92, 14, 14]} />
                <meshStandardMaterial color="#f97316" emissive="#9a3412" emissiveIntensity={0.35} roughness={0.55} />
              </mesh>
            </group>
            {/* Orbiting Planet 3: Ringed Saturn */}
            <group ref={planetOrbit3Ref}>
              <group position={[17.5, -0.5, 0]} rotation={[0.38, 0, 0.25]}>
                <mesh>
                  <sphereGeometry args={[1.65, 16, 16]} />
                  <meshStandardMaterial color="#fde68a" emissive="#ca8a04" emissiveIntensity={0.28} roughness={0.4} />
                </mesh>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[2.25, 3.55, 32]} />
                  <meshStandardMaterial color="#fcd34d" transparent opacity={0.78} side={THREE.DoubleSide} />
                </mesh>
              </group>
            </group>
          </group>

          {/* Two Colossal Clean-Energy Wind Turbines flanking the Observatory */}
          {[
            { x: -18.5, z: -13.5, ref: turbineLRef },
            { x: 18.5, z: -13.5, ref: turbineRRef },
          ].map((tPos, idx) => (
            <group key={idx} position={[tPos.x, 0, tPos.z]} rotation={[0, idx === 0 ? 0.45 : -0.45, 0]}>
              <mesh position={[0, 6.2, 0]} material={mats.deckLight} castShadow>
                <cylinderGeometry args={[0.32, 0.65, 12.4, 12]} />
              </mesh>
              <group ref={tPos.ref} position={[0, 12.2, 0.55]}>
                <mesh material={mats.cyanGlow}>
                  <sphereGeometry args={[0.45, 10, 10]} />
                </mesh>
                {[0, 1, 2].map((b) => (
                  <group key={b} rotation={[0, 0, (b / 3) * Math.PI * 2]}>
                    <mesh position={[0, 2.6, 0]} material={mats.deckLight}>
                      <boxGeometry args={[0.32, 5.2, 0.1]} />
                    </mesh>
                  </group>
                ))}
              </group>
            </group>
          ))}

          {/* Floating crystal research satellites around the outer cosmos */}
          <group ref={floatingIslandsRef}>
            {outerRingNodes.map((n, i) => (
              <group key={i} position={[n.x, n.yOffset + 2.5, n.z]} scale={n.scale}>
                <mesh material={mats.titanium}>
                  <octahedronGeometry args={[1.4, 0]} />
                </mesh>
                <mesh rotation={[Math.PI / 2, 0, 0]} material={i % 2 === 0 ? mats.cyanGlow : mats.violetGlow}>
                  <torusGeometry args={[2.4, 0.08, 8, 24]} />
                </mesh>
              </group>
            ))}
          </group>

          {/* NORTH STATION: Laboratorio de Energía Limpia (Main Challenge) */}
          <group position={[0, 0, -12.2]}>
            <mesh position={[0, 0.75, 0]} material={mats.titanium} castShadow receiveShadow>
              <cylinderGeometry args={[2.3, 2.7, 1.5, 16]} />
            </mesh>
            <mesh position={[0, 1.85, 0]} material={mats.cyanGlow}>
              <cylinderGeometry args={[0.72, 0.72, 1.4, 16]} />
            </mesh>
            <group ref={stationSpinNorthRef} position={[0, 2.95, 0]}>
              <mesh material={mats.cyanGlow}>
                <torusGeometry args={[1.05, 0.08, 8, 24]} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.violetGlow}>
                <torusGeometry args={[1.05, 0.08, 8, 24]} />
              </mesh>
            </group>
            <mesh position={[0, 4.35, 0.2]}>
              <planeGeometry args={[4.4, 1.28]} />
              <meshStandardMaterial map={signs.north} roughness={0.35} />
            </mesh>
          </group>

          {/* EAST STATION: Máquina Explicativa de Energía (Explainer) */}
          <group position={[12.2, 0, -2.5]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh position={[0, 0.65, 0]} material={mats.titanium} castShadow receiveShadow>
              <boxGeometry args={[3.4, 1.3, 2.1]} />
            </mesh>
            <mesh position={[-0.9, 1.65, 0]} rotation={[0.4, 0, 0]} material={mats.solarGlass}>
              <boxGeometry args={[1.2, 0.14, 1.1]} />
            </mesh>
            <mesh position={[0.9, 1.65, 0]} material={mats.cyanGlow}>
              <cylinderGeometry args={[0.45, 0.45, 0.9, 12]} />
            </mesh>
            <group ref={stationSpinEastRef} position={[0, 2.75, 0]}>
              <mesh material={mats.gold}>
                <octahedronGeometry args={[0.48, 0]} />
              </mesh>
            </group>
            <mesh position={[0, 4.05, 0.2]}>
              <planeGeometry args={[4.4, 1.28]} />
              <meshStandardMaterial map={signs.east} roughness={0.35} />
            </mesh>
          </group>

          {/* WEST STATION: Explorador del Cosmos y la Materia (New Mini-Game) */}
          <group position={[-12.2, 0, -2.5]} rotation={[0, Math.PI / 2, 0]}>
            <mesh position={[0, 0.65, 0]} material={mats.titanium} castShadow receiveShadow>
              <cylinderGeometry args={[1.7, 2.1, 1.3, 12]} />
            </mesh>
            <group ref={stationSpinWestRef} position={[0, 2.65, 0]}>
              <mesh material={mats.pinkGlow}>
                <sphereGeometry args={[0.52, 14, 14]} />
              </mesh>
              <mesh rotation={[Math.PI / 2.6, 0.3, 0]} material={mats.cyanGlow}>
                <torusGeometry args={[0.98, 0.06, 8, 24]} />
              </mesh>
            </group>
            <mesh position={[0, 4.05, 0.2]}>
              <planeGeometry args={[4.4, 1.28]} />
              <meshStandardMaterial map={signs.west} roughness={0.35} />
            </mesh>
          </group>

          {/* SOUTHWEST STATION: Planetario Solar y Telescopio (New Astronomy Game) */}
          <group position={[-11.0, 0, 7.2]} rotation={[0, Math.PI * 0.68, 0]}>
            {/* Octagonal observatory deck plinth */}
            <mesh position={[0, 0.45, 0]} material={mats.titanium} castShadow receiveShadow>
              <cylinderGeometry args={[1.95, 2.35, 0.9, 8]} />
            </mesh>
            <mesh position={[0, 0.94, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.violetGlow}>
              <ringGeometry args={[1.55, 1.85, 24]} />
            </mesh>
            {/* Brass & titanium telescope tripod legs */}
            {[0, 1, 2].map((leg) => {
              const a = (leg / 3) * Math.PI * 2;
              return (
                <mesh
                  key={leg}
                  position={[Math.cos(a) * 0.52, 1.48, Math.sin(a) * 0.52]}
                  rotation={[Math.sin(a) * 0.26, 0, -Math.cos(a) * 0.26]}
                  material={mats.gold}
                  castShadow
                >
                  <cylinderGeometry args={[0.07, 0.1, 1.35, 8]} />
                </mesh>
              );
            })}
            {/* Tilted astronomical refractor optical tube */}
            <group position={[0, 2.05, 0]} rotation={[0.48, 0, 0]}>
              <mesh material={mats.deckLight} castShadow>
                <cylinderGeometry args={[0.24, 0.19, 2.15, 14]} />
              </mesh>
              <mesh position={[0, 1.08, 0]} material={mats.gold}>
                <cylinderGeometry args={[0.3, 0.26, 0.28, 14]} />
              </mesh>
              <mesh position={[0, 1.23, 0]} material={mats.cyanGlow}>
                <cylinderGeometry args={[0.24, 0.24, 0.06, 14]} />
              </mesh>
            </group>
            {/* Hovering miniature ringed planet hologram */}
            <group ref={stationSpinAstroRef} position={[0, 3.05, 0]}>
              <mesh material={mats.violetGlow}>
                <sphereGeometry args={[0.42, 14, 14]} />
              </mesh>
              <mesh rotation={[Math.PI / 2.4, 0.25, 0]} material={mats.gold}>
                <ringGeometry args={[0.58, 0.9, 24]} />
              </mesh>
            </group>
            <mesh position={[0, 4.35, 0.2]}>
              <planeGeometry args={[4.6, 1.32]} />
              <meshStandardMaterial map={signs.astro} roughness={0.35} side={THREE.DoubleSide} />
            </mesh>
          </group>

          {/* SOUTHEAST STATION: Red Eléctrica Inteligente 24h (New Energy Grid Game) */}
          <group position={[11.0, 0, 7.2]} rotation={[0, -Math.PI * 0.68, 0]}>
            {/* Hexagonal substation pedestal */}
            <mesh position={[0, 0.45, 0]} material={mats.titanium} castShadow receiveShadow>
              <cylinderGeometry args={[2.0, 2.4, 0.9, 6]} />
            </mesh>
            {/* Giant vertical glowing Clean Battery Cell */}
            <mesh position={[-0.62, 1.75, 0]} material={mats.emeraldGlow} castShadow>
              <cylinderGeometry args={[0.52, 0.52, 1.75, 16]} />
            </mesh>
            {[1.25, 1.75, 2.25].map((ry, i) => (
              <mesh key={i} position={[-0.62, ry, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.titanium}>
                <torusGeometry args={[0.56, 0.06, 8, 20]} />
              </mesh>
            ))}
            {/* Tilted dual photovoltaic wing */}
            <mesh position={[0.78, 1.45, 0]} material={mats.deckLight}>
              <cylinderGeometry args={[0.1, 0.12, 1.1, 8]} />
            </mesh>
            <mesh position={[0.78, 1.98, 0]} rotation={[0.45, 0, 0]} material={mats.solarGlass} castShadow>
              <boxGeometry args={[1.35, 0.12, 1.1]} />
            </mesh>
            {/* Hovering energy rotor */}
            <group ref={stationSpinGridRef} position={[0, 3.15, 0]}>
              <mesh material={mats.emeraldGlow}>
                <octahedronGeometry args={[0.42, 0]} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.cyanGlow}>
                <torusGeometry args={[0.82, 0.06, 8, 24]} />
              </mesh>
            </group>
            <mesh position={[0, 4.35, 0.2]}>
              <planeGeometry args={[4.6, 1.32]} />
              <meshStandardMaterial map={signs.grid} roughness={0.35} side={THREE.DoubleSide} />
            </mesh>
          </group>
        </group>
      )}

      {/* =====================================================================
          WORLD 5: NATURA — VALLE DE LA BIOSFERA (NATURALEZA)
         ===================================================================== */}
      {worldId === 'natura' && (
        <group>
          {/* Main sunlit botanical plateau & mossy limestone cliff base */}
          <mesh position={[0, -1.1, 0]} material={mats.sunMeadow} receiveShadow>
            <cylinderGeometry args={[23.2, 21.4, 2.2, 32]} />
          </mesh>
          <mesh position={[0, -3.5, 0]} material={mats.basqueRock}>
            <cylinderGeometry args={[21.0, 15.8, 3.0, 18]} />
          </mesh>
          {/* Warm limestone garden ring & natural stepping stone pathways */}
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.sandstone}>
            <ringGeometry args={[3.4, 5.1, 28]} />
          </mesh>
          {[-9, -6, -3, 3, 6, 9, 12].map((pz, i) => (
            <mesh key={`np-${i}`} position={[0, 0.035, pz]} material={mats.sandstone} receiveShadow>
              <cylinderGeometry args={[1.05, 1.15, 0.08, 8]} />
            </mesh>
          ))}
          {[-9, -6, 6, 9].map((px, i) => (
            <mesh key={`ew-${i}`} position={[px, 0.035, -2.5]} material={mats.sandstone} receiveShadow>
              <cylinderGeometry args={[1.0, 1.1, 0.08, 8]} />
            </mesh>
          ))}

          {/* Central Biosphere Pond with lily pads & lotus blossoms */}
          <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.waterTurquoise}>
            <circleGeometry args={[3.35, 28]} />
          </mesh>
          {[
            [-1.3, 0.9],
            [1.4, -0.8],
            [-0.7, -1.5],
            [1.1, 1.3],
          ].map(([lx, lz], i) => (
            <group key={`lily-${i}`} position={[lx, 0.07, lz]}>
              <mesh material={mats.oakLeafLight}>
                <cylinderGeometry args={[0.52, 0.52, 0.05, 10]} />
              </mesh>
              {i % 2 === 0 && (
                <mesh position={[0, 0.14, 0]} material={mats.blossomPink}>
                  <dodecahedronGeometry args={[0.18, 0]} />
                </mesh>
              )}
            </group>
          ))}

          {/* Sculpted mossy cliff & alpine waterfall cascading on North-East rim */}
          <group position={[11.2, 0, -14.8]} rotation={[0, -0.55, 0]}>
            <mesh position={[0, 3.2, -1.2]} material={mats.basqueRock} castShadow>
              <dodecahedronGeometry args={[4.4, 0]} />
            </mesh>
            <mesh position={[-2.6, 2.1, -0.5]} material={mats.basqueRock} castShadow>
              <dodecahedronGeometry args={[3.0, 0]} />
            </mesh>
            <mesh position={[2.4, 1.9, -0.6]} material={mats.basqueRock} castShadow>
              <dodecahedronGeometry args={[2.7, 0]} />
            </mesh>
            {/* Shimmering falling water ribbon */}
            <mesh position={[0, 2.8, 1.4]} rotation={[-0.18, 0, 0]} material={mats.waterTurquoise}>
              <boxGeometry args={[1.85, 5.4, 0.25]} />
            </mesh>
            {/* Catch pool at base of waterfall */}
            <mesh position={[0, 0.06, 2.8]} rotation={[-Math.PI / 2, 0, 0]} material={mats.waterTurquoise}>
              <circleGeometry args={[2.8, 20]} />
            </mesh>
            <mesh position={[0, 0.22, 1.9]} material={mats.cyanGlow}>
              <sphereGeometry args={[0.42, 8, 8]} />
            </mesh>
          </group>

          {/* Monumental Mother Tree behind North rim + floating Biosphere Sun-Leaf Emblem */}
          <group position={[0, 0, -25.5]}>
            <mesh position={[0, 5.2, 0]} material={mats.darkOak} castShadow>
              <cylinderGeometry args={[1.45, 2.45, 10.6, 10]} />
            </mesh>
            <mesh position={[0, 10.8, 0]} material={mats.oakLeaf} castShadow>
              <dodecahedronGeometry args={[6.4, 1]} />
            </mesh>
            <mesh position={[-4.5, 9.2, 1.4]} material={mats.oakLeafLight} castShadow>
              <dodecahedronGeometry args={[4.1, 1]} />
            </mesh>
            <mesh position={[4.6, 9.4, 1.2]} material={mats.oakLeafLight} castShadow>
              <dodecahedronGeometry args={[4.2, 1]} />
            </mesh>
            <mesh position={[0, 13.8, -0.8]} material={mats.oakLeafLight}>
              <dodecahedronGeometry args={[3.6, 1]} />
            </mesh>
          </group>
          <group ref={heroLandmarkRef} position={[0, 11.2, -25.5]}>
            <mesh position={[0, 5.6, 0]} material={mats.emeraldGlow}>
              <octahedronGeometry args={[1.65, 0]} />
            </mesh>
            <mesh position={[0, 5.6, 0]} rotation={[Math.PI / 2.4, 0.3, 0]} material={mats.blossomGold}>
              <torusGeometry args={[2.9, 0.14, 10, 32]} />
            </mesh>
          </group>

          {/* Surrounding Basque sunlit forest ring & wildflower beds */}
          {biraOaks.map((tree, idx) => (
            <group key={`natura-tree-${idx}`} position={[tree.x, 0, tree.z]} scale={tree.scale}>
              <mesh position={[0, 2.2, 0]} material={mats.warmOak} castShadow>
                <cylinderGeometry args={[0.42, 0.65, 4.4, 8]} />
              </mesh>
              <mesh position={[0, 5.1, 0]} material={idx % 2 === 0 ? mats.oakLeafLight : mats.oakLeaf} castShadow>
                <dodecahedronGeometry args={[2.55, 1]} />
              </mesh>
              <mesh position={[1.15, 4.2, 0.55]} material={mats.oakLeafLight}>
                <dodecahedronGeometry args={[1.55, 0]} />
              </mesh>
              {/* Wildflower bush at base */}
              <mesh position={[-0.9, 0.45, 0.9]} material={idx % 2 === 0 ? mats.blossomPink : mats.blossomGold}>
                <dodecahedronGeometry args={[0.48, 0]} />
              </mesh>
            </group>
          ))}

          {/* Distant rolling green Basque mountain ring */}
          {outerRingNodes.map((node, i) => (
            <group key={`natura-peak-${i}`} position={[node.x * 1.35, -3.5, node.z * 1.35]}>
              <mesh position={[0, 5.5 * node.scale, 0]} material={i % 2 === 0 ? mats.oakLeaf : mats.sunMeadow}>
                <coneGeometry args={[12 * node.scale, 16 * node.scale, 7]} />
              </mesh>
            </group>
          ))}

          {/* NORTH STATION: Biosphere Terrarium Dome (Guardián de la Biosfera) */}
          <group position={[0, 0, -12.2]}>
            <mesh position={[0, 0.52, 0]} material={mats.sandstone} castShadow>
              <cylinderGeometry args={[2.35, 2.65, 1.04, 16]} />
            </mesh>
            <mesh position={[0, 1.08, 0]} material={mats.sunMeadow}>
              <cylinderGeometry args={[1.95, 2.05, 0.14, 16]} />
            </mesh>
            {/* Miniature terrarium sapling inside glass hemisphere */}
            <mesh position={[0, 1.55, 0]} material={mats.warmOak}>
              <cylinderGeometry args={[0.14, 0.22, 0.9, 7]} />
            </mesh>
            <mesh position={[0, 2.05, 0]} material={mats.oakLeafLight}>
              <dodecahedronGeometry args={[0.62, 0]} />
            </mesh>
            <mesh position={[0, 1.15, 0]} material={mats.glassGreenhouse}>
              <sphereGeometry args={[1.85, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            </mesh>
            <group ref={stationSpinNorthRef} position={[0, 3.15, 0]}>
              <mesh material={mats.emeraldGlow}>
                <octahedronGeometry args={[0.42, 0]} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.blossomGold}>
                <torusGeometry args={[0.78, 0.06, 8, 22]} />
              </mesh>
            </group>
            <mesh position={[0, 4.45, 0.2]}>
              <planeGeometry args={[5.1, 1.4]} />
              <meshStandardMaterial map={signs.north} roughness={0.35} side={THREE.DoubleSide} />
            </mesh>
          </group>

          {/* EAST STATION: Botanical Glass Greenhouse (Máquina Natura) */}
          <group position={[12.2, 0, -2.5]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh position={[0, 0.48, 0]} material={mats.warmOak} castShadow>
              <boxGeometry args={[3.5, 0.96, 2.4]} />
            </mesh>
            {[-1.55, 1.55].map((px, i) => (
              <mesh key={i} position={[px, 1.85, 0]} material={mats.warmOak} castShadow>
                <boxGeometry args={[0.24, 2.2, 2.1]} />
              </mesh>
            ))}
            <mesh position={[0, 2.05, 0]} material={mats.glassGreenhouse}>
              <boxGeometry args={[2.9, 2.1, 1.9]} />
            </mesh>
            <group ref={stationSpinEastRef} position={[0, 2.95, 0]}>
              <mesh material={mats.cyanGlow}>
                <dodecahedronGeometry args={[0.42, 0]} />
              </mesh>
              <mesh rotation={[Math.PI / 3, 0, 0]} material={mats.emeraldGlow}>
                <torusGeometry args={[0.78, 0.06, 8, 22]} />
              </mesh>
            </group>
            <mesh position={[0, 4.25, 0.2]}>
              <planeGeometry args={[4.8, 1.35]} />
              <meshStandardMaterial map={signs.east} roughness={0.35} side={THREE.DoubleSide} />
            </mesh>
          </group>

          {/* WEST STATION: Wildlife Observation Deck (Minijuego Flora y Fauna) */}
          <group position={[-12.2, 0, -2.5]} rotation={[0, Math.PI / 2, 0]}>
            <mesh position={[0, 0.42, 0]} material={mats.warmOak} castShadow>
              <cylinderGeometry args={[2.25, 2.45, 0.84, 8]} />
            </mesh>
            {/* Carved woodland wildlife totem */}
            <mesh position={[-0.95, 1.65, 0]} material={mats.darkOak} castShadow>
              <cylinderGeometry args={[0.28, 0.34, 2.1, 8]} />
            </mesh>
            <mesh position={[0.95, 1.45, 0]} material={mats.blossomPink} castShadow>
              <dodecahedronGeometry args={[0.52, 0]} />
            </mesh>
            <group ref={stationSpinWestRef} position={[0, 2.95, 0]}>
              <mesh material={mats.pinkGlow}>
                <octahedronGeometry args={[0.42, 0]} />
              </mesh>
              <mesh rotation={[0, Math.PI / 4, Math.PI / 2]} material={mats.blossomGold}>
                <torusGeometry args={[0.75, 0.06, 8, 22]} />
              </mesh>
            </group>
            <mesh position={[0, 4.25, 0.2]}>
              <planeGeometry args={[4.8, 1.35]} />
              <meshStandardMaterial map={signs.west} roughness={0.35} side={THREE.DoubleSide} />
            </mesh>
          </group>
        </group>
      )}

      {/* =====================================================================
          WORLD 6: HISTORIA — CIUDADELA DEL TIEMPO (5 GRANDES EDADES)
         ===================================================================== */}
      {worldId === 'historia' && (
        <group>
          {/* Main warm travertine & sandstone citadel plateau */}
          <mesh position={[0, -1.1, 0]} material={mats.travertine} receiveShadow>
            <cylinderGeometry args={[23.2, 20.5, 2.2, 32]} />
          </mesh>
          <mesh position={[0, -3.5, 0]} material={mats.terracottaTile}>
            <cylinderGeometry args={[20.2, 16.0, 3.0, 20]} />
          </mesh>
          {/* Concentric Golden Chronology Floor Rings & Cardinal Sun Dial */}
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.gold}>
            <ringGeometry args={[21.4, 22.1, 36]} />
          </mesh>
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.gold}>
            <ringGeometry args={[5.8, 6.25, 28]} />
          </mesh>
          <mesh position={[0, 0.028, 1.5]} rotation={[-Math.PI / 2, 0, 0]} material={mats.sandstone}>
            <planeGeometry args={[2.8, 26]} />
          </mesh>
          <mesh position={[0, 0.028, -2.5]} rotation={[-Math.PI / 2, 0, 0]} material={mats.sandstone}>
            <planeGeometry args={[23, 2.5]} />
          </mesh>
          {/* Central Sundial Gnomon Obelisk */}
          <mesh position={[0, 0.2, 0]} material={mats.travertine} castShadow>
            <cylinderGeometry args={[1.4, 1.65, 0.4, 16]} />
          </mesh>
          <mesh position={[0, 1.15, 0]} rotation={[0.22, 0, 0]} material={mats.gold} castShadow>
            <coneGeometry args={[0.28, 1.75, 4]} />
          </mesh>

          {/* NW Quadrant Landmark: Ancient Egyptian Sandstone Pyramid & Obelisk */}
          <group position={[-14.5, 0, -13.5]} rotation={[0, 0.4, 0]}>
            <mesh position={[0, 2.4, 0]} rotation={[0, Math.PI / 4, 0]} material={mats.sandstone} castShadow>
              <coneGeometry args={[3.6, 4.8, 4]} />
            </mesh>
            <mesh position={[0, 4.65, 0]} rotation={[0, Math.PI / 4, 0]} material={mats.gold}>
              <coneGeometry args={[0.58, 0.85, 4]} />
            </mesh>
            <mesh position={[3.2, 2.2, 1.6]} material={mats.travertine} castShadow>
              <cylinderGeometry args={[0.28, 0.48, 4.4, 4]} />
            </mesh>
          </group>

          {/* NE Quadrant Landmark: Roman Aqueduct Double Arches */}
          <group position={[14.5, 0, -13.5]} rotation={[0, -0.5, 0]}>
            {[-2.4, 0, 2.4].map((ax, i) => (
              <mesh key={i} position={[ax, 2.2, 0]} material={mats.travertine} castShadow>
                <boxGeometry args={[0.75, 4.4, 0.9]} />
              </mesh>
            ))}
            <mesh position={[0, 4.5, 0]} material={mats.terracottaTile} castShadow>
              <boxGeometry args={[6.4, 0.65, 1.1]} />
            </mesh>
            <mesh position={[-1.2, 3.6, 0]} material={mats.travertine}>
              <torusGeometry args={[1.05, 0.28, 8, 16, Math.PI]} />
            </mesh>
            <mesh position={[1.2, 3.6, 0]} material={mats.travertine}>
              <torusGeometry args={[1.05, 0.28, 8, 16, Math.PI]} />
            </mesh>
          </group>

          {/* SW Quadrant Landmark: Prehistoric Dolmen Sanctuary */}
          <group position={[-14.2, 0, 10.5]} rotation={[0, 0.6, 0]}>
            <mesh position={[-1.2, 1.4, 0]} material={mats.ancientStone} castShadow>
              <boxGeometry args={[0.65, 2.8, 1.1]} />
            </mesh>
            <mesh position={[1.2, 1.4, 0]} material={mats.ancientStone} castShadow>
              <boxGeometry args={[0.65, 2.8, 1.1]} />
            </mesh>
            <mesh position={[0, 3.05, 0]} material={mats.ancientStone} castShadow>
              <boxGeometry args={[3.9, 0.62, 1.75]} />
            </mesh>
          </group>

          {/* SE Quadrant Landmark: Medieval & Renaissance Clock Keep */}
          <group position={[14.2, 0, 10.5]} rotation={[0, -0.6, 0]}>
            <mesh position={[0, 2.4, 0]} material={mats.travertine} castShadow>
              <cylinderGeometry args={[1.65, 1.85, 4.8, 8]} />
            </mesh>
            <mesh position={[0, 5.4, 0]} material={mats.terracottaTile} castShadow>
              <coneGeometry args={[2.1, 1.7, 8]} />
            </mesh>
          </group>

          {/* Giant Rotating Brass Armillary Sphere Monument on North Horizon */}
          <group ref={heroLandmarkRef} position={[0, 11.2, -25.5]}>
            <mesh material={mats.lanternGlow}>
              <sphereGeometry args={[1.45, 16, 16]} />
            </mesh>
            <mesh rotation={[Math.PI / 3, 0.2, 0]} material={mats.gold}>
              <torusGeometry args={[3.4, 0.22, 10, 36]} />
            </mesh>
            <mesh rotation={[-Math.PI / 3, -0.4, 0]} material={mats.cyanGlow}>
              <torusGeometry args={[4.4, 0.16, 10, 36]} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.gold}>
              <torusGeometry args={[5.2, 0.14, 10, 36]} />
            </mesh>
          </group>

          {/* NORTH STATION: Telar del Tiempo (Main Timeline Challenge) */}
          <group position={[0, 0, -12.2]}>
            <mesh position={[0, 0.55, 0]} material={mats.travertine} castShadow receiveShadow>
              <cylinderGeometry args={[2.4, 2.7, 1.1, 8]} />
            </mesh>
            {[-1.2, 1.2].map((px, i) => (
              <mesh key={i} position={[px, 1.7, 0]} material={mats.darkOak} castShadow>
                <boxGeometry args={[0.28, 1.8, 0.28]} />
              </mesh>
            ))}
            <mesh position={[0, 2.55, 0]} material={mats.gold} castShadow>
              <boxGeometry args={[2.9, 0.24, 0.42]} />
            </mesh>
            <group ref={stationSpinNorthRef} position={[0, 3.05, 0]}>
              <mesh material={mats.gold}>
                <octahedronGeometry args={[0.48, 0]} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.cyanGlow}>
                <torusGeometry args={[0.78, 0.06, 8, 24]} />
              </mesh>
            </group>
            <mesh position={[0, 4.35, 0.2]}>
              <planeGeometry args={[5.1, 1.4]} />
              <meshStandardMaterial map={signs.north} roughness={0.35} side={THREE.DoubleSide} />
            </mesh>
          </group>

          {/* EAST STATION: Máquina de las 5 Eras (Explainer) */}
          <group position={[12.2, 0, -2.5]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh position={[0, 0.55, 0]} material={mats.travertine} castShadow receiveShadow>
              <boxGeometry args={[3.5, 1.1, 2.3]} />
            </mesh>
            {[-1.0, 0, 1.0].map((px, i) => (
              <mesh key={i} position={[px, 1.5, 0]} material={mats.gold} castShadow>
                <cylinderGeometry args={[0.32, 0.36, 0.9, 10]} />
              </mesh>
            ))}
            <group ref={stationSpinEastRef} position={[0, 2.85, 0]}>
              <mesh material={mats.cyanGlow}>
                <icosahedronGeometry args={[0.46, 0]} />
              </mesh>
              <mesh rotation={[Math.PI / 3, 0, 0]} material={mats.gold}>
                <torusGeometry args={[0.76, 0.06, 8, 22]} />
              </mesh>
            </group>
            <mesh position={[0, 4.15, 0.2]}>
              <planeGeometry args={[4.8, 1.35]} />
              <meshStandardMaterial map={signs.east} roughness={0.35} side={THREE.DoubleSide} />
            </mesh>
          </group>

          {/* WEST STATION: Detective de Reliquias e Inventos (Mini-Game) */}
          <group position={[-12.2, 0, -2.5]} rotation={[0, Math.PI / 2, 0]}>
            <mesh position={[0, 0.48, 0]} material={mats.terracottaTile} castShadow receiveShadow>
              <cylinderGeometry args={[2.1, 2.4, 0.96, 8]} />
            </mesh>
            <mesh position={[0, 1.35, 0]} material={mats.travertine} castShadow>
              <boxGeometry args={[1.65, 0.9, 1.2]} />
            </mesh>
            <group ref={stationSpinWestRef} position={[0, 2.95, 0]}>
              <mesh material={mats.pinkGlow}>
                <octahedronGeometry args={[0.46, 0]} />
              </mesh>
              <mesh rotation={[0, Math.PI / 4, Math.PI / 2]} material={mats.gold}>
                <torusGeometry args={[0.76, 0.06, 8, 22]} />
              </mesh>
            </group>
            <mesh position={[0, 4.25, 0.2]}>
              <planeGeometry args={[4.8, 1.35]} />
              <meshStandardMaterial map={signs.west} roughness={0.35} side={THREE.DoubleSide} />
            </mesh>
          </group>
        </group>
      )}

      {/* COLLECTIBLE 3D PIONEER FIELD RELIC (Walk up to pick up in 3D!) */}
      {worldRelic && !isRelicCollected && (
        <group position={[worldRelic.position[0], 0, worldRelic.position[2]]}>
          {/* Sculpted plinth */}
          <mesh position={[0, 0.34, 0]} material={mats.ancientStone} castShadow receiveShadow>
            <cylinderGeometry args={[0.72, 0.92, 0.68, 8]} />
          </mesh>
          <mesh position={[0, 0.72, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.gold}>
            <ringGeometry args={[0.56, 0.74, 16]} />
          </mesh>
          {/* Floating spinning 3D artifact */}
          <group ref={worldRelicSpinRef} position={[0, 1.48, 0]}>
            {worldRelic.shape === 'compass' && (
              <>
                <mesh material={mats.gold} castShadow>
                  <torusGeometry args={[0.42, 0.07, 10, 24]} />
                </mesh>
                <mesh material={mats.cyanGlow}>
                  <octahedronGeometry args={[0.24, 0]} />
                </mesh>
              </>
            )}
            {worldRelic.shape === 'tuning_fork' && (
              <>
                <mesh position={[0, -0.25, 0]} material={mats.gold} castShadow>
                  <cylinderGeometry args={[0.055, 0.07, 0.42, 8]} />
                </mesh>
                <mesh position={[-0.14, 0.16, 0]} material={mats.gold} castShadow>
                  <cylinderGeometry args={[0.045, 0.045, 0.52, 8]} />
                </mesh>
                <mesh position={[0.14, 0.16, 0]} material={mats.gold} castShadow>
                  <cylinderGeometry args={[0.045, 0.045, 0.52, 8]} />
                </mesh>
                <mesh position={[0, -0.06, 0]} material={mats.lanternGlow}>
                  <boxGeometry args={[0.34, 0.08, 0.08]} />
                </mesh>
              </>
            )}
            {worldRelic.shape === 'quill' && (
              <>
                <mesh rotation={[0, 0, -0.35]} material={mats.emeraldGlow} castShadow>
                  <coneGeometry args={[0.16, 0.82, 6]} />
                </mesh>
                <mesh position={[0.16, -0.32, 0]} rotation={[0, 0, -0.35]} material={mats.gold}>
                  <cylinderGeometry args={[0.025, 0.05, 0.28, 6]} />
                </mesh>
              </>
            )}
            {worldRelic.shape === 'crystal' && (
              <>
                <mesh material={mats.cyanGlow} castShadow>
                  <octahedronGeometry args={[0.36, 0]} />
                </mesh>
                <mesh rotation={[Math.PI / 3, 0, 0]} material={mats.violetGlow}>
                  <torusGeometry args={[0.52, 0.045, 8, 22]} />
                </mesh>
              </>
            )}
            {worldRelic.shape === 'seed_pod' && (
              <>
                <mesh material={mats.emeraldGlow} castShadow>
                  <dodecahedronGeometry args={[0.32, 0]} />
                </mesh>
                <mesh position={[0, 0.32, 0]} material={mats.blossomGold}>
                  <coneGeometry args={[0.16, 0.34, 6]} />
                </mesh>
                <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.blossomGold}>
                  <torusGeometry args={[0.48, 0.04, 8, 22]} />
                </mesh>
              </>
            )}
            {worldRelic.shape === 'astrolabe' && (
              <>
                <mesh material={mats.gold} castShadow>
                  <torusGeometry args={[0.42, 0.065, 10, 24]} />
                </mesh>
                <mesh rotation={[Math.PI / 3, 0, 0]} material={mats.gold}>
                  <torusGeometry args={[0.3, 0.04, 8, 20]} />
                </mesh>
                <mesh material={mats.cyanGlow}>
                  <octahedronGeometry args={[0.16, 0]} />
                </mesh>
              </>
            )}
          </group>
        </group>
      )}

      {/* WORLD MENTOR & ROAMING PIONEER NPCS */}
      {npcs.map((npc) => (
        <NPCMesh
          key={npc.id}
          npc={npc}
          runtimeRef={runtimeRef}
          contactShadowTex={textures.contactShadow}
        />
      ))}
    </group>
  );
};
