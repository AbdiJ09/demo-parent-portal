// Mock Data — Parent Portal (Parent-facing)
// User: Ibu Sari Dewi — parent of Arka (5yo) and Nadia (7yo)

export const parent = {
  name: 'Ibu Sari Dewi',
  firstName: 'Sari',
  email: 'sari.dewi@email.com',
  phone: '+62 812 3456 7890',
  avatar: 'S',
  relation: 'Mother',
  clinic: {
    name: 'Blubridge',
    subtitle: 'ABA Therapy Center',
    logo: 'B'
  }
};

export const children = [
  {
    id: 'arka',
    name: 'Arka',
    age: 5,
    avatar: 'A',
    avatarClass: 'av-purple',
    gender: 'Male',
    dob: '2021-03-15',
    program: 'Early Intervention ABA',
    startDate: '12 Jan 2026',
    sessionsPerWeek: 3,
    leadTherapist: 'Pak Reza',
    condition: 'client', // 'prospect' | 'client'
    sessionCredits: 2,
    rescheduleCredits: 4,
    checkedIn: false,
    sessionDone: false,
    
    // Detailed Profile (General, Medical, Parent Info similar to blubridge-vue & parent-portal-prototype)
    placeOfBirth: 'Jakarta',
    religion: 'Islam',
    address: 'Jl. Kemang Raya No. 42, Jakarta Selatan',
    email: 'sari.dewi@email.com',
    phone: '+62 812 3456 7890',
    education: 'Kindergarten B',
    diagnosis: 'Autism Spectrum Disorder (ASD)',
    
    medicalInfo: {
      gestationalAge: '38 weeks',
      birthWeight: '3.1 kg',
      birthLength: '49 cm',
      deliveryType: 'Normal delivery',
      neonatalHistory: 'No immediate complications, jaundice cleared within 1 week.',
      medicalHistory: 'Mild seasonal allergies, no history of seizures or hospitalizations.',
      therapyHistory: 'Referred by pediatrician. Previous speech therapy at early intervention clinic for 6 months.'
    },
    
    parentInfo: {
      fatherName: 'Bapak Budi Santoso',
      fatherPhone: '+62 811 9876 543',
      fatherOccupation: 'Software Engineer',
      motherName: 'Ibu Sari Dewi',
      motherPhone: '+62 812 3456 7890',
      motherOccupation: 'Marketing Manager'
    },

    // Expanded Targets List
    targets: [
      {
        id: 't-arka-01',
        title: 'Transitions from preferred to non-preferred activity',
        curriculum: 'Communication & Language',
        method: 'Cold Probe',
        status: 'In acquisition',
        goal: 'Reduce reliance on adult prompting across daily activities.',
        successMetric: '100% independent completion across 3 trials per session, 3 sessions',
        clinicalDescription: 'Skill selected based on social validity and caregiver-prioritized outcomes within the communication domain.',
        simplifiedDescription: 'This skill helps Arka change tasks easily without feeling frustrated or having tantrums.'
      },
      {
        id: 't-arka-02',
        title: 'Tolerates transition between therapy rooms',
        curriculum: 'Motor Skills',
        method: 'Duration',
        status: 'Mastered',
        goal: 'Expand behavioral tolerance to classroom setting transitions.',
        successMetric: 'Transition within 2 minutes without maladaptive behaviors for 5 consecutive sessions',
        clinicalDescription: 'Target addresses transition timing in motor skills with planned systematic prompt fading.',
        simplifiedDescription: 'Helps Arka feel more confident and regulated when moving to new study spots.'
      },
      {
        id: 't-arka-03',
        title: 'Requests preferred toy using 2-word vocalization',
        curriculum: 'Play Skills',
        method: 'Frequency',
        status: 'In acquisition',
        goal: 'Increase functional communication to reduce frustration-driven tantrums.',
        successMetric: '15 independent requests across 3 consecutive sessions',
        clinicalDescription: 'Programming targets manding skill acquisition, focusing on vocally requests.',
        simplifiedDescription: 'Encourages Arka to speak out and ask for his toys using words instead of gestures.'
      },
      {
        id: 't-arka-04',
        title: 'Maintains joint-attention for 5 minutes',
        curriculum: 'Self-Regulation',
        method: 'Latency',
        status: 'Pending',
        goal: 'Develop baseline attending for instruction and collaborative play.',
        successMetric: 'Latency under 10 seconds to respond to name and maintain attention for 5 minutes',
        clinicalDescription: 'Baseline attention checks across multiple settings.',
        simplifiedDescription: 'Helps Arka look at and stay focused on a shared game or picture book with the therapist.'
      }
    ],

    // Expanded Therapy Sessions List
    sessions: [
      {
        id: 's-arka-38',
        displayId: '#38',
        name: 'Early Intervention ABA - Session #38',
        status: 'Completed',
        scheduledFor: 'Sat 14 Jun 2026',
        duration: '2 hours',
        therapist: 'Pak Reza',
        recordedAtDate: '14 Jun 2026',
        recordedAtRange: '15:00 - 17:00',
        targetCount: 3,
        targets: [
          { title: 'Transitions from preferred to non-preferred activity', curriculum: 'Communication', status: 'In acquisition', accuracy: 76 },
          { title: 'Tolerates transition between therapy rooms', curriculum: 'Motor Skills', status: 'Mastered', accuracy: 100 },
          { title: 'Requests preferred toy using 2-word vocalization', curriculum: 'Play Skills', status: 'In acquisition', accuracy: 65 }
        ]
      },
      {
        id: 's-arka-37',
        displayId: '#37',
        name: 'Early Intervention ABA - Session #37',
        status: 'Completed',
        scheduledFor: 'Tue 10 Jun 2026',
        duration: '2 hours',
        therapist: 'Pak Reza',
        recordedAtDate: '10 Jun 2026',
        recordedAtRange: '15:00 - 17:00',
        targetCount: 3,
        targets: [
          { title: 'Transitions from preferred to non-preferred activity', curriculum: 'Communication', status: 'In acquisition', accuracy: 71 },
          { title: 'Tolerates transition between therapy rooms', curriculum: 'Motor Skills', status: 'Mastered', accuracy: 100 },
          { title: 'Requests preferred toy using 2-word vocalization', curriculum: 'Play Skills', status: 'In acquisition', accuracy: 50 }
        ]
      }
    ],

    // Clinical Reports
    reports: [
      {
        id: 'r-arka-01',
        displayId: 'REP-2026-06',
        name: 'ABA Progress Evaluation Report - June',
        status: 'Published',
        dateStart: '01 Jun 2026',
        dateEnd: '14 Jun 2026',
        by: 'Ibu Fina (BCBA)',
        narratives: [
          'This report summarizes Arka\'s progress between June 1 and June 14, 2026. Data was collected across scheduled early intervention sessions using a mix of data collection methods tailored to each target\'s skill domain.',
          'Overall, Arka has shown steady engagement during sessions, with therapists noting improved attending behavior and a reduction in the duration of tantrums during transitions. Caregiver reports from home settings are consistent with clinic-based observations.',
          'The clinical team recommends continuing the current treatment intensity of 3 sessions per week, with a focus on generalizing communication targets at home.'
        ],
        targetIds: ['t-arka-01', 't-arka-02', 't-arka-03']
      }
    ],

    goals: [
      { name: 'Communication', mastered: 3, total: 5, progress: 60 },
      { name: 'Social play', mastered: 1, total: 4, progress: 25 },
      { name: 'Self-help & daily living', mastered: 2, total: 3, progress: 66 },
      { name: 'Behaviour regulation', mastered: 0, total: 2, progress: 10 }
    ],
    progressSummary: {
      totalTargets: 12,
      mastered: 6,
      emerging: 3,
      notStarted: 3,
      onTrackPercent: 72
    },
    careTeam: [
      { name: 'Pak Reza', role: 'Lead therapist (RBT)', avatar: 'R', color: 'av-blossom', status: 'Active' },
      { name: 'Mbak Dina', role: 'Client coordinator', avatar: 'D', color: 'av-purple', status: null },
      { name: 'Ibu Fina', role: 'Supervising BCBA', avatar: 'F', color: 'av-amber', status: null }
    ],
    recentHistory: [
      { type: 'RPT', title: 'Session report #38', date: '14 Jun 2026', by: 'Pak Reza', status: 'Completed' },
      { type: 'RPT', title: 'Session report #37', date: '10 Jun 2026', by: 'Pak Reza', status: 'Completed' },
      { type: 'ASM', title: 'Quarterly assessment', date: '01 Jun 2026', by: 'Ibu Fina (BCBA)', status: 'Completed' }
    ]
  },
  {
    id: 'nadia',
    name: 'Nadia',
    age: 7,
    avatar: 'N',
    avatarClass: 'av-blossom',
    gender: 'Female',
    dob: '2019-07-22',
    program: 'Social Skills Group',
    startDate: '15 Mar 2026',
    sessionsPerWeek: 2,
    leadTherapist: 'Mbak Dina',
    condition: 'client',
    sessionCredits: 11,
    rescheduleCredits: 6,
    checkedIn: false,
    sessionDone: false,
    
    // Detailed Profile (General, Medical, Parent Info similar to blubridge-vue & parent-portal-prototype)
    placeOfBirth: 'Bandung',
    religion: 'Islam',
    address: 'Jl. Kemang Raya No. 42, Jakarta Selatan',
    email: 'sari.dewi@email.com',
    phone: '+62 812 3456 7890',
    education: 'Elementary School Grade 2',
    diagnosis: 'Social Communication Disorder',
    
    medicalInfo: {
      gestationalAge: '39 weeks',
      birthWeight: '3.3 kg',
      birthLength: '50 cm',
      deliveryType: 'Normal delivery',
      neonatalHistory: 'Healthy at birth, no significant neonatal complications.',
      medicalHistory: 'No specific medical concerns or allergies.',
      therapyHistory: 'Referred by school therapist due to struggles with peer integration.'
    },
    
    parentInfo: {
      fatherName: 'Bapak Budi Santoso',
      fatherPhone: '+62 811 9876 543',
      fatherOccupation: 'Software Engineer',
      motherName: 'Ibu Sari Dewi',
      motherPhone: '+62 812 3456 7890',
      motherOccupation: 'Marketing Manager'
    },

    // Expanded Targets List
    targets: [
      {
        id: 't-nadia-01',
        title: 'Initiates a conversation with a peer',
        curriculum: 'Social Skills',
        method: 'Frequency',
        status: 'In acquisition',
        goal: 'Improve natural initiating of social peer contacts.',
        successMetric: '5 independent social initiations per 90-minute group session across 4 consecutive sessions',
        clinicalDescription: 'Target matches peer-play skills, tracking rate of independent initiations.',
        simplifiedDescription: 'Encourages Nadia to say hello and start conversations with new classmates on her own.'
      },
      {
        id: 't-nadia-02',
        title: 'Tolerates losing a board game',
        curriculum: 'Self-Regulation',
        method: 'Cold Probe',
        status: 'Mastered',
        goal: 'Reduce emotional dysregulation when facing negative game outcomes.',
        successMetric: 'Zero maladaptive responses upon game completion for 3 consecutive opportunities',
        clinicalDescription: 'Cold probe tracking during small group game conditions.',
        simplifiedDescription: 'Helps Nadia stay calm, smile, and say "good game" even when she doesn\'t win.'
      }
    ],

    // Expanded Sessions List
    sessions: [
      {
        id: 's-nadia-12',
        displayId: '#12',
        name: 'Social Skills Group - Session #12',
        status: 'Completed',
        scheduledFor: 'Fri 13 Jun 2026',
        duration: '1.5 hours',
        therapist: 'Mbak Dina',
        recordedAtDate: '13 Jun 2026',
        recordedAtRange: '10:00 - 11:30',
        targetCount: 2,
        targets: [
          { title: 'Initiates a conversation with a peer', curriculum: 'Social Skills', status: 'In acquisition', accuracy: 60 },
          { title: 'Tolerates losing a board game', curriculum: 'Self-Regulation', status: 'Mastered', accuracy: 100 }
        ]
      }
    ],

    // Reports
    reports: [
      {
        id: 'r-nadia-01',
        displayId: 'REP-2026-06',
        name: 'ABA Progress Evaluation Report - June',
        status: 'Published',
        dateStart: '01 Jun 2026',
        dateEnd: '13 Jun 2026',
        by: 'Ibu Fina (BCBA)',
        narratives: [
          'This report summarizes Nadia\'s progress between June 1 and June 13, 2026. Data was collected across social skill group sessions.',
          'Nadia is showing excellent progress tolerating game losses, regularly demonstrating positive regulation patterns. Initiating vocalizations remains an ongoing target.',
          'Clinical recommendation is to continue existing social skill modules with emphasis on conversational turn-taking.'
        ],
        targetIds: ['t-nadia-01', 't-nadia-02']
      }
    ],

    goals: [
      { name: 'Peer interaction', mastered: 2, total: 4, progress: 50 },
      { name: 'Emotional regulation', mastered: 1, total: 3, progress: 33 },
      { name: 'Turn-taking', mastered: 3, total: 4, progress: 75 }
    ],
    progressSummary: {
      totalTargets: 11,
      mastered: 6,
      emerging: 3,
      notStarted: 2,
      onTrackPercent: 65
    },
    careTeam: [
      { name: 'Mbak Dina', role: 'Lead therapist (RBT)', avatar: 'D', color: 'av-purple', status: 'Active' },
      { name: 'Ibu Fina', role: 'Supervising BCBA', avatar: 'F', color: 'av-amber', status: null }
    ],
    recentHistory: [
      { type: 'RPT', title: 'Session report #12', date: '13 Jun 2026', by: 'Mbak Dina', status: 'Completed' },
      { type: 'RPT', title: 'Session report #11', date: '09 Jun 2026', by: 'Mbak Dina', status: 'Completed' }
    ]
  }
];

