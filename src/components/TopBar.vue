<template>
  <header class="topbar">
    <div class="tb-left">
      <!-- Child Switcher -->
      <div class="child-switcher" ref="dropdownRef">
        <button class="cs-trigger" @click="isOpen = !isOpen">
          <span class="avatar sm" :class="activeChild.avatarClass">{{ activeChild.avatar }}</span>
          <span class="cs-name">
            {{ activeChild.name }}
            <small>{{ activeChild.age }} years old</small>
          </span>
          <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </button>
        <div v-if="isOpen" class="cs-dropdown">
          <div class="dd-title">Switch Child</div>
          <button 
            v-for="c in state.children" 
            :key="c.id" 
            class="dd-item" 
            :class="{ active: state.activeChildId === c.id }"
            @click="selectChild(c.id)"
          >
            <span class="avatar sm" :class="c.avatarClass">{{ c.avatar }}</span>
            <span>
              <b>{{ c.name }}</b>
              <small>{{ c.program }}</small>
            </span>
          </button>
          <div class="dd-divider"></div>
          <button class="dd-add" @click="showAddChildNotice">
            <span class="avatar sm av-add">+</span>
            <span>Add a Child<small>Link new prospect profile</small></span>
          </button>
        </div>
      </div>
    </div>

    <div class="tb-right">
      <!-- Quick Check In Status -->
      <div class="checkin-quick">
        <button v-if="!activeChild.checkedIn" class="checkin-btn" @click="state.showCheckinModal = true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M20 14v3M14 20h.01M20 20h.01"/>
          </svg>
          Check In
        </button>
        <div v-else-if="!activeChild.sessionDone" class="session-active-pill" @click="state.showCheckinModal = true">
          <span class="dot pulse"></span>
          Session Active
        </div>
        <div v-else class="session-active-pill done" @click="viewReport">
          <span class="dot done"></span>
          Report Ready
        </div>
      </div>

      <!-- Notifications -->
      <router-link to="/messages" class="notif-bell">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
        </svg>
        <span v-if="unreadCount > 0" class="bell-badge">{{ unreadCount }}</span>
      </router-link>

      <!-- Parent Info -->
      <div class="parent-profile">
        <span class="avatar sm av-purple">{{ state.parent.avatar }}</span>
        <span class="parent-name">{{ state.parent.firstName }}</span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { state, activeChild, switchChild, showToast } from '../data/state';

const isOpen = ref(false);
const dropdownRef = ref(null);

const unreadCount = computed(() => state.notifications.filter(n => n.unread).length);

function selectChild(id) {
  switchChild(id);
  isOpen.value = false;
}

function showAddChildNotice() {
  isOpen.value = false;
  state.showRequestModal = true;
  showToast('Link child request', 'Please contact Blubridge support team or submit a new parent form to link a prospect profile.');
}

function viewReport() {
  state.selectedReportKey = 'today';
  state.showDailyReportModal = true;
}

function handleClickOutside(event) {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    isOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
  background: #fff;
  border-bottom: 1px solid var(--color-line);
  position: sticky;
  top: 0;
  z-index: 50;
}
.child-switcher {
  position: relative;
}
.cs-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #F0EEF8;
  border: none;
  border-radius: 30px;
  padding: 5px 16px 5px 6px;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s;
}
.cs-trigger:hover {
  background: var(--color-evergreen-soft);
}
.cs-name {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
}
.cs-name small {
  font-size: 11px;
  color: var(--color-muted);
  font-weight: 500;
}
.chevron {
  width: 16px;
  height: 16px;
  color: var(--color-muted);
  margin-left: 4px;
}
.cs-dropdown {
  position: absolute;
  top: 105%;
  left: 0;
  background: #fff;
  border: 1px solid var(--color-line);
  border-radius: 16px;
  width: 240px;
  box-shadow: 0 10px 30px -10px rgba(30,26,46,0.18);
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.dd-title {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
  color: var(--color-faint);
  padding: 6px 10px;
}
.dd-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: 10px;
  background: none;
  border: none;
  width: 100%;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s;
}
.dd-item:hover {
  background: #F0EEF8;
}
.dd-item.active {
  background: var(--color-evergreen-soft);
  color: var(--color-evergreen-700);
}
.dd-item span {
  display: flex;
  flex-direction: column;
  font-size: 13.5px;
}
.dd-item span b { font-weight: 600; }
.dd-item span small { font-size: 11px; color: var(--color-muted); }
.dd-divider {
  height: 1px;
  background: var(--color-line);
  margin: 4px 0;
}
.dd-add {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: 10px;
  background: none;
  border: none;
  width: 100%;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  color: var(--color-muted);
}
.dd-add:hover {
  background: #F8F7FD;
  color: var(--color-evergreen);
}
.dd-add span {
  display: flex;
  flex-direction: column;
  font-size: 13.5px;
  font-weight: 600;
}
.dd-add span small { font-size: 11px; font-weight: 400; color: var(--color-faint); }
.av-add {
  background: #ECE9F5;
  color: var(--color-muted);
}

.avatar.sm {
  width: 32px;
  height: 32px;
  font-size: 13px;
}

.tb-right {
  display: flex;
  align-items: center;
  gap: 18px;
}
.checkin-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--color-evergreen);
  color: #fff;
  border: none;
  border-radius: 20px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  box-shadow: 0 4px 12px -4px rgba(90,75,212,0.4);
  transition: background 0.15s;
}
.checkin-btn:hover {
  background: var(--color-evergreen-700);
}
.checkin-btn svg {
  width: 15px;
  height: 15px;
}

.session-active-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--color-blossom-soft);
  color: var(--color-blossom-700);
  border-radius: 20px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.session-active-pill.done {
  background: var(--color-ok-soft);
  color: var(--color-ok);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-blossom);
}
.dot.done {
  background: var(--color-ok);
}
.pulse {
  animation: pulse-anim 1.5s infinite;
}
@keyframes pulse-anim {
  0% { transform: scale(0.9); opacity: 0.6; }
  50% { transform: scale(1.1); opacity: 1; }
  100% { transform: scale(0.9); opacity: 0.6; }
}

.notif-bell {
  color: var(--color-muted);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.15s;
}
.notif-bell:hover {
  color: var(--color-evergreen);
}
.notif-bell svg {
  width: 22px;
  height: 22px;
}
.bell-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  background: var(--color-blossom);
  color: #fff;
  font-size: 9px;
  font-weight: 800;
  border-radius: 50%;
  width: 15px;
  height: 15px;
  display: grid;
  place-items: center;
  border: 1.5px solid #fff;
}

.parent-profile {
  display: flex;
  align-items: center;
  gap: 8px;
  border-left: 1px solid var(--color-line);
  padding-left: 18px;
}
.parent-name {
  font-size: 14px;
  font-weight: 600;
}
</style>
