<script setup>
import { ref } from 'vue';
import NavbarApp from './components/NavbarApp.vue';
import EkskulView from './views/EkskulView.vue';
import AnggotaView from './views/AnggotaView.vue';
import PrestasiView from './views/PrestasiView.vue';

const activeTab = ref('ekskul');
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <NavbarApp :active-tab="activeTab" @change-tab="activeTab = $event" />

    <main>
      <EkskulView v-if="activeTab === 'ekskul'" />
      <AnggotaView v-else-if="activeTab === 'anggota'" />
      <PrestasiView v-else-if="activeTab === 'prestasi'" />
    </main>
  </div>
</template>