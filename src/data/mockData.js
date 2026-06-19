// Mock Data for Parent Portal CRM Demo (Standalone)

export const clients = [
  {
    id: 1,
    name: "Aiden Carter",
    avatar: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=150&auto=format&fit=crop&q=80",
    age: 6,
    status: "Active",
    dob: "2020-04-12",
    gender: "Male",
    parentName: "Sarah Carter",
    phone: "(555) 019-2834",
    email: "sarah.carter@example.com",
    address: "123 Maple Street, Oakville, ON",
    demographics: {
      languages: "English",
      schoolGrade: "Kindergarten",
      emergencyContact: "John Carter (Father) - (555) 019-2835"
    },
    treatmentPlan: {
      diagnosis: "Autism Spectrum Disorder (Level 1) & Speech Delay",
      startDate: "2024-09-15",
      objectives: "Improve articulation of phonemes /s/ and /z/, increase expressive vocabulary to support 4-5 word phrases, and develop sensory coping strategies during high-stimulus transitions.",
      frequency: "2x per week (Speech & Occupational Therapy)"
    },
    progressReports: [
      { date: "2026-06-10", notes: "Aiden successfully articulated /s/ sounds in the initial position of words in 8/10 trials. Expressed frustration when transitioning to fine motor tasks, but self-regulated within 3 minutes using deep breathing visual cards." },
      { date: "2026-05-28", notes: "Excellent engagement today. Maintained joint attention for 15 minutes during the interactive block-building activity. Demonstrated improved turn-taking skills." },
      { date: "2026-05-14", notes: "Speech assessment showed a 15% increase in expressive vocabulary compared to the baseline test. Pronunciation of plural endings remains a target." }
    ],
    sessionHistory: [
      { date: "2026-06-18", therapist: "Ms. Clara Sterling, SLP", notes: "Focused on /s/ blend articulation. Aiden was highly cooperative. Completed puzzle task with minimal redirection." },
      { date: "2026-06-15", therapist: "Dr. Marcus Vance, OTR/L", notes: "Sensory integration session. Addressed tactile hypersensitivity using textured putty. Aiden tolerated the medium texture for 8 minutes." },
      { date: "2026-06-11", therapist: "Ms. Clara Sterling, SLP", notes: "Explored two-step directions. Aiden completed tasks with visual prompts. Excellent progress." }
    ],
    assessments: [
      { date: "2026-03-15", type: "Standardized Articulation Assessment (GFTA-3)", result: "Score: 78 (Mild-to-moderate speech sound delay. Focus recommended on late-developing sounds.)" },
      { date: "2025-11-10", type: "Sensory Profile 2", result: "Aiden exhibits sensory-seeking behaviors in auditory environments and sensory-avoidant behaviors for fine tactile inputs." }
    ],
    goals: [
      { id: "g1", text: "Articulate /s/ and /z/ blends in sentences with 80% accuracy.", progress: 75 },
      { id: "g2", text: "Initiate peer play using verbal cues in 3 out of 5 opportunities.", progress: 50 },
      { id: "g3", text: "Tolerate transitions between therapy activities with less than 1 minute of dysregulation.", progress: 90 }
    ],
    sensitiveData: {
      bankName: "Global Wealth Bank",
      accountNumber: "•••• •••• •••• 9876",
      routingNumber: "••••••321",
      billingMethod: "Direct ACH Auto-Pay",
      ssn: "•••-••-4567"
    }
  },
  {
    id: 2,
    name: "Chloe Rodriguez",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    age: 8,
    status: "Active",
    dob: "2018-08-22",
    gender: "Female",
    parentName: "Elena Rodriguez",
    phone: "(555) 014-9988",
    email: "elena.rod@example.com",
    address: "789 Pine Avenue, Richmond Hill, ON",
    demographics: {
      languages: "English, Spanish",
      schoolGrade: "2nd Grade",
      emergencyContact: "Roberto Rodriguez (Father) - (555) 014-9989"
    },
    treatmentPlan: {
      diagnosis: "Developmental Coordination Disorder (DCD)",
      startDate: "2025-01-10",
      objectives: "Improve fine motor precision for writing and cutting, strengthen core musculature for postural control, and enhance bilateral coordination for jumping and throwing.",
      frequency: "1x per week (Occupational Therapy)"
    },
    progressReports: [
      { date: "2026-06-12", notes: "Chloe demonstrated a mature tripod grasp today with minor verbal cues. Wrote 4 complete sentences legibly. Scissors cutting accuracy improved to within 0.25 inches of the template line." },
      { date: "2026-06-03", notes: "Postural endurance during writing is improving. Maintained upright posture for 12 minutes before showing signs of fatigue." }
    ],
    sessionHistory: [
      { date: "2026-06-17", therapist: "Dr. Marcus Vance, OTR/L", notes: "Fine motor circuit: bead threading, scissor cutting, and handwriting practice. Chloe was enthusiastic and showed excellent pencil control." },
      { date: "2026-06-10", therapist: "Dr. Marcus Vance, OTR/L", notes: "Gross motor coordination: balance beam and ball throwing. Focus on core stability. Core fatigue was observed after 15 minutes." }
    ],
    assessments: [
      { date: "2026-01-08", type: "BOT-2 (Bruininks-Oseretsky Test of Motor Proficiency)", result: "Fine Manual Control standard score: 38 (Below Average). Bilateral coordination standard score: 42 (Average)." }
    ],
    goals: [
      { id: "g4", text: "Maintain a functional tripod pencil grasp for 10 continuous minutes of handwriting.", progress: 80 },
      { id: "g5", text: "Cut complex shapes (stars, circles) within 1/8 inch of the boundary line.", progress: 65 },
      { id: "g6", text: "Independently tie shoelaces using the double-loop method.", progress: 30 }
    ],
    sensitiveData: {
      bankName: "TD Canada Trust",
      accountNumber: "•••• •••• •••• 1245",
      routingNumber: "••••••004",
      billingMethod: "Visa Debit on File",
      ssn: "•••-••-1122"
    }
  },
  {
    id: 3,
    name: "Ethan Chen",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    age: 5,
    status: "Active",
    dob: "2021-02-05",
    gender: "Male",
    parentName: "Wei Chen",
    phone: "(555) 012-3456",
    email: "wei.chen@example.com",
    address: "45 Broadview Ave, Toronto, ON",
    demographics: {
      languages: "English, Mandarin",
      schoolGrade: "Pre-K",
      emergencyContact: "Lina Chen (Mother) - (555) 012-3457"
    },
    treatmentPlan: {
      diagnosis: "Speech Sound Disorder (Phonological Delay)",
      startDate: "2025-03-01",
      objectives: "Eliminate phonological processes of fronting (e.g. key -> tea) and stopping of fricatives, improve auditory discrimination, and increase speech intelligibility to unfamiliar listeners.",
      frequency: "2x per week (Speech Therapy)"
    },
    progressReports: [
      { date: "2026-06-11", notes: "Ethan successfully discriminated /k/ vs /t/ in 9/10 listening exercises. Produced initial /k/ in words with 70% accuracy." },
      { date: "2026-06-04", notes: "Very playful session today. Intelligibility was high during structured play. Fronting persists in rapid conversation." }
    ],
    sessionHistory: [
      { date: "2026-06-16", therapist: "Ms. Clara Sterling, SLP", notes: "Minimal pairs activity (key/tea, cap/tap). Ethan showed high interest and solid discrimination skills." },
      { date: "2026-06-09", therapist: "Ms. Clara Sterling, SLP", notes: "Focused on velar sounds in play. Aiden was distracted by toy vehicles but participated when incorporated." }
    ],
    assessments: [
      { date: "2026-02-20", type: "Goldman-Fristoe Test of Articulation", result: "Intelligibility score: 65% in conversational speech. Prominent velar fronting." }
    ],
    goals: [
      { id: "g7", text: "Produce velar consonants /k/ and /g/ in single words with 85% accuracy.", progress: 70 },
      { id: "g8", text: "Increase speech intelligibility to 80% in unstructured conversational play.", progress: 60 }
    ],
    sensitiveData: {
      bankName: "RBC Royal Bank",
      accountNumber: "•••• •••• •••• 8841",
      routingNumber: "••••••003",
      billingMethod: "Mastercard Auto-Pay",
      ssn: "•••-••-8877"
    }
  },
  {
    id: 4,
    name: "Lily Thompson",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    age: 9,
    status: "Inactive",
    dob: "2017-05-18",
    gender: "Female",
    parentName: "David Thompson",
    phone: "(555) 018-7711",
    email: "david.t@example.com",
    address: "12 Birch Boulevard, Markham, ON",
    demographics: {
      languages: "English",
      schoolGrade: "3rd Grade",
      emergencyContact: "Susan Thompson (Mother) - (555) 018-7712"
    },
    treatmentPlan: {
      diagnosis: "Social Communication Disorder",
      startDate: "2024-01-15",
      objectives: "Develop conversational turn-taking, recognize and interpret non-verbal emotional cues, and practice conflict resolution strategies in social play.",
      frequency: "Paused (Graduated in April 2026)"
    },
    progressReports: [
      { date: "2026-04-20", notes: "Final review. Lily met all core social targets. She successfully engaged in cooperative board games, took perspective shifts, and self-advocated." },
      { date: "2026-03-15", notes: "Lily showed excellent comprehension of sarcasm and tone of voice during roleplay exercises. Highly interactive." }
    ],
    sessionHistory: [
      { date: "2026-04-18", therapist: "Ms. Clara Sterling, SLP", notes: "Graduation session. Reviewed social interaction strategies. Lily expressed pride in her accomplishments." },
      { date: "2026-04-11", therapist: "Ms. Clara Sterling, SLP", notes: "Group peer play simulation. Lily led the group project structure with high empathy and clear communication." }
    ],
    assessments: [
      { date: "2026-04-15", type: "Social Language Development Test", result: "Scores in 85th percentile (Normal range). Met all clinical graduation requirements." }
    ],
    goals: [
      { id: "g9", text: "Maintain a conversation on a peer's topic of interest for 4+ turns.", progress: 100 },
      { id: "g10", text: "Correctly identify facial expressions and emotional tone in video clips with 90% accuracy.", progress: 100 }
    ],
    sensitiveData: {
      bankName: "CIBC Bank",
      accountNumber: "•••• •••• •••• 9012",
      routingNumber: "••••••010",
      billingMethod: "Manual Invoice Billing",
      ssn: "•••-••-5566"
    }
  },
  {
    id: 5,
    name: "Liam O'Connor",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80",
    age: 7,
    status: "Active",
    dob: "2019-11-30",
    gender: "Male",
    parentName: "Fiona O'Connor",
    phone: "(555) 016-3344",
    email: "fiona.oc@example.com",
    address: "34 High Park Ave, Toronto, ON",
    demographics: {
      languages: "English, Irish",
      schoolGrade: "1st Grade",
      emergencyContact: "Sean O'Connor (Father) - (555) 016-3345"
    },
    treatmentPlan: {
      diagnosis: "Sensory Processing Sensitivity & Dyspraxia",
      startDate: "2025-06-15",
      objectives: "Improve vestibular and proprioceptive integration, develop motor planning for playground navigation, and reduce hyper-reactivity to sudden auditory stimulus.",
      frequency: "1x per week (Occupational Therapy)"
    },
    progressReports: [
      { date: "2026-06-15", notes: "Liam navigated a 4-step gross motor obstacle course with only minor balancing support. Wore sound-dampening headphones during auditory tolerance training." },
      { date: "2026-06-01", notes: "Liam completed the swing swinging protocol. Exhibited normal post-rotary nystagmus and reported feeling regulated." }
    ],
    sessionHistory: [
      { date: "2026-06-15", therapist: "Dr. Marcus Vance, OTR/L", notes: "Proprioceptive work: weighted compression vest trial and wall pushes. Liam liked the vest and concentrated longer on puzzle cards." },
      { date: "2026-06-08", therapist: "Dr. Marcus Vance, OTR/L", notes: "Climbing wall motor planning session. Liam planned foot placement with physical guidance. Shows positive attitude." }
    ],
    assessments: [
      { date: "2025-06-02", type: "Sensory Integration and Praxis Tests (SIPT)", result: "Significant deficit in motor planning (dyspraxia) and bilateral integration." }
    ],
    goals: [
      { id: "g11", text: "Successfully cross a 10-foot balance beam with no more than 1 slip.", progress: 50 },
      { id: "g12", text: "Follow a 3-step motor navigation sequence without verbal prompts.", progress: 40 },
      { id: "g13", text: "Tolerate lunchroom sound levels for 15 minutes using sensory tools.", progress: 80 }
    ],
    sensitiveData: {
      bankName: "Scotiabank",
      accountNumber: "•••• •••• •••• 5592",
      routingNumber: "••••••002",
      billingMethod: "Direct ACH Auto-Pay",
      ssn: "•••-••-9933"
    }
  }
];

