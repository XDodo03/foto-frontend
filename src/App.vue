<template>
  <v-app style="background: transparent">

    <!-- Mobile overlay -->
    <div v-if="drawer && isMobile" class="sb-overlay" @click="drawer = false" />

    <!-- Sidebar kao fiksni element -->
    <aside class="sidebar" :class="{ 'sidebar--open': drawer, 'sidebar--closed': !drawer && isMobile }">
      <div class="sb-brand">
        <img src="/FreelancerLogo Bijelo.png" alt="Logo" style="width: 34px; height: 34px; border-radius: 10px; object-fit: cover;" />
      </div>
      

      <nav class="sb-nav">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="sb-link"
          :class="{ 'sb-link--active': isActive(item) }"
          @click="isMobile && (drawer = false)"
        >
          <v-icon size="19">{{ item.icon }}</v-icon>
          <span class="sb-tooltip">{{ item.label }}</span>
        </router-link>
      </nav>

      <div class="sb-foot">
        <div class="sb-user">
          <v-icon size="15" color="rgba(255,255,255,0.5)">mdi-account</v-icon>
        </div>
      </div>
    </aside>

    <!-- Sve ostalo: topbar + content, pomiče se desno od sidebara -->
    <div class="right-area">
      <header class="topbar">
        <div class="tb-left">
          <button class="burger" @click="drawer = !drawer">
            <span /><span /><span />
          </button>
          <h1 class="tb-title">{{ pageTitle }}</h1>
        </div>
        
      </header>

      <main class="page-content">
        <router-view />
      </main>
    </div>

    <!-- Vuetify snackbar -->
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color === 'error' ? '#dc2626' : '#17171a'"
      :timeout="3200"
      location="bottom right"
      rounded="lg"
    >
      <div class="d-flex align-center ga-2">
        <v-icon size="16">{{ snackbar.color === 'error' ? 'mdi-alert-circle-outline' : 'mdi-check-circle-outline' }}</v-icon>
        {{ snackbar.text }}
      </div>
    </v-snackbar>

  </v-app>
</template>

<script setup>
import { ref, computed, provide, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const drawer = ref(true)
const isMobile = ref(false)

function checkMobile() {
  isMobile.value = window.innerWidth < 768
  drawer.value = !isMobile.value
}
onMounted(() => { checkMobile(); window.addEventListener('resize', checkMobile) })
onUnmounted(() => window.removeEventListener('resize', checkMobile))

const snackbar = ref({ show: false, text: '', color: 'success' })
function showSnackbar(text, color = 'success') {
  snackbar.value = { show: true, text, color }
}
provide('showSnackbar', showSnackbar)

const navItems = [
  { to: '/',          label: 'Dashboard', icon: 'mdi-view-dashboard-outline' },
  { to: '/fotografi', label: 'Fotografi',  icon: 'mdi-camera-outline' },
  { to: '/klijenti',  label: 'Klijenti',   icon: 'mdi-account-group-outline' },
  { to: '/dogadjaji', label: 'Događaji',   icon: 'mdi-calendar-outline' },
  { to: '/najmovi',   label: 'Najmovi',    icon: 'mdi-handshake-outline' },
]

function isActive(item) {
  if (item.to === '/') return route.path === '/'
  return route.path.startsWith(item.to)
}

const titles = { '/': 'Dashboard', '/fotografi': 'Fotografi', '/klijenti': 'Klijenti', '/dogadjaji': 'Događaji', '/najmovi': 'Najmovi' }
const pageTitle = computed(() => titles['/' + route.path.split('/')[1]] || titles[route.path] || 'FotoAgencija')
</script>

<style>
/* ── Font & Reset ── */
*, *::before, *::after { box-sizing: border-box; }

html, body {
  font-family: 'Satoshi', -apple-system, sans-serif !important;
  margin: 0; padding: 0;
  height: 100%;
  background: #eeebe5 !important;
}

/* Noise tekstura */
body::before {
  content: '';
  position: fixed; inset: 0;
  opacity: 0.022;
  pointer-events: none;
  z-index: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 180px;
}

/* Vuetify root override */
.v-application {
  background: #eeebe5 !important;
  font-family: 'Satoshi', sans-serif !important;
}
.v-application__wrap {
  background: #eeebe5 !important;
  min-height: 100vh;
  display: flex !important;
  flex-direction: row !important;
}

/* ── Overlay ── */
.sb-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.35);
  backdrop-filter: blur(2px);
  z-index: 98;
}

/* ── Sidebar ── */
.sidebar {
  position: fixed;
  top: 0; left: 0;
  height: 100vh;
  width: 60px;
  background: #17171a;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 14px 0 16px;
  border-radius: 0 18px 18px 0;
  z-index: 100;
  transition: transform 0.22s cubic-bezier(0.4, 0, 0.2, 1);
}

@media (max-width: 767px) {
  .sidebar--closed { transform: translateX(-100%); }
  .sidebar--open  { transform: translateX(0); }
}

