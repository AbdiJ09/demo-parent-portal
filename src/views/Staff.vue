<template>
  <div>
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-5 border-b border-slate-200">
      <div>
        <h2 class="text-3xl font-bold text-slate-900 tracking-tight">Staff Management</h2>
        <p class="text-slate-500 mt-1 text-sm">Monitor therapist credentials, assigned caseloads, schedules, and clinical utilization.</p>
      </div>
      <div class="mt-4 md:mt-0 flex space-x-2">
        <button class="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all text-xs">
          Export Staff Utilization
        </button>
        <button class="bg-teal-600 hover:bg-teal-700 text-white font-medium px-4 py-2.5 rounded-xl shadow-sm transition-all text-xs flex items-center space-x-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>
          <span>Add Staff Member</span>
        </button>
      </div>
    </div>

    <!-- Staff Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div 
        v-for="member in staff" 
        :key="member.id"
        class="bg-white border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
      >
        <div class="p-6">
          <!-- Top Info Profile -->
          <div class="flex items-start justify-between">
            <div class="flex items-center space-x-4">
              <img 
                :src="member.avatar" 
                alt="Staff avatar" 
                class="w-16 h-16 rounded-2xl object-cover border border-slate-100 shadow-sm"
              />
              <div>
                <h3 class="font-bold text-slate-900 text-base leading-snug">{{ member.name }}</h3>
                <p class="text-xs text-teal-600 font-medium mt-0.5">{{ member.role }}</p>
                <p class="text-[11px] text-slate-400 mt-1 leading-snug">{{ member.specialty }}</p>
              </div>
            </div>
            <span 
              class="px-2.5 py-1 rounded-full text-xs font-semibold"
              :class="[
                member.status === 'Available' 
                  ? 'bg-teal-50 text-teal-600 border border-teal-200' 
                  : 'bg-amber-50 text-amber-600 border border-amber-200'
              ]"
            >
              {{ member.status }}
            </span>
          </div>

          <!-- Weekly Schedule -->
          <div class="mt-5 p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center space-x-3 text-xs">
            <span class="text-slate-450">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4.5 h-4.5 text-slate-400"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            </span>
            <div>
              <p class="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Weekly Schedule</p>
              <p class="font-semibold text-slate-700 mt-0.5">{{ member.weeklySchedule }}</p>
            </div>
          </div>

          <!-- Assigned Clients -->
          <div class="mt-5 space-y-2">
            <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Assigned Caseload ({{ member.assignedClients.length }})</p>
            <div class="flex flex-wrap gap-1.5">
              <span 
                v-for="clName in member.assignedClients" 
                :key="clName"
                class="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs rounded-lg font-medium border border-slate-200/50 hover:bg-slate-200/50 transition-colors"
              >
                {{ clName }}
              </span>
            </div>
          </div>

          <!-- Hours Utilization Progress Bar -->
          <div class="mt-6 pt-5 border-t border-slate-100">
            <div class="flex items-center justify-between text-xs mb-2">
              <p class="font-bold text-slate-400 uppercase tracking-wider text-[11px]">Monthly Hours Logged</p>
              <span class="text-xs font-bold text-teal-600">
                Utilization: {{ calculateUtilization(member) }}%
              </span>
            </div>

            <!-- Double Progress Bar -->
            <div class="space-y-3">
              <!-- Billable Hours -->
              <div>
                <div class="flex justify-between text-xs mb-1">
                  <span class="text-slate-650 flex items-center space-x-1">
                    <span class="w-2 h-2 rounded-full bg-teal-500"></span>
                    <span>Billable Therapy Hours</span>
                  </span>
                  <span class="font-bold text-slate-700">{{ member.billableHours }} hrs</span>
                </div>
                <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    class="bg-teal-500 h-full rounded-full transition-all duration-500" 
                    :style="{ width: getPercentage(member.billableHours, member.billableHours + member.nonBillableHours) + '%' }"
                  ></div>
                </div>
              </div>

              <!-- Non-Billable Hours -->
              <div>
                <div class="flex justify-between text-xs mb-1">
                  <span class="text-slate-650 flex items-center space-x-1">
                    <span class="w-2 h-2 rounded-full bg-slate-400"></span>
                    <span>Documentation & Admin</span>
                  </span>
                  <span class="font-bold text-slate-700">{{ member.nonBillableHours }} hrs</span>
                </div>
                <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    class="bg-slate-400 h-full rounded-full transition-all duration-500" 
                    :style="{ width: getPercentage(member.nonBillableHours, member.billableHours + member.nonBillableHours) + '%' }"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Time-off Requests Footer -->
        <div class="px-6 py-5 bg-slate-50 border-t border-slate-100 rounded-b-2xl">
          <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">Leave Requests</p>
          <div v-if="member.timeOffRequests.length > 0" class="space-y-2">
            <div 
              v-for="req in member.timeOffRequests" 
              :key="req.id"
              class="flex justify-between items-center text-xs p-2 bg-white rounded-lg border border-slate-150"
            >
              <div>
                <p class="font-bold text-slate-800">{{ req.dateRange }}</p>
                <p class="text-[10px] text-slate-400 mt-0.5">{{ req.reason }}</p>
              </div>
              <span 
                class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                :class="[
                  req.status === 'Approved' 
                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                    : 'bg-amber-50 text-amber-600 border border-amber-200'
                ]"
              >
                {{ req.status }}
              </span>
            </div>
          </div>
          <p v-else class="text-xs text-slate-400 italic">No upcoming time-off requests.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { staff } from '../data/mockData';

const calculateUtilization = (member) => {
  const total = member.billableHours + member.nonBillableHours;
  if (!total) return 0;
  return Math.round((member.billableHours / total) * 100);
};

const getPercentage = (value, total) => {
  if (!total) return 0;
  return Math.round((value / total) * 100);
};
</script>