export const appointments = {
  upcoming: [
    { id: 1, wd: 'Thu', d: '19', month: 'Jun', time: '15:00–17:00', therapist: 'Pak Reza', child: 'Arka', status: 'confirmed', location: 'in-center' },
    { id: 2, wd: 'Mon', d: '22', month: 'Jun', time: '15:00–17:00', therapist: 'Pak Reza', child: 'Arka', status: 'confirmed', location: 'in-center' },
    { id: 3, wd: 'Thu', d: '25', month: 'Jun', time: '15:00–17:00', therapist: 'Pak Reza', child: 'Arka', status: 'confirmed', location: 'in-center' },
    { id: 4, wd: 'Tue', d: '20', month: 'Jun', time: '10:00–11:30', therapist: 'Mbak Dina', child: 'Nadia', status: 'confirmed', location: 'in-center' },
    { id: 5, wd: 'Fri', d: '23', month: 'Jun', time: '10:00–11:30', therapist: 'Mbak Dina', child: 'Nadia', status: 'pending', location: 'in-center' }
  ],
  past: [
    { id: 101, wd: 'Sat', d: '14', month: 'Jun', time: '15:00', therapist: 'Pak Reza', child: 'Arka', status: 'completed', session: '#38', hasReport: true },
    { id: 102, wd: 'Tue', d: '10', month: 'Jun', time: '15:00', therapist: 'Pak Reza', child: 'Arka', status: 'completed', session: '#37', hasReport: true },
    { id: 103, wd: 'Sat', d: '07', month: 'Jun', time: '15:00', therapist: 'Pak Reza', child: 'Arka', status: 'completed', session: null, note: 'Rescheduled from 06 Jun' },
    { id: 104, wd: 'Fri', d: '13', month: 'Jun', time: '10:00', therapist: 'Mbak Dina', child: 'Nadia', status: 'completed', session: '#12', hasReport: true }
  ],
  requests: []
};

