<template>
  <div>
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-5 border-b border-slate-200">
      <div>
        <h2 class="text-3xl font-bold text-slate-900 tracking-tight">Clinic Schedule</h2>
        <p class="text-slate-500 mt-1 text-sm">Review clinical appointments, manage therapist availability, and reschedule sessions.</p>
      </div>
      <div class="mt-4 md:mt-0 flex space-x-2">
        <button class="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all text-xs">
          Filter by Therapist
        </button>
        <button class="bg-teal-600 hover:bg-teal-700 text-white font-medium px-4 py-2.5 rounded-xl shadow-sm transition-all text-xs flex items-center space-x-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
          <span>Schedule Session</span>
        </button>
      </div>
    </div>

    <!-- Main Schedule Grid Layout -->
    <div class="grid grid-cols-1 xl:grid-cols-4 gap-8">
      
      <!-- Calendar Area (Left 3 columns) -->
      <div class="xl:col-span-3 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        
        <!-- Calendar Header (Month Selector) -->
        <div class="flex items-center justify-between mb-6">
          <div class="flex items-center space-x-4">
            <h3 class="text-xl font-bold text-slate-800">June 2026</h3>
            <span class="text-xs text-teal-600 font-bold bg-teal-50 px-2.5 py-1 rounded-full border border-teal-100">
              Active Month
            </span>
          </div>
          <div class="flex items-center space-x-1">
            <button class="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button class="px-3 py-1.5 border border-slate-200 rounded-xl hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors">
              Today
            </button>
            <button class="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        <!-- Calendar Month Grid -->
        <div>
          <!-- Days of Week Headers -->
          <div class="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
            <div>Sun</div>
          </div>

          <!-- Calendar Days Grid (June 2026 starts on Monday (1st) and has 30 days) -->
          <div class="grid grid-cols-7 gap-2">
            <!-- 30 Days of June -->
            <div 
              v-for="day in calendarDays" 
              :key="day.dayNumber"
              class="min-h-[100px] border border-slate-100 rounded-xl p-2 bg-slate-50/20 hover:bg-slate-50/50 transition-colors flex flex-col justify-between"
              :class="{ 'border-teal-300 ring-2 ring-teal-500/10 bg-teal-50/10': day.isToday }"
            >
              <!-- Day Number Header -->
              <div class="flex justify-between items-center mb-1">
                <span 
                  class="text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                  :class="[
                    day.isToday 
                      ? 'bg-teal-600 text-white shadow-sm' 
                      : 'text-slate-700'
                  ]"
                >
                  {{ day.dayNumber }}
                </span>
              </div>

              <!-- Events inside day -->
              <div class="flex-1 space-y-1 overflow-y-auto">
                <div 
                  v-for="ev in day.events" 
                  :key="ev.id"
                  @click.stop="selectEvent(ev)"
                  class="text-[10px] px-1.5 py-0.5 rounded border font-medium cursor-pointer truncate transition-transform hover:scale-[1.02] active:scale-95"
                  :class="[
                    ev.status === 'Confirmed' 
                      ? 'bg-teal-50 border-teal-200 text-teal-700' 
                      : ev.status === 'Pending' 
                        ? 'bg-amber-50 border-amber-200 text-amber-700' 
                        : 'bg-rose-50 border-rose-200 text-rose-700 line-through'
                  ]"
                  :title="`${ev.clientName} - ${ev.therapistName}`"
                >
                  {{ ev.clientName.split(' ')[0] }} ({{ ev.type.split(' ')[0] }})
                </div>
              </div>
            </div>

            <!-- Empty slots to finish week grid (June 30 is Tuesday, so 5 slots needed for Wed-Sun) -->
            <div 
              v-for="n in 5" 
              :key="'empty-' + n"
              class="min-h-[100px] border border-slate-100/50 rounded-xl p-2 bg-slate-100/30 opacity-40 select-none"
            >
              <span class="text-xs text-slate-400">{{ n }}</span>
            </div>
          </div>
        </div>

      </div>

      <!-- Right Column: Panel & Available Slots -->
      <div class="space-y-6">
        
        <!-- Available Slots Box -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <div class="flex items-center space-x-2 mb-4 border-b border-slate-100 pb-3">
            <span class="text-teal-600">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="m9 16 2 2 4-4"/></svg>
            </span>
            <h3 class="text-sm font-bold text-slate-900">Available Time Slots</h3>
          </div>
          
          <div class="space-y-3">
            <div 
              v-for="slot in availableSlots" 
              :key="slot.id"
              class="p-3 border border-slate-150 rounded-xl bg-slate-50/80 hover:bg-slate-50 transition-colors"
            >
              <p class="text-xs font-bold text-slate-700">{{ slot.day }}</p>
              <p class="text-[11px] text-slate-500 mt-0.5">{{ slot.time }}</p>
              <div class="flex items-center justify-between mt-2">
                <span class="text-[10px] text-teal-600 font-semibold bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
                  {{ slot.room }}
                </span>
                <button class="text-[10px] font-bold text-teal-600 hover:underline">Book Slot</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Legend / Info Box -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm text-xs">
          <h4 class="font-bold text-slate-800 mb-3 uppercase tracking-wider text-[10px] text-slate-400">Calendar Legend</h4>
          <div class="space-y-2.5">
            <div class="flex items-center space-x-2">
              <span class="w-3.5 h-3.5 rounded bg-teal-50 border border-teal-200 flex items-center justify-center">
                <span class="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
              </span>
              <span class="font-medium text-slate-600">Confirmed (Secure Session)</span>
            </div>
            <div class="flex items-center space-x-2">
              <span class="w-3.5 h-3.5 rounded bg-amber-50 border border-amber-200 flex items-center justify-center">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              </span>
              <span class="font-medium text-slate-600">Pending Parent Approval</span>
            </div>
            <div class="flex items-center space-x-2">
              <span class="w-3.5 h-3.5 rounded bg-rose-50 border border-rose-200 flex items-center justify-center">
                <span class="w-1.5 h-1.5 rounded bg-rose-500"></span>
              </span>
              <span class="font-medium text-slate-650 line-through">Cancelled</span>
            </div>
          </div>
        </div>

      </div>

    </div>

    <!-- Session Detail Modal/Drawer -->
    <div 
      v-if="selectedEvent" 
      class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click="selectedEvent = null"
    >
      <div 
        class="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-2xl relative"
        @click.stop
      >
        <!-- Close Button -->
        <button 
          @click="selectedEvent = null" 
          class="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
        </button>

        <div class="flex items-start space-x-4 mb-5">
          <div class="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0 border border-teal-100">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
          </div>
          <div>
            <span 
              class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
              :class="[
                selectedEvent.status === 'Confirmed' 
                  ? 'bg-teal-50 text-teal-600 border border-teal-200' 
                  : selectedEvent.status === 'Pending' 
                    ? 'bg-amber-50 text-amber-600 border border-amber-200' 
                    : 'bg-rose-50 text-rose-600 border border-rose-200'
              ]"
            >
              {{ selectedEvent.status }}
            </span>
            <h3 class="text-lg font-bold text-slate-900 mt-1">{{ selectedEvent.type }}</h3>
          </div>
        </div>

        <div class="space-y-4 border-t border-slate-100 pt-4 text-xs">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-slate-400 font-medium">Client</p>
              <p class="font-bold text-slate-800 mt-0.5">{{ selectedEvent.clientName }}</p>
            </div>
            <div>
              <p class="text-slate-400 font-medium">Therapist</p>
              <p class="font-bold text-slate-800 mt-0.5">{{ selectedEvent.therapistName }}</p>
            </div>
            <div>
              <p class="text-slate-400 font-medium">Date & Time</p>
              <p class="font-bold text-slate-800 mt-0.5">{{ formatDateTime(selectedEvent.time) }}</p>
            </div>
            <div>
              <p class="text-slate-400 font-medium">Duration</p>
              <p class="font-bold text-slate-800 mt-0.5">{{ selectedEvent.duration }} minutes</p>
            </div>
          </div>

          <div v-if="selectedEvent.cancelReason" class="bg-rose-50 border border-rose-100 p-3 rounded-xl">
            <p class="text-rose-600 font-bold">Cancellation Reason:</p>
            <p class="text-rose-550 mt-0.5 font-medium">{{ selectedEvent.cancelReason }}</p>
          </div>
        </div>

        <!-- Reschedule & Cancel Interactions -->
        <div class="mt-6 pt-4 border-t border-slate-100 flex space-x-3">
          <button 
            @click="cancelSession"
            class="flex-1 border border-slate-200 text-rose-600 hover:bg-rose-50 hover:border-rose-200 font-semibold text-xs py-2.5 rounded-xl transition-all"
            :disabled="selectedEvent.status === 'Cancelled'"
          >
            Cancel Session
          </button>
          <button 
            @click="requestReschedule"
            class="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs py-2.5 rounded-xl transition-all"
            :disabled="selectedEvent.status === 'Cancelled'"
          >
            Request Reschedule
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { schedulingEvents, availableSlots } from '../data/mockData';

