<template>
  <div>
    <v-btn variant="text" prepend-icon="mdi-arrow-left" @click="$router.push('/fotografi')" style="margin-bottom:14px;color:#666;font-weight:500;text-transform:none;font-family:'Satoshi',sans-serif">Nazad</v-btn>
    <div v-if="f">
      <v-card rounded="xl" class="pa-6 mb-3">
        <div class="d-flex align-center ga-4 flex-wrap">
          <div class="big-av" :class="f.uloga==='Fotograf'?'av-g':'av-p'">{{ f.ime[0] }}{{ f.prezime[0] }}</div>
          <div style="flex:1;min-width:0">
            <div style="font-size:20px;font-weight:800;letter-spacing:-0.4px">{{ f.ime }} {{ f.prezime }}</div>
            <v-chip size="small" :color="f.uloga==='Fotograf'?'#d1fae5':'#ede9fe'" :text-color="f.uloga==='Fotograf'?'#065f46':'#5b21b6'" variant="flat" label style="margin-top:6px">{{ f.uloga }}</v-chip>
          </div>
          <div style="text-align:right">
            <div style="font-size:11px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:2px">Cijena/sat</div>
            <div style="font-size:28px;font-weight:900;letter-spacing:-1px;color:#e07a5f;font-family:'Satoshi',sans-serif">{{ f.cijena_po_satu }} €</div>
          </div>
        </div>
      </v-card>
      <v-card rounded="xl" style="overflow:hidden">
        <div style="padding:14px 16px 10px;border-bottom:1px solid rgba(0,0,0,0.05);display:flex;align-items:center;gap:8px">
          <span style="font-size:13px;font-weight:700">Najmovi</span>
          <span class="pill">{{ f.najmovi.length }}</span>
        </div>
        <v-table style="background:transparent">
          <thead><tr><th>Događaj</th><th>Sati</th><th>Ukupna cijena</th></tr></thead>
          <tbody>
            <tr v-if="!f.najmovi.length"><td colspan="3" style="text-align:center;padding:40px;color:#aaa">Nema najmova</td></tr>
            <tr v-else v-for="n in f.najmovi" :key="n.id">
              <td style="font-weight:500">{{ n.dogadjaj }}</td>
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
const f = ref(null)
onMounted(async () => { const r = await fetch(`http://localhost:5000/api/fotografi/${route.params.id}`); f.value = await r.json() })
</script>
<style scoped>
.big-av{width:56px;height:56px;border-radius:14px;font-size:17px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.av-g{background:#d1fae5;color:#065f46}.av-p{background:#ede9fe;color:#5b21b6}
.pill{font-size:11.5px;font-weight:500;color:#999;background:rgba(0,0,0,0.05);padding:3px 10px;border-radius:20px}
</style>
