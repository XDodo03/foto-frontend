<template>
  <div>
    <div class="page-hd">
      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        placeholder="Pretraži fotografe..."
        variant="outlined"
        density="compact"
        hide-details
        rounded="lg"
        style="max-width: 260px; background: rgba(255,255,255,0.7)"
        @update:model-value="onSearch"
      />
      <v-btn
        color="#17171a"
        rounded="lg"
        prepend-icon="mdi-plus"
        @click="openDialog()"
        style="font-family: 'Satoshi', sans-serif; font-weight: 600; text-transform: none; letter-spacing: 0"
      >
        Dodaj fotografa
      </v-btn>
    </div>

    <v-card rounded="xl" style="overflow: hidden">
      <div class="tbl-meta">
        <span class="pill">{{ total }} zapisa</span>
      </div>

      <v-table style="background: transparent">
        <thead>
          <tr>
            <th>Fotograf</th>
            <th>Uloga</th>
            <th>Cijena / sat</th>
            <th style="width: 110px">Akcije</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td colspan="4" style="text-align:center; padding: 48px">
              <v-progress-circular indeterminate color="#e07a5f" size="28" width="2" />
            </td>
          </tr>
          <tr v-else-if="fotografi.length === 0">
            <td colspan="4" style="text-align:center; padding: 48px; color: #aaa; font-size: 14px">Nema fotografa</td>
          </tr>
          <tr v-else v-for="f in fotografi" :key="f.id">
            <td>
              <div class="d-flex align-center ga-3">
                <div class="av" :class="f.uloga === 'Fotograf' ? 'av-g' : 'av-p'">{{ f.ime[0] }}{{ f.prezime[0] }}</div>
                <div>
                  <div style="font-weight: 600; font-size: 13.5px">{{ f.ime }} {{ f.prezime }}</div>
                  <div style="font-size: 11px; color: #aaa">#{{ f.id }}</div>
                </div>
              </div>
            </td>
            <td>
              <v-chip
                size="small"
                :color="f.uloga === 'Fotograf' ? '#d1fae5' : '#ede9fe'"
                :text-color="f.uloga === 'Fotograf' ? '#065f46' : '#5b21b6'"
                variant="flat"
                label
              >
                {{ f.uloga }}
              </v-chip>
            </td>
            <td>
              <span style="font-size: 17px; font-weight: 800; letter-spacing: -0.5px">{{ f.cijena_po_satu }}</span>
              <span style="font-size: 11px; color: #aaa"> €/sat</span>
            </td>
            <td>
              <v-btn icon size="small" variant="text" :to="`/fotografi/${f.id}`">
                <v-icon size="15" color="#bbb">mdi-eye-outline</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="text" @click="openDialog(f)">
                <v-icon size="15" color="#3b82f6">mdi-pencil-outline</v-icon>
              </v-btn>
              <v-btn icon size="small" variant="text" @click="askDelete(f)">
                <v-icon size="15" color="#ef4444">mdi-trash-can-outline</v-icon>
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>

      <div class="tbl-foot">
        <span class="pill">Stranica {{ page }} od {{ totalPages || 1 }}</span>
        <v-pagination
          v-model="page"
          :length="totalPages"
          :total-visible="5"
          density="compact"
          @update:model-value="fetchData"
        />
      </div>
    </v-card>

    <!-- v-dialog forma -->
    <v-dialog v-model="dialog" max-width="440">
      <v-card rounded="xl" style="background: #faf9f7">
        <v-card-title class="dialog-title">{{ editId ? 'Uredi fotografa' : 'Novi fotograf' }}</v-card-title>
        <v-divider />
        <v-card-text class="pa-5">
          <v-row dense>
            <v-col cols="6">
              <v-text-field v-model="form.ime" label="Ime" variant="outlined" density="comfortable" rounded="lg" />
            </v-col>
            <v-col cols="6">
              <v-text-field v-model="form.prezime" label="Prezime" variant="outlined" density="comfortable" rounded="lg" />
            </v-col>
            <v-col cols="12">
              <v-select v-model="form.uloga" :items="['FOTOGRAF', 'VIDEOGRAF']" label="Uloga" variant="outlined" density="comfortable" rounded="lg" />
            </v-col>
            <v-col cols="12">
              <v-text-field v-model="form.cijena_po_satu" label="Cijena po satu (€)" variant="outlined" density="comfortable" type="number" rounded="lg" />
            </v-col>
          </v-row>
        </v-card-text>
        <v-divider />
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="text" @click="dialog = false" style="color: #888; font-weight: 500">Odustani</v-btn>
          <v-btn color="#17171a" variant="flat" rounded="lg" @click="save" style="font-weight: 600">Spremi</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- v-dialog brisanje -->
    <v-dialog v-model="deleteDialog" max-width="380">
      <v-card rounded="xl" style="background: #faf9f7; border: 1px solid #fecaca">
        <v-card-title class="dialog-title" style="color: #dc2626">Obriši fotografa</v-card-title>
        <v-divider />
        <v-card-text class="pa-5">
          <p style="font-size: 14px; color: #555; line-height: 1.65">
            Sigurno želiš obrisati <strong style="color: #17171a">{{ delTarget?.ime }} {{ delTarget?.prezime }}</strong>?
            Ova radnja je trajna.
          </p>
        </v-card-text>
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn variant="text" @click="deleteDialog = false" style="color: #888; font-weight: 500">Odustani</v-btn>
          <v-btn color="#ef4444" variant="flat" rounded="lg" @click="doDelete" style="font-weight: 600">Obriši</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, inject } from 'vue'

