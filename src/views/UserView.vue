<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import MainLayout from '../layouts/MainLayout.vue'

const users = ref([])
const isLoading = ref(true)
const isError = ref(false)

// Fungsi untuk mengambil data dari API
const fetchUsers = async () => {
  try {
    isLoading.value = true
    isError.value = false
    
    // 1. Coba ambil data dari API utama (ReqRes)
    const response = await axios.get('https://reqres.in/api/users?page=1')
    users.value = response.data.data
    
  } catch (error) {
    console.warn("API ReqRes bermasalah, mencoba API cadangan...", error)
    
    // 2. CADANGAN: Jika ReqRes down/rto, otomatis ambil dari JSONPlaceholder
    try {
      const fallbackResponse = await axios.get('https://jsonplaceholder.typicode.com/users')
      // Mapping data agar strukturnya sama dengan ReqRes
      users.value = fallbackResponse.data.slice(0, 6).map(user => ({
        id: user.id,
        first_name: user.name.split(' ')[0],
        last_name: user.name.split(' ')[1] || '',
        email: user.email,
        avatar: `https://i.pravatar.cc/150?img=${user.id}`
      }))
    } catch (fallbackError) {
      console.error("Semua API gagal dimuat:", fallbackError)
      isError.value = true
    }
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  fetchUsers()
})
</script>

<template>
  <MainLayout>
    <!-- Header Halaman -->
    <div class="border-b border-gray-200 pb-4 mb-6">
      <h2 class="text-2xl font-bold text-gray-800">Daftar Pengguna</h2>
      <p class="text-sm text-gray-500 mt-1">Mengimplementasikan pemanggilan REST API menggunakan Axios secara real-time.</p>
    </div>

    <!-- 1. State Loading -->
    <div v-if="isLoading" class="flex flex-col justify-center items-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-4 border-indigo-100 border-t-indigo-600 mb-3"></div>
      <span class="text-gray-600 font-medium">Sedang mengambil data dari server...</span>
    </div>

    <!-- 2. State Error -->
    <div v-else-if="isError" class="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
      <div class="flex">
        <div class="flex-shrink-0">
          ⚠️
        </div>
        <div class="ml-3">
          <h3 class="text-sm font-medium text-red-800">Koneksi Gagal</h3>
          <p class="text-sm text-red-700 mt-1">Gagal mengambil data dari server. Pastikan kamu terhubung ke internet dan coba muat ulang halaman.</p>
          <button @click="fetchUsers" class="mt-3 bg-red-100 hover:bg-red-200 text-red-800 text-xs font-semibold px-3 py-1.5 rounded transition">
            Coba Lagi
          </button>
        </div>
      </div>
    </div>

    <!-- 3. State Berhasil (Render Grid Card Layouting) -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="user in users" 
        :key="user.id" 
        class="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition duration-300 transform hover:-translate-y-1"
      >
        <!-- Bagian Foto / Avatar -->
        <div class="relative mb-4">
          <img 
            :src="user.avatar" 
            :alt="user.first_name" 
            class="w-24 h-24 rounded-full object-cover border-4 border-indigo-50 shadow-sm"
          />
          <span class="absolute bottom-0 right-0 bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
            ID: {{ user.id }}
          </span>
        </div>

        <!-- Nama dan Email -->
        <h4 class="font-bold text-gray-800 text-lg mb-1 tracking-tight">
          {{ user.first_name }} {{ user.last_name }}
        </h4>
        <p class="text-sm text-gray-500 font-normal mb-4">{{ user.email }}</p>
        
        <!-- Badge Tambahan untuk Nilai Plus Layouting -->
        <span class="mt-auto inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
          ● Active User
        </span>
      </div>
    </div>
  </MainLayout>
</template>