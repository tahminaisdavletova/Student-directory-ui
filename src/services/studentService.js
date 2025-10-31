import axios from 'axios'

const API_URL = 'https://69043eec6b8dabde4962f38e.mockapi.io/api/v1/nameagegroupemailavatar'

const api = axios.create({
    baseURL: API_URL,
    timeout: 10000
})

export const getStudents = async() => {
    const res = await api.get('')
    return res.data
}

export const getStudent = async(id) => {
    const res = await api.get(`/${id}`)
    return res.data
}

export const createStudent = async(student) => {
    const res = await api.post('', student)
    return res.data
}

export const updateStudent = async(id, student) => {
    const res = await api.put(`/${id}`, student)
    return res.data
}

export const deleteStudent = async(id) => {
    const res = await api.delete(`/${id}`)
    return res.data
}