.sb-brand { margin-bottom: 24px; }
.sb-logo {
  width: 34px; height: 34px;
  background: linear-gradient(135deg, #e07a5f, #c05a8a);
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
}

.sb-nav { display: flex; flex-direction: column; gap: 2px; flex: 1; }

.sb-link {
  width: 40px; height: 40px;
  border-radius: 11px;
  display: flex; align-items: center; justify-content: center;
  color: rgba(255,255,255,0.3);
  text-decoration: none;
  transition: all 0.15s;
  position: relative;
}
.sb-link:hover { background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.75); }
.sb-link--active { background: rgba(255,255,255,0.1); color: #fff; }
.sb-link--active::before {
  content: '';
  position: absolute; left: -10px;
  width: 3px; height: 18px;
  background: #e07a5f;
  border-radius: 0 2px 2px 0;
}

.sb-tooltip {
  position: absolute; left: 54px;
  background: #17171a; color: rgba(255,255,255,0.9);
  font-size: 12px; font-weight: 500;
  padding: 5px 10px; border-radius: 8px;
  white-space: nowrap; opacity: 0; pointer-events: none;
  transition: opacity 0.12s; z-index: 200;
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 4px 12px rgba(0,0,0,0.25);
}
.sb-link:hover .sb-tooltip { opacity: 1; }

.sb-foot { margin-top: auto; }
.sb-user {
  width: 34px; height: 34px; border-radius: 50%;
  background: rgba(255,255,255,0.08);
  display: flex; align-items: center; justify-content: center;
}

/* ── Right area (sve osim sidebara) ── */
.right-area {
  margin-left: 60px;
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-width: 0;
  position: relative;
  z-index: 1;
}

@media (max-width: 767px) {
  .right-area { margin-left: 0; }
}

/* ── Topbar ── */
.topbar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 24px 0;
  flex-shrink: 0;
}
@media (min-width: 768px) { .topbar { padding: 24px 32px 0; } }

.tb-left { display: flex; align-items: center; gap: 12px; }

.burger {
  width: 34px; height: 34px;
  background: rgba(255,255,255,0.7);
  border: 1px solid rgba(0,0,0,0.08);
  border-radius: 9px;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 4px;
  cursor: pointer; transition: background 0.15s;
}
.burger span { display: block; width: 14px; height: 1.5px; background: #666; border-radius: 2px; }
.burger:hover { background: white; }
@media (min-width: 768px) { .burger { display: none; } }

.tb-title {
  font-size: 24px; font-weight: 800;
  color: #17171a; letter-spacing: -0.5px;
  font-family: 'Satoshi', sans-serif;
}
@media (min-width: 768px) { .tb-title { font-size: 28px; letter-spacing: -0.8px; } }

.tb-right { display: flex; align-items: center; }

.tb-pill {
  display: flex; align-items: center; gap: 7px;
  padding: 6px 14px;
  background: rgba(255,255,255,0.65);
  border: 1px solid rgba(0,0,0,0.08);
  border-radius: 20px;
  font-size: 12px; font-weight: 500; color: #666;
  font-family: 'Satoshi', sans-serif;
}
.online-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #22c55e;
}

/* ── Page content ── */
.page-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px 16px 40px;
}
@media (min-width: 768px) { .page-content { padding: 24px 32px 40px; } }

/* ── Vuetify overrides ── */
.v-card {
  font-family: 'Satoshi', sans-serif !important;
  background: rgba(255,255,255,0.78) !important;
  border: 1px solid rgba(255,255,255,0.95) !important;
  backdrop-filter: blur(12px) !important;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.05) !important;
}
.v-card-title, .v-card-text, .v-card-actions, .v-list-item-title, .v-list-item-subtitle {
  font-family: 'Satoshi', sans-serif !important;
}
.v-table { font-family: 'Satoshi', sans-serif !important; background: transparent !important; }
.v-table thead th {
  font-size: 10.5px !important; font-weight: 700 !important;
  letter-spacing: 0.8px !important; text-transform: uppercase !important;
  color: #999 !important; border-bottom: 1px solid rgba(0,0,0,0.05) !important;
  white-space: nowrap; background: transparent !important;
}
.v-table tbody td {
  font-size: 13.5px !important; color: #17171a !important;
  border-bottom: 1px solid rgba(0,0,0,0.04) !important;
  font-family: 'Satoshi', sans-serif !important;
}
.v-table tbody tr:hover td { background: rgba(0,0,0,0.015) !important; }
.v-btn {
  font-family: 'Satoshi', sans-serif !important;
  font-weight: 600 !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}
.v-field { font-family: 'Satoshi', sans-serif !important; border-radius: 10px !important; }
.v-field__input, .v-label, .v-select__selection-text {
  font-family: 'Satoshi', sans-serif !important;
  font-size: 13.5px !important;
}
.v-overlay__content .v-card {
  border-radius: 20px !important;
  background: #faf9f7 !important;
  box-shadow: 0 24px 80px rgba(0,0,0,0.16) !important;
}
.v-pagination .v-btn { font-family: 'Satoshi', sans-serif !important; font-size: 13px !important; }
.v-chip { font-family: 'Satoshi', sans-serif !important; font-weight: 600 !important; font-size: 11px !important; }
.v-snackbar__content { font-family: 'Satoshi', sans-serif !important; font-weight: 500 !important; }
.v-list { background: transparent !important; }
.v-list-item { font-family: 'Satoshi', sans-serif !important; }
.v-list-item-title { font-weight: 600 !important; font-size: 14px !important; }
.v-list-item-subtitle { font-size: 12px !important; color: #999 !important; }

/* ── Scrollbar ── */
::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 2px; }
</style>
