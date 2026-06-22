<template>
  <div class="child-view">
    <!-- Active Child Profile Header Card -->
    <div v-if="!selectedReport" class="profile-header card">
      <div class="ph-main">
        <span class="avatar xl" :class="activeChild.avatarClass">{{ activeChild.avatar }}</span>
        <div class="ph-meta">
          <div class="name-row flex items-center gap-3">
            <h1 class="serif text-2xl font-bold">{{ activeChild.name }}</h1>
            <span class="status-tag" :class="activeChild.condition">
              Active {{ activeChild.condition === 'client' ? 'Client' : 'Prospect' }}
            </span>
          </div>
          <p class="sub text-sm text-muted-color">
            {{ activeChild.program }} · Started {{ activeChild.startDate }}
          </p>
        </div>
      </div>
      <div class="flex items-center gap-6">
        <div class="ph-quick-info hidden md:flex gap-6">
          <div class="info-block">
            <span class="lbl text-xs text-muted-color">Age</span>
            <span class="val text-lg font-bold">{{ activeChild.age }} yrs</span>
          </div>
          <div class="info-block">
            <span class="lbl text-xs text-muted-color">Sessions</span>
            <span class="val text-lg font-bold">{{ activeChild.sessionsPerWeek }}/wk</span>
          </div>
          <div class="info-block">
            <span class="lbl text-xs text-muted-color">Lead Therapist</span>
            <span class="val text-lg font-bold">{{ activeChild.leadTherapist }}</span>
          </div>
        </div>
        <button class="btn btn-ghost btn-sm" @click="openEditModal">
          Edit Profile
        </button>
      </div>
    </div>

    <!-- Main View Section -->
    <div v-if="selectedReport" class="card report-view-page">
      <button class="btn btn-ghost btn-sm mb-6 flex items-center gap-2" @click="selectedReport = null">
        <span>&larr; Back to Children Profile</span>
      </button>
      
      <!-- Report Content (Clinic Letterhead style) -->
      <div class="letterhead border-b pb-6 mb-6">
        <div class="flex justify-between items-start">
          <div>
            <div class="logo-text text-xl font-bold text-primary-color flex items-center gap-1">
              <span>✿</span> Blubridge
            </div>
            <p class="text-xs text-muted-color">ABA Therapy Center</p>
          </div>
          <span class="status-pill-r">Published Official</span>
        </div>
        <h2 class="serif text-2xl font-bold mt-6">{{ activeChild.name }}'s Progress Evaluation</h2>
        <p class="text-sm font-semibold text-muted-color mt-1">{{ selectedReport.name }}</p>
        <div class="flex gap-4 mt-3 text-xs text-muted-color font-mono">
          <span>ID: {{ selectedReport.displayId }}</span>
          <span>&middot;</span>
          <span>Date Range: {{ selectedReport.dateStart }} &ndash; {{ selectedReport.dateEnd }}</span>
          <span>&middot;</span>
          <span>By: {{ selectedReport.by }}</span>
        </div>
      </div>

      <!-- Narrative Section -->
      <div class="report-section mb-6">
        <h3 class="report-section-heading text-base font-semibold border-b pb-2 mb-3">Progress Summary Narrative</h3>
        <div class="report-narrative text-sm leading-relaxed space-y-3">
          <p v-for="(para, idx) in selectedReport.narratives" :key="idx">{{ para }}</p>
        </div>
      </div>

      <!-- Targets Worked On Chips -->
      <div class="report-section mb-6">
        <h3 class="report-section-heading text-base font-semibold border-b pb-2 mb-3">Targets Evaluated in Report</h3>
        <div class="flex flex-wrap gap-2">
          <span v-for="tId in selectedReport.targetIds" :key="tId" class="target-chip px-3 py-1.5 bg-evergreen-soft text-evergreen-700 text-xs font-semibold rounded-full">
            {{ getTargetTitle(tId) }}
          </span>
        </div>
      </div>

      <!-- Simulated Progress Graph -->
      <div class="report-section">
        <h3 class="report-section-heading text-base font-semibold border-b pb-2 mb-3">Simulated Target Success Chart</h3>
        <p class="text-xs text-muted-color mb-4">Target progress accuracy tracked weekly across the reporting period.</p>
        
        <div class="chart-wrapper p-4 bg-paper-color rounded-xl">
          <!-- Drawing a simple SVG line graph to represent climbing curve progress -->
          <svg viewBox="0 0 400 160" class="w-full h-auto">
            <!-- Grid Lines -->
            <line x1="40" y1="20" x2="380" y2="20" stroke="#ECE9F5" stroke-dasharray="3" />
            <line x1="40" y1="70" x2="380" y2="70" stroke="#ECE9F5" stroke-dasharray="3" />
            <line x1="40" y1="120" x2="380" y2="120" stroke="#ECE9F5" stroke-dasharray="3" />
            <line x1="40" y1="140" x2="380" y2="140" stroke="#DDD8EC" stroke-width="1.5" />
            
            <!-- Axes Label -->
            <text x="10" y="24" fill="#9A93AD" font-size="10" font-family="monospace">100%</text>
            <text x="15" y="74" fill="#9A93AD" font-size="10" font-family="monospace">50%</text>
            <text x="20" y="124" fill="#9A93AD" font-size="10" font-family="monospace">0%</text>
            
            <!-- Weeks Label -->
            <text x="40" y="155" fill="#9A93AD" font-size="10" font-family="monospace">Wk 1</text>
            <text x="125" y="155" fill="#9A93AD" font-size="10" font-family="monospace">Wk 2</text>
            <text x="210" y="155" fill="#9A93AD" font-size="10" font-family="monospace">Wk 3</text>
            <text x="295" y="155" fill="#9A93AD" font-size="10" font-family="monospace">Wk 4</text>
            <text x="370" y="155" fill="#9A93AD" font-size="10" font-family="monospace">End</text>

            <!-- Line representation for Target 1 -->
            <path d="M 40 120 L 125 110 L 210 95 L 295 72 L 380 50" fill="none" stroke="#5A4BD4" stroke-width="3" stroke-linecap="round" />
            <!-- Line representation for Target 2 (Mastered transition) -->
            <path d="M 40 90 L 125 70 L 210 50 L 295 28 L 380 20" fill="none" stroke="#E0567E" stroke-width="3" stroke-linecap="round" />
            
            <!-- Points representing Wks -->
            <circle cx="40" cy="120" r="4" fill="#5A4BD4" />
            <circle cx="125" cy="110" r="4" fill="#5A4BD4" />
            <circle cx="210" cy="95" r="4" fill="#5A4BD4" />
            <circle cx="295" cy="72" r="4" fill="#5A4BD4" />
            <circle cx="380" cy="50" r="4" fill="#5A4BD4" />

            <circle cx="40" cy="90" r="4" fill="#E0567E" />
            <circle cx="125" cy="70" r="4" fill="#E0567E" />
            <circle cx="210" cy="50" r="4" fill="#E0567E" />
            <circle cx="295" cy="28" r="4" fill="#E0567E" />
            <circle cx="380" cy="20" r="4" fill="#E0567E" />
          </svg>
          <div class="flex gap-6 mt-4 text-xs font-semibold justify-center">
            <span class="flex items-center gap-1.5"><i class="w-3 h-3 rounded-full bg-evergreen"></i> Communication & Language</span>
            <span class="flex items-center gap-1.5"><i class="w-3 h-3 rounded-full bg-blossom"></i> Motor Transitions</span>
          </div>
        </div>
      </div>
    </div>

    <div v-else>
      <!-- Tabs Nav -->
      <div class="tabs mb-6 flex">
        <button 
          v-for="t in tabs" 
          :key="t.id"
          :class="{ active: currentTab === t.id }"
          @click="currentTab = t.id"
        >
          {{ t.label }}
        </button>
      </div>

      <!-- Tab Contents -->
      <div class="tab-panels">
        <!-- 1. INFO TAB -->
        <div v-if="currentTab === 'info'" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- General Demographics Card -->
          <div class="card p-5 bg-card border flex flex-col gap-4">
            <h3 class="text-sm uppercase font-bold text-muted-color tracking-wide border-b pb-2 mb-1">
              General & Demographics
            </h3>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Full Name</span>
              <span class="font-semibold text-right">{{ activeChild.fullName || activeChild.name }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Nickname</span>
              <span class="font-semibold">{{ activeChild.name }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Place of Birth</span>
              <span class="font-semibold">{{ activeChild.placeOfBirth || '-' }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Date of Birth</span>
              <span class="font-semibold">{{ activeChild.dob }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Age</span>
              <span class="font-semibold">{{ activeChild.age }} yrs</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Gender</span>
              <span class="font-semibold">{{ activeChild.gender }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Religion</span>
              <span class="font-semibold">{{ activeChild.religion || '-' }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Current Education</span>
              <span class="font-semibold text-right">{{ activeChild.education || 'Not enrolled' }}</span>
            </div>
            <div class="info-item-row flex justify-between pb-1 text-sm">
              <span class="text-muted-color">Diagnosis</span>
              <span class="font-semibold text-xs bg-blossom-soft text-blossom-700 px-2 py-0.5 rounded text-right max-w-[180px]">
                {{ activeChild.diagnosis || 'None' }}
              </span>
            </div>
          </div>

          <!-- Medical Information Card -->
          <div class="card p-5 bg-card border flex flex-col gap-4">
            <h3 class="text-sm uppercase font-bold text-muted-color tracking-wide border-b pb-2 mb-1">
              Medical & Clinical Profile
            </h3>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Gestational Age</span>
              <span class="font-semibold">{{ activeChild.medicalInfo?.gestationalAge || '-' }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Birth Weight</span>
              <span class="font-semibold">{{ activeChild.medicalInfo?.birthWeight || '-' }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Birth Length</span>
              <span class="font-semibold">{{ activeChild.medicalInfo?.birthLength || '-' }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Delivery Type</span>
              <span class="font-semibold">{{ activeChild.medicalInfo?.deliveryType || '-' }}</span>
            </div>
            <div class="info-item-col flex flex-col gap-1 text-sm">
              <span class="text-muted-color font-semibold">Neonatal History</span>
              <span class="text-xs text-ink-color bg-paper-color p-2 rounded leading-relaxed">
                {{ activeChild.medicalInfo?.neonatalHistory || 'None specified' }}
              </span>
            </div>
            <div class="info-item-col flex flex-col gap-1 text-sm">
              <span class="text-muted-color font-semibold">Medical History</span>
              <span class="text-xs text-ink-color bg-paper-color p-2 rounded leading-relaxed">
                {{ activeChild.medicalInfo?.medicalHistory || 'None specified' }}
              </span>
            </div>
            <div class="info-item-col flex flex-col gap-1 text-sm">
              <span class="text-muted-color font-semibold">Therapy History</span>
              <span class="text-xs text-ink-color bg-paper-color p-2 rounded leading-relaxed">
                {{ activeChild.medicalInfo?.therapyHistory || 'None specified' }}
              </span>
            </div>
          </div>

          <!-- Parents & Coordinator Card -->
          <div class="card p-5 bg-card border flex flex-col gap-4">
            <h3 class="text-sm uppercase font-bold text-muted-color tracking-wide border-b pb-2 mb-1">
              Parent & Contact Details
            </h3>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Father's Name</span>
              <span class="font-semibold">{{ activeChild.parentInfo?.fatherName || '-' }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Father's Phone</span>
              <span class="font-semibold text-xs font-mono">{{ activeChild.parentInfo?.fatherPhone || '-' }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Father's Job</span>
              <span class="font-semibold">{{ activeChild.parentInfo?.fatherOccupation || '-' }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Mother's Name</span>
              <span class="font-semibold">{{ activeChild.parentInfo?.motherName || '-' }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Mother's Phone</span>
              <span class="font-semibold text-xs font-mono">{{ activeChild.parentInfo?.motherPhone || '-' }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Mother's Job</span>
              <span class="font-semibold">{{ activeChild.parentInfo?.motherOccupation || '-' }}</span>
            </div>
            <div class="info-item-row flex justify-between border-b pb-2 text-sm">
              <span class="text-muted-color">Primary Address</span>
              <span class="font-semibold text-xs text-right max-w-[180px] truncate-2-lines">{{ activeChild.address || '-' }}</span>
            </div>
            <div class="info-item-row flex justify-between text-sm">
              <span class="text-muted-color">Registered Email</span>
              <span class="font-semibold text-xs font-mono">{{ activeChild.email || '-' }}</span>
            </div>
          </div>
        </div>

        <!-- 2. TARGET TAB -->
        <div v-if="currentTab === 'target'" class="card p-0 overflow-hidden border">
          <div class="p-4 border-b bg-paper-color flex justify-between items-center">
            <h3 class="font-bold text-sm text-ink-color uppercase tracking-wider">Clinical Targets</h3>
            <span class="text-xs bg-evergreen text-white px-2 py-0.5 font-bold rounded-full">
              {{ activeChild.targets?.length || 0 }} Programs
            </span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-left text-sm">
              <thead>
                <tr class="bg-paper-color border-b text-muted-color text-xs uppercase font-bold">
                  <th class="p-4" style="width: 40%">Title</th>
                  <th class="p-4" style="width: 25%">Curriculum</th>
                  <th class="p-4" style="width: 20%">Method</th>
                  <th class="p-4 text-center" style="width: 15%">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y">
                <tr 
                  v-for="t in activeChild.targets" 
                  :key="t.id"
                  class="hover:bg-paper-color transition cursor-pointer"
                  @click="openTargetDetails(t)"
                >
                  <td class="p-4 font-semibold text-ink-color">{{ t.title }}</td>
                  <td class="p-4 text-muted-color">{{ t.curriculum }}</td>
                  <td class="p-4 font-mono text-xs">{{ t.method }}</td>
                  <td class="p-4 text-center">
                    <span 
                      class="px-2.5 py-1 text-xs font-bold rounded-full inline-block"
                      :class="statusTagClass(t.status)"
                    >
                      {{ t.status }}
                    </span>
                  </td>
                </tr>
                <tr v-if="!activeChild.targets || activeChild.targets.length === 0">
                  <td colspan="4" class="p-8 text-center text-muted-color">No active targets mapped.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- 3. SESSION TAB -->
        <div v-if="currentTab === 'session'" class="card p-0 overflow-hidden border">
          <div class="p-4 border-b bg-paper-color flex justify-between items-center">
            <h3 class="font-bold text-sm text-ink-color uppercase tracking-wider">Direct Session Logs</h3>
            <span class="text-xs bg-blossom text-white px-2 py-0.5 font-bold rounded-full">
              {{ activeChild.sessions?.length || 0 }} Sessions
            </span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-left text-sm">
              <thead>
                <tr class="bg-paper-color border-b text-muted-color text-xs uppercase font-bold">
                  <th class="p-4" style="width: 12%">ID</th>
                  <th class="p-4" style="width: 30%">Session Name</th>
                  <th class="p-4" style="width: 18%">Therapist</th>
                  <th class="p-4" style="width: 18%">Date</th>
                  <th class="p-4" style="width: 12%">Duration</th>
                  <th class="p-4 text-center" style="width: 10%">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y">
                <tr 
                  v-for="s in activeChild.sessions" 
                  :key="s.id"
                  class="hover:bg-paper-color transition cursor-pointer"
                  @click="openSessionDetails(s)"
                >
                  <td class="p-4 font-mono text-xs font-bold text-muted-color">{{ s.displayId }}</td>
                  <td class="p-4 font-semibold text-ink-color">{{ s.name }}</td>
                  <td class="p-4 text-muted-color">{{ s.therapist }}</td>
                  <td class="p-4">{{ s.scheduledFor }}</td>
                  <td class="p-4 text-xs font-semibold">{{ s.duration }}</td>
                  <td class="p-4 text-center">
                    <span class="px-2 py-0.5 text-xs font-bold bg-ok-soft text-ok rounded-full inline-block">
                      {{ s.status }}
                    </span>
                  </td>
                </tr>
                <tr v-if="!activeChild.sessions || activeChild.sessions.length === 0">
                  <td colspan="6" class="p-8 text-center text-muted-color">No completed sessions logged.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- 4. REPORT TAB -->
        <div v-if="currentTab === 'report'" class="card p-0 overflow-hidden border">
          <div class="p-4 border-b bg-paper-color flex justify-between items-center">
            <h3 class="font-bold text-sm text-ink-color uppercase tracking-wider">Clinical Progress Reports</h3>
            <span class="text-xs bg-primary-color text-white px-2 py-0.5 font-bold rounded-full">
              {{ activeChild.reports?.length || 0 }} Reports
            </span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full border-collapse text-left text-sm">
              <thead>
                <tr class="bg-paper-color border-b text-muted-color text-xs uppercase font-bold">
                  <th class="p-4" style="width: 15%">Report ID</th>
                  <th class="p-4" style="width: 45%">Document Title</th>
                  <th class="p-4" style="width: 25%">Reporting Period</th>
                  <th class="p-4 text-center" style="width: 15%">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y">
                <tr 
                  v-for="r in activeChild.reports" 
                  :key="r.id"
                  class="hover:bg-paper-color transition cursor-pointer"
                  @click="selectedReport = r"
                >
                  <td class="p-4 font-mono text-xs font-bold text-muted-color">{{ r.displayId }}</td>
                  <td class="p-4 font-semibold text-primary-color hover:underline">{{ r.name }}</td>
                  <td class="p-4 text-muted-color">{{ r.dateStart }} &ndash; {{ r.dateEnd }}</td>
                  <td class="p-4 text-center">
                    <span class="px-2 py-0.5 text-xs font-bold bg-ok-soft text-ok rounded-full inline-block">
                      {{ r.status }}
                    </span>
                  </td>
                </tr>
                <tr v-if="!activeChild.reports || activeChild.reports.length === 0">
                  <td colspan="4" class="p-8 text-center text-muted-color">No published progress reports.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- ================= MODAL: EDIT CHILD INFO ================= -->
    <div v-if="showEditModal" class="scrim" @click.self="showEditModal = false">
      <div class="modal max-w-lg">
        <div class="modal-h">
          <h3 class="serif text-xl font-bold">Edit Child Profile</h3>
          <button class="x" @click="showEditModal = false">✕</button>
        </div>
        <p class="modal-sub">Update demographic, medical background, and parents information.</p>
        
        <form @submit.prevent="saveEdit" class="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          <!-- SECTION 1: Demographics -->
          <div class="border-b pb-4">
            <h4 class="text-xs uppercase font-bold text-primary-color tracking-wide mb-3">Demographics</h4>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Full Name</label>
                <input type="text" v-model="editForm.fullName" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Place of Birth</label>
                <input type="text" v-model="editForm.placeOfBirth" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Date of Birth</label>
                <input type="date" v-model="editForm.dob" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Age</label>
                <input type="number" v-model.number="editForm.age" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Gender</label>
                <select v-model="editForm.gender" class="w-full p-2 border rounded-lg text-sm bg-paper-color">
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Religion</label>
                <input type="text" v-model="editForm.religion" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
              <div class="col-span-2">
                <label class="text-xs font-semibold text-muted-color mb-1 block">Current Education</label>
                <input type="text" v-model="editForm.education" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
              <div class="col-span-2">
                <label class="text-xs font-semibold text-muted-color mb-1 block">Diagnosis</label>
                <input type="text" v-model="editForm.diagnosis" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
            </div>
          </div>

          <!-- SECTION 2: Medical Profile -->
          <div class="border-b pb-4">
            <h4 class="text-xs uppercase font-bold text-primary-color tracking-wide mb-3">Medical Background</h4>
            <div class="grid grid-cols-3 gap-2 mb-3">
              <div>
                <label class="text-[10px] font-semibold text-muted-color mb-1 block">Gestational Age</label>
                <input type="text" v-model="editForm.medicalInfo.gestationalAge" class="w-full p-1.5 border rounded-lg text-xs bg-paper-color" />
              </div>
              <div>
                <label class="text-[10px] font-semibold text-muted-color mb-1 block">Birth Weight</label>
                <input type="text" v-model="editForm.medicalInfo.birthWeight" class="w-full p-1.5 border rounded-lg text-xs bg-paper-color" />
              </div>
              <div>
                <label class="text-[10px] font-semibold text-muted-color mb-1 block">Birth Length</label>
                <input type="text" v-model="editForm.medicalInfo.birthLength" class="w-full p-1.5 border rounded-lg text-xs bg-paper-color" />
              </div>
            </div>
            <div class="space-y-3">
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Delivery Type</label>
                <input type="text" v-model="editForm.medicalInfo.deliveryType" class="w-full p-2 border rounded-lg text-xs bg-paper-color" />
              </div>
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Neonatal History</label>
                <textarea v-model="editForm.medicalInfo.neonatalHistory" rows="2" class="w-full p-2 border rounded-lg text-xs bg-paper-color leading-normal"></textarea>
              </div>
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Medical History</label>
                <textarea v-model="editForm.medicalInfo.medicalHistory" rows="2" class="w-full p-2 border rounded-lg text-xs bg-paper-color leading-normal"></textarea>
              </div>
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Therapy History</label>
                <textarea v-model="editForm.medicalInfo.therapyHistory" rows="2" class="w-full p-2 border rounded-lg text-xs bg-paper-color leading-normal"></textarea>
              </div>
            </div>
          </div>

          <!-- SECTION 3: Parents -->
          <div>
            <h4 class="text-xs uppercase font-bold text-primary-color tracking-wide mb-3">Parent Information</h4>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Father's Name</label>
                <input type="text" v-model="editForm.parentInfo.fatherName" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Father's Phone</label>
                <input type="text" v-model="editForm.parentInfo.fatherPhone" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
              <div class="col-span-2">
                <label class="text-xs font-semibold text-muted-color mb-1 block">Father's Occupation</label>
                <input type="text" v-model="editForm.parentInfo.fatherOccupation" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Mother's Name</label>
                <input type="text" v-model="editForm.parentInfo.motherName" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
              <div>
                <label class="text-xs font-semibold text-muted-color mb-1 block">Mother's Phone</label>
                <input type="text" v-model="editForm.parentInfo.motherPhone" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
              <div class="col-span-2">
                <label class="text-xs font-semibold text-muted-color mb-1 block">Mother's Occupation</label>
                <input type="text" v-model="editForm.parentInfo.motherOccupation" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
              <div class="col-span-2">
                <label class="text-xs font-semibold text-muted-color mb-1 block">Primary Address</label>
                <textarea v-model="editForm.address" rows="2" class="w-full p-2 border rounded-lg text-sm bg-paper-color"></textarea>
              </div>
              <div class="col-span-2">
                <label class="text-xs font-semibold text-muted-color mb-1 block">Email</label>
                <input type="email" v-model="editForm.email" class="w-full p-2 border rounded-lg text-sm bg-paper-color" />
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="modal-actions pt-4 border-t flex justify-end gap-2">
            <button type="button" class="btn btn-ghost btn-sm" @click="showEditModal = false">Cancel</button>
            <button type="submit" class="btn btn-primary btn-sm">Save Changes</button>
          </div>
        </form>
      </div>
    </div>

    <!-- ================= MODAL: TARGET DETAILS ================= -->
    <div v-if="selectedTarget" class="scrim" @click.self="selectedTarget = null">
      <div class="modal">
        <div class="modal-h">
          <div>
            <span class="text-xs uppercase font-bold text-muted-color font-mono">{{ selectedTarget.curriculum }}</span>
            <h3 class="serif text-xl font-bold mt-1">{{ selectedTarget.title }}</h3>
          </div>
          <button class="x" @click="selectedTarget = null">✕</button>
        </div>
        <p class="modal-sub">Target details and clinical measurement settings.</p>

        <div class="space-y-4 text-sm mt-4">
          <div class="grid grid-cols-2 gap-4 border-b pb-4">
            <div>
              <span class="text-xs font-bold text-muted-color uppercase block mb-1">Measurement Method</span>
              <span class="font-semibold font-mono text-xs bg-evergreen-soft text-evergreen-700 px-2 py-1 rounded inline-block">
                {{ selectedTarget.method }}
              </span>
            </div>
            <div>
              <span class="text-xs font-bold text-muted-color uppercase block mb-1">Target Status</span>
              <span class="px-2.5 py-1 text-xs font-bold rounded-full inline-block" :class="statusTagClass(selectedTarget.status)">
                {{ selectedTarget.status }}
              </span>
            </div>
          </div>

          <div class="space-y-4">
            <div>
              <span class="text-xs font-bold text-muted-color uppercase block mb-1">Main Clinical Goal</span>
              <p class="font-semibold text-ink-color bg-paper-color p-2.5 rounded leading-relaxed">{{ selectedTarget.goal }}</p>
            </div>
            <div>
              <span class="text-xs font-bold text-muted-color uppercase block mb-1">Mastery Success Metric</span>
              <p class="font-semibold text-ink-color bg-paper-color p-2.5 rounded leading-relaxed">{{ selectedTarget.successMetric }}</p>
            </div>
            <div>
              <span class="text-xs font-bold text-muted-color uppercase block mb-1">Clinical Definition</span>
              <p class="text-muted-color text-xs bg-paper-color p-2.5 rounded leading-relaxed">{{ selectedTarget.clinicalDescription }}</p>
            </div>
            <div>
              <span class="text-xs font-bold text-muted-color uppercase block mb-1">In Plain Words (For Parents)</span>
              <p class="text-evergreen-700 text-xs bg-evergreen-soft p-2.5 rounded leading-relaxed font-semibold">
                {{ selectedTarget.simplifiedDescription }}
              </p>
            </div>
          </div>
        </div>
        <div class="modal-actions mt-6 flex justify-end">
          <button class="btn btn-primary btn-sm" @click="selectedTarget = null">Close Details</button>
        </div>
      </div>
    </div>

    <!-- ================= MODAL: SESSION DETAILS ================= -->
    <div v-if="selectedSession" class="scrim" @click.self="selectedSession = null">
      <div class="modal max-w-lg">
        <div class="modal-h">
          <div>
            <span class="text-xs font-mono font-bold text-muted-color">{{ selectedSession.displayId }}</span>
            <h3 class="serif text-xl font-bold mt-1">{{ selectedSession.name }}</h3>
          </div>
          <button class="x" @click="selectedSession = null">✕</button>
        </div>
        <p class="modal-sub">Therapy session outcomes & metrics logged by clinical staff.</p>

        <div class="space-y-4 text-sm mt-4">
          <div class="grid grid-cols-3 gap-2 border-b pb-4 text-center">
            <div>
              <span class="text-[10px] font-bold text-muted-color uppercase block mb-1">Therapist</span>
              <span class="font-semibold text-ink-color">{{ selectedSession.therapist }}</span>
            </div>
            <div>
              <span class="text-[10px] font-bold text-muted-color uppercase block mb-1">Duration</span>
              <span class="font-semibold text-ink-color">{{ selectedSession.duration }}</span>
            </div>
            <div>
              <span class="text-[10px] font-bold text-muted-color uppercase block mb-1">Status</span>
              <span class="px-2 py-0.5 text-xs font-bold bg-ok-soft text-ok rounded-full inline-block">
                {{ selectedSession.status }}
              </span>
            </div>
          </div>

          <div>
            <span class="text-xs font-bold text-muted-color uppercase block mb-3">Targets Worked & Accuracies</span>
            <div class="space-y-3">
              <div v-for="t in selectedSession.targets" :key="t.title" class="flex justify-between items-center bg-paper-color p-3 rounded-lg border">
                <div>
                  <h4 class="font-bold text-ink-color text-xs leading-normal">{{ t.title }}</h4>
                  <span class="text-[10px] text-muted-color uppercase font-bold font-mono">{{ t.curriculum }}</span>
                </div>
                <div class="flex items-center gap-3">
                  <span class="px-2 py-0.5 text-[10px] font-bold rounded" :class="statusTagClass(t.status)">
                    {{ t.status }}
                  </span>
                  <span class="font-mono font-bold text-sm text-evergreen">{{ t.accuracy }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-actions mt-6 flex justify-end">
          <button class="btn btn-primary btn-sm" @click="selectedSession = null">Close Session Info</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { state, activeChild, showToast } from '../data/state';

const tabs = [
  { id: 'info', label: 'Info' },
  { id: 'target', label: 'Target' },
  { id: 'session', label: 'Session' },
  { id: 'report', label: 'Report' }
];

const currentTab = ref('info');
const selectedReport = ref(null);
const selectedTarget = ref(null);
const selectedSession = ref(null);

// Edit child modal
const showEditModal = ref(false);
const editForm = ref({
  fullName: '',
  placeOfBirth: '',
  dob: '',
  age: 0,
  gender: 'Male',
  religion: '',
  education: '',
  diagnosis: '',
  address: '',
  email: '',
  phone: '',
  medicalInfo: {
    gestationalAge: '',
    birthWeight: '',
    birthLength: '',
    deliveryType: '',
    neonatalHistory: '',
    medicalHistory: '',
    therapyHistory: ''
  },
  parentInfo: {
    fatherName: '',
    fatherPhone: '',
    fatherOccupation: '',
    motherName: '',
    motherPhone: '',
    motherOccupation: ''
  }
});

function openEditModal() {
  const child = activeChild.value;
  editForm.value = {
    fullName: child.fullName || child.name,
    placeOfBirth: child.placeOfBirth || '',
    dob: child.dob || '',
    age: child.age || 0,
    gender: child.gender || 'Male',
    religion: child.religion || '',
    education: child.education || '',
    diagnosis: child.diagnosis || '',
    address: child.address || '',
    email: child.email || '',
    phone: child.phone || '',
    medicalInfo: {
      gestationalAge: child.medicalInfo?.gestationalAge || '',
      birthWeight: child.medicalInfo?.birthWeight || '',
      birthLength: child.medicalInfo?.birthLength || '',
      deliveryType: child.medicalInfo?.deliveryType || '',
      neonatalHistory: child.medicalInfo?.neonatalHistory || '',
      medicalHistory: child.medicalInfo?.medicalHistory || '',
      therapyHistory: child.medicalInfo?.therapyHistory || ''
    },
    parentInfo: {
      fatherName: child.parentInfo?.fatherName || '',
      fatherPhone: child.parentInfo?.fatherPhone || '',
      fatherOccupation: child.parentInfo?.fatherOccupation || '',
      motherName: child.parentInfo?.motherName || '',
      motherPhone: child.parentInfo?.motherPhone || '',
      motherOccupation: child.parentInfo?.motherOccupation || ''
    }
  };
  showEditModal.value = true;
}

function saveEdit() {
  const child = activeChild.value;
  
  // Apply edit fields back to activeChild object
  child.fullName = editForm.value.fullName;
  child.name = editForm.value.fullName.split(' ')[0] || child.name; // Keep first word as short name
  child.placeOfBirth = editForm.value.placeOfBirth;
  child.dob = editForm.value.dob;
  child.age = editForm.value.age;
  child.gender = editForm.value.gender;
  child.religion = editForm.value.religion;
  child.education = editForm.value.education;
  child.diagnosis = editForm.value.diagnosis;
  child.address = editForm.value.address;
  child.email = editForm.value.email;
  child.phone = editForm.value.phone;
  
  child.medicalInfo = { ...editForm.value.medicalInfo };
  child.parentInfo = { ...editForm.value.parentInfo };
  
  showEditModal.value = false;
  showToast('Profile updated ✓', 'The child records have been updated.');
}

function openTargetDetails(target) {
  selectedTarget.value = target;
}

function openSessionDetails(session) {
  selectedSession.value = session;
}

function getTargetTitle(tId) {
  const t = activeChild.value.targets?.find(x => x.id === tId);
  return t ? t.title : 'Therapy Goal';
}

function statusTagClass(status) {
  if (status === 'Mastered') return 'bg-ok-soft text-ok';
  if (status === 'In acquisition') return 'bg-evergreen-soft text-evergreen-700';
  if (status === 'Paused') return 'bg-paper-color text-muted-color border';
  return 'bg-amber-soft text-amber'; // Pending
}
</script>

<script>
// Keep component styles clean and scoped
</script>

<style scoped>
.child-view {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.profile-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.ph-main {
  display: flex;
  gap: 20px;
  align-items: center;
}
.avatar.xl {
  width: 72px;
  height: 72px;
  font-size: 28px;
}
.ph-meta .sub {
  color: var(--color-muted);
  margin-top: 4px;
}
.status-tag {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  padding: 3px 10px;
  border-radius: 20px;
  letter-spacing: 0.05em;
}
.status-tag.client {
  background: var(--color-ok-soft);
  color: var(--color-ok);
}
.status-tag.prospect {
  background: var(--color-amber-soft);
  color: var(--color-amber);
}

.info-block {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.info-block .lbl {
  font-size: 11.5px;
  color: var(--color-faint);
  text-transform: uppercase;
  font-weight: 600;
}
.info-block .val {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-ink);
}

.truncate-2-lines {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }
}

.target-chip {
  transition: background 0.2s;
}

.target-chip:hover {
  background-color: var(--color-evergreen);
  color: #fff;
}
</style>
