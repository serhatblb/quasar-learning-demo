<template>
  <q-layout view="hHh lpR fFf" class="main-shell">

    <q-header elevated class="text-white header-glass">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          class="q-mr-sm"
          @click="drawer = !drawer"
        />
        <q-toolbar-title class="text-weight-bold">
          Quasar Mini Playground
        </q-toolbar-title>

        <q-btn
          flat
          dense
          round
          icon="brightness_6"
          @click="Dark.toggle()"
        />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" show-if-above bordered>
      <q-list padding>

        <q-item clickable to="/" exact>
          <q-item-section avatar>
            <q-icon name="checklist" />
          </q-item-section>
          <q-item-section>
            Colorful Task Board
          </q-item-section>
        </q-item>

        <q-item clickable to="/decision">
          <q-item-section avatar>
            <q-icon name="analytics" />
          </q-item-section>
          <q-item-section>
            Risk / Karar Değerlendirme
          </q-item-section>
        </q-item>

      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { Dark } from 'quasar'

const drawer = ref(false)
</script>

<style scoped lang="scss">
.header-glass {
  background: rgba(15, 23, 42, 0.98);
  backdrop-filter: blur(16px);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.9);
}
</style>
