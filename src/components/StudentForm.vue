<template>
    <form @submit.prevent="submit">
      <div style="display:flex; gap:12px; align-items:center; justify-content:space-between; margin-bottom:10px;">
        <div style="font-weight:700; font-size:18px;">{{ isEdit ? 'Edit' : 'Add' }} Student</div>
      </div>
  
      <div class="form-grid">
        <div class="form-field">
          <label>Name *</label>
          <input v-model="form.name" />
          <div v-if="errors.name" style="color:#dc2626; font-size:12px;">{{ errors.name }}</div>
        </div>
  
        <div class="form-field">
          <label>Age *</label>
          <input v-model.number="form.age" type="number" min="0" />
          <div v-if="errors.age" style="color:#dc2626; font-size:12px;">{{ errors.age }}</div>
        </div>
  
        <div class="form-field">
          <label>Group *</label>
          <input v-model="form.group" />
          <div v-if="errors.group" style="color:#dc2626; font-size:12px;">{{ errors.group }}</div>
        </div>
  
        <div class="form-field">
          <label>Email *</label>
          <input v-model="form.email" type="email" />
          <div v-if="errors.email" style="color:#dc2626; font-size:12px;">{{ errors.email }}</div>
        </div>
  
        <div class="form-field" style="grid-column: 1 / -1;">
          <label>Avatar URL</label>
          <input v-model="form.avatar" type="url" />
        </div>
      </div>
  
      <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:12px;">
        <button type="button" class="btn" @click="$emit('cancel')">Cancel</button>
        <button type="submit" class="btn btn-primary">{{ submitting ? (isEdit ? 'Updating...' : 'Saving...') : (isEdit ? 'Update' : 'Save') }}</button>
      </div>
    </form>
</template>
  
<script setup>
  import { reactive, watch } from 'vue'
  import { defineProps, defineEmits } from 'vue'
  
  const props = defineProps({
    initialData: { type: Object, default: () => ({ name:'', age:'', group:'', email:'', avatar:'' }) },
    isEdit: { type: Boolean, default: false }
  })
  const emit = defineEmits(['save','cancel'])
  
  const form = reactive({ ...props.initialData })
  const errors = reactive({ name:'', age:'', group:'', email:'' })
  let submitting = false
  
  watch(() => props.initialData, (v) => {
    Object.assign(form, v || { name:'', age:'', group:'', email:'', avatar:'' })
  }, { immediate:true })
  
  const validate = () => {
    errors.name = form.name ? '' : 'Name required'
    errors.age = (form.age === '' || form.age === null || typeof form.age === 'undefined') ? 'Age required' : (isNaN(Number(form.age)) ? 'Age must be number' : '')
    errors.group = form.group ? '' : 'Group required'
    errors.email = form.email ? (/^\S+@\S+\. \S+$/.test(form.email) ? '' : 'Invalid email') : 'Email required'
    return !(errors.name || errors.age || errors.group || errors.email)
  }
  
  const submit = async () => {
    if (!validate()) return
    submitting = true
    try {
      await emit('save', { ...form })
    } finally {
      submitting = false
    }
  }
</script>