const selectedEvent = ref(null);

// Calendar Setup (June 2026 starts on Monday (1st) and has 30 days)
const calendarDays = computed(() => {
  const days = [];
  // Current local time: June 19, 2026
  const todayDay = 19; 
  
  for (let i = 1; i <= 30; i++) {
    const dayStr = i < 10 ? `0${i}` : `${i}`;
    const dateStr = `2026-06-${dayStr}`;
    
    // Find events matching this day
    const dayEvents = schedulingEvents.filter(ev => ev.time.startsWith(dateStr));
    
    days.push({
      dayNumber: i,
      dateString: dateStr,
      isToday: i === todayDay,
      events: dayEvents
    });
  }
  return days;
});

const selectEvent = (event) => {
  selectedEvent.value = event;
};

const cancelSession = () => {
  alert(`Cancel Session requested for ${selectedEvent.value.clientName}'s session on ${formatDateTime(selectedEvent.value.time)}. (Visual Demo Action)`);
  selectedEvent.value = null;
};

const requestReschedule = () => {
  alert(`Reschedule request initiated for ${selectedEvent.value.clientName}. The administrator will be notified. (Visual Demo Action)`);
  selectedEvent.value = null;
};

const formatDateTime = (dateTimeStr) => {
  const dt = new Date(dateTimeStr);
  return dt.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric', 
    hour: 'numeric', 
    minute: '2-digit' 
  });
};
</script>
