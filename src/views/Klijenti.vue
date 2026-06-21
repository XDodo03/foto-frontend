<template>
  <div>
    <div class="page-hd">
      <v-text-field v-model="search" prepend-inner-icon="mdi-magnify" placeholder="Pretraži klijente..." variant="outlined" density="compact" hide-details rounded="lg" style="max-width:260px;background:rgba(255,255,255,0.7)" @update:model-value="onSearch"/>
      <v-btn color="#17171a" rounded="lg" prepend-icon="mdi-plus" @click="openDialog()" style="font-family:'Satoshi',sans-serif;font-weight:600;text-transform:none;letter-spacing:0">Dodaj klijenta</v-btn>
    </div>
    <v-card rounded="xl" style="overflow:hidden">
      <div class="tbl-meta"><span class="pill">{{ total }} zapisa</span></div>
      <v-table style="background:transparent">
        <thead><tr><th>Klijent</th><th>Email</th><th>Telefon</th><th style="width:110px">Akcije</th></tr></thead>
        <tbody>
          <tr v-if="loading"><td colspan="4" style="text-align:center;padding:48px"><v-progress-circular indeterminate color="#e07a5f" size="28" width="2"/></td></tr>
          <tr v-else-if="klijenti.length===0"><td colspan="4" style="text-align:center;padding:48px;color:#aaa;font-size:14px">Nema klijenata</td></tr>
          <tr v-else v-for="k in klijenti" :key="k.id">
            <td>
              <div class="d-flex align-center ga-3">
                <div class="av av-b">{{ k.ime[0] }}{{ k.prezime[0] }}</div>
                <div><div style="font-weight:600;font-size:13.5px">{{ k.ime }} {{ k.prezime }}</div><div style="font-size:11px;color:#aaa">#{{ k.id }}</div></div>
              </div>
            </td>
            <td style="color:#666;font-size:13px">{{ k.email }}</td>
            <td style="color:#666;font-size:13px">{{ k.telefon }}</td>
            <td>
              <v-btn icon size="small" variant="text" :to="`/klijenti/${k.id}`"><v-icon size="15" color="#bbb">mdi-eye-outline</v-icon></v-btn>
              <v-btn icon size="small" variant="text" @click="openDialog(k)"><v-icon size="15" color="#3b82f6">mdi-pencil-outline</v-icon></v-btn>
              <v-btn icon size="small" variant="text" @click="askDelete(k)"><v-icon size="15" color="#ef4444">mdi-trash-can-outline</v-icon></v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
      <div class="tbl-foot">
        <span class="pill">Stranica {{ page }} od {{ totalPages || 1 }}</span>
        <v-pagination v-model="page" :length="totalPages" :total-visible="5" density="compact" @update:model-value="fetchData"/>
      </div>
    </v-card>

    <v-dialog v-model="dialog" max-width="440">
      <v-card rounded="xl" style="background:#faf9f7">
        <v-card-title class="dialog-title">{{ editId ? 'Uredi klijenta' : 'Novi klijent' }}</v-card-title>
        <v-divider/>
        <v-card-text class="pa-5">
          <v-row dense>
            <v-col cols="6"><v-text-field v-model="form.ime" label="Ime" variant="outlined" density="comfortable" rounded="lg"/></v-col>
            <v-col cols="6"><v-text-field v-model="form.prezime" label="Prezime" variant="outlined" density="comfortable" rounded="lg"/></v-col>
            <v-col cols="12"><v-text-field v-model="form.email" label="Email" variant="outlined" density="comfortable" rounded="lg" type="email"/></v-col>
            <v-col cols="12"><v-text-field v-model="form.telefon" label="Telefon" variant="outlined" density="comfortable" rounded="lg"/></v-col>
          </v-row>
        </v-card-text>
        <v-divider/>
        <v-card-actions class="pa-4"><v-spacer/><v-btn variant="text" @click="dialog=false" style="color:#888;font-weight:500">Odustani</v-btn><v-btn color="#17171a" variant="flat" rounded="lg" @click="save" style="font-weight:600">Spremi</v-btn></v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="deleteDialog" max-width="380">
      <v-card rounded="xl" style="background:#faf9f7;border:1px solid #fecaca">
        <v-card-title class="dialog-title" style="color:#dc2626">Obriši klijenta</v-card-title>
        <v-divider/>
        <v-card-text class="pa-5"><p style="font-size:14px;color:#555;line-height:1.65">Sigurno želiš obrisati <strong style="color:#17171a">{{ delTarget?.ime }} {{ delTarget?.prezime }}</strong>?</p></v-card-text>
        <v-card-actions class="pa-4"><v-spacer/><v-btn variant="text" @click="deleteDialog=false" style="color:#888;font-weight:500">Odustani</v-btn><v-btn color="#ef4444" variant="flat" rounded="lg" @click="doDelete" style="font-weight:600">Obriši</v-btn></v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script setup>
