<template>
  <div class="dashboard-view">
    <div class="db-welcome">
      <h1 class="serif">Selamat pagi 🌿, {{ state.parent.firstName }}</h1>
      <p>Here is the overview for {{ activeChild.name }}'s therapeutic progress today.</p>
    </div>

    <!-- Overview Grid -->
    <div class="db-grid">
      <!-- Next Session Card -->
      <div class="card next-session-card">
        <div class="card-h">
          <h3>Next Session</h3>
          <router-link to="/appointments">All Sessions</router-link>
        </div>
        <div class="ns-content" v-if="nextSession">
          <div class="ns-date-badge">
            <span class="month">{{ nextSession.month }}</span>
            <span class="day">{{ nextSession.d }}</span>
          </div>
          <div class="ns-meta">
            <span class="type">{{ activeChild.program }}</span>
            <span class="time">{{ nextSession.time }} · {{ nextSession.therapist }}</span>
            <span class="loc">{{ nextSession.location === 'in-center' ? 'In-Center Session' : 'Home Session' }}</span>
          </div>
        </div>
        <div class="ns-content empty" v-else>
          <p>No upcoming sessions scheduled.</p>
        </div>

        <div class="ns-actions-bar">
          <button v-if="!activeChild.checkedIn" class="btn btn-primary btn-sm" @click="state.showCheckinModal = true">
            Check In at Clinic
          </button>
          <button v-else-if="!activeChild.sessionDone" class="btn btn-blossom btn-sm" @click="state.showCheckinModal = true">
            Session in Progress
          </button>
          <button v-else class="btn btn-primary btn-sm" @click="openLatestReport">
            View Today's Report
          </button>
          <button class="btn btn-ghost btn-sm" @click="requestReschedule">Reschedule</button>
        </div>
      </div>

      <!-- Progress Card -->
      <div class="card progress-card">
        <div class="card-h">
          <h3>Target Progress</h3>
          <router-link to="/progress">Detail Graph</router-link>
        </div>
        <div class="progress-ring-section">
          <!-- SVG Progress Ring -->
          <div class="ring-wrapper">
            <svg viewBox="0 0 120 120" width="110" height="110">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#F0EEF8" stroke-width="8"/>
              <circle 
                cx="60" 
                cy="60" 
                r="50" 
                fill="none" 
                stroke="url(#progressGrad)" 
                stroke-width="8"
                stroke-linecap="round"
                :stroke-dasharray="2 * Math.PI * 50"
                :stroke-dashoffset="(2 * Math.PI * 50) * (1 - activeChild.progressSummary.onTrackPercent / 100)"
                transform="rotate(-90 60 60)"
              />
              <defs>
                <linearGradient id="progressGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#5A4BD4" />
                  <stop offset="100%" stop-color="#8B79F2" />
                </linearGradient>
              </defs>
            </svg>
            <div class="ring-label">
              <b class="tnum">{{ activeChild.progressSummary.onTrackPercent }}%</b>
              <span>on track</span>
            </div>
          </div>
          <!-- Legend -->
          <div class="progress-legend">
            <div class="leg-item">
              <span class="dot-lg av-ok"></span>
              <span><b>{{ activeChild.progressSummary.mastered }}</b> Mastered</span>
            </div>
            <div class="leg-item">
              <span class="dot-lg av-amber"></span>
              <span><b>{{ activeChild.progressSummary.emerging }}</b> Emerging</span>
            </div>
            <div class="leg-item">
              <span class="dot-lg av-purple"></span>
              <span><b>{{ activeChild.progressSummary.notStarted }}</b> Planned</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Session Credit Card -->
      <div class="card credit-card">
        <div class="card-h">
          <h3>Credits Balance</h3>
          <router-link to="/billing">Billing</router-link>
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
        <button class="btn btn-blossom btn-block" style="margin-top: 15px;" @click="state.showTopupModal = true">
          Request Credit Top-up
        </button>
      </div>

      <!-- Reminders & Notifications -->
      <div class="card reminders-card">
        <div class="card-h">
          <h3>Reminders</h3>
          <router-link to="/messages">All Inbox</router-link>
        </div>
        <div class="rem-list">
          <div 
            v-for="n in unreadNotifs" 
            :key="n.id" 
            class="rem"
            :class="{ unread: n.unread }"
          >
            <div class="ri" :class="`ri-${n.type}`">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="notifIcon(n.icon)"></svg>
            </div>
            <div>
              <div class="rt">{{ n.title }}</div>
              <div class="rd">{{ n.detail }}</div>
            </div>
          </div>
          <div v-if="unreadNotifs.length === 0" class="empty-reminders">
            All caught up! No unread notifications.
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { state, activeChild } from '../data/state';

const nextSession = computed(() => {
  return state.appointments.upcoming.find(a => a.child === activeChild.value.name);
});

const unreadNotifs = computed(() => {
  return state.notifications.slice(0, 3);
});

function notifIcon(icon) {
  if (icon === 'calendar') return '<rect x="3" y="4" width="18" height="17" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/>';
  if (icon === 'alert') return '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="17"/>';
  if (icon === 'file') return '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/>';
  return '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>';
}

function requestReschedule() {
  if (nextSession.value) {
    state.selectedRescheduleApptId = nextSession.value.id;
    state.showRescheduleModal = true;
  }
}

function openLatestReport() {
  state.selectedReportKey = 'today';
  state.showDailyReportModal = true;
}
</script>

<style scoped>
.dashboard-view {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.db-welcome h1 {
  font-size: 26px;
  font-weight: 600;
  margin: 0 0 4px;
}
.db-welcome p {
  color: var(--color-muted);
  font-size: 14.5px;
  margin: 0;
}
.db-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
@media (max-width: 768px) {
  .db-grid {
    grid-template-columns: 1fr;
  }
}

.next-session-card {
  display: flex;
  flex-direction: column;
}
.ns-content {
  display: flex;
  gap: 16px;
  align-items: center;
  flex: 1;
  padding: 10px 0 15px;
}
.ns-date-badge {
  background: var(--color-evergreen-soft);
  color: var(--color-evergreen-700);
  border-radius: 12px;
  width: 58px;
  height: 58px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  flex: none;
}
.ns-date-badge .month {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.ns-date-badge .day {
  font-size: 24px;
  line-height: 1.1;
}
.ns-meta {
  display: flex;
  flex-direction: column;
  line-height: 1.4;
}
.ns-meta .type {
  font-weight: 700;
  font-size: 15px;
}
.ns-meta .time {
  font-size: 13.5px;
  color: var(--color-muted);
}
.ns-meta .loc {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-faint);
}
.ns-actions-bar {
  display: flex;
  gap: 8px;
  border-top: 1px solid var(--color-line);
  padding-top: 15px;
  margin-top: auto;
}

.progress-card {
  display: flex;
  flex-direction: column;
}
.progress-ring-section {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 10px 0;
  flex: 1;
}
.ring-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ring-label {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.1;
}
.ring-label b {
  font-size: 24px;
  font-weight: 800;
  color: var(--color-evergreen-700);
}
.ring-label span {
  font-size: 11px;
  color: var(--color-muted);
  font-weight: 500;
}
.progress-legend {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.leg-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
}
.dot-lg {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex: none;
}

.rem-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.empty-reminders {
  text-align: center;
  color: var(--color-faint);
  font-size: 13.5px;
  padding: 20px 0;
}
</style>
