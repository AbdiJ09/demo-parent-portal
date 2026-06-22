<template>
  <div class="billing-view">
    <div class="header-row">
      <div>
        <h1 class="serif">Billing & Credits</h1>
        <p class="subtitle">Track therapeutic credits and purchase top-up packages for {{ activeChild.name }}.</p>
      </div>
      <button class="btn btn-primary" @click="state.showTopupModal = true">
        Request Credit Top-up
      </button>
    </div>

    <!-- Credit Alerts -->
    <div v-if="activeChild.sessionCredits <= 3" class="note-box">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="17"/>
      </svg>
      <div>
        <b>Low Balance Warning:</b> {{ activeChild.name }} has only <b>{{ activeChild.sessionCredits }} session credits</b> remaining. Please request a top-up soon to avoid scheduling interruptions.
      </div>
    </div>

    <div class="billing-grid">
      <!-- Left Column: Balances and Transactions -->
      <div class="left-col">
        <!-- Balances Card -->
        <div class="card balances-card">
          <div class="card-h">
            <h3>Credits Balance</h3>
          </div>
          <div class="bal-row">
            <div class="bal-box" :class="{ warn: activeChild.sessionCredits <= 3 }">
              <div class="n">
                {{ activeChild.sessionCredits }}
                <svg v-if="activeChild.sessionCredits <= 3" class="warn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
              </div>
              <div class="l">Session Credits</div>
            </div>
            <div class="bal-box">
              <div class="n">{{ activeChild.rescheduleCredits }}</div>
              <div class="l">Reschedule Credits</div>
            </div>
          </div>
        </div>

        <!-- Transactions Ledger Card -->
        <div class="card ledger-card" style="margin-top: 20px;">
          <div class="card-h">
            <h3>Credits Ledger</h3>
          </div>
          <div class="ledger-list">
            <div 
              v-for="t in filteredTxns" 
              :key="t.title + t.date" 
              class="txn"
            >
              <div class="tx-ic" :class="t.direction === 'in' ? 'tx-in' : 'tx-out'">
                <svg v-if="t.direction === 'in'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="18 15 12 9 6 15"/>
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </div>
              <div class="tmeta">
                <b>{{ t.title }}</b>
                <span>{{ t.date }}</span>
              </div>
              <div class="tamt" :class="t.direction === 'in' ? 'pos' : 'neg'">
                {{ t.amount }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Statements / Receipts -->
      <div class="right-col">
        <div class="card statements-card">
          <div class="card-h">
            <h3>Invoice Statements</h3>
          </div>
          <p class="statements-intro">Download monthly receipts and credit allocation summaries for insurance reimbursement.</p>

          <div class="statements-list">
            <div v-for="st in statements" :key="st.id" class="ritem">
              <div class="rico">{{ st.month }}</div>
              <div class="rinfo">
                <b>{{ st.title }}</b>
                <span>{{ st.detail }}</span>
              </div>
              <button class="btn btn-ghost btn-sm" @click="downloadReceipt(st)">
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { state, activeChild, showToast } from '../data/state';
import { statements } from '../data/mockData';

const filteredTxns = computed(() => {
  return state.transactions.filter(t => t.child === activeChild.value.name);
});

function downloadReceipt(st) {
  showToast('Downloading Receipt', `${st.title} is now downloading.`);
}
</script>

<style scoped>
.billing-view {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.header-row h1 {
  font-size: 26px;
  margin: 0;
}
.subtitle {
  color: var(--color-muted);
  font-size: 14.5px;
  margin: 4px 0 0;
}

.billing-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 20px;
}
@media (max-width: 900px) {
  .billing-grid {
    grid-template-columns: 1fr;
  }
}

.statements-intro {
  font-size: 13.5px;
  color: var(--color-muted);
  margin: 0 0 16px;
}
</style>
