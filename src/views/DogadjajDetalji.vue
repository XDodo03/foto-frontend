<template>
  <div>
    <v-btn variant="text" prepend-icon="mdi-arrow-left" @click="$router.push('/dogadjaji')" style="margin-bottom:14px;color:#666;font-weight:500;text-transform:none;font-family:'Satoshi',sans-serif">Nazad</v-btn>
    <div v-if="d">
      <v-card rounded="xl" class="pa-6 mb-3">
        <div class="d-flex align-center ga-4 flex-wrap">
          <div class="event-icon"><v-icon size="26" color="#d97706">mdi-calendar-star-outline</v-icon></div>
          <div style="flex:1;min-width:0">
            <div style="font-size:20px;font-weight:800;letter-spacing:-0.4px">{{ d.naziv }}</div>
            <div style="font-size:13px;color:#888;margin-top:3px">{{ d.klijent_ime }}</div>
          </div>
          <div class="d-flex ga-5">
            <div style="text-align:right"><div style="font-size:11px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:0.8px">Datum</div><div style="font-size:16px;font-weight:700;color:#d97706">{{ d.datum }}</div></div>
            <div style="text-align:right"><div style="font-size:11px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:0.8px">Lokacija</div><div style="font-size:16px;font-weight:700">{{ d.lokacija }}</div></div>
          </div>
        </div>
      </v-card>
      <v-card rounded="xl" style="overflow:hidden">
        <div style="padding:14px 16px 10px;border-bottom:1px solid rgba(0,0,0,0.05);display:flex;align-items:center;gap:8px">
          <span style="font-size:13px;font-weight:700">Najmovi</span>
          <span class="pill">{{ d.najmovi.length }}</span>
        </div>
        <v-table style="background:transparent">
          <thead><tr><th>Fotograf</th><th>Sati</th><th>Ukupna cijena</th></tr></thead>
          <tbody>
            <tr v-if="!d.najmovi.length"><td colspan="3" style="text-align:center;padding:40px;color:#aaa">Nema najmova</td></tr>
            <tr v-else v-for="n in d.najmovi" :key="n.id">
              <td style="font-weight:600">{{ n.fotograf }}</td>
              <td><v-chip size="small" color="#ede9fe" text-color="#5b21b6" variant="flat" label>{{ n.sati }}h</v-chip></td>
              <td style="font-size:16px;font-weight:800;color:#e07a5f;font-family:'Satoshi',sans-serif">{{ n.ukupna_cijena }} €</td>
            </tr>
          </tbody>
        </v-table>
      </v-card>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const d = ref(null)
onMounted(async () => { const r = await fetch(`http://localhost:5000/api/dogadjaji/${route.params.id}`); d.value = await r.json() })
</script>
<style scoped>
.event-icon{width:56px;height:56px;border-radius:14px;background:#fef3c7;border:1px solid #fde68a;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.pill{font-size:11.5px;font-weight:500;color:#999;background:rgba(0,0,0,0.05);padding:3px 10px;border-radius:20px}
</style>
