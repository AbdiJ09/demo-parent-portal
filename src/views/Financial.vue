<template>
  <div>
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-5 border-b border-slate-200">
      <div>
        <h2 class="text-3xl font-bold text-slate-900 tracking-tight">Financial Reporting</h2>
        <p class="text-slate-500 mt-1 text-sm">Analyze clinical income reports, outstanding debt collections, and annual revenue metrics.</p>
      </div>
      <div class="mt-4 md:mt-0">
        <button 
          @click="exportReport"
          class="bg-teal-600 hover:bg-teal-700 text-white font-medium px-4 py-2.5 rounded-xl shadow-sm transition-all text-xs flex items-center space-x-1.5"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
          <span>Export Financial Report</span>
        </button>
      </div>
    </div>

    <!-- Summary KPI Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
      
      <!-- Card 1: Monthly Summary Card -->
      <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Monthly Summary (Jun 2026)</h3>
            <span class="text-[10px] bg-teal-50 border border-teal-200 text-teal-600 px-2 py-0.5 rounded font-bold uppercase">Current</span>
          </div>

          <div class="grid grid-cols-3 gap-4 border-b border-slate-100 pb-4 mb-4">
            <div>
              <p class="text-[10px] text-slate-400 font-semibold">Total Revenue</p>
              <p class="text-xl font-bold text-slate-800 mt-1">${{ summary.monthly.revenue.toLocaleString() }}</p>
            </div>
            <div>
              <p class="text-[10px] text-slate-400 font-semibold">Outstanding</p>
              <p class="text-xl font-bold text-slate-800 mt-1">${{ summary.monthly.outstanding.toLocaleString() }}</p>
            </div>
            <div>
              <p class="text-[10px] text-slate-400 font-semibold">Collection Rate</p>
              <p class="text-xl font-bold text-teal-600 mt-1">{{ summary.monthly.collections }}%</p>
            </div>
          </div>
        </div>
        
        <div>
          <div class="flex justify-between text-xs mb-1.5 font-medium text-slate-500">
            <span>Target Progress (${{ summary.monthly.revenue.toLocaleString() }} / ${{ summary.monthly.revenueTarget.toLocaleString() }})</span>
            <span class="font-bold">{{ Math.round((summary.monthly.revenue / summary.monthly.revenueTarget) * 100) }}%</span>
          </div>
          <div class="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div 
              class="bg-gradient-to-r from-teal-500 to-emerald-400 h-full rounded-full transition-all duration-750" 
              :style="{ width: (summary.monthly.revenue / summary.monthly.revenueTarget) * 100 + '%' }"
            ></div>
          </div>
        </div>
      </div>

      <!-- Card 2: Quarterly Summary Card -->
      <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Quarterly Summary (2026)</h3>
          <span class="text-[10px] bg-slate-100 border border-slate-200 text-slate-500 px-2 py-0.5 rounded font-bold uppercase">Projections</span>
        </div>

        <div class="grid grid-cols-2 gap-6">
          <div 
            v-for="(qSummary, qIndex) in summary.quarterly" 
            :key="qIndex"
            class="p-4 bg-slate-50 border border-slate-100 rounded-xl flex flex-col justify-between"
          >
            <div>
              <p class="text-xs font-bold text-slate-800">{{ qSummary.period }}</p>
              <p class="text-lg font-bold text-slate-900 mt-2">${{ qSummary.revenue.toLocaleString() }}</p>
            </div>
            <div class="flex items-center justify-between text-[10px] text-slate-400 mt-4 border-t border-slate-200/60 pt-2 font-medium">
              <span>Collection rate:</span>
              <span class="font-bold text-emerald-600">{{ qSummary.collections }}%</span>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Analytics Section (Bar Chart & Aging debt) -->
    <div class="grid grid-cols-1 lg:grid-cols-5 gap-8">
      
      <!-- Custom SVG Bar Chart (Left 3 columns) -->
      <div class="lg:col-span-3 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h3 class="text-base font-bold text-slate-900">Monthly Revenue Distribution</h3>
            <p class="text-xs text-slate-400 mt-0.5">Historical clinical collections (Jan – Jun 2026)</p>
          </div>
          <!-- Chart Legend -->
          <div class="flex items-center space-x-2 text-[10px] font-semibold text-slate-500">
            <span class="w-2.5 h-2.5 rounded bg-teal-500"></span>
            <span>Recorded Revenue</span>
          </div>
        </div>

        <!-- Pure Responsive SVG Bar Chart -->
        <div class="relative w-full h-[220px] flex items-center justify-center">
          <svg 
            class="w-full h-full" 
            viewBox="0 0 520 220" 
            preserveAspectRatio="none"
          >
            <!-- Grid Lines -->
            <line x1="40" y1="20" x2="500" y2="20" stroke="#f1f5f9" stroke-width="1" />
            <line x1="40" y1="60" x2="500" y2="60" stroke="#f1f5f9" stroke-width="1" />
            <line x1="40" y1="100" x2="500" y2="100" stroke="#f1f5f9" stroke-width="1" />
            <line x1="40" y1="140" x2="500" y2="140" stroke="#f1f5f9" stroke-width="1" />
            <line x1="40" y1="180" x2="500" y2="180" stroke="#cbd5e1" stroke-width="1" />

            <!-- Y Axis Labels -->
            <text x="32" y="24" fill="#94a3b8" font-size="9" text-anchor="end" font-weight="bold">$5k</text>
            <text x="32" y="64" fill="#94a3b8" font-size="9" text-anchor="end" font-weight="bold">$4k</text>
            <text x="32" y="104" fill="#94a3b8" font-size="9" text-anchor="end" font-weight="bold">$3k</text>
            <text x="32" y="144" fill="#94a3b8" font-size="9" text-anchor="end" font-weight="bold">$2k</text>
            <text x="32" y="184" fill="#94a3b8" font-size="9" text-anchor="end" font-weight="bold">$0k</text>

            <!-- Bars Loop -->
            <g v-for="(item, idx) in chartData" :key="idx">
              <!-- Background Hover Area -->
              <rect 
                :x="40 + idx * 76 + 18" 
                y="10" 
                width="40" 
                height="170" 
                fill="transparent"
                class="cursor-pointer group"
                @mouseenter="hoveredIndex = idx"
                @mouseleave="hoveredIndex = null"
              />

              <!-- SVG Gradient Fill Definition -->
              <defs>
                <linearGradient :id="'tealGrad-' + idx" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#14b8a6" />
                  <stop offset="100%" stop-color="#0f766e" />
                </linearGradient>
              </defs>

              <!-- Main Bar -->
              <rect 
                :x="40 + idx * 76 + 22" 
                :y="180 - calculateBarHeight(item.amount)" 
                width="32" 
                :height="calculateBarHeight(item.amount)" 
                rx="6"
                :fill="hoveredIndex === idx ? 'url(#hoverGrad)' : `url(#tealGrad-${idx})`"
                class="transition-all duration-300 cursor-pointer"
                @mouseenter="hoveredIndex = idx"
                @mouseleave="hoveredIndex = null"
              />

              <!-- Tooltip text over active bar -->
              <text 
                v-if="hoveredIndex === idx"
                :x="40 + idx * 76 + 38" 
                :y="180 - calculateBarHeight(item.amount) - 8"
                fill="#0f766e"
                font-size="10"
                font-weight="bold"
                text-anchor="middle"
              >
                ${{ item.amount.toLocaleString() }}
              </text>

              <!-- X Axis Labels -->
              <text 
                :x="40 + idx * 76 + 38" 
                y="200" 
                fill="#64748b" 
                font-size="9" 
                font-weight="600"
                text-anchor="middle"
              >
                {{ item.month.split(' ')[0] }}
              </text>
            </g>

            <!-- Global Hover Gradient -->
            <defs>
              <linearGradient id="hoverGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#2dd4bf" />
                <stop offset="100%" stop-color="#115e59" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <!-- Outstanding Payments Aging (Right 2 columns) -->
      <div class="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
        <div>
          <h3 class="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
            Outstanding Accounts Aging
          </h3>
          
          <div class="space-y-3">
            <div 
              v-for="(bill, bIndex) in summary.outstandingPayments" 
              :key="bIndex"
              class="p-3 border border-slate-150 rounded-xl bg-slate-50/50 flex items-center justify-between"
            >
              <div class="text-xs">
                <p class="font-bold text-slate-800">{{ bill.clientName }}</p>
                <p class="text-[10px] text-slate-400 mt-1">Due Date: {{ formatDate(bill.dueDate) }}</p>
              </div>
              <div class="text-right">
                <p class="text-xs font-bold text-slate-800">${{ bill.amount.toFixed(2) }}</p>
                <span 
                  class="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider inline-block mt-1.5"
                  :class="[
                    bill.status === 'Unpaid' 
                      ? 'bg-amber-50 text-amber-600 border border-amber-250' 
                      : 'bg-rose-50 text-rose-600 border border-rose-250'
                  ]"
                >
                  {{ bill.status }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <button 
          @click="sendAlerts"
          class="mt-6 w-full text-center border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs py-2.5 rounded-xl transition-all"
        >
          Send Bulk Overdue Alerts
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { financialSummaries } from '../data/mockData';

const summary = ref(financialSummaries);
const chartData = ref(financialSummaries.monthlyRevenueHistory);
const hoveredIndex = ref(null);

const calculateBarHeight = (amount) => {
  // Map $0 - $5000 to 0 - 150px height
  const maxHeight = 150;
  const maxAmount = 5000;
  return (amount / maxAmount) * maxHeight;
};

const exportReport = () => {
  alert("Generating Excel ledger spreadsheet containing June 2026 financial records. Download starting. (Visual Demo Action)");
};

const sendAlerts = () => {
  alert("Dispatched overdue automated balance reminders to Chloe Rodriguez and Liam O'Connor. (Visual Demo Action)");
};

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
</script>
