<template>
  <q-page class="task-page">

    <q-card class="task-card q-pa-lg text-white">

      <!-- Üst başlık -->
      <q-card-section class="row items-center q-col-gutter-md">
        <div class="col-12 col-md">
          <div class="text-overline text-cyan-400">
            Quasar Demo • ToDo
          </div>
          <div class="text-h5 text-weight-bold q-mt-xs">
            Colorful Task Board
          </div>
          <div class="text-caption text-grey-4 q-mt-xs">
            Basit ama hoş bir görev panosu. Quasar bileşenleriyle oynayarak gövde gösterisi yapıyoruz.
          </div>
        </div>

        <div class="col-12 col-md-auto text-md-right">
          <q-badge color="primary" class="q-pa-sm">
            {{ remainingCount }} aktif görev
          </q-badge>
        </div>
      </q-card-section>

      <q-separator dark spaced />

      <!-- Yeni görev ekleme alanı -->
      <q-card-section>
        <div class="row q-col-gutter-sm items-end">
          <div class="col-12 col-md-6">
            <q-input
              v-model="newTitle"
              label="Yeni görev"
              dense
              outlined
              maxlength="60"
              :counter="60"
            >
              <template #prepend>
                <q-icon name="edit_note" />
              </template>
            </q-input>
          </div>

          <div class="col-6 col-md-3">
            <q-select
              v-model="newPriority"
              :options="priorityOptions"
              label="Öncelik"
              dense
              outlined
              emit-value
              map-options
            />
          </div>

          <div class="col-6 col-md-3">
            <q-btn
              color="primary"
              label="Ekle"
              class="full-width"
              unelevated
              @click="addTask"
            />
          </div>
        </div>
      </q-card-section>

      <!-- Filtre tabları -->
      <q-card-section class="q-pt-none">
        <q-tabs
          v-model="filter"
          dense
          active-color="primary"
          indicator-color="primary"
          class="bg-transparent text-grey-4"
        >
          <q-tab name="all" label="Tümü" icon="list" />
          <q-tab name="active" label="Aktif" icon="pending_actions" />
          <q-tab name="done" label="Tamamlanan" icon="check_circle" />
          <q-tab name="high" label="Yüksek öncelik" icon="priority_high" />
        </q-tabs>
      </q-card-section>

      <!-- Görev listesi -->
      <q-card-section>
        <transition-group name="fade-list" tag="div">
          <q-card
            v-for="task in filteredTasks"
            :key="task.id"
            class="q-mb-sm task-item"
          >
            <q-item class="text-white">

              <q-item-section avatar>
                <q-checkbox
                  v-model="task.done"
                  color="primary"
                  @click.stop
                />
              </q-item-section>

              <q-item-section>
                <div
                  :class="[
                    'text-body2',
                    task.done ? 'text-grey-5 text-strike' : ''
                  ]"
                >
                  {{ task.title }}
                </div>

                <div class="row items-center q-mt-xs text-caption text-grey-5">
                  <q-chip
                    size="sm"
                    :color="priorityColor(task.priority)"
                    text-color="white"
                    outline
                  >
                    {{ priorityLabel(task.priority) }}
                  </q-chip>

                  <span class="q-ml-sm">
                    Eklenme: {{ task.createdAt }}
                  </span>
                </div>
              </q-item-section>

              <q-item-section side top>
                <q-btn
                  dense
                  round
                  flat
                  icon="delete"
                  color="red-4"
                  @click="removeTask(task.id)"
                />
              </q-item-section>

            </q-item>
          </q-card>
        </transition-group>

        <div
          v-if="filteredTasks.length === 0"
          class="text-caption text-grey-5 q-mt-lg text-center"
        >
          Bu filtre için görev yok. Yeni bir şey eklemeyi dene. ✨
        </div>
      </q-card-section>

    </q-card>

  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { date } from 'quasar'

const newTitle = ref('')
const newPriority = ref('normal')
const filter = ref('all')

const priorityOptions = [
  { label: 'Normal', value: 'normal' },
  { label: 'Yüksek', value: 'high' },
  { label: 'Düşük', value: 'low' }
]

function today() {
  return date.formatDate(Date.now(), 'DD.MM.YYYY')
}

const tasks = ref([
  {
    id: 1,
    title: "Quasar demo projeyi GitHub'a push et",
    priority: 'high',
    done: false,
    createdAt: today()
  },
  {
    id: 2,
    title: 'Quasar docs üzerinden componentlere göz at',
    priority: 'normal',
    done: false,
    createdAt: today()
  },
  {
    id: 3,
    title: 'Kahve molası ver ☕',
    priority: 'low',
    done: true,
    createdAt: today()
  }
])

const filteredTasks = computed(() => {
  const list = tasks.value

  switch (filter.value) {
    case 'active':
      return list.filter(t => !t.done)
    case 'done':
      return list.filter(t => t.done)
    case 'high':
      return list.filter(t => t.priority === 'high')
    default:
      return list
  }
})

const remainingCount = computed(
  () => tasks.value.filter(t => !t.done).length
)

function addTask() {
  if (!newTitle.value.trim()) {
    return
  }

  tasks.value.unshift({
    id: Date.now(),
    title: newTitle.value.trim(),
    priority: newPriority.value,
    done: false,
    createdAt: today()
  })

  newTitle.value = ''
  newPriority.value = 'normal'
}

function removeTask(id) {
  tasks.value = tasks.value.filter(t => t.id !== id)
}

function priorityColor(p) {
  switch (p) {
    case 'high':
      return 'amber-5'
    case 'low':
      return 'cyan-5'
    default:
      return 'indigo-4'
  }
}

function priorityLabel(p) {
  switch (p) {
    case 'high':
      return 'Yüksek'
    case 'low':
      return 'Düşük'
    default:
      return 'Normal'
  }
}
</script>
