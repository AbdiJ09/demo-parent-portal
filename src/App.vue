<template>
  <div class="layout">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Container -->
    <div class="main-container">
      <TopBar />
      <main class="content-wrapper">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>

    <!-- Scrim / Modal Overlay -->
    <div v-if="hasOpenModal" class="scrim" @click="closeAllModals">
      <!-- Check In Modal -->
      <div v-if="state.showCheckinModal" class="modal" @click.stopPropagation>
        <div class="modal-h">
          <h3 class="serif">Check-In at Center</h3>
          <button class="x" @click="state.showCheckinModal = false">✕</button>
        </div>
        <p class="modal-sub">
          Thursday 19 Jun · 15:00–17:00 · Pak Reza · {{ activeChild.name }}
        </p>

        <!-- QR frame simulation -->
        <div class="qr-pass">
          <div class="qr-frame">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--color-evergreen)" stroke-width="2" class="qr-icon-demo">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <rect x="7" y="7" width="3" height="3"/>
              <rect x="14" y="7" width="3" height="3"/>
              <rect x="7" y="14" width="3" height="3"/>
              <rect x="14" y="14" width="3" height="3"/>
            </svg>
          </div>
          <div class="qr-cap">Show this code at the reception desk</div>
        </div>

        <div class="note-box green">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>
          </svg>
          <div>
            Scanning records <b>1 session credit</b>. You have <b>{{ activeChild.sessionCredits }}</b> left right now.
          </div>
        </div>

        <div class="modal-actions" style="flex-direction: column; gap: 8px;">
          <button v-if="!activeChild.checkedIn" class="btn btn-primary btn-block" @click="doCheckin">
            Simulate Scan (Check In)
          </button>
          <div v-else-if="!activeChild.sessionDone" style="width: 100%;">
            <div class="session-status-text">Session is in progress...</div>
            <button class="btn btn-blossom btn-block" @click="doFinishSession">
              Simulate End of Session
            </button>
          </div>
          <div v-else style="width: 100%;">
            <div class="session-status-text text-ok">✓ Today's session is completed!</div>
            <button class="btn btn-primary btn-block" @click="viewReport">
              View Daily Report
            </button>
          </div>
          <button class="btn btn-ghost btn-block" @click="state.showCheckinModal = false">Close</button>
        </div>
      </div>

      <!-- Reschedule Modal -->
      <div v-if="state.showRescheduleModal" class="modal" @click.stopPropagation>
        <div class="modal-h">
          <h3 class="serif">Reschedule Session</h3>
          <button class="x" @click="state.showRescheduleModal = false">✕</button>
        </div>
        <p class="modal-sub">
          Request a new time slot for {{ activeChild.name }}.
        </p>
        <div class="note-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
          </svg>
          <div>
            Uses <b>1 reschedule credit</b>. Remaining: <b>{{ activeChild.rescheduleCredits }}</b>.
          </div>
        </div>

        <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 8px;">Pick preferred slot:</div>
        <div class="slotgrid">
          <button 
            v-for="s in availableSlots" 
            :key="s.label" 
            class="slot"
            :class="{ sel: selectedSlot === s.label }"
            @click="selectedSlot = s.label"
          >
            {{ s.day }}
            <small>{{ s.time }}</small>
          </button>
        </div>

        <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 8px;">Reason for Rescheduling:</div>
        <textarea 
          v-model="rescheduleReason" 
          placeholder="e.g., Doctor appointment, family emergency, or therapist availability conflict..."
          class="modal-textarea"
        ></textarea>

        <div class="modal-actions">
          <button class="btn btn-ghost btn-block" @click="state.showRescheduleModal = false">Keep Current</button>
          <button class="btn btn-blossom btn-block" @click="submitReschedule">Request Reschedule</button>
        </div>
      </div>

      <!-- Cancel Modal -->
      <div v-if="state.showCancelModal" class="modal" @click.stopPropagation>
        <div class="modal-h">
          <h3 class="serif">Cancel Session</h3>
          <button class="x" @click="state.showCancelModal = false">✕</button>
        </div>
        <p class="modal-sub">
          Thursday 19 Jun · 15:00 with {{ activeChild.leadTherapist }}
        </p>
        <div class="note-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          <div>
            Cancellations within 24 hours may still consume 1 credit as per clinic policy.
          </div>
        </div>

        <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 8px;">Reason for Cancellation:</div>
        <textarea 
          v-model="cancelReason" 
          placeholder="Please let us know the reason..."
          class="modal-textarea"
        ></textarea>

        <div class="modal-actions">
          <button class="btn btn-ghost btn-block" @click="state.showCancelModal = false">Keep Session</button>
          <button class="btn btn-blossom btn-block" @click="submitCancel">Submit Request</button>
        </div>
      </div>

      <!-- Request Session Modal -->
      <div v-if="state.showRequestModal" class="modal" @click.stopPropagation>
        <div class="modal-h">
          <h3 class="serif">Request a Session</h3>
          <button class="x" @click="state.showRequestModal = false">✕</button>
        </div>
        <p class="modal-sub">
          Submit requested schedule slots for {{ activeChild.name }}.
        </p>

        <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 8px;">Pick a preferred time slot:</div>
        <div class="slotgrid">
          <button 
            v-for="s in availableSlots" 
            :key="s.label" 
            class="slot"
            :class="{ sel: selectedSlot === s.label }"
            @click="selectedSlot = s.label"
          >
            {{ s.day }}
            <small>{{ s.time }}</small>
          </button>
        </div>

        <div style="font-size: 13.5px; font-weight: 700; margin-bottom: 8px;">Additional Notes:</div>
        <textarea 
          v-model="requestNotes" 
          placeholder="Any specific goals or accommodations needed?"
          class="modal-textarea"
        ></textarea>

        <div class="modal-actions">
          <button class="btn btn-ghost btn-block" @click="state.showRequestModal = false">Cancel</button>
          <button class="btn btn-primary btn-block" @click="submitRequest">Send Request</button>
        </div>
      </div>

      <!-- Top-up Modal -->
      <div v-if="state.showTopupModal" class="modal" @click.stopPropagation>
        <div class="modal-h">
          <h3 class="serif">Request Credit Top-up</h3>
          <button class="x" @click="state.showTopupModal = false">✕</button>
        </div>
        <p class="modal-sub">
          Top up session credits for {{ activeChild.name }}.
        </p>

        <div 
          v-for="pkg in topupPackages" 
          :key="pkg.id" 
          class="pkg"
          :class="{ sel: selectedPkg === pkg.id }"
          @click="selectedPkg = pkg.id"
        >
          <div class="pradio"></div>
          <div class="pm">
            <b>{{ pkg.label }}</b>
            <span>{{ pkg.price }}</span>
          </div>
          <div class="pp">{{ pkg.credits }}</div>
        </div>

        <div class="note-box green">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
          </svg>
          <div>
            Invoice and bank transfer instructions will be sent via email once requested.
          </div>
        </div>

        <div class="modal-actions">
          <button class="btn btn-ghost btn-block" @click="state.showTopupModal = false">Cancel</button>
          <button class="btn btn-blossom btn-block" @click="submitTopup">Request Top-up</button>
        </div>
      </div>

      <!-- Daily Report Modal -->
      <div v-if="state.showDailyReportModal" class="modal" @click.stopPropagation>
        <div v-if="reportData" class="report-modal-content">
          <div class="modal-h">
            <h3 class="serif">Daily Report · Session {{ reportData.n }}</h3>
            <button class="x" @click="state.showDailyReportModal = false">✕</button>
          </div>
          <p class="modal-sub">
            {{ reportData.date }} · {{ reportData.therapist }} · {{ activeChild.name }}
          </p>

          <div class="chip-row">
            <div v-for="ch in reportData.chips" :key="ch[0]" class="chip">
              <b>{{ ch[0] }}</b> {{ ch[1] }}
            </div>
          </div>

          <div class="note-box green">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-top: 2px;">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
            </svg>
            <div>
              <b>Therapist's Note:</b> {{ reportData.note }}
            </div>
          </div>

          <div style="font-weight: 700; font-size: 14.5px; margin: 15px 0 8px;">Activity Photos</div>
          <div class="privacy-bar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            Visible only to you · Shared with parent consent
          </div>

          <div v-if="reportData.photos && reportData.photos.length > 0" class="photo-grid">
            <div 
              v-for="p in reportData.photos" 
              :key="p.label" 
              class="photo-tile"
              :style="{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }"
            >
              <span class="emoji">{{ p.emoji }}</span>
              <span>{{ p.label }}</span>
            </div>
          </div>
          <div v-else class="report-empty">
            No activity photos were shared for this session.
          </div>

          <div class="modal-actions" style="margin-top: 20px;">
            <button class="btn btn-ghost btn-block" @click="state.showDailyReportModal = false">Close</button>
            <button class="btn btn-primary btn-block" @click="downloadPdf">Download PDF</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Global Toast Notifications -->
    <div v-if="state.toast" class="toast-wrap">
      <div class="toast">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        <div>
          <b>{{ state.toast.title }}</b>
          <small v-if="state.toast.sub">{{ state.toast.sub }}</small>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import Sidebar from './components/Sidebar.vue';
