import auraImg from '../assets/images/opt/case-aura.webp';
import vivantaImg from '../assets/images/opt/case-vivanta.webp';
import rajvilasImg from '../assets/images/opt/case-rajvilas.webp';
import ironGymImg from '../assets/images/opt/case-iron-gym.webp';
import raniyaImg from '../assets/images/opt/case-raniya.webp';
import cyberParkImg from '../assets/images/opt/case-cyber-park.webp';

export const FEATURED_CASE_STUDY_IDS = [
  'aura-luxury',
  'vivanta-estates',
  'rajvilas-palace',
  'iron-oxygen-gym',
  'raniya-jewels',
  'cyber-park-one',
] as const;

export const CASE_STUDY_MEDIA: Record<string, string> = {
  'aura-luxury': auraImg,
  'vivanta-estates': vivantaImg,
  'rajvilas-palace': rajvilasImg,
  'iron-oxygen-gym': ironGymImg,
  'raniya-jewels': raniyaImg,
  'cyber-park-one': cyberParkImg,
};
