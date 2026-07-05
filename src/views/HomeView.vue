<script setup>
import MainLayout from '../layouts/MainLayout.vue'
</script>

<template>
  <MainLayout>
    <h2 class="text-2xl font-bold text-gray-800 mb-4">Penjelasan</h2>
    <p class="text-gray-600 mb-4 leading-relaxed">
      Web ini dibangun menggunakan <strong>Vue 3 (Composition API)</strong> untuk memenuhi tugas mata kuliah Desain Web II. Proyek ini mendemonstrasikan implementasi komponen layouting (Navbar, Sidebar, Footer) serta konsumsi REST API.
    </p>
    <div class="bg-blue-50 border-l-4 border-blue-500 p-4 rounded text-sm text-blue-700">
      💡 <strong>Petunjuk:</strong> Klik menu <strong>Data Pengguna</strong> di sidebar atau navbar untuk melihat implementasi Fetching API.
    </div>
  </MainLayout>
</template>