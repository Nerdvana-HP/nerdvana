export const audiences = [
  { label: 'District Partnerships', href: '/solutions/district-partnerships/' },
  { label: 'Charter Networks', href: '/solutions/charter-networks/' },
  { label: 'Independent Schools', href: '/solutions/independent-schools/' },
  { label: 'ACE & Expanded Learning', href: '/solutions/ace-expanded-learning/' },
  { label: 'CTE & STEM Innovation', href: '/solutions/cte-stem-innovation/' },
  { label: 'Families & Homeschool', href: '/families/parents/' },
];

export const programs = [
  { label: 'After-School STEM Partnerships', href: '/after-school-stem/' },
  { label: 'Summer STEM Partnerships', href: '/summer-stem/' },
  { label: 'Engineering Residencies', href: '/engineering-residencies/' },
  { label: 'Pre-ETS Workforce Programs', href: '/pre-ets-workforce-programs/' },
];

export type Pathway = { label: string; href: string; description: string };

export const pathways: Record<string, Pathway[]> = {
  'summer-stem': [
    { label: 'District Partnerships', href: '/solutions/district-partnerships/', description: 'Plan coordinated STEM delivery across campuses.' },
    { label: 'ACE & Expanded Learning', href: '/solutions/ace-expanded-learning/', description: 'Explore planning for expanded learning and summer schedules.' },
    { label: 'Donna ISD Summer 2026 Space Mission Engineering', href: '/impact/donna-isd-summer-stem/', description: 'See a five-week Space Mission Engineering program in action.' },
  ],
  'after-school-stem': [
    { label: 'District Partnerships', href: '/solutions/district-partnerships/', description: 'Explore support for district-wide STEM programming.' },
    { label: 'ACE & Expanded Learning', href: '/solutions/ace-expanded-learning/', description: 'Plan recurring sessions around campus schedules.' },
    { label: 'Discovery Montessori Case Study', href: '/impact/discovery-montessori-stem/', description: 'See how a recurring school partnership supported semester-long challenges.' },
  ],
  'engineering-residencies': [
    { label: 'CTE & STEM Innovation', href: '/solutions/cte-stem-innovation/', description: 'Explore career-connected engineering planning.' },
    { label: 'Donna ISD Summer 2026 Space Mission Engineering', href: '/impact/donna-isd-summer-stem/', description: 'See an example of mission-based engineering challenges.' },
  ],
  'pre-ets-workforce-programs': [
    { label: 'District Partnerships', href: '/solutions/district-partnerships/', description: 'Explore coordinated support for school partners.' },
    { label: 'Our Work', href: '/impact/', description: 'Browse documented Nerdvana partnerships.' },
  ],
};

export const audiencePathways: Record<string, Pathway[]> = {
  'district-partnerships': [
    { label: 'Our Work', href: '/impact/', description: 'Browse documented institutional partnerships and student experiences.' },
    { label: 'Discovery Montessori', href: '/impact/discovery-montessori-stem/', description: 'Explore a long-term elementary STEM partnership.' },
  ],
  'ace-expanded-learning': [
    { label: 'After-School STEM Partnerships', href: '/after-school-stem/', description: 'Explore recurring hands-on sessions for expanded learning.' },
    { label: 'Summer STEM Partnerships', href: '/summer-stem/', description: 'Plan coordinated summer programming.' },
    { label: 'Donna ISD Summer 2026 Space Mission Engineering', href: '/impact/donna-isd-summer-stem/', description: 'See the five-week Space Mission Engineering experience.' },
  ],
  'cte-stem-innovation': [
    { label: 'Engineering Residencies', href: '/engineering-residencies/', description: 'Explore career-connected engineering challenges.' },
    { label: 'Pre-ETS Workforce Programs', href: '/pre-ets-workforce-programs/', description: 'Explore workforce readiness programming.' },
    { label: 'Donna ISD Summer 2026 Space Mission Engineering', href: '/impact/donna-isd-summer-stem/', description: 'See students apply engineering through a shared mission.' },
  ],
  'charter-networks': [
    { label: 'After-School STEM Partnerships', href: '/after-school-stem/', description: 'Plan recurring STEM learning around campus schedules.' },
    { label: 'Summer STEM Partnerships', href: '/summer-stem/', description: 'Explore coordinated summer delivery.' },
  ],
  'independent-schools': [
    { label: 'Discovery Montessori Case Study', href: '/impact/discovery-montessori-stem/', description: 'See how elementary challenges evolved across a multi-year partnership.' },
    { label: 'After-School STEM Partnerships', href: '/after-school-stem/', description: 'Explore recurring hands-on STEM sessions.' },
  ],
};