export const schedulingEvents = [
  // Confirmed, Pending, Cancelled
  { id: 101, clientId: 1, clientName: "Aiden Carter", therapistName: "Ms. Clara Sterling", time: "2026-06-22T09:00:00", duration: 60, status: "Confirmed", type: "Speech Therapy" },
  { id: 102, clientId: 1, clientName: "Aiden Carter", therapistName: "Dr. Marcus Vance", time: "2026-06-24T10:30:00", duration: 60, status: "Confirmed", type: "Occupational Therapy" },
  { id: 103, clientId: 2, clientName: "Chloe Rodriguez", therapistName: "Dr. Marcus Vance", time: "2026-06-22T13:00:00", duration: 60, status: "Confirmed", type: "Occupational Therapy" },
  { id: 104, clientId: 3, clientName: "Ethan Chen", therapistName: "Ms. Clara Sterling", time: "2026-06-23T11:00:00", duration: 60, status: "Pending", type: "Speech Therapy" },
  { id: 105, clientId: 5, clientName: "Liam O'Connor", therapistName: "Dr. Marcus Vance", time: "2026-06-23T14:30:00", duration: 60, status: "Confirmed", type: "Occupational Therapy" },
  { id: 106, clientId: 3, clientName: "Ethan Chen", therapistName: "Ms. Clara Sterling", time: "2026-06-25T09:00:00", duration: 60, status: "Confirmed", type: "Speech Therapy" },
  { id: 107, clientId: 2, clientName: "Chloe Rodriguez", therapistName: "Dr. Marcus Vance", time: "2026-06-25T15:00:00", duration: 60, status: "Cancelled", type: "Occupational Therapy", cancelReason: "Client ill" },
  { id: 108, clientId: 1, clientName: "Aiden Carter", therapistName: "Ms. Clara Sterling", time: "2026-06-29T09:00:00", duration: 60, status: "Confirmed", type: "Speech Therapy" },
  { id: 109, clientId: 5, clientName: "Liam O'Connor", therapistName: "Dr. Marcus Vance", time: "2026-06-29T14:30:00", duration: 60, status: "Pending", type: "Occupational Therapy" },
  { id: 110, clientId: 3, clientName: "Ethan Chen", therapistName: "Ms. Clara Sterling", time: "2026-06-30T11:00:00", duration: 60, status: "Confirmed", type: "Speech Therapy" },
  { id: 111, clientId: 2, clientName: "Chloe Rodriguez", therapistName: "Dr. Marcus Vance", time: "2026-06-18T10:00:00", duration: 60, status: "Confirmed", type: "Occupational Therapy" },
  { id: 112, clientId: 1, clientName: "Aiden Carter", therapistName: "Ms. Clara Sterling", time: "2026-06-18T15:30:00", duration: 60, status: "Confirmed", type: "Speech Therapy" }
];

