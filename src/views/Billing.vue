<template>
  <div>
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-8 pb-5 border-b border-slate-200">
      <div>
        <h2 class="text-3xl font-bold text-slate-900 tracking-tight">Billing & Invoicing</h2>
        <p class="text-slate-500 mt-1 text-sm">Review clinical charges, track insurance claims, and manage client payment ledgers.</p>
      </div>
      <div class="mt-4 md:mt-0 flex space-x-2">
        <button class="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all text-xs">
          Export Ledger
        </button>
        <button class="bg-teal-600 hover:bg-teal-700 text-white font-medium px-4 py-2.5 rounded-xl shadow-sm transition-all text-xs flex items-center space-x-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="12" x2="12" y1="8" y2="16"/><line x1="8" x2="16" y1="12" y2="12"/></svg>
          <span>Generate Invoice</span>
        </button>
      </div>
    </div>

    <!-- Quick Stats Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
      <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <p class="text-sm font-medium text-slate-400">Total Outstanding</p>
        <p class="text-2xl font-bold text-slate-800 mt-1">$960.00</p>
        <div class="flex items-center space-x-1.5 text-xs text-amber-600 mt-2 bg-amber-50 px-2 py-0.5 rounded-md inline-flex">
          <span>2 Unpaid Invoices</span>
        </div>
      </div>
      <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <p class="text-sm font-medium text-slate-400">Collections (Month)</p>
        <p class="text-2xl font-bold text-slate-800 mt-1">$3,390.00</p>
        <div class="flex items-center space-x-1.5 text-xs text-emerald-600 mt-2 bg-emerald-50 px-2 py-0.5 rounded-md inline-flex">
          <span>4 Invoices Paid</span>
        </div>
      </div>
      <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <p class="text-sm font-medium text-slate-400">Payment Accuracy</p>
        <p class="text-2xl font-bold text-slate-800 mt-1">98.4%</p>
        <div class="flex items-center space-x-1.5 text-xs text-slate-500 mt-2 bg-slate-50 px-2 py-0.5 rounded-md inline-flex">
          <span>Claims processed</span>
        </div>
      </div>
    </div>

    <!-- Main Content layout (Table left, Details/methods right) -->
    <div class="grid grid-cols-1 xl:grid-cols-4 gap-8">
      
      <!-- Invoices Table (Left 3 columns) -->
      <div class="xl:col-span-3 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div class="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 class="text-base font-bold text-slate-900">Invoice History Ledger</h3>
          <span class="text-xs text-slate-450 font-medium">All historical accounts</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th class="p-4 pl-6">Invoice ID</th>
                <th class="p-4">Client</th>
                <th class="p-4">Date Issued</th>
                <th class="p-4">Billing Service</th>
                <th class="p-4 text-right">Amount</th>
                <th class="p-4 text-center">Status</th>
                <th class="p-4 pr-6 text-center">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 font-medium">
              <tr 
                v-for="inv in invoices" 
                :key="inv.id" 
                class="hover:bg-slate-50/50 transition-colors"
              >
                <td class="p-4 pl-6 font-mono text-slate-600">{{ inv.id }}</td>
                <td class="p-4 font-bold text-slate-900">{{ inv.clientName }}</td>
                <td class="p-4 text-slate-500">{{ formatDate(inv.date) }}</td>
                <td class="p-4 text-slate-650 max-w-[200px] truncate" :title="inv.service">
                  {{ inv.service }}
                </td>
                <td class="p-4 text-right font-bold text-slate-800">${{ inv.amount.toFixed(2) }}</td>
                <td class="p-4 text-center">
                  <span 
                    class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider inline-block"
                    :class="[
                      inv.status === 'Paid' 
                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                        : inv.status === 'Unpaid' 
                          ? 'bg-amber-50 text-amber-600 border border-amber-100' 
                          : 'bg-rose-50 text-rose-600 border border-rose-100'
                    ]"
                  >
                    {{ inv.status }}
                  </span>
                </td>
                <td class="p-4 pr-6 text-center">
                  <button 
                    @click="viewInvoice(inv)"
                    class="text-teal-600 hover:text-teal-700 font-bold hover:underline transition-colors"
                  >
                    View Invoice
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Side Panels (Accepted methods, and Client Payment status) -->
      <div class="space-y-6">
        
        <!-- Payment Methods accepted -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <h3 class="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4 flex items-center space-x-2">
            <span>Payment Methods Accepted</span>
          </h3>
          <div class="grid grid-cols-3 gap-2 text-center text-xs font-semibold text-slate-600">
            <div class="p-3 border border-slate-150 rounded-xl bg-slate-50/50 flex flex-col items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-slate-500 mb-1.5"><rect width="20" height="14" x="2" y="5" rx="2" ry="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
              <span class="text-[9px]">Credit Card</span>
            </div>
            <div class="p-3 border border-slate-150 rounded-xl bg-slate-50/50 flex flex-col items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-slate-500 mb-1.5"><rect width="20" height="14" x="2" y="5" rx="2" ry="2"/><line x1="2" x2="22" y1="10" y2="10"/><line x1="7" x2="7" y1="15" y2="15"/></svg>
              <span class="text-[9px]">Debit Card</span>
            </div>
            <div class="p-3 border border-slate-150 rounded-xl bg-slate-50/50 flex flex-col items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-slate-500 mb-1.5"><path d="M3 21h18"/><path d="M3 10h18"/><path d="m5 6 7-3 7 3"/><path d="M4 10v11"/><path d="M20 10v11"/><path d="M8 14v3"/><path d="M12 14v3"/><path d="M16 14v3"/></svg>
              <span class="text-[9px]">ACH Bank</span>
            </div>
          </div>
        </div>

        <!-- Client Auto pay and ledger status -->
        <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <h3 class="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
            Client Payment Status
          </h3>
          <div class="space-y-4">
            <div 
              v-for="item in clientPaymentHistory" 
              :key="item.clientName"
              class="border-b border-slate-100 pb-3 last:border-b-0 last:pb-0 text-xs"
            >
              <div class="flex justify-between items-start">
                <span class="font-bold text-slate-800">{{ item.clientName }}</span>
                <span class="text-[9px] font-semibold text-slate-400">
                  Last paid: {{ formatDate(item.lastPaidDate) }}
                </span>
              </div>
              <p class="text-slate-450 text-[10px] mt-0.5 truncate">{{ item.method }}</p>
              <div class="flex justify-between items-center mt-1.5">
                <span class="text-[10px] font-semibold text-slate-650">Last: ${{ item.lastPaidAmount.toFixed(2) }}</span>
                <span 
                  class="text-[9px] font-bold px-1.5 py-0.5 rounded"
                  :class="[
                    item.status === 'Active Card/ACH' 
                      ? 'bg-teal-50 text-teal-600 border border-teal-150' 
                      : 'bg-slate-100 text-slate-500 border border-slate-200'
                  ]"
                >
                  {{ item.status === 'Active Card/ACH' ? 'Auto-Pay On' : 'Invoice Mode' }}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>

    <!-- Invoice Details Modal -->
    <div 
      v-if="selectedInvoice" 
      class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click="selectedInvoice = null"
    >
      <div 
        class="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-8 shadow-2xl relative"
        @click.stop
      >
        <!-- Close button -->
        <button 
          @click="selectedInvoice = null" 
          class="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
        </button>

        <!-- Receipt Header -->
        <div class="flex justify-between items-start border-b border-slate-100 pb-6 mb-6">
          <div>
            <div class="flex items-center space-x-2">
              <div class="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center text-white font-bold text-sm">P</div>
              <span class="text-base font-bold text-slate-800">Parent Portal Clinic</span>
            </div>
            <p class="text-[11px] text-slate-400 mt-1">456 Therapy Lane, Medical Suite 100</p>
          </div>
          <div class="text-right">
            <h3 class="text-xl font-mono font-bold text-slate-700">{{ selectedInvoice.id }}</h3>
            <p class="text-xs text-slate-400 mt-0.5">Date Issued: {{ formatDate(selectedInvoice.date) }}</p>
          </div>
        </div>

        <!-- Billing Info & Insurance Details -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs mb-6 bg-slate-50/80 p-4 rounded-xl border border-slate-150">
          <div>
            <h4 class="font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-2">Billed To:</h4>
            <p class="font-bold text-slate-800 text-sm">{{ selectedInvoice.clientName }}</p>
            <p class="text-slate-500 mt-0.5">Primary Insurance Coverage</p>
          </div>
          <div>
            <h4 class="font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-2">Insurance Claim Verification:</h4>
            <p class="font-bold text-slate-800">{{ selectedInvoice.insurance.provider }}</p>
            <p class="text-slate-500 font-mono mt-0.5">Policy: {{ selectedInvoice.insurance.policyNum }}</p>
            <p class="text-teal-600 font-semibold mt-1">Coverage: {{ selectedInvoice.insurance.coveragePercent }}% | Copay: ${{ selectedInvoice.insurance.copay.toFixed(2) }}</p>
          </div>
        </div>

        <!-- Service Itemized Table -->
        <div class="mb-6">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="border-b border-slate-200 text-slate-400 font-bold text-[10px] uppercase tracking-wider pb-2">
                <th class="pb-2">Clinical Service Description</th>
                <th class="pb-2 text-right">Unit Rate</th>
                <th class="pb-2 text-right">Total Charge</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-150/50">
              <tr v-for="(item, idx) in selectedInvoice.items" :key="idx" class="text-slate-650">
                <td class="py-3 font-semibold text-slate-850">{{ item.desc }}</td>
                <td class="py-3 text-right font-mono">${{ item.rate.toFixed(2) }}</td>
                <td class="py-3 text-right font-bold text-slate-850">${{ item.total.toFixed(2) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Breakdown Calculations -->
        <div class="border-t border-slate-100 pt-4 flex flex-col items-end text-xs space-y-1.5 mb-6">
          <div class="flex justify-between w-64">
            <span class="text-slate-450 font-medium">Subtotal Gross Charges:</span>
            <span class="font-mono text-slate-700">${{ selectedInvoice.amount.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between w-64 text-teal-600 font-medium">
            <span>Insurance Contribution ({{ selectedInvoice.insurance.coveragePercent }}%):</span>
            <span class="font-mono">-${{ (selectedInvoice.amount * (selectedInvoice.insurance.coveragePercent / 100)).toFixed(2) }}</span>
          </div>
          <div class="flex justify-between w-64 border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
            <span>Family Out-of-Pocket:</span>
            <span class="font-mono text-teal-700">${{ (selectedInvoice.amount * (1 - (selectedInvoice.insurance.coveragePercent / 100))).toFixed(2) }}</span>
          </div>
        </div>

        <!-- Action triggers -->
        <div class="border-t border-slate-100 pt-5 flex space-x-3 justify-between">
          <div class="flex items-center space-x-2">
            <span 
              class="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider inline-block"
              :class="[
                selectedInvoice.status === 'Paid' 
                  ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                  : selectedInvoice.status === 'Unpaid' 
                    ? 'bg-amber-50 text-amber-600 border border-amber-200' 
                    : 'bg-rose-50 text-rose-600 border border-rose-200'
              ]"
            >
              Payment: {{ selectedInvoice.status }}
            </span>
          </div>
          <div class="flex space-x-2">
            <button 
              @click="sendReminder"
              class="border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs px-4 py-2.5 rounded-xl transition-all"
            >
              Send Reminder
            </button>
            <button 
              @click="downloadPdf"
              class="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all"
            >
              Download PDF
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { invoices, clientPaymentHistory } from '../data/mockData';

const selectedInvoice = ref(null);

const viewInvoice = (invoice) => {
  selectedInvoice.value = invoice;
};

const sendReminder = () => {
  alert(`Payment reminder notification email & SMS sent to ${selectedInvoice.value.clientName}. (Visual Demo Action)`);
};

const downloadPdf = () => {
  alert(`Generating PDF document for invoice ${selectedInvoice.value.id}. Download will start in a moment. (Visual Demo Action)`);
};

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
</script>
