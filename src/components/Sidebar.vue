<template>
  <aside class="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between fixed top-0 bottom-0 left-0 border-r border-slate-800 z-30">
    <!-- Top Brand Logo -->
    <div>
      <div class="h-20 flex items-center px-6 border-b border-slate-800">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <div>
            <h1 class="text-white font-bold tracking-tight text-lg leading-tight">Parent Portal</h1>
            <span class="text-[10px] text-teal-400 font-semibold tracking-wider uppercase">Clinical CRM</span>
          </div>
        </div>
      </div>

      <!-- Navigation Links -->
      <nav class="mt-6 px-4 space-y-1">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group text-sm font-medium"
          :class="[
            $route.path.startsWith(item.path) 
              ? 'bg-teal-500/10 text-teal-400 border-l-4 border-teal-500 pl-3 font-semibold' 
              : 'hover:bg-slate-800/60 hover:text-slate-100'
          ]"
        >
          <component 
            :is="item.icon" 
            class="w-5 h-5 transition-colors duration-200" 
            :class="[
              $route.path.startsWith(item.path) ? 'text-teal-400' : 'text-slate-400 group-hover:text-slate-200'
            ]" 
          />
          <span>{{ item.name }}</span>
        </router-link>
      </nav>
    </div>

    <!-- User Profile Footer -->
    <div class="p-4 border-t border-slate-800 bg-slate-950/40">
      <div class="flex items-center space-x-3">
        <div class="relative">
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80" 
            alt="User avatar" 
            class="w-10 h-10 rounded-full object-cover border border-slate-700"
          />
          <span class="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full"></span>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-xs font-semibold text-slate-100 truncate">Dr. Aris Setiawan</p>
          <p class="text-[10px] text-slate-400 truncate">Clinic Administrator</p>
        </div>
        <button class="text-slate-500 hover:text-slate-300 transition-colors p-1 rounded-lg hover:bg-slate-800">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" x2="9" y1="12" y2="12" />
          </svg>
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { 
  Users, 
  Calendar, 
  UserCheck, 
  Receipt, 
  BarChart3 
} from '@lucide/vue';

const navItems = [
  { name: 'Clients', path: '/clients', icon: Users },
  { name: 'Scheduling', path: '/scheduling', icon: Calendar },
  { name: 'Staff', path: '/staff', icon: UserCheck },
  { name: 'Billing', path: '/billing', icon: Receipt },
  { name: 'Financials', path: '/financial', icon: BarChart3 }
];
</script>