import { ref, computed, onMounted, inject } from 'vue'
const snap = inject('showSnackbar')
const klijenti = ref([]), loading = ref(false), search = ref(''), page = ref(1), perPage = 10, total = ref(0)
const totalPages = computed(() => Math.max(1, Math.ceil(total.value / perPage)))
let st = null
function onSearch() { clearTimeout(st); st = setTimeout(() => { page.value=1; fetchData() }, 300) }
async function fetchData() {
  loading.value = true
  try { const p=new URLSearchParams({page:page.value,per_page:perPage,search:search.value}); const r=await fetch(`http://localhost:5000/api/klijenti?${p}`); const d=await r.json(); klijenti.value=d.data; total.value=d.total }
  catch { snap('Greška','error') } finally { loading.value=false }
}
const dialog=ref(false), editId=ref(null), form=ref({ime:'',prezime:'',email:'',telefon:''})
function openDialog(k=null) { editId.value=k?.id||null; form.value=k?{ime:k.ime,prezime:k.prezime,email:k.email,telefon:k.telefon}:{ime:'',prezime:'',email:'',telefon:''}; dialog.value=true }
async function save() {
  const url=editId.value?`http://localhost:5000/api/klijenti/${editId.value}`:'http://localhost:5000/api/klijenti'
  const method=editId.value?'PUT':'POST'
  try { const r=await fetch(url,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(form.value)}); const d=await r.json(); if(r.ok){snap(d.message);dialog.value=false;fetchData()}else snap(d.error||'Greška','error') } catch { snap('Greška','error') }
}
const deleteDialog=ref(false), delTarget=ref(null)
function askDelete(k) { delTarget.value=k; deleteDialog.value=true }
async function doDelete() {
  try { const r=await fetch(`http://localhost:5000/api/klijenti/${delTarget.value.id}`,{method:'DELETE'}); const d=await r.json(); if(r.ok){snap(d.message);deleteDialog.value=false;fetchData()}else snap(d.error||'Greška','error') } catch { snap('Greška','error') }
}
onMounted(fetchData)
</script>
<style scoped>
.page-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;gap:10px;flex-wrap:wrap}
@media(max-width:500px){.page-hd{flex-direction:column;align-items:stretch}}
.tbl-meta{padding:12px 16px;border-bottom:1px solid rgba(0,0,0,0.05)}
.tbl-foot{display:flex;align-items:center;justify-content:space-between;padding:10px 16px;border-top:1px solid rgba(0,0,0,0.05);flex-wrap:wrap;gap:8px}
.pill{font-size:11.5px;font-weight:500;color:#999;background:rgba(0,0,0,0.05);padding:3px 10px;border-radius:20px}
.av{width:32px;height:32px;border-radius:9px;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.av-b{background:#dbeafe;color:#1e40af}
.dialog-title{font-size:16px !important;font-weight:700 !important;padding:18px 20px 14px !important;color:#17171a !important;font-family:'Satoshi',sans-serif !important}
</style>
