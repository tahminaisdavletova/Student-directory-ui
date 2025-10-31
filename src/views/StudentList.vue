<template>
  <div>
    <div class="header">
      <div>
        <div class="title">Student Directory</div>
        <div class="muted">Vue 3 • Vite • Plain CSS • Axios</div>
      </div>

      <div class="controls">
        <SearchBar :groups="groups" @search="onSearch" @filter="onFilter" />
        <button class="btn btn-primary" @click="openAdd">+ Add Student</button>
      </div>
    </div>

    <div v-if="loading" class="center" style="padding:20px;">
      <div class="muted">Loading students...</div>
    </div>

    <div v-if="error" style="color:#dc2626; margin-bottom:12px;">{{ error }}</div>

    <div v-if="studentsFiltered.length === 0 && !loading" class="card muted">No students found.</div>

    <div class="grid" style="margin-top:12px;">
      <StudentCard
        v-for="s in studentsFiltered"
        :key="s.id"
        :student="s"
        @edit="openEdit"
        @delete="handleDelete"
      />
    </div>

    <Modal :show="modalShow" @close="closeModal">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <h3 style="margin:0;">{{ modalMode === 'add' ? 'Add Student' : 'Edit Student' }}</h3>
        <button class="btn" @click="closeModal">✕</button>
      </div>
      <StudentForm
        :initialData="formData"
        :isEdit="modalMode === 'edit'"
        @save="onSave"
        @cancel="closeModal"
      />
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import SearchBar from '../components/SearchBar.vue'
import StudentCard from '../components/StudentCard.vue'
import StudentForm from '../components/StudentForm.vue'
import Modal from '../components/Modal.vue'
import * as studentService from '../services/studentService'

const students = ref([])
const loading = ref(false)
const error = ref('')
const modalShow = ref(false)
const modalMode = ref('add')
const formData = ref({ name:'', age:'', group:'', email:'', avatar:'' })
const searchTerm = ref('')
const filterGroup = ref('')

const fetchStudents = async () => {
  loading.value = true
  error.value = ''
  try {
    const data = await studentService.getStudents()
    students.value = data
  } catch (err) {
    console.error(err)
    error.value = 'Failed to load students. Check API URL and network.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchStudents)

const openAdd = () => {
  modalMode.value = 'add'
  formData.value = { name:'', age:'', group:'', email:'', avatar:'' }
  modalShow.value = true
}

const openEdit = (student) => {
  modalMode.value = 'edit'
  formData.value = { ...student }
  modalShow.value = true
}

const closeModal = () => { modalShow.value = false }

const onSave = async (payload) => {
  try {
    if (modalMode.value === 'add') {
      const created = await studentService.createStudent(payload)
      students.value.unshift(created)
      alert('Student added successfully.')
    } else {
      const updated = await studentService.updateStudent(formData.value.id, payload)
      const idx = students.value.findIndex(s => s.id === formData.value.id)
      if (idx !== -1) students.value.splice(idx, 1, updated)
      alert('Student updated successfully.')
    }
    modalShow.value = false
  } catch (err) {
    console.error(err)
    alert('Operation failed. Check console.')
  }
}

const handleDelete = async (student) => {
  if (!confirm(`Are you sure you want to delete ${student.name}?`)) return
  try {
    await studentService.deleteStudent(student.id)
    students.value = students.value.filter(s => s.id !== student.id)
    alert('Student deleted.')
  } catch (err) {
    console.error(err)
    alert('Delete failed.')
  }
}

const onSearch = (val) => { searchTerm.value = val }
const onFilter = (g) => { filterGroup.value = g }

const studentsFiltered = computed(() => {
  let list = students.value.slice()
  if (searchTerm.value) {
    const q = searchTerm.value.toLowerCase()
    list = list.filter(s => (s.name || '').toLowerCase().includes(q))
  }
  if (filterGroup.value) {
    list = list.filter(s => s.group === filterGroup.value)
  }
  return list
})

const groups = computed(() => {
  const set = new Set()
  students.value.forEach(s => { if (s.group) set.add(s.group) })
  return Array.from(set)
})
</script>