<template>
  <aside class="sidebar">
    <div class="sb-brand">✿ Blüm</div>
    <div class="sb-clinic">
      <div class="clinic-logo">B</div>
      <div class="clinic-meta">
        <b>Blubridge</b>
        <span>ABA Therapy Center</span>
      </div>
    </div>
    <nav class="nav">
      <div class="nav-label">Menu</div>
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        :class="{ active: $route.path === item.to }"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="item.icon"></svg>
        {{ item.label }}
        <span v-if="item.badge" class="badge">{{ item.badge }}</span>
      </router-link>
    </nav>
    <div class="sb-foot">Parent Portal · MVP preview<br>v0.2 · Jakarta</div>
  </aside>
</template>

<script setup>
import { computed } from 'vue';
import { notifications } from '../data/mockData';

const unreadCount = computed(() => notifications.filter(n => n.unread).length);

const navItems = computed(() => [
  { to: '/', label: 'Dashboard', icon: '<path d="M3 12 12 3l9 9"/><path d="M5 10v10h14V10"/>' },
  { to: '/children', label: 'My Children', icon: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>' },
  { to: '/appointments', label: 'Appointments', icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>' },
  { to: '/progress', label: 'Progress', icon: '<path d="M3 3v18h18"/><path d="M7 14l4-4 3 3 5-6"/>' },
  { to: '/billing', label: 'Billing', icon: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>' },
  { to: '/messages', label: 'Messages', icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', badge: unreadCount.value || null },
  { to: '/account', label: 'Account', icon: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>' }
]);
</script>

<style scoped>
.sidebar {
  background: #332179;
  color: #D8D2F2;
  padding: 22px 16px;
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}
.sb-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 19px;
  color: #fff;
  padding: 4px 8px 22px;
  letter-spacing: -0.01em;
}
.sb-clinic {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.09);
  border-radius: 12px;
  padding: 10px 12px;
  margin-bottom: 18px;
}
.clinic-logo {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--color-blossom);
  display: grid;
  place-items: center;
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  flex: none;
}
.clinic-meta { font-size: 12px; line-height: 1.3; }
.clinic-meta b { color: #fff; font-size: 13px; display: block; font-weight: 600; }
.clinic-meta span { color: #A99FE0; }
.nav { display: flex; flex-direction: column; gap: 3px; }
.nav-label {
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(155, 141, 232, 0.6);
  padding: 14px 12px 6px;
  font-weight: 700;
}
.nav a {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  border-radius: 11px;
  color: #D8D2F2;
  font-size: 14.5px;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.12s, color 0.12s;
}
.nav a svg { width: 19px; height: 19px; flex: none; opacity: 0.85; }
.nav a:hover { background: rgba(255,255,255,0.06); color: #fff; }
.nav a.active { background: #fff; color: var(--color-evergreen-700); font-weight: 600; }
.nav a.active svg { opacity: 1; }
.badge {
  margin-left: auto;
  background: var(--color-blossom);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  border-radius: 20px;
  padding: 1px 7px;
  min-width: 18px;
  text-align: center;
}
.sb-foot {
  margin-top: auto;
  font-size: 11.5px;
  color: #9B8DE8;
  padding: 14px 10px 2px;
  border-top: 1px solid rgba(255,255,255,0.08);
}
</style>