export const availableSlots = [
  { label: 'Mon 22 · 09:00', day: 'Mon 22', time: '09:00' },
  { label: 'Mon 22 · 13:00', day: 'Mon 22', time: '13:00' },
  { label: 'Tue 23 · 15:00', day: 'Tue 23', time: '15:00' },
  { label: 'Wed 24 · 10:00', day: 'Wed 24', time: '10:00' },
  { label: 'Thu 25 · 09:00', day: 'Thu 25', time: '09:00' },
  { label: 'Fri 26 · 13:00', day: 'Fri 26', time: '13:00' }
];

export const progressData = {
  percentage: [18, 30, 28, 45, 52, 68, 74, 88],
  frequency: [3, 5, 4, 7, 9, 11, 12, 15],
  cumulative: [3, 8, 12, 19, 28, 39, 51, 66],
  weeks: ['wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8']
};

export const reports = [
  { id: 'r1', title: 'Session report #38', date: '14 Jun 2026', by: 'Pak Reza', type: 'PDF', downloadable: true, shared: true },
  { id: 'r2', title: 'Session report #37', date: '10 Jun 2026', by: 'Pak Reza', type: 'PDF', downloadable: true, shared: true },
  { id: 'r3', title: 'Monthly progress summary', date: '31 May 2026', by: 'Ibu Fina (BCBA)', type: 'PDF', downloadable: true, shared: true },
  { id: 'r4', title: 'Quarterly assessment', date: '01 Jun 2026', by: 'Ibu Fina (BCBA)', type: '···', downloadable: false, shared: false, preparing: true }
];

