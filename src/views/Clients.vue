<template>
  <div>
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-5 border-b border-slate-200">
      <div>
        <h2 class="text-3xl font-bold text-slate-900 tracking-tight">Client Directory</h2>
        <p class="text-slate-500 mt-1 text-sm">Manage therapy profiles, progress tracking, goals, and clinical records.</p>
      </div>
      <div class="mt-4 md:mt-0">
        <button class="bg-teal-600 hover:bg-teal-700 text-white font-medium px-4 py-2.5 rounded-xl shadow-sm transition-all duration-200 text-sm flex items-center space-x-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          <span>Add New Client</span>
        </button>
      </div>
    </div>

    <!-- Quick Stats Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
      <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-center space-x-4">
        <div class="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <div>
          <p class="text-sm font-medium text-slate-400">Total Registered</p>
          <p class="text-2xl font-bold text-slate-800">{{ stats.total }} clients</p>
        </div>
      </div>
      <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-center space-x-4">
        <div class="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <div>
          <p class="text-sm font-medium text-slate-400">Active Treatment</p>
          <p class="text-2xl font-bold text-slate-800">{{ stats.active }} clients</p>
        </div>
      </div>
      <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-center space-x-4">
        <div class="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="9" x2="15" y1="9" y2="15"/><line x1="15" x2="9" y1="9" y2="15"/></svg>
        </div>
        <div>
          <p class="text-sm font-medium text-slate-400">On Leave / Discharged</p>
          <p class="text-2xl font-bold text-slate-800">{{ stats.inactive }} clients</p>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="relative w-full sm:w-80">
        <span class="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 text-slate-400"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </span>
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Search by client or parent name..." 
          class="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
        />
      </div>

      <div class="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto self-start sm:self-auto pb-1 sm:pb-0">
        <button 
          v-for="status in ['All', 'Active', 'Inactive']" 
          :key="status"
          @click="statusFilter = status"
          class="px-4 py-2 rounded-xl text-sm font-medium transition-colors"
          :class="[
            statusFilter === status 
              ? 'bg-slate-900 text-white' 
              : 'bg-slate-100 hover:bg-slate-200/80 text-slate-600'
          ]"
        >
          {{ status }}
        </button>
      </div>
    </div>

    <!-- Client Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="client in filteredClients" 
        :key="client.id"
        class="bg-white border border-slate-200/85 rounded-2xl shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 flex flex-col justify-between"
      >
        <div class="p-6">
          <div class="flex items-start justify-between">
            <div class="flex items-center space-x-4">
              <img 
                :src="client.avatar" 
                alt="Client avatar" 
                class="w-14 h-14 rounded-full object-cover border border-slate-100 shadow-sm"
              />
              <div>
                <h3 class="font-bold text-slate-950 text-base leading-snug">{{ client.name }}</h3>
                <p class="text-xs text-slate-400">Parent: {{ client.parentName }}</p>
              </div>
            </div>
            <span 
              class="px-2.5 py-1 rounded-full text-xs font-semibold"
              :class="[
                client.status === 'Active' 
                  ? 'bg-teal-50 text-teal-600 border border-teal-200' 
                  : 'bg-slate-100 text-slate-600 border border-slate-200'
              ]"
            >
              {{ client.status }}
            </span>
          </div>

          <div class="mt-6 space-y-2">
            <div class="flex justify-between text-xs">
              <span class="text-slate-400">Age / Gender:</span>
              <span class="font-medium text-slate-700">{{ client.age }} years / {{ client.gender }}</span>
            </div>
            <div class="flex justify-between text-xs">
              <span class="text-slate-400">Diagnosis:</span>
              <span class="font-medium text-slate-700 truncate max-w-[150px]">{{ client.treatmentPlan.diagnosis }}</span>
            </div>
            <div class="flex justify-between text-xs">
              <span class="text-slate-400">Contact:</span>
              <span class="font-medium text-slate-700">{{ client.phone }}</span>
            </div>
          </div>

          <!-- Mini goals visual -->
          <div class="mt-5 pt-4 border-t border-slate-100">
            <p class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Primary Goals Progress</p>
            <div class="space-y-2">
              <div v-for="goal in client.goals.slice(0, 2)" :key="goal.id">
                <div class="flex justify-between text-[11px] mb-1">
                  <span class="text-slate-600 truncate max-w-[180px]">{{ goal.text }}</span>
                  <span class="font-bold text-slate-700">{{ goal.progress }}%</span>
                </div>
                <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div class="bg-teal-500 h-full rounded-full transition-all duration-500" :style="{ width: goal.progress + '%' }"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="px-6 py-4 bg-slate-50 border-t border-slate-100 rounded-b-2xl flex items-center justify-between">
          <span class="text-xs text-slate-400">Intake: {{ client.treatmentPlan.startDate }}</span>
          <router-link 
            :to="`/clients/${client.id}`"
            class="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center space-x-1 transition-colors"
          >
            <span>View Profile</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </router-link>
        </div>
      </div>
    </div>

    <!-- Empty state -->
    <div v-if="filteredClients.length === 0" class="bg-white rounded-2xl border border-slate-200/80 p-16 text-center shadow-sm">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12 text-slate-300 mx-auto mb-4"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <h3 class="text-lg font-bold text-slate-850">No clients found</h3>
      <p class="text-sm text-slate-500 mt-1">Try adjusting your search criteria or filter options.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { clients } from '../data/mockData';

const searchQuery = ref('');
const statusFilter = ref('All');

const stats = computed(() => {
  const total = clients.length;
  const active = clients.filter(c => c.status === 'Active').length;
  const inactive = total - active;
  return { total, active, inactive };
});

const filteredClients = computed(() => {
  return clients.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                          c.parentName.toLowerCase().includes(searchQuery.value.toLowerCase());
    
    const matchesStatus = statusFilter.value === 'All' || c.status === statusFilter.value;
    
    return matchesSearch && matchesStatus;
  });
});
</script>
