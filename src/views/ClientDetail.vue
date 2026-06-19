<template>
  <div v-if="client">
    <!-- Back Navigation & Action Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
      <router-link 
        to="/clients"
        class="inline-flex items-center space-x-2 text-slate-500 hover:text-slate-800 transition-colors text-sm font-medium self-start"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="m15 18-6-6 6-6"/></svg>
        <span>Back to Directory</span>
      </router-link>
      <div class="flex items-center space-x-2">
        <span 
          class="px-3 py-1 rounded-full text-xs font-semibold"
          :class="[
            client.status === 'Active' 
              ? 'bg-teal-50 text-teal-600 border border-teal-200' 
              : 'bg-slate-100 text-slate-600 border border-slate-200'
          ]"
        >
          {{ client.status }}
        </span>
        <button class="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium px-3.5 py-1.5 rounded-xl transition-all text-xs">
          Edit Profile
        </button>
      </div>
    </div>

    <!-- Main Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <!-- Left Column: Demographics & Sensitive Info -->
      <div class="space-y-6">
        <!-- Profile Summary Card -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 text-center">
          <img 
            :src="client.avatar" 
            alt="Client avatar" 
            class="w-24 h-24 rounded-full object-cover border-4 border-slate-50 shadow-md mx-auto mb-4"
          />
          <h3 class="text-xl font-bold text-slate-900 leading-snug">{{ client.name }}</h3>
          <p class="text-xs text-slate-400 mt-0.5">ID: CL-2026-{{ 1000 + client.id }}</p>

          <div class="mt-6 border-t border-slate-100 pt-6 space-y-4 text-left">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Demographic Info</h4>
            <div class="grid grid-cols-2 gap-y-3 gap-x-2 text-xs">
              <div>
                <p class="text-slate-400">Date of Birth</p>
                <p class="font-medium text-slate-700 mt-0.5">{{ client.dob }} ({{ client.age }}yo)</p>
              </div>
              <div>
                <p class="text-slate-400">Gender</p>
                <p class="font-medium text-slate-700 mt-0.5">{{ client.gender }}</p>
              </div>
              <div>
                <p class="text-slate-400">Language(s)</p>
                <p class="font-medium text-slate-700 mt-0.5">{{ client.demographics.languages }}</p>
              </div>
              <div>
                <p class="text-slate-400">School Grade</p>
                <p class="font-medium text-slate-700 mt-0.5">{{ client.demographics.schoolGrade }}</p>
              </div>
            </div>
          </div>

          <div class="mt-6 border-t border-slate-100 pt-6 text-left space-y-4">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Primary Contact</h4>
            <div class="space-y-3 text-xs">
              <div>
                <p class="text-slate-400">Parent/Guardian</p>
                <p class="font-medium text-slate-800 mt-0.5">{{ client.parentName }}</p>
              </div>
              <div>
                <p class="text-slate-400">Phone</p>
                <p class="font-medium text-slate-800 mt-0.5">{{ client.phone }}</p>
              </div>
              <div>
                <p class="text-slate-400">Email Address</p>
                <p class="font-medium text-slate-800 mt-0.5 break-all">{{ client.email }}</p>
              </div>
              <div>
                <p class="text-slate-400">Home Address</p>
                <p class="font-medium text-slate-800 mt-0.5 leading-relaxed">{{ client.address }}</p>
              </div>
              <div>
                <p class="text-slate-400">Emergency Contact</p>
                <p class="font-medium text-slate-800 mt-0.5 leading-relaxed">{{ client.demographics.emergencyContact }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Sensitive Data Box -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 relative overflow-hidden">
          <div class="flex items-center space-x-2 mb-4">
            <span class="text-amber-600">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            </span>
            <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider">🔒 Authorized Staff Only</h4>
          </div>

          <!-- Sensitive Data Displayed (Blurred or Clean) -->
          <div 
            class="space-y-3 text-xs transition-all duration-300"
            :class="{ 'blur-md select-none pointer-events-none': !isRevealed }"
          >
            <div>
              <p class="text-slate-400">SSN / SSN Equivalent</p>
              <p class="font-mono text-slate-800 font-semibold">{{ client.sensitiveData.ssn }}</p>
            </div>
            <div>
              <p class="text-slate-400">Bank Financial Institution</p>
              <p class="font-medium text-slate-800">{{ client.sensitiveData.bankName }}</p>
            </div>
            <div>
              <p class="text-slate-400 font-semibold">Account Number (ACH)</p>
              <p class="font-mono text-slate-800">{{ client.sensitiveData.accountNumber }}</p>
            </div>
            <div>
              <p class="text-slate-400">Routing Code</p>
              <p class="font-mono text-slate-800">{{ client.sensitiveData.routingNumber }}</p>
            </div>
            <div>
              <p class="text-slate-400">Billing Method</p>
              <p class="font-semibold text-teal-600">{{ client.sensitiveData.billingMethod }}</p>
            </div>
          </div>

          <!-- Blur Overlay & Button -->
          <div 
            v-if="!isRevealed" 
            class="absolute inset-0 bg-slate-900/5 flex flex-col items-center justify-center p-4 text-center"
          >
            <p class="text-[11px] font-semibold text-slate-700 bg-white/95 px-2.5 py-1 rounded-full shadow-sm mb-3">
              Protected Financial Data
            </p>
            <button 
              @click="openRevealModal"
              class="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2 rounded-xl transition-all shadow-md flex items-center space-x-1.5"
            >
              <span>Reveal Credentials</span>
            </button>
          </div>

          <!-- Lock toggle if revealed -->
          <div v-else class="mt-4 pt-3 border-t border-slate-100 flex justify-end">
            <button 
              @click="isRevealed = false"
              class="text-xs text-slate-400 hover:text-slate-600 flex items-center space-x-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              <span>Lock Account Info</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Right Column: Clinical Tabs & Timelines -->
      <div class="lg:col-span-2 space-y-6">
        
        <!-- Treatment Plan -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
          <div class="flex items-center space-x-2.5 mb-4 border-b border-slate-100 pb-3">
            <span class="text-teal-600">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
            </span>
            <h3 class="text-base font-bold text-slate-900">Treatment Plan Overview</h3>
          </div>
          <div class="space-y-4 text-sm">
            <div>
              <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Diagnosis Profile</p>
              <p class="font-bold text-slate-800 mt-0.5">{{ client.treatmentPlan.diagnosis }}</p>
            </div>
            <div>
              <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Therapy Schedule & Frequency</p>
              <p class="text-slate-600 mt-0.5">{{ client.treatmentPlan.frequency }} (Plan start: {{ client.treatmentPlan.startDate }})</p>
            </div>
            <div>
              <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Plan Objectives</p>
              <p class="text-slate-600 mt-1 leading-relaxed">{{ client.treatmentPlan.objectives }}</p>
            </div>
          </div>
        </div>

        <!-- Goals & Objectives (Interactive Progress) -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
          <div class="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
            <div class="flex items-center space-x-2.5">
              <span class="text-teal-600">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
              </span>
              <h3 class="text-base font-bold text-slate-900">Custom Goals & Objectives</h3>
            </div>
            <span class="text-[11px] text-slate-400 italic">Click sliders to update progress</span>
          </div>

          <div class="space-y-5">
            <div 
              v-for="goal in client.goals" 
              :key="goal.id"
              class="p-4 bg-slate-50 border border-slate-100 rounded-xl"
            >
              <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-1.5">
                <span class="text-xs font-bold text-slate-800 max-w-[420px]">{{ goal.text }}</span>
                <span 
                  class="text-xs font-semibold px-2 py-0.5 rounded-md self-start"
                  :class="[
                    goal.progress === 100 
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                      : goal.progress > 50 
                        ? 'bg-teal-50 text-teal-600 border border-teal-200' 
                        : 'bg-amber-50 text-amber-600 border border-amber-200'
                  ]"
                >
                  {{ goal.progress === 100 ? 'Achieved' : goal.progress + '%' }}
                </span>
              </div>
              <div class="flex items-center space-x-3">
                <input 
                  type="range" 
                  v-model="goal.progress" 
                  min="0" 
                  max="100" 
                  step="5"
                  class="flex-1 accent-teal-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Progress Reports Timeline -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
          <div class="flex items-center justify-between mb-6 border-b border-slate-100 pb-3">
            <div class="flex items-center space-x-2.5">
              <span class="text-teal-600">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
              </span>
              <h3 class="text-base font-bold text-slate-900">Clinical Progress Reports</h3>
            </div>
            <button class="text-xs font-semibold text-teal-600 hover:text-teal-700">Add Report</button>
          </div>

          <div class="relative border-l-2 border-slate-100 pl-6 space-y-6 ml-2">
            <div 
              v-for="(report, rIndex) in client.progressReports" 
              :key="rIndex"
              class="relative"
            >
              <!-- Bullet -->
              <span class="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-teal-50 border-2 border-teal-500 flex items-center justify-center text-white"></span>
              
              <div class="bg-slate-50 border border-slate-100 p-4 rounded-xl">
                <div class="flex items-center justify-between mb-1.5">
                  <span class="text-xs font-bold text-slate-500">{{ formatDate(report.date) }}</span>
                  <span class="text-[10px] text-slate-400">Quarterly Progress Log</span>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">{{ report.notes }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Session History -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
          <div class="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
            <div class="flex items-center space-x-2.5">
              <span class="text-teal-600">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="10"/></svg>
              </span>
              <h3 class="text-base font-bold text-slate-900">Past Therapy Sessions</h3>
            </div>
            <span class="text-[11px] text-slate-400 font-medium">Last 3 sessions</span>
          </div>

          <div class="space-y-4">
            <div 
              v-for="(session, sIndex) in client.sessionHistory" 
              :key="sIndex"
              class="flex flex-col sm:flex-row sm:items-start justify-between p-4 bg-slate-50 border border-slate-100 rounded-xl gap-3 text-xs"
            >
              <div class="space-y-1">
                <div class="flex items-center space-x-2">
                  <span class="font-bold text-slate-800">{{ formatDate(session.date) }}</span>
                  <span class="text-[10px] text-slate-400">•</span>
                  <span class="text-[11px] text-slate-500 font-medium">{{ session.therapist }}</span>
                </div>
                <p class="text-slate-650 leading-relaxed">{{ session.notes }}</p>
              </div>
              <span class="bg-emerald-50 text-emerald-600 border border-emerald-200 px-2 py-0.5 rounded-md font-semibold text-[10px] self-start sm:self-auto uppercase tracking-wide">
                Completed
              </span>
            </div>
          </div>
        </div>

        <!-- Assessments & Notes -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
          <div class="flex items-center space-x-2.5 mb-4 border-b border-slate-100 pb-3">
            <span class="text-teal-600">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            </span>
            <h3 class="text-base font-bold text-slate-900">Standardized Assessments & Notes</h3>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div 
              v-for="(asm, aIndex) in client.assessments" 
              :key="aIndex"
              class="p-4 border border-slate-200/60 rounded-xl bg-slate-50/50 flex flex-col justify-between"
            >
              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <span class="text-[10px] text-teal-600 font-bold uppercase tracking-wider bg-teal-50 px-2 py-0.5 rounded-md border border-teal-100">
                    Clinical Test
                  </span>
                  <span class="text-[11px] text-slate-400 font-medium">{{ formatDate(asm.date) }}</span>
                </div>
                <h4 class="font-bold text-slate-850 text-xs leading-snug">{{ asm.type }}</h4>
                <p class="text-xs text-slate-500 mt-2 leading-relaxed">{{ asm.result }}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Passcode Modal to Reveal Sensitive Data -->
    <div 
      v-if="isModalOpen" 
      class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <div 
        class="bg-white rounded-2xl border border-slate-200 max-w-sm w-full p-6 shadow-2xl relative"
        @click.stop
      >
        <button 
          @click="isModalOpen = false" 
          class="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
        </button>

        <div class="text-center">
          <div class="w-12 h-12 rounded-full bg-slate-100 text-slate-800 flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <h3 class="text-base font-bold text-slate-900">Enter Admin PIN</h3>
          <p class="text-xs text-slate-400 mt-1">Authorized access log will record this view.</p>
          <p class="text-[10px] text-teal-600 font-semibold bg-teal-50 inline-block px-2.5 py-0.5 rounded-full mt-2">
            Demo PIN: 1234
          </p>

          <div class="mt-6">
            <input 
              v-model="pinInput"
              type="password"
              maxlength="4"
              placeholder="••••"
              class="w-32 text-center text-xl font-bold tracking-widest border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-slate-900"
              @keyup.enter="verifyPin"
            />
            <p v-if="pinError" class="text-xs text-rose-500 font-medium mt-2">Invalid code. Please try again.</p>
          </div>

          <div class="mt-6 flex space-x-3">
            <button 
              @click="isModalOpen = false"
              class="flex-1 border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium text-xs py-2.5 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button 
              @click="verifyPin"
              class="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs py-2.5 rounded-xl transition-all"
            >
              Verify & Unlock
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { clients } from '../data/mockData';

const route = useRoute();
const clientId = computed(() => parseInt(route.params.id));
const client = computed(() => clients.find(c => c.id === clientId.value));

const isRevealed = ref(false);
const isModalOpen = ref(false);
const pinInput = ref('');
const pinError = ref(false);

const openRevealModal = () => {
  pinInput.value = '';
  pinError.value = false;
  isModalOpen.value = true;
};

const verifyPin = () => {
  if (pinInput.value === '1234') {
    isRevealed.value = true;
    isModalOpen.value = false;
    pinError.value = false;
  } else {
    pinError.value = true;
    pinInput.value = '';
  }
};

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
</script>
