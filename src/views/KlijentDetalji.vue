<template>
  <div>
    <v-btn variant="text" prepend-icon="mdi-arrow-left" @click="$router.push('/klijenti')" style="margin-bottom:14px;color:#666;font-weight:500;text-transform:none;font-family:'Satoshi',sans-serif">Nazad</v-btn>
    <div v-if="k">
      <v-card rounded="xl" class="pa-6 mb-3">
        <div class="d-flex align-center ga-4 flex-wrap">
          <div class="big-av av-b">{{ k.ime[0] }}{{ k.prezime[0] }}</div>
          <div style="flex:1;min-width:0">
            <div style="font-size:20px;font-weight:800;letter-spacing:-0.4px">{{ k.ime }} {{ k.prezime }}</div>
            <div style="font-size:13px;color:#888;margin-top:3px">{{ k.email }}</div>
          </div>
          <div style="text-align:right">
            <div style="font-size:11px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:2px">Telefon</div>
            <div style="font-size:17px;font-weight:700">{{ k.telefon }}</div>
          </div>
        </div>
      </v-card>
      <v-card rounded="xl" style="overflow:hidden">
        <div style="padding:14px 16px 10px;border-bottom:1px solid rgba(0,0,0,0.05);display:flex;align-items:center;gap:8px">
          <span style="font-size:13px;font-weight:700">Događaji</span>
          <span class="pill">{{ k.dogadjaji.length }}</span>
        </div>
        <v-table style="background:transparent">
          <thead><tr><th>Naziv</th><th>Datum</th><th>Lokacija</th></tr></thead>
          <tbody>
            <tr v-if="!k.dogadjaji.length"><td colspan="3" style="text-align:center;padding:40px;color:#aaa">Nema događaja</td></tr>
            <tr v-else v-for="d in k.dogadjaji" :key="d.id">
              <td style="font-weight:600">{{ d.naziv }}</td>
              <td><v-chip size="small" color="#fef3c7" text-color="#92400e" variant="flat" label>{{ d.datum }}</v-chip></td>
              <td style="color:#666">{{ d.lokacija }}</td>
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
const k = ref(null)
onMounted(async () => { const r = await fetch(`http://localhost:5000/api/klijenti/${route.params.id}`); k.value = await r.json() })
</script>
<style scoped>
.big-av{width:56px;height:56px;border-radius:14px;font-size:17px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.av-b{background:#dbeafe;color:#1e40af}
.pill{font-size:11.5px;font-weight:500;color:#999;background:rgba(0,0,0,0.05);padding:3px 10px;border-radius:20px}
</style>
