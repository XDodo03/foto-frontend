<template>
  <div>
    <!-- 4 stat kartice -->
    <v-row class="mb-4" dense>
      <v-col v-for="c in statCards" :key="c.key" cols="6" md="3">
        <v-card
          rounded="xl"
          style="cursor: pointer"
          @click="$router.push(c.to)"
          class="stat-card"
        >
          <v-card-text class="pa-4">
            <div class="d-flex align-center ga-2 mb-3">
              <div class="stat-icon" :style="{ background: c.bg }">
                <v-icon :color="c.color" size="15">{{ c.icon }}</v-icon>
              </div>
              <span class="stat-label">{{ c.label }}</span>
            </div>
            <div class="stat-num">{{ stats[c.key] }}</div>
            <div class="stat-sub">{{ c.sub }}</div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Donji dio: zadnji najmovi + zadnji događaji -->
    <v-row dense>
      <v-col cols="12" md="6">
        <v-card rounded="xl" style="overflow: hidden">
          <div class="section-hd">Zadnji najmovi</div>
          <div v-if="najmovi.length === 0" class="empty-msg">Nema najmova</div>
          <div v-else>
            <div
              v-for="(n, i) in najmovi"
              :key="n.id"
              class="list-row"
              :style="i < najmovi.length - 1 ? 'border-bottom: 0.5px solid rgba(0,0,0,0.06)' : ''"
            >
              <div class="av av-g">{{ n.fotograf_ime.split(' ').map(w => w[0]).join('') }}</div>
              <div style="flex: 1; min-width: 0">
                <div class="row-title">{{ n.fotograf_ime }}</div>
                <div class="row-sub">{{ n.dogadjaj_naziv }}</div>
              </div>
              <span class="row-price">{{ n.ukupna_cijena }} €</span>
            </div>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card rounded="xl" style="overflow: hidden">
          <div class="section-hd">Zadnji događaji</div>
          <div v-if="dogadjaji.length === 0" class="empty-msg">Nema događaja</div>
          <div v-else>
            <div
              v-for="(d, i) in dogadjaji"
              :key="d.id"
              class="list-row"
              :style="i < dogadjaji.length - 1 ? 'border-bottom: 0.5px solid rgba(0,0,0,0.06)' : ''"
            >
              <div class="ev-icon">
                <v-icon size="14" color="#854F0B">mdi-calendar-outline</v-icon>
              </div>
              <div style="flex: 1; min-width: 0">
                <div class="row-title">{{ d.naziv }}</div>
                <div class="row-sub">{{ d.lokacija }}, {{ d.datum }}</div>
              </div>
              <span class="row-tag">{{ d.klijent_ime }}</span>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const stats = ref({
  ukupno_fotografa: 0,
  ukupno_klijenata: 0,
  ukupno_dogadjaja: 0,
  ukupno_najmova: 0
})

const najmovi = ref([])
const dogadjaji = ref([])

const statCards = [
  { key: 'ukupno_fotografa', label: 'Fotografi', sub: 'fotografa i videografa', to: '/fotografi', bg: '#E1F5EE', color: '#0F6E56', icon: 'mdi-camera-outline' },
  { key: 'ukupno_klijenata', label: 'Klijenti', sub: 'aktivnih klijenata', to: '/klijenti', bg: '#E6F1FB', color: '#185FA5', icon: 'mdi-account-group-outline' },
  { key: 'ukupno_dogadjaja', label: 'Događaji', sub: 'ukupno događaja', to: '/dogadjaji', bg: '#FAEEDA', color: '#854F0B', icon: 'mdi-calendar-outline' },
  { key: 'ukupno_najmova', label: 'Najmovi', sub: 'ugovora najma', to: '/najmovi', bg: '#EEEDFE', color: '#534AB7', icon: 'mdi-handshake-outline' },
]

onMounted(async () => {
  try {
    const [dashRes, najRes, dogRes] = await Promise.all([
      fetch('http://localhost:5000/api/dashboard'),
      fetch('http://localhost:5000/api/najmovi?per_page=4'),
      fetch('http://localhost:5000/api/dogadjaji?per_page=4')
    ])
    stats.value = await dashRes.json()
    const najData = await najRes.json()
    najmovi.value = najData.data || []
    const dogData = await dogRes.json()
    dogadjaji.value = dogData.data || []
  } catch (e) {
    console.error(e)
  }
})
</script>

<style scoped>
.stat-card {
  transition: box-shadow 0.15s ease !important;
}
.stat-card:hover {
  box-shadow: 0 4px 20px rgba(0,0,0,0.08) !important;
}
.stat-icon {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.stat-label {
  font-size: 12px;
  font-weight: 500;
  color: #888;
}
.stat-num {
  font-size: 34px;
  font-weight: 800;
  color: #17171a;
  line-height: 1;
  letter-spacing: -1px;
  font-family: 'Satoshi', sans-serif;
}
.stat-sub {
  font-size: 11.5px;
  color: #aaa;
  margin-top: 4px;
}

.section-hd {
  padding: 14px 16px;
  font-size: 13px;
  font-weight: 600;
  color: #17171a;
  border-bottom: 0.5px solid rgba(0,0,0,0.06);
  font-family: 'Satoshi', sans-serif;
}

.list-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 16px;
}

.av {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  font-size: 10px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  letter-spacing: 0.3px;
  font-family: 'Satoshi', sans-serif;
}
.av-g { background: #E1F5EE; color: #0F6E56; }

.ev-icon {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: #FAEEDA;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.row-title {
  font-size: 13px;
  font-weight: 600;
  color: #17171a;
  font-family: 'Satoshi', sans-serif;
}
.row-sub {
  font-size: 11px;
  color: #aaa;
  margin-top: 1px;
}
.row-price {
  font-size: 13px;
  font-weight: 700;
  color: #17171a;
  font-family: 'Satoshi', sans-serif;
  white-space: nowrap;
}
.row-tag {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 5px;
  background: #E1F5EE;
  color: #0F6E56;
  font-weight: 600;
  white-space: nowrap;
  font-family: 'Satoshi', sans-serif;
}

.empty-msg {
  padding: 32px 16px;
  text-align: center;
  font-size: 13px;
  color: #bbb;
}
</style>