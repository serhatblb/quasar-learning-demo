<template>
  <q-page padding>

    <div class="text-h5 q-mb-xs">
      Döküm Listesi
    </div>
    <div class="text-subtitle2 text-grey-7 q-mb-lg">
      Hat ve ürün bazlı filtrelenebilir döküm listesi.
    </div>

    <!-- Filtre bar -->
    <div class="row q-col-gutter-md q-mb-md">
      <div class="col-12 col-md-4">
        <q-select
          v-model="selectedLine"
          :options="lineOptions"
          label="Hat Filtresi"
          dense
          outlined
          clearable
        />
      </div>

      <div class="col-12 col-md-4">
        <q-input
          v-model="search"
          label="Sipariş / Ürün Ara"
          dense
          outlined
          clearable
        >
          <template #append>
            <q-icon name="search" />
          </template>
        </q-input>
      </div>
    </div>

    <!-- Tablo -->
    <q-table
      title="Dökümler"
      :rows="filteredRows"
      :columns="columns"
      row-key="id"
      :pagination="{ rowsPerPage: 5 }"
      :rows-per-page-options="[5, 10, 20]"
      flat
      bordered
      @row-click="onRowClick"
    >
      <template #body-cell-status="props">
        <q-td :props="props">
          <q-chip
            :color="statusColor(props.value)"
            text-color="white"
            dense
          >
            {{ props.value }}
          </q-chip>
        </q-td>
      </template>
    </q-table>

    <!-- Detay dialog -->
    <q-dialog v-model="detailDialog">
      <q-card style="min-width: 350px">
        <q-card-section v-if="selected">
          <div class="text-h6 q-mb-sm">
            {{ selected.orderNo }} - {{ selected.product }}
          </div>
          <q-list dense>
            <q-item>
              <q-item-section label>Hat</q-item-section>
              <q-item-section>{{ selected.line }}</q-item-section>
            </q-item>
            <q-item>
              <q-item-section label>Tarih</q-item-section>
              <q-item-section>{{ selected.date }}</q-item-section>
            </q-item>
            <q-item>
              <q-item-section label>Tonaj</q-item-section>
              <q-item-section>{{ selected.tonnage }} t</q-item-section>
            </q-item>
            <q-item>
              <q-item-section label>Durum</q-item-section>
              <q-item-section>
                <q-chip
                  :color="statusColor(selected.status)"
                  text-color="white"
                  dense
                >
                  {{ selected.status }}
                </q-chip>
              </q-item-section>
            </q-item>
          </q-list>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Kapat" color="primary" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { productionLots } from 'src/data/productionLots'

const columns = [
  { name: 'orderNo', label: 'Sipariş No', field: 'orderNo', align: 'left', sortable: true },
  { name: 'line', label: 'Hat', field: 'line', align: 'left', sortable: true },
  { name: 'product', label: 'Ürün', field: 'product', align: 'left' },
  { name: 'tonnage', label: 'Tonaj', field: 'tonnage', align: 'right', sortable: true },
  { name: 'date', label: 'Tarih', field: 'date', align: 'left', sortable: true },
  { name: 'status', label: 'Durum', field: 'status', align: 'left' }
]

const rows = ref(productionLots)

const selectedLine = ref(null)
const search = ref('')

const lineOptions = computed(() => {
  const set = new Set(rows.value.map(r => r.line))
  return Array.from(set)
})

const filteredRows = computed(() => {
  return rows.value.filter(row => {
    const byLine = selectedLine.value ? row.line === selectedLine.value : true
    const term = search.value?.toLowerCase() || ''
    const bySearch = term
      ? row.orderNo.toLowerCase().includes(term) ||
        row.product.toLowerCase().includes(term)
      : true

    return byLine && bySearch
  })
})

const detailDialog = ref(false)
const selected = ref(null)

function onRowClick(_evt, row) {
  selected.value = row
  detailDialog.value = true
}

function statusColor(status) {
  switch (status) {
    case 'Tamamlandı':
      return 'green'
    case 'Devam Ediyor':
      return 'blue'
    case 'Planlandı':
      return 'orange'
      case 'İptal':
      return 'red'
    default:
      return 'grey'
  }
}
</script>
