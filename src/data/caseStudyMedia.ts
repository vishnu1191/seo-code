import auraImg from '../assets/images/opt/case-aura.webp';
import vivantaImg from '../assets/images/opt/case-vivanta.webp';
import rajvilasImg from '../assets/images/opt/case-rajvilas.webp';
import ironGymImg from '../assets/images/opt/case-iron-gym.webp';
import raniyaImg from '../assets/images/opt/case-raniya.webp';
import cyberParkImg from '../assets/images/opt/case-cyber-park.webp';
import skincareImg from '../assets/images/opt/case-skincare.webp';
import skyPenthouseImg from '../assets/images/opt/case-sky-penthouse.webp';
import ecoVillaImg from '../assets/images/opt/case-eco-villa.webp';
import coutureImg from '../assets/images/opt/case-couture.webp';
import ayurvedaSpaImg from '../assets/images/opt/case-ayurveda-spa.webp';
import pilatesYogaImg from '../assets/images/opt/case-pilates-yoga.webp';
import lumenImg from '../assets/images/opt/case-lumen.webp';
import palmHavenImg from '../assets/images/opt/case-palm-haven.webp';
import velvetCandlesImg from '../assets/images/opt/case-velvet-candles.webp';
import titanBarbellImg from '../assets/images/opt/case-titan-barbell.webp';
import duneGlampingImg from '../assets/images/opt/case-dune-glamping.webp';
import haveliRooftopImg from '../assets/images/opt/case-haveli-rooftop.webp';
import maharajaHelipadImg from '../assets/images/opt/case-maharaja-helipad.webp';
import heritageVistaImg from '../assets/images/opt/case-heritage-vista.webp';
import grandTownshipImg from '../assets/images/opt/case-grand-township.webp';
import celesteDermaImg from '../assets/images/opt/case-celeste-derma.webp';
import solisGoldcareImg from '../assets/images/opt/case-solis-goldcare.webp';
import opulentOasisImg from '../assets/images/opt/case-opulent-oasis.webp';

export interface CaseStudyVisual {
  src: string;
  objectPosition?: string;
  scaleClass?: string;
  tintClass?: string;
}

export const FEATURED_CASE_STUDY_IDS = [
  'aura-luxury',
  'vivanta-estates',
  'rajvilas-palace',
  'iron-oxygen-gym',
  'raniya-jewels',
  'cyber-park-one',
] as const;

export const PRIORITY_CASE_STUDY_IDS = [
  'aura-luxury',
  'vivanta-estates',
  'rajvilas-palace',
  'iron-oxygen-gym',
  'raniya-jewels',
  'cyber-park-one',
  'elixir-botanique',
  'imperial-crest',
  'aravalli-eco-villas',
  'maison-de-soie',
  'ananta-ayurvedic-spa',
  'aura-reformer-pilates',
  'lumen-noir',
  'the-palm-haven',
  'velvet-velour',
  'titan-forge-gym',
  'dune-horizon-camp',
  'the-haveli-rooftop-cafe',
  'maharaja-heights',
  'heritage-vista',
  'the-grand-township',
  'celeste-derma',
  'solis-goldcare',
  'opulent-oasis',
] as const;

// Strictly 1-to-1 unique photographs — ZERO repeated images across any project.
export const CASE_STUDY_MEDIA_CONFIG: Record<string, CaseStudyVisual> = {
  'aura-luxury': { src: auraImg },
  'vivanta-estates': { src: vivantaImg },
  'rajvilas-palace': { src: rajvilasImg },
  'iron-oxygen-gym': { src: ironGymImg },
  'raniya-jewels': { src: raniyaImg },
  'cyber-park-one': { src: cyberParkImg },
  'elixir-botanique': { src: skincareImg },
  'imperial-crest': { src: skyPenthouseImg },
  'aravalli-eco-villas': { src: ecoVillaImg },
  'maison-de-soie': { src: coutureImg },
  'ananta-ayurvedic-spa': { src: ayurvedaSpaImg },
  'aura-reformer-pilates': { src: pilatesYogaImg },
  'lumen-noir': { src: lumenImg },
  'the-palm-haven': { src: palmHavenImg },
  'velvet-velour': { src: velvetCandlesImg },
  'titan-forge-gym': { src: titanBarbellImg },
  'dune-horizon-camp': { src: duneGlampingImg },
  'the-haveli-rooftop-cafe': { src: haveliRooftopImg },
  'maharaja-heights': { src: maharajaHelipadImg },
  'heritage-vista': { src: heritageVistaImg },
  'the-grand-township': { src: grandTownshipImg },
  'celeste-derma': { src: celesteDermaImg },
  'solis-goldcare': { src: solisGoldcareImg },
  'opulent-oasis': { src: opulentOasisImg },
};

export const CASE_STUDY_MEDIA: Record<string, string> = Object.fromEntries(
  Object.entries(CASE_STUDY_MEDIA_CONFIG).map(([id, cfg]) => [id, cfg.src])
);
