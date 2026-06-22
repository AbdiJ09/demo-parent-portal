<template>
  <div class="messages-view card">
    <div class="messages-header">
      <div>
        <h1 class="serif">Messages & Notifications</h1>
        <p class="subtitle">Stay updated on schedule alerts, progress updates, and credit reminders.</p>
      </div>
      <button 
        v-if="hasUnread" 
        class="btn btn-ghost btn-sm" 
        @click="markAllRead"
      >
        Mark All Read
      </button>
    </div>

    <div class="messages-list">
      <div 
        v-for="n in state.notifications" 
        :key="n.id" 
        class="message-item"
        :class="{ unread: n.unread }"
        @click="markRead(n)"
      >
        <div class="msg-icon-col">
          <div class="ri" :class="`ri-${n.type}`">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="notifIcon(n.icon)"></svg>
          </div>
          <span v-if="n.unread" class="unread-dot"></span>
        </div>
        <div class="msg-content-col">
          <div class="msg-title">{{ n.title }}</div>
          <div class="msg-detail">{{ n.detail }}</div>
        </div>
        <div class="msg-action-col">
          <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </div>
      </div>

      <div v-if="state.notifications.length === 0" class="empty-messages">
        Your inbox is empty. No notifications yet.
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { state, showToast } from '../data/state';

const hasUnread = computed(() => {
  return state.notifications.some(n => n.unread);
});

function notifIcon(icon) {
  if (icon === 'calendar') return '<rect x="3" y="4" width="18" height="17" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/>';
  if (icon === 'alert') return '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="17"/>';
  if (icon === 'file') return '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/>';
  return '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>';
}

function markRead(n) {
  n.unread = false;
  
  // Custom navigation simulations depending on item type
  if (n.icon === 'file') {
    state.selectedReportKey = '38';
    state.showDailyReportModal = true;
  }
}

function markAllRead() {
  state.notifications.forEach(n => {
    n.unread = false;
  });
  showToast('All caught up', 'Marked all messages as read.');
}
</script>

<style scoped>
.messages-view {
  padding: 24px;
}
.messages-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1.5px solid var(--color-line);
  padding-bottom: 15px;
  margin-bottom: 10px;
}
.messages-header h1 {
  font-size: 26px;
  margin: 0;
}
.subtitle {
  color: var(--color-muted);
  font-size: 14.5px;
  margin: 4px 0 0;
}

.messages-list {
  display: flex;
  flex-direction: column;
}
.message-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 16px;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.15s;
  border-bottom: 1px solid var(--color-line);
}
.message-item:last-child {
  border-bottom: none;
}
.message-item:hover {
  background: #F8F7FD;
}
.message-item.unread {
  background: var(--color-evergreen-soft);
  border-color: rgba(90, 75, 212, 0.1);
}

.msg-icon-col {
  position: relative;
  flex: none;
}
.unread-dot {
  position: absolute;
  top: -2px;
  right: -2px;
  width: 9px;
  height: 9px;
  background: var(--color-blossom);
  border-radius: 50%;
  border: 1.5px solid #fff;
}

.msg-content-col {
  flex: 1;
  min-width: 0;
}
.msg-title {
  font-weight: 600;
  font-size: 15px;
  color: var(--color-ink);
}
.msg-detail {
  font-size: 13.5px;
  color: var(--color-muted);
  margin-top: 2px;
}

.msg-action-col {
  flex: none;
  color: var(--color-faint);
}
.msg-action-col .arrow {
  width: 18px;
  height: 18px;
}

.empty-messages {
  text-align: center;
  color: var(--color-faint);
  font-size: 13.5px;
  padding: 40px 0;
}
</style>