export const availableSlots = [
  { id: 201, day: "Tuesday (Jun 23)", time: "09:30 AM - 10:30 AM", room: "Sensory Room B" },
  { id: 202, day: "Wednesday (Jun 24)", time: "01:00 PM - 02:00 PM", room: "Speech Suite A" },
  { id: 203, day: "Friday (Jun 26)", time: "10:00 AM - 11:00 AM", room: "Gross Motor Gym" },
  { id: 204, day: "Friday (Jun 26)", time: "03:30 PM - 04:30 PM", room: "Speech Suite B" }
];

export const staff = [
  {
    id: 1,
    name: "Ms. Clara Sterling, SLP",
    role: "Lead Speech-Language Pathologist",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    specialty: "Pediatric Speech Sound Disorders & Social Communication",
    status: "Available",
    assignedClients: ["Aiden Carter", "Ethan Chen", "Lily Thompson"],
    weeklySchedule: "Mon–Fri, 08:30 – 16:30",
    billableHours: 118,
    nonBillableHours: 24,
    timeOffRequests: [
      { id: "to1", dateRange: "Jul 03, 2026 - Jul 05, 2026", reason: "Professional Development Seminar", status: "Approved" },
      { id: "to2", dateRange: "Aug 17, 2026 - Aug 21, 2026", reason: "Annual Family Vacation", status: "Pending" }
    ]
  },
  {
    id: 2,
    name: "Dr. Marcus Vance, OTR/L",
    role: "Doctor of Occupational Therapy",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    specialty: "Sensory Integration, Praxis & Fine Motor Rehabilitation",
    status: "Available",
    assignedClients: ["Aiden Carter", "Chloe Rodriguez", "Liam O'Connor"],
    weeklySchedule: "Mon–Thu, 09:00 – 17:00",
    billableHours: 96,
    nonBillableHours: 18,
    timeOffRequests: [
      { id: "to3", dateRange: "Jun 26, 2026", reason: "Dental Appointment (PM Only)", status: "Approved" }
    ]
  },
  {
    id: 3,
    name: "Mr. Jeffrey Barnes, BCBA",
    role: "Board Certified Behavior Analyst",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    specialty: "Applied Behavior Analysis & Positive Behavior Support",
    status: "Available",
    assignedClients: ["Aiden Carter"],
    weeklySchedule: "Tue–Sat, 10:00 – 18:00",
    billableHours: 88,
    nonBillableHours: 32,
    timeOffRequests: []
  },
  {
    id: 4,
    name: "Ms. Sarah Jenkins, PT, DPT",
    role: "Doctor of Physical Therapy",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    specialty: "Pediatric Orthopedics & Gross Motor Development",
    status: "On Leave",
    assignedClients: ["Chloe Rodriguez", "Liam O'Connor"],
    weeklySchedule: "Mon–Fri, 09:00 – 17:00",
    billableHours: 64,
    nonBillableHours: 12,
    timeOffRequests: [
      { id: "to4", dateRange: "Jun 15, 2026 - Jun 22, 2026", reason: "Medical Leave", status: "Approved" }
    ]
  }
];