export const dailyReports = {
  today: {
    n: '#39', date: 'Thu 19 Jun 2026 · 15:00–17:00', therapist: 'Pak Reza',
    chips: [['82%', 'success · 18 trials'], ['3', 'independent mands'], ['4', 'targets worked'], ['1', 'new mastery 🌸']],
    note: 'Arka stayed regulated through every transition today and used "more" independently three times. We started turn-taking with toy cars — lots of smiles.',
    photos: [
      { emoji: '🧱', label: 'Block tower', from: '#6E5CE6', to: '#5A4BD4' },
      { emoji: '🎨', label: 'Free drawing', from: '#E0567E', to: '#C23C66' },
      { emoji: '🚗', label: 'Turn-taking', from: '#D98A2B', to: '#B86F18' },
      { emoji: '🍎', label: 'Snack routine', from: '#2E8B63', to: '#1f6e4c' }
    ]
  },
  '38': {
    n: '#38', date: 'Sat 14 Jun 2026 · 15:00', therapist: 'Pak Reza',
    chips: [['76%', 'success · 16 trials'], ['2', 'independent mands'], ['3', 'targets worked']],
    note: 'Strong eye contact today and 3 independent mands. Tantrum at transition reduced to under a minute.',
    photos: [
      { emoji: '🧩', label: 'Matching game', from: '#6E5CE6', to: '#5A4BD4' },
      { emoji: '📚', label: 'Story time', from: '#E0567E', to: '#C23C66' }
    ]
  },
  '37': {
    n: '#37', date: 'Tue 10 Jun 2026 · 15:00', therapist: 'Pak Reza',
    chips: [['71%', 'success · 15 trials'], ['1', 'independent mand'], ['3', 'targets worked']],
    note: 'Good session focused on receptive labels. Needed a little more prompting on transitions today.',
    photos: []
  }
};