import TopBar from './components/TopBar.vue';
import { state, activeChild, triggerCheckin, triggerFinishSession, showToast } from './data/state';
import { availableSlots, topupPackages, dailyReports } from './data/mockData';

// Modal selectors / refs
const selectedSlot = ref(availableSlots[0].label);
const selectedPkg = ref(topupPackages[0].id);
const rescheduleReason = ref('');
const cancelReason = ref('');
const requestNotes = ref('');

const hasOpenModal = computed(() => {
  return state.showCheckinModal || 
         state.showRescheduleModal || 
         state.showCancelModal || 
         state.showRequestModal || 
         state.showTopupModal || 
         state.showDailyReportModal;
});

const reportData = computed(() => {
  return dailyReports[state.selectedReportKey] || dailyReports.today;
});

function closeAllModals() {
  state.showCheckinModal = false;
  state.showRescheduleModal = false;
  state.showCancelModal = false;
  state.showRequestModal = false;
  state.showTopupModal = false;
  state.showDailyReportModal = false;
}

function doCheckin() {
  triggerCheckin();
  state.showCheckinModal = false;
}

function doFinishSession() {
  triggerFinishSession();
  state.showCheckinModal = false;
}

function viewReport() {
  state.showCheckinModal = false;
  state.selectedReportKey = 'today';
  state.showDailyReportModal = true;
}