export const invoices = [
  {
    id: "INV-2026-001",
    clientName: "Aiden Carter",
    date: "2026-06-15",
    service: "Speech & Occupational Therapy (6 Sessional Units)",
    amount: 720.00,
    status: "Paid",
    insurance: {
      provider: "Blue Cross Shield",
      policyNum: "BCX-8827-01",
      coveragePercent: 80,
      copay: 30.00
    },
    items: [
      { desc: "Speech Articulation Therapy - Unit 92507 (3x)", rate: 120.00, total: 360.00 },
      { desc: "Occupational Sensory Therapy - Unit 97530 (3x)", rate: 120.00, total: 360.00 }
    ]
  },
  {
    id: "INV-2026-002",
    clientName: "Chloe Rodriguez",
    date: "2026-06-12",
    service: "Occupational Therapy (4 Sessional Units)",
    amount: 480.00,
    status: "Paid",
    insurance: {
      provider: "SunLife Financial",
      policyNum: "SL-99120-C",
      coveragePercent: 75,
      copay: 40.00
    },
    items: [
      { desc: "Occupational Motor Planning - Unit 97530 (4x)", rate: 120.00, total: 480.00 }
    ]
  },
  {
    id: "INV-2026-003",
    clientName: "Ethan Chen",
    date: "2026-06-10",
    service: "Speech Pathology Intake & Diagnostic Assessment",
    amount: 350.00,
    status: "Paid",
    insurance: {
      provider: "Manulife Health",
      policyNum: "MNL-00318-P",
      coveragePercent: 100,
      copay: 0.00
    },
    items: [
      { desc: "Speech Pathology Comprehensive Assessment - Unit 92523", rate: 350.00, total: 350.00 }
    ]
  },
  {
    id: "INV-2026-004",
    clientName: "Liam O'Connor",
    date: "2026-06-08",
    service: "Occupational Therapy (2 Sessional Units)",
    amount: 240.00,
    status: "Unpaid",
    insurance: {
      provider: "Aetna Pediatric",
      policyNum: "AET-7712-09",
      coveragePercent: 80,
      copay: 20.00
    },
    items: [
      { desc: "Occupational Sensory Therapy - Unit 97530 (2x)", rate: 120.00, total: 240.00 }
    ]
  },
  {
    id: "INV-2026-005",
    clientName: "Aiden Carter",
    date: "2026-06-01",
    service: "Speech & Occupational Therapy (8 Sessional Units)",
    amount: 960.00,
    status: "Paid",
    insurance: {
      provider: "Blue Cross Shield",
      policyNum: "BCX-8827-01",
      coveragePercent: 80,
      copay: 30.00
    },
    items: [
      { desc: "Speech Articulation Therapy - Unit 92507 (4x)", rate: 120.00, total: 480.00 },
      { desc: "Occupational Sensory Therapy - Unit 97530 (4x)", rate: 120.00, total: 480.00 }
    ]
  },
  {
    id: "INV-2026-006",
    clientName: "Chloe Rodriguez",
    date: "2026-05-25",
    service: "Occupational Therapy (6 Sessional Units)",
    amount: 720.00,
    status: "Overdue",
    insurance: {
      provider: "SunLife Financial",
      policyNum: "SL-99120-C",
      coveragePercent: 75,
      copay: 40.00
    },
    items: [
      { desc: "Occupational Motor Planning - Unit 97530 (6x)", rate: 120.00, total: 720.00 }
    ]
  }
];

