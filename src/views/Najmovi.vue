<template>
  <div>
    <div class="page-hd">
      <v-text-field v-model="search" prepend-inner-icon="mdi-magnify" placeholder="Pretraži najmove..." variant="outlined" density="compact" hide-details rounded="lg" style="max-width:260px;background:rgba(255,255,255,0.7)" @update:model-value="onSearch"/>
      <v-btn color="#17171a" rounded="lg" prepend-icon="mdi-plus" @click="openDialog()" style="font-family:'Satoshi',sans-serif;font-weight:600;text-transform:none;letter-spacing:0">Dodaj najam</v-btn>
    </div>
    <v-card rounded="xl" style="overflow:hidden">
      <div class="tbl-meta"><span class="pill">{{ total }} zapisa</span></div>
      <v-table style="background:transparent">
        <thead><tr><th>Fotograf</th><th>Događaj</th><th>Sati</th><th>Ukupna cijena</th><th style="width:90px">Akcije</th></tr></thead>
        <tbody>
          <tr v-if="loading"><td colspan="5" style="text-align:center;padding:48px"><v-progress-circular indeterminate color="#e07a5f" size="28" width="2"/></td></tr>
          <tr v-else-if="najmovi.length===0"><td colspan="5" style="text-align:center;padding:48px;color:#aaa;font-size:14px">Nema najmova</td></tr>
          <tr v-else v-for="n in najmovi" :key="n.id">
            <td>
              <div class="d-flex align-center ga-3">
                <div class="av av-p">{{ n.fotograf_ime.split(' ').map(w=>w[0]).join('') }}</div>
                <span style="font-weight:600;font-size:13.5px">{{ n.fotograf_ime }}</span>
              </div>
            </td>
            <td style="color:#666;font-size:13px">{{ n.dogadjaj_naziv }}</td>
            <td><v-chip size="small" color="#ede9fe" text-color="#5b21b6" variant="flat" label>{{ n.sati }}h</v-chip></td>
            <td><span style="font-size:18px;font-weight:900;letter-spacing:-0.5px;color:#e07a5f">{{ n.ukupna_cijena }}</span><span style="font-size:11px;color:#aaa"> €</span></td>
            <td>
              <v-btn icon size="small" variant="text" @click="openDialog(n)"><v-icon size="15" color="#3b82f6">mdi-pencil-outline</v-icon></v-btn>
              <v-btn icon size="small" variant="text" @click="askDelete(n)"><v-icon size="15" color="#ef4444">mdi-trash-can-outline</v-icon></v-btn>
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
        <v-card-title class="dialog-title">{{ editId ? 'Uredi najam' : 'Novi najam' }}</v-card-title>
        <v-divider/>
        <v-card-text class="pa-5">
          <v-row dense>
            <v-col cols="12"><v-select v-model="form.fotograf_id" :items="fotografiDropdown" item-title="naziv" item-value="id" label="Fotograf" variant="outlined" density="comfortable" rounded="lg"/></v-col>
            <v-col cols="12"><v-select v-model="form.dogadjaj_id" :items="dogadjajiDropdown" item-title="naziv" item-value="id" label="Događaj" variant="outlined" density="comfortable" rounded="lg"/></v-col>
            <v-col cols="12">
              <v-text-field v-model="form.sati" label="Broj sati" variant="outlined" density="comfortable" type="number" rounded="lg" hint="Cijena se računa automatski na temelju satnice fotografa" persistent-hint/>
            </v-col>
          </v-row>
        </v-card-text>
        <v-divider/>
        <v-card-actions class="pa-4"><v-spacer/><v-btn variant="text" @click="dialog=false" style="color:#888;font-weight:500">Odustani</v-btn><v-btn color="#17171a" variant="flat" rounded="lg" @click="save" style="font-weight:600">Spremi</v-btn></v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="deleteDialog" max-width="380">
      <v-card rounded="xl" style="background:#faf9f7;border:1px solid #fecaca">
        <v-card-title class="dialog-title" style="color:#dc2626">Obriši najam</v-card-title>
        <v-divider/>
        <v-card-text class="pa-5"><p style="font-size:14px;color:#555;line-height:1.65">Sigurno želiš obrisati ovaj najam? Radnja je trajna.</p></v-card-text>
        <v-card-actions class="pa-4"><v-spacer/><v-btn variant="text" @click="deleteDialog=false" style="color:#888;font-weight:500">Odustani</v-btn><v-btn color="#ef4444" variant="flat" rounded="lg" @click="doDelete" style="font-weight:600">Obriši</v-btn></v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script setup>
import { ref, computed, onMounted, inject } from 'vue'
const snap = inject('showSnackbar')
const najmovi=ref([]),loading=ref(false),search=ref(''),page=ref(1),perPage=10,total=ref(0)
const totalPages=computed(()=>Math.max(1,Math.ceil(total.value/perPage)))
const fotografiDropdown=ref([]),dogadjajiDropdown=ref([])
let st=null
function onSearch(){clearTimeout(st);st=setTimeout(()=>{page.value=1;fetchData()},300)}
async function fetchData(){
  loading.value=true
  try{const p=new URLSearchParams({page:page.value,per_page:perPage,search:search.value});const r=await fetch(`http://localhost:5000/api/najmovi?${p}`);const d=await r.json();najmovi.value=d.data;total.value=d.total}
  catch{snap('Greška','error')}finally{loading.value=false}
}
const dialog=ref(false),editId=ref(null),form=ref({fotograf_id:null,dogadjaj_id:null,sati:''})
async function openDialog(n=null){
  const[fR,dR]=await Promise.all([fetch('http://localhost:5000/api/dropdown/fotografi'),fetch('http://localhost:5000/api/dropdown/dogadjaji')])
  fotografiDropdown.value=await fR.json();dogadjajiDropdown.value=await dR.json()
  editId.value=n?.id||null;form.value=n?{fotograf_id:n.fotograf_id,dogadjaj_id:n.dogadjaj_id,sati:n.sati}:{fotograf_id:null,dogadjaj_id:null,sati:''};dialog.value=true
}
async function save(){
  const url=editId.value?`http://localhost:5000/api/najmovi/${editId.value}`:'http://localhost:5000/api/najmovi'
  const method=editId.value?'PUT':'POST'
  try{const r=await fetch(url,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(form.value)});const d=await r.json();if(r.ok){snap(d.message);dialog.value=false;fetchData()}else snap(d.error||'Greška','error')}catch{snap('Greška','error')}
}
const deleteDialog=ref(false),delTarget=ref(null)
function askDelete(n){delTarget.value=n;deleteDialog.value=true}
async function doDelete(){
  try{const r=await fetch(`http://localhost:5000/api/najmovi/${delTarget.value.id}`,{method:'DELETE'});const d=await r.json();if(r.ok){snap(d.message);deleteDialog.value=false;fetchData()}else snap(d.error||'Greška','error')}catch{snap('Greška','error')}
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
.av-p{background:#ede9fe;color:#5b21b6}
.dialog-title{font-size:16px !important;font-weight:700 !important;padding:18px 20px 14px !important;color:#17171a !important;font-family:'Satoshi',sans-serif !important}
</style>