function submitReschedule() {
  if (!selectedSlot.value) {
    showToast('Pick a slot first', 'Choose one of the available times.');
    return;
  }
  // Simulate rescheduled slot request
  const apptId = state.selectedRescheduleApptId || 1;
  const appt = state.appointments.upcoming.find(a => a.id === apptId);
  if (appt) {
    appt.status = 'pending'; // Change state to pending wait confirmation
  }

  state.appointments.requests.unshift({
    title: `Reschedule request → ${selectedSlot.value}`,
    detail: `Was ${appt ? appt.wd + ' ' + appt.d + ' ' + appt.month : 'previous slot'} · Waiting for clinic`,
    status: 'pending',
    wd: selectedSlot.value.slice(0, 3),
    d: selectedSlot.value.match(/\d+/)[0]
  });

  state.notifications.unshift({
    id: Date.now().toString(),
    type: 'amber',
    icon: 'calendar',
    title: 'Reschedule requested',
    detail: `${selectedSlot.value} · Waiting for clinic`,
    unread: true
  });

  state.showRescheduleModal = false;
  showToast('Reschedule Requested', 'Blubridge clinic will confirm your request soon.');
}

function submitCancel() {
  const appt = state.appointments.upcoming.find(a => a.id === 1);
  if (appt) {
    appt.status = 'cancelled';
  }

  state.appointments.requests.unshift({
    title: 'Cancellation Request',
    detail: 'Thursday 19 Jun · Waiting for clinic confirmation',
    status: 'cancel_requested',
    wd: 'Thu',
    d: '19'
  });

  state.notifications.unshift({
    id: Date.now().toString(),
    type: 'amber',
    icon: 'calendar',
    title: 'Cancellation requested',
    detail: 'Thu 19 Jun · waiting for clinic',
    unread: true
  });

  state.showCancelModal = false;
  showToast('Cancellation Requested', 'We have sent your cancel request to the clinic.');
}

