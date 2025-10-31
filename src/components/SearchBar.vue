<template>
    <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
      <input class="input" v-model="q" placeholder="Search by name..." @input="onSearch" />
      <select class="select" v-model="group" @change="onFilter">
        <option value="">All groups</option>
        <option v-for="g in groups" :key="g" :value="g">{{ g }}</option>
      </select>
    </div>
</template>
  
<script setup>
  import { ref, watch, defineProps, defineEmits } from 'vue'
  
  const props = defineProps({
    groups: { type: Array, default: () => [] },
    initialSearch: { type: String, default: '' },
    initialGroup: { type: String, default: '' }
  })
  const emit = defineEmits(['search', 'filter'])
  
  const q = ref(props.initialSearch)
  const group = ref(props.initialGroup)
  
  watch(q, (v) => emit('search', v))
  watch(group, (v) => emit('filter', v))
</script>