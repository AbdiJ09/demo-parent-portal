<template>
  <div class="account-view">
    <h1 class="serif">Account Settings</h1>
    <p class="subtitle">Manage notifications, user relationships, and account configurations.</p>

    <div class="account-grid">
      <!-- Left side: Account Info -->
      <div class="left-col card">
        <h3 class="section-title">Parent Profile</h3>
        <div class="profile-header-sm">
          <span class="avatar lg av-purple">{{ state.parent.avatar }}</span>
          <div>
            <h4>{{ state.parent.name }}</h4>
            <span class="relation-badge">{{ state.parent.relation }}</span>
          </div>
        </div>

        <div class="profile-details" style="margin-top: 20px;">
          <div class="detail-row">
            <span class="lbl">Email Address</span>
            <span class="val">{{ state.parent.email }}</span>
          </div>
          <div class="detail-row">
            <span class="lbl">Phone Number</span>
            <span class="val">{{ state.parent.phone }}</span>
          </div>
          <div class="detail-row">
            <span class="lbl">Default Center</span>
            <span class="val">{{ state.parent.clinic.name }} Center (Jakarta)</span>
          </div>
        </div>

        <button class="btn btn-ghost btn-block" style="margin-top: 25px; color: var(--color-blossom-700); border-color: var(--color-line-strong);" @click="simulateSignOut">
          Sign Out
        </button>
      </div>

      <!-- Right side: Notifications & Permissions -->
      <div class="right-col card">
        <h3 class="section-title">Preferences</h3>
        
        <div class="preference-section">
          <h4>Notifications Channel</h4>
          <p class="pref-desc">Select how you prefer to receive session reminders and progress summaries.</p>

          <div class="setrow">
            <div class="sm">
              <b>Email Reminders</b>
              <span>Send next-day session details and billing summaries.</span>
            </div>
            <button class="switch" :class="{ on: emailNotifs }" @click="emailNotifs = !emailNotifs">
              <i></i>
            </button>
          </div>

          <div class="setrow">
            <div class="sm">
              <b>WhatsApp Alert Integrations</b>
              <span>Send instant check-in notifications and daily report ready alerts.</span>
            </div>
            <button class="switch" :class="{ on: waNotifs }" @click="waNotifs = !waNotifs">
              <i></i>
            </button>
          </div>
        </div>

        <div class="preference-section" style="margin-top: 25px;">
          <h4>Portal Relations</h4>
          <p class="pref-desc">Active parental access relationships configured for this portal credential.</p>
          
          <div class="relation-item">
            <span class="avatar sm av-purple">A</span>
            <div class="rel-meta">
              <b>Arka</b>
              <span>Full Access · Early Intervention Program</span>
            </div>
          </div>
          <div class="relation-item" style="margin-top: 10px;">
            <span class="avatar sm av-blossom">N</span>
            <div class="rel-meta">
              <b>Nadia</b>
              <span>Full Access · Social Skills Program</span>
            </div>
          </div>

          <div class="note-box green" style="margin-top: 20px;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <div>
              Access credentials are encrypted. Contact center management to authorize additional relations or invite guardians.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { state, showToast } from '../data/state';

const emailNotifs = ref(true);
const waNotifs = ref(true);

function simulateSignOut() {
  showToast('Signing Out...', 'Simulating logout action.');
}
</script>

<style scoped>
.account-view {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.subtitle {
  color: var(--color-muted);
  font-size: 14.5px;
  margin: 4px 0 20px;
}

.account-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 20px;
}
@media (max-width: 850px) {
  .account-grid {
    grid-template-columns: 1fr;
  }
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 16px;
  border-bottom: 1.5px solid var(--color-line);
  padding-bottom: 8px;
}

.profile-header-sm {
  display: flex;
  align-items: center;
  gap: 15px;
}
.profile-header-sm h4 {
  font-size: 18px;
  margin: 0 0 4px;
}
.relation-badge {
  background: var(--color-evergreen-soft);
  color: var(--color-evergreen-700);
  font-size: 11px;
  font-weight: 700;
  padding: 2px 10px;
  border-radius: 12px;
  display: inline-block;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  font-size: 14px;
  border-bottom: 1px solid var(--color-line);
}
.detail-row:last-child {
  border-bottom: none;
}
.detail-row .lbl {
  color: var(--color-muted);
}
.detail-row .val {
  font-weight: 600;
}

.preference-section h4 {
  font-size: 15px;
  font-weight: 700;
  margin: 0 0 4px;
}
.pref-desc {
  font-size: 13px;
  color: var(--color-muted);
  margin: 0 0 12px;
}

.relation-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  background: #F8F7FD;
  border: 1px solid var(--color-line);
  border-radius: 10px;
}
.rel-meta b {
  font-size: 14px;
  font-weight: 600;
  display: block;
}
.rel-meta span {
  font-size: 11.5px;
  color: var(--color-muted);
}
</style>
