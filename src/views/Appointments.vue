<template>
  <div class="appointments-view">
    <div class="header-row">
      <div>
        <h1 class="serif">Session Schedule</h1>
        <p class="subtitle">Manage and request sessions for {{ activeChild.name }}.</p>
      </div>
      <button class="btn btn-primary" @click="state.showRequestModal = true">
        + Request a Session
      </button>
    </div>

    <div class="appt-grid">
      <!-- Left side: Calendar and requests tracker -->
      <div class="left-col">
        <!-- June 2026 Calendar Grid -->
        <div class="card calendar-card">
          <div class="cal-header">
            <h3 class="serif">June 2026</h3>
            <span class="cal-legend">
              <span class="dot-legend has-appt"></span> Scheduled
              <span class="dot-legend today"></span> Today
            </span>
          </div>
          <div class="cal-grid">
            <div v-for="d in dows" :key="d" class="dow">{{ d }}</div>
            <!-- Blank cells to offset to Mon Jun 1st (June 1st, 2026 is Monday) -->
            <div 
              v-for="day in 28" 
              :key="day" 
              class="cell"
              :class="{ 
                today: day === 18, 
                has: [19, 22, 25].includes(day),
                past: day < 18 
              }"
            >
              {{ day }}
              <span v-if="[19, 22, 25].includes(day)" class="sdot"></span>
            </div>
          </div>
        </div>

        <!-- Requests log -->
        <div class="card requests-card" style="margin-top: 20px;">
          <div class="card-h">
            <h3>Requested Slots</h3>
          </div>
          <div class="requests-list">
            <div v-for="r in state.appointments.requests" :key="r.title" class="appt">
              <div class="ad">
                <div class="wd">{{ r.wd }}</div>
                <div class="dd">{{ r.d }}</div>
              </div>
              <div class="ainfo">
                <div class="at">{{ r.title }}</div>
                <div class="aw">{{ r.detail }}</div>
              </div>
              <div class="aside">
                <span class="pill" :class="r.status === 'confirmed' ? 'pill-confirmed' : 'pill-pending'">
                  {{ r.status === 'confirmed' ? 'Confirmed' : 'Pending' }}
                </span>
              </div>
            </div>
            <div v-if="state.appointments.requests.length === 0" class="empty-state">
              No pending schedule requests.
            </div>
          </div>
        </div>
      </div>

      <!-- Right side: Upcoming vs Past sessions tabs -->
      <div class="right-col">
        <div class="card sessions-card">
          <div class="tabs">
            <button :class="{ active: activeTab === 'up' }" @click="activeTab = 'up'">Upcoming</button>
            <button :class="{ active: activeTab === 'past' }" @click="activeTab = 'past'">Past</button>
          </div>

          <!-- Upcoming Sessions list -->
          <div v-if="activeTab === 'up'" class="sessions-list">
            <div 
              v-for="a in upcomingFiltered" 
              :key="a.id" 
              class="appt-block"
            >
              <div class="appt-main">
                <div class="ad">
                  <div class="wd">{{ a.wd }}</div>
                  <div class="dd">{{ a.d }}</div>
                </div>
                <div class="ainfo">
                  <div class="at">{{ a.time }} · {{ a.therapist }}</div>
                  <div class="aw">{{ activeChild.program }} · {{ a.location }}</div>
                </div>
                <div class="aside">
                  <span class="pill" :class="a.status === 'confirmed' ? 'pill-confirmed' : 'pill-pending'">
                    {{ a.status === 'confirmed' ? 'Confirmed' : 'Pending' }}
                  </span>
                </div>
              </div>
              <div class="appt-actions" v-if="a.status === 'confirmed'">
                <button class="btn btn-ghost btn-sm" @click="openReschedule(a.id)">Reschedule</button>
                <button class="btn btn-ghost btn-sm btn-danger" @click="openCancel(a.id)">Cancel</button>
              </div>
            </div>
            <div v-if="upcomingFiltered.length === 0" class="empty-state">
              No upcoming sessions scheduled.
            </div>
          </div>

          <!-- Past Sessions list -->
          <div v-if="activeTab === 'past'" class="sessions-list">
            <div v-for="a in pastFiltered" :key="a.id" class="appt">
              <div class="ad">
                <div class="wd">{{ a.wd }}</div>
                <div class="dd">{{ a.d }}</div>
              </div>
              <div class="ainfo">
                <div class="at">{{ a.therapist }}</div>
                <div class="aw" v-if="a.session">Session {{ a.session }} · Completed</div>
                <div class="aw" v-else>{{ a.note }}</div>
              </div>
              <div class="aside">
                <button v-if="a.hasReport" class="btn btn-primary btn-sm" @click="viewReport(a.session)">
                  View Report
                </button>
                <span v-else class="pill pill-done">Done</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { state, activeChild } from '../data/state';

const dows = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const activeTab = ref('up');

const upcomingFiltered = computed(() => {
  return state.appointments.upcoming.filter(a => a.child === activeChild.value.name && a.status !== 'cancelled');
});

const pastFiltered = computed(() => {
  return state.appointments.past.filter(a => a.child === activeChild.value.name);
});

function openReschedule(apptId) {
  state.selectedRescheduleApptId = apptId;
  state.showRescheduleModal = true;
}

function openCancel(apptId) {
  state.showCancelModal = true;
}

function viewReport(sessionNum) {
  state.selectedReportKey = sessionNum === '#38' ? '38' : (sessionNum === '#37' ? '37' : 'today');
  state.showDailyReportModal = true;
}
</script>

<style scoped>
.appointments-view {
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

.appt-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 20px;
}
@media (max-width: 900px) {
  .appt-grid {
    grid-template-columns: 1fr;
  }
}

.cal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}
.cal-header h3 {
  margin: 0;
  font-size: 18px;
}
.cal-legend {
  font-size: 11.5px;
  color: var(--color-muted);
  display: flex;
  gap: 12px;
  align-items: center;
}
.dot-legend {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  display: inline-block;
}
.dot-legend.has-appt {
  background: var(--color-evergreen);
}
.dot-legend.today {
  border: 1.5px solid var(--color-blossom);
}

.cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
}
.dow {
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  color: var(--color-muted);
  padding-bottom: 4px;
}
.cell {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 600;
  position: relative;
  background: #F8F7FD;
  color: var(--color-ink);
}
.cell.today {
  box-shadow: inset 0 0 0 1.5px var(--color-blossom);
  color: var(--color-blossom);
}
.cell.has {
  background: var(--color-evergreen-soft);
  color: var(--color-evergreen-700);
}
.cell.past {
  opacity: 0.52;
}
.sdot {
  position: absolute;
  bottom: 4px;
  width: 4px;
  height: 4px;
  background: currentColor;
  border-radius: 50%;
}

.appt-block {
  border-bottom: 1px solid var(--color-line);
  padding: 15px 0;
}
.appt-block:last-child {
  border-bottom: none;
}
.appt-main {
  display: flex;
  align-items: center;
  gap: 15px;
}
.appt-actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
  padding-left: 69px; /* align with info */
}
.btn-danger {
  color: var(--color-blossom-700);
}
.btn-danger:hover {
  background: var(--color-blossom-soft);
  border-color: var(--color-blossom-700);
}

.empty-state {
  text-align: center;
  color: var(--color-faint);
  font-size: 13.5px;
  padding: 30px 0;
}
</style>