function submitRequest() {
  if (!selectedSlot.value) {
    showToast('Choose slot', 'Please select a preferred slot.');
    return;
  }

  state.appointments.requests.unshift({
    title: `New Session Request · ${selectedSlot.value}`,
    detail: 'Waiting for center approval',
    status: 'pending',
    wd: selectedSlot.value.slice(0, 3),
    d: selectedSlot.value.match(/\d+/)[0]
  });

  state.notifications.unshift({
    id: Date.now().toString(),
    type: 'blue',
    icon: 'calendar',
    title: 'Session requested',
    detail: `${selectedSlot.value} · waiting for clinic`,
    unread: true
  });

  state.showRequestModal = false;
  showToast('Request Sent', 'Your session request has been submitted.');
}

function submitTopup() {
  const pkg = topupPackages.find(p => p.id === selectedPkg.value);
  
  state.notifications.unshift({
    id: Date.now().toString(),
    type: 'rose',
    icon: 'check',
    title: `Top-up requested: ${pkg ? pkg.label : 'Custom'}`,
    detail: 'Clinic will share payment detail',
    unread: true
  });

  state.transactions.unshift({
    title: `Top-up requested (${pkg ? pkg.label : 'Custom'})`,
    date: '18 Jun 2026',
    amount: pkg ? `+${pkg.credits}` : 'pending',
    direction: 'in',
    child: activeChild.value.name
  });

  state.showTopupModal = false;
  showToast('Top-up requested', 'Clinic will share invoice details via email.');
}

function downloadPdf() {
  showToast('Downloading Report...', 'PDF is downloading to your device.', true);
}
</script>

<style>
.layout {
  display: flex;
  min-height: 100vh;
}
.sidebar {
  width: 250px;
  flex: none;
}
.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.content-wrapper {
  flex: 1;
  padding: 24px;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
}

/* Modal form elements */
.modal-textarea {
  width: 100%;
  height: 80px;
  border: 1.5px solid var(--color-line-strong);
  border-radius: 11px;
  padding: 10px 12px;
  font-family: inherit;
  font-size: 14px;
  margin-bottom: 18px;
  resize: none;
  outline: none;
}
.modal-textarea:focus {
  border-color: var(--color-evergreen);
}

.qr-pass {
  background: #F0EEF8;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 18px;
}
.qr-frame {
  background: #fff;
  padding: 14px;
  border-radius: 12px;
  width: 140px;
  height: 140px;
  display: grid;
  place-items: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}
.qr-icon-demo {
  width: 100%;
  height: 100%;
}
.qr-cap {
  font-size: 12px;
  color: var(--color-muted);
  font-weight: 600;
  margin-top: 10px;
}

.session-status-text {
  background: var(--color-blossom-soft);
  color: var(--color-blossom-700);
  padding: 10px;
  border-radius: 8px;
  text-align: center;
  font-weight: 600;
  font-size: 13.5px;
  margin-bottom: 10px;
}
.session-status-text.text-ok {
  background: var(--color-ok-soft);
  color: var(--color-ok);
}

.privacy-bar {
  background: #F8F7FD;
  border: 1px solid var(--color-line);
  color: var(--color-muted);
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.privacy-bar svg {
  width: 15px;
  height: 15px;
}
.report-empty {
  text-align: center;
  color: var(--color-faint);
  font-size: 13.5px;
  padding: 20px 0;
}
</style>
