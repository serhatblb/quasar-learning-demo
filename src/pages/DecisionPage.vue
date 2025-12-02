<template>
  <q-page class="decision-page">

    <q-card class="decision-card q-pa-lg text-white">

      <q-card-section>
        <div class="text-overline text-emerald-400">
          Quasar Demo • Decision Helper
        </div>
        <div class="text-h5 text-weight-bold q-mt-xs">
          Basit Risk / Karar Değerlendirme
        </div>
        <div class="text-caption text-grey-4 q-mt-xs">
          Üç farklı seçeneği verimlilik, maliyet ve risk üzerinden puanlayıp basit bir skor hesabı yapıyoruz.
          <br />
          Formül: <strong>Skor = Verimlilik × 2 − Maliyet − Risk</strong>
        </div>
      </q-card-section>

      <q-separator dark spaced />

      <!-- Seçenek kartları -->
      <q-card-section>
        <div class="row q-col-gutter-md">
          <div
            v-for="(option, index) in options"
            :key="index"
            class="col-12 col-md-4"
          >
            <q-card class="q-pa-md task-item">
              <q-card-section>
                <div class="row items-center justify-between q-mb-sm">
                  <div class="text-subtitle2">
                    Seçenek {{ index + 1 }}
                  </div>
                  <q-chip
                    size="sm"
                    color="primary"
                    text-color="white"
                    outline
                  >
                    {{ option.name || 'İsim yok' }}
                  </q-chip>
                </div>

                <q-input
                  v-model="option.name"
                  label="Adı"
                  dense
                  outlined
                  class="q-mb-md"
                />

                <div class="text-caption text-grey-4 q-mb-xs">
                  Verimlilik (0 - 10)
                </div>
                <q-slider
                  v-model="option.efficiency"
                  :min="0"
                  :max="10"
                  :step="1"
                  label
                  label-always
                  color="teal-4"
                  class="q-mb-md"
                />

                <div class="text-caption text-grey-4 q-mb-xs">
                  Maliyet (0 - 10)
                </div>
                <q-slider
                  v-model="option.cost"
                  :min="0"
                  :max="10"
                  :step="1"
                  label
                  label-always
                  color="amber-5"
                  class="q-mb-md"
                />

                <div class="text-caption text-grey-4 q-mb-xs">
                  Risk (0 - 10)
                </div>
                <q-slider
                  v-model="option.risk"
                  :min="0"
                  :max="10"
                  :step="1"
                  label
                  label-always
                  color="red-5"
                />
              </q-card-section>
            </q-card>
          </div>
        </div>
      </q-card-section>

      <q-separator dark spaced />

      <!-- Sonuçlar -->
      <q-card-section>
        <div class="row items-center justify-between q-mb-sm">
          <div class="text-subtitle1">
            Sonuçlar
          </div>
          <div class="text-caption text-grey-4">
            En yüksek skor “En iyi seçenek” olarak işaretlenir.
          </div>
        </div>

        <q-list bordered separator>
          <q-item
            v-for="(score, index) in scores"
            :key="'score-'+index"
          >
            <q-item-section>
              <div class="text-subtitle2">
                {{ options[index].name || ('Seçenek ' + (index + 1)) }}
              </div>
              <div class="text-caption text-grey-5">
                Verimlilik: {{ options[index].efficiency }},
                Maliyet: {{ options[index].cost }},
                Risk: {{ options[index].risk }}
              </div>
            </q-item-section>

            <q-item-section side top>
              <div class="text-h6">
                {{ score }}
              </div>
            </q-item-section>

            <q-item-section side v-if="bestIndex === index">
              <q-chip color="green" text-color="white" icon="star">
                En iyi seçenek
              </q-chip>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>

    </q-card>

  </q-page>
</template>

<script setup>
import { reactive, computed } from 'vue'

const options = reactive([
  { name: 'Seçenek 1', efficiency: 5, cost: 5, risk: 5 },
  { name: 'Seçenek 2', efficiency: 5, cost: 5, risk: 5 },
  { name: 'Seçenek 3', efficiency: 5, cost: 5, risk: 5 }
])

const scores = computed(() =>
  options.map(o => o.efficiency * 2 - o.cost - o.risk)
)

const bestIndex = computed(() => {
  let max = -Infinity
  let idx = -1
  scores.value.forEach((s, i) => {
    if (s > max) {
      max = s
      idx = i
    }
  })
  return idx
})
</script>
