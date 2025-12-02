<template>
  <q-card class="q-pa-md kpi-card">
    <q-card-section class="row items-center no-wrap">
      <div class="col">
        <div class="text-caption text-grey-7">
          {{ label }}
        </div>
        <div class="text-h5 text-weight-bold">
          {{ value }}
        </div>
      </div>
      <q-icon
        v-if="icon"
        :name="icon"
        size="32px"
        class="q-ml-md text-primary"
      />
    </q-card-section>

    <q-card-section v-if="subtitle" class="text-caption text-grey-6">
      {{ subtitle }}
    </q-card-section>
  </q-card>
</template>

<script setup>
defineProps({
  label: String,
  value: [String, Number],
  subtitle: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: ''
  }
})
</script>

<style scoped lang="scss">
.kpi-card {
  min-height: 120px;
}
</style>