export const clientPaymentHistory = [
  { clientName: "Aiden Carter", method: "ACH Auto-Pay (GWB ••••9876)", lastPaidAmount: 720.00, lastPaidDate: "2026-06-15", status: "Active Card/ACH" },
  { clientName: "Chloe Rodriguez", method: "Visa Debit (•••• 1245)", lastPaidAmount: 480.00, lastPaidDate: "2026-06-12", status: "Active Card/ACH" },
  { clientName: "Ethan Chen", method: "Mastercard (•••• 8841)", lastPaidAmount: 350.00, lastPaidDate: "2026-06-10", status: "Active Card/ACH" },
  { clientName: "Lily Thompson", method: "Manual Bank Draft", lastPaidAmount: 450.00, lastPaidDate: "2026-04-18", status: "No Auto-pay" },
  { clientName: "Liam O'Connor", method: "ACH Auto-Pay (SCO ••••5592)", lastPaidAmount: 480.00, lastPaidDate: "2026-05-28", status: "Active Card/ACH" }
];

export const financialSummaries = {
  monthly: {
    revenue: 4350.00,
    revenueTarget: 5000.00,
    outstanding: 960.00,
    collections: 81.9 // percent
  },
  quarterly: [
    { period: "Q1 2026", revenue: 14200.00, collections: 96 },
    { period: "Q2 2026 (Est.)", revenue: 12450.00, collections: 92.5 }
  ],
  monthlyRevenueHistory: [
    { month: "Jan 2026", amount: 3950 },
    { month: "Feb 2026", amount: 4100 },
    { month: "Mar 2026", amount: 4800 },
    { month: "Apr 2026", amount: 4600 },
    { month: "May 2026", amount: 4250 },
    { month: "Jun 2026", amount: 4350 }
  ],
  outstandingPayments: [
    { clientName: "Liam O'Connor", amount: 240.00, dueDate: "2026-07-08", status: "Unpaid" },
    { clientName: "Chloe Rodriguez", amount: 720.00, dueDate: "2026-06-25", status: "Overdue" }
  ]
};