const snap = inject('showSnackbar')

const fotografi = ref([])
const loading = ref(false)
const search = ref('')
const page = ref(1)
const perPage = 10
const total = ref(0)
const totalPages = computed(() => Math.max(1, Math.ceil(total.value / perPage)))

let searchTimer = null
function onSearch() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => { page.value = 1; fetchData() }, 300)
}

async function fetchData() {
  loading.value = true
  try {
    const params = new URLSearchParams({ page: page.value, per_page: perPage, search: search.value })
    const res = await fetch(`http://localhost:5000/api/fotografi?${params}`)
    const data = await res.json()
    fotografi.value = data.data
    total.value = data.total
  } catch { snap('Greška pri dohvatu', 'error') }
  finally { loading.value = false }
}

const dialog = ref(false)
const editId = ref(null)
const form = ref({ ime: '', prezime: '', uloga: 'FOTOGRAF', cijena_po_satu: '' })

function openDialog(f = null) {
  editId.value = f?.id || null
  form.value = f
    ? { ime: f.ime, prezime: f.prezime, uloga: f.uloga.toUpperCase(), cijena_po_satu: f.cijena_po_satu }
    : { ime: '', prezime: '', uloga: 'FOTOGRAF', cijena_po_satu: '' }
  dialog.value = true
}

async function save() {
  const url = editId.value ? `http://localhost:5000/api/fotografi/${editId.value}` : 'http://localhost:5000/api/fotografi'
  const method = editId.value ? 'PUT' : 'POST'
  try {
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form.value) })
    const data = await res.json()
    if (res.ok) { snap(data.message); dialog.value = false; fetchData() }
    else snap(data.error || 'Greška', 'error')
  } catch { snap('Greška', 'error') }
}

const deleteDialog = ref(false)
const delTarget = ref(null)
function askDelete(f) { delTarget.value = f; deleteDialog.value = true }

async function doDelete() {
  try {
    const res = await fetch(`http://localhost:5000/api/fotografi/${delTarget.value.id}`, { method: 'DELETE' })
    const data = await res.json()
    if (res.ok) { snap(data.message); deleteDialog.value = false; fetchData() }
    else snap(data.error || 'Greška', 'error')
  } catch { snap('Greška', 'error') }
}

onMounted(fetchData)
</script>

<style scoped>
.page-hd { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; gap: 10px; flex-wrap: wrap; }
@media (max-width: 500px) { .page-hd { flex-direction: column; align-items: stretch; } }
.tbl-meta { padding: 12px 16px; border-bottom: 1px solid rgba(0,0,0,0.05); }
.tbl-foot { display: flex; align-items: center; justify-content: space-between; padding: 10px 16px; border-top: 1px solid rgba(0,0,0,0.05); flex-wrap: wrap; gap: 8px; }
.pill { font-size: 11.5px; font-weight: 500; color: #999; background: rgba(0,0,0,0.05); padding: 3px 10px; border-radius: 20px; }
.av { width: 32px; height: 32px; border-radius: 9px; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.av-g { background: #d1fae5; color: #065f46; }
.av-p { background: #ede9fe; color: #5b21b6; }
.dialog-title { font-size: 16px !important; font-weight: 700 !important; padding: 18px 20px 14px !important; color: #17171a !important; font-family: 'Satoshi', sans-serif !important; }
</style>
