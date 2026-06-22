import { reactive, computed } from 'vue';
import { children, parent, appointments, notifications, transactions } from './mockData';

export const state = reactive({
  activeChildId: 'arka',
  children: children,
  parent: parent,
  appointments: appointments,
  notifications: notifications,
  transactions: transactions,
  showCheckinModal: false,
  showRescheduleModal: false,
  showCancelModal: false,
  showRequestModal: false,
  showTopupModal: false,
  showDailyReportModal: false,
  selectedReportKey: 'today',
  selectedRescheduleApptId: null,
  toast: null
});

export const activeChild = computed(() => {
  return state.children.find(c => c.id === state.activeChildId) || state.children[0];
});

export function switchChild(id) {
  state.activeChildId = id;
  showToast(`Switched to ${activeChild.value.name}`, `You are now viewing ${activeChild.value.name}'s portal`);
}

export function showToast(title, sub = '') {
  state.toast = { title, sub };
  setTimeout(() => {
    state.toast = null;
  }, 3000);
}

export function triggerCheckin() {
  const child = activeChild.value;
  if (child.checkedIn) return;
  child.checkedIn = true;
  child.sessionCredits = Math.max(0, child.sessionCredits - 1);
  
  // Add to notifications
  state.notifications.unshift({
    id: Date.now().toString(),
    type: 'blue',
    icon: 'check',
    title: 'Checked in for today\'s session',
    detail: `1 credit used · ${child.sessionCredits} left`,
    unread: true
  });

  // Add to transactions
  state.transactions.unshift({
    title: 'Session check-in (Scan)',
    date: '19 Jun 2026',
    amount: '−1 credit',
    direction: 'out',
    child: child.name
  });

  showToast('Checked in ✓', `1 session credit used — ${child.sessionCredits} left.`);
}

export function triggerFinishSession() {
  const child = activeChild.value;
  if (!child.checkedIn || child.sessionDone) return;
  child.sessionDone = true;

  state.notifications.unshift({
    id: Date.now().toString(),
    type: 'rose',
    icon: 'file',
    title: `New daily report: Session #39`,
    detail: 'Tap to view today\'s report & photos',
    unread: true
  });

  showToast('Daily report ready', `${child.leadTherapist} shared today's session report.`);
}