export const credits = {
  arka: { session: 2, resched: 4 },
  nadia: { session: 11, resched: 6 }
};

export const transactions = [
  { title: 'Session #38 attended', date: '14 Jun 2026', amount: '−1 credit', direction: 'out', child: 'Arka' },
  { title: 'Reschedule (06→07 Jun)', date: '07 Jun 2026', amount: '−1 reschedule', direction: 'out', child: 'Arka' },
  { title: 'Top-up confirmed by clinic', date: '10 May 2026', amount: '+20 credits', direction: 'in', child: 'Arka' },
  { title: 'Session #37 attended', date: '10 Jun 2026', amount: '−1 credit', direction: 'out', child: 'Arka' },
  { title: 'Session #12 attended', date: '13 Jun 2026', amount: '−1 credit', direction: 'out', child: 'Nadia' }
];

export const statements = [
  { id: 'st1', month: 'JUN', title: 'June 2026 statement', detail: 'Credit activity · in progress' },
  { id: 'st2', month: 'MAY', title: 'May 2026 statement', detail: 'Receipt for 20-credit top-up' },
  { id: 'st3', month: 'APR', title: 'April 2026 statement', detail: 'Credit activity' }
];

export const topupPackages = [
  { id: '8', label: '8 sessions', price: 'Rp 2.400.000', credits: '8 cr' },
  { id: '20', label: '20 sessions', price: 'Rp 5.500.000 · best value', credits: '20 cr' },
  { id: 'custom', label: 'Custom amount', price: 'Tell the clinic', credits: '' }
];

export const notifications = [
  { id: 'n1', type: 'blue', icon: 'calendar', title: 'Session tomorrow at 15:00', detail: 'With Pak Reza · 19 Jun', unread: true },
  { id: 'n2', type: 'amber', icon: 'alert', title: 'Your credits are running low', detail: '2 session credits left · top-up soon', unread: true },
  { id: 'n3', type: 'rose', icon: 'file', title: 'New report shared: Session #38', detail: '14 Jun · tap to view', unread: true },
  { id: 'n4', type: 'blue', icon: 'check', title: 'Reschedule confirmed', detail: 'Moved to Sat 07 Jun · 10 Jun', unread: false }
];
