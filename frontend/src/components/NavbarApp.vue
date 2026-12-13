<script setup>
defineProps({
  activeTab: {
    type: String,
    required: true
  }
});

defineEmits(['change-tab']);
</script>

<template>
  <nav class="bg-blue-900 text-white shadow-md">
    <div class="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <h1 class="text-lg font-bold tracking-wide">SIM-EKSKUL</h1>
        <p class="text-xs text-blue-200">SMKN 5 Telkom Banda Aceh</p>
      </div>
           <button
          @click="$emit('change-tab', 'ekskul')"
          :class="[
            'px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer',
            activeTab === 'ekskul'
              ? 'bg-white text-blue-900 shadow-sm'
              : 'bg-blue-800 text-blue-100 hover:bg-blue-700'
          ]"
        >
          Data Ekstrakurikuler
        </button>

        <button
          @click="$emit('change-tab', 'anggota')"
          :class="[
            'px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer',
            activeTab === 'anggota'
              ? 'bg-white text-blue-900 shadow-sm'
              : 'bg-blue-800 text-blue-100 hover:bg-blue-700'
          ]"
        >
          Keanggotaan Siswa
        </button>

        <button
          @click="$emit('change-tab', 'prestasi')"
          :class="[
            'px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer',
            activeTab === 'prestasi'
              ? 'bg-white text-blue-900 shadow-sm'
              : 'bg-blue-800 text-blue-100 hover:bg-blue-700'
          ]"
        >
          Prestasi Siswa
        </button>
      </div>
  </nav>
</template>