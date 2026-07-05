<template>
  <div class="min-h-screen bg-gray-100 flex flex-col font-sans">
    <header class="bg-indigo-600 text-white shadow-md p-4">
      <div class="container mx-auto flex justify-between items-center">
        <h1 class="text-xl font-bold tracking-wide">Tugas Pertemuan 15</h1>
        <nav class="space-x-4">
          <router-link to="/" class="hover:underline">Home</router-link>
          <router-link to="/users" class="hover:underline">User List</router-link>
        </nav>
      </div>
    </header>

    <div class="flex-1 container mx-auto my-6 px-4 grid grid-cols-1 md:grid-cols-4 gap-6">
      <aside class="bg-white p-4 rounded-lg shadow-md md:col-span-1 h-fit">
        <h3 class="font-semibold text-gray-700 mb-3 text-lg border-b pb-2">Menu Utama</h3>
        <ul class="space-y-2">
          <li>
            <router-link to="/" class="block p-2 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded transition">
              🏠 Beranda
            </router-link>
          </li>
          <li>
            <router-link to="/users" class="block p-2 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded transition">
              👥 Data Pengguna (API)
            </router-link>
          </li>
        </ul>
      </aside>

      <main class="bg-white p-6 rounded-lg shadow-md md:col-span-3">
        <slot />
      </main>
    </div>

    <footer class="bg-gray-800 text-gray-400 text-center py-4 text-sm mt-auto">
      &copy; 2026 - Tugas Desain Web II. Revi Dera Oktavian
    </footer>
  </div>
</template>