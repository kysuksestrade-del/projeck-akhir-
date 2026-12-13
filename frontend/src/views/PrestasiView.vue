<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';

const prestasiList = ref([]);
const siswaList = ref([]);
const ekskulList = ref([]);
const loading = ref(false);
const errorMsg = ref('');
const successMsg = ref('');

const form = ref({
  nisn: '',
  id_ekskul: '',
  peringkat: ''
});

const fetchData = async () => {
  loading.value = true;
  errorMsg.value = '';
  try {
    const [resPrestasi, resSiswa, resEkskul] = await Promise.all([
      api.get('/prestasi'),
      api.get('/master/siswa'),
      api.get('/ekskul')
    ]);
    prestasiList.value = resPrestasi.data.data || [];
    siswaList.value = resSiswa.data.data || [];
    ekskulList.value = resEkskul.data.data || [];
  } catch (err) {
    errorMsg.value = err.response?.data?.message || 'Gagal memuat data prestasi.';
  } finally {
    loading.value = false;
  }
};

const handleSubmit = async () => {
  errorMsg.value = '';
  successMsg.value = '';
  try {
    await api.post('/prestasi', form.value);
    successMsg.value = 'Prestasi siswa berhasil disimpan.';
    form.value.peringkat = '';
    await fetchData();
  } catch (err) {
    errorMsg.value = err.response?.data?.message || 'Gagal menyimpan prestasi.';
  }
};

const handleDelete = async (id) => {
  if (!confirm('Hapus data prestasi ini?')) return;
  errorMsg.value = '';
  successMsg.value = '';
  try {
    await api.delete(`/prestasi/${id}`);
    successMsg.value = 'Data prestasi berhasil dihapus.';
    await fetchData();
  } catch (err) {
    errorMsg.value = err.response?.data?.message || 'Gagal menghapus prestasi.';
  }
};

onMounted(fetchData);
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Form Input Prestasi -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-5 h-fit">
      <h2 class="text-base font-bold text-gray-800 mb-1">Input Prestasi Siswa</h2>
      <p class="text-xs text-gray-500 mb-4">Catat peringkat atau capaian prestasi anggota ekskul.</p>

      <div v-if="errorMsg" class="mb-3 p-2.5 rounded-lg bg-red-50 text-red-700 text-xs">
        {{ errorMsg }}
      </div>
      <div v-if="successMsg" class="mb-3 p-2.5 rounded-lg bg-green-50 text-green-700 text-xs">
        {{ successMsg }}
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-3">
        <div>
          <label class="block text-xs font-semibold text-gray-700 mb-1">Siswa</label>
          <select
            v-model="form.nisn"
            required
            class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="" disabled>-- Pilih Siswa --</option>
            <option v-for="s in siswaList" :key="s.nisn" :value="s.nisn">
              {{ s.nama_lengkap }} ({{ s.kelas }})
            </option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-semibold text-gray-700 mb-1">Ekstrakurikuler</label>
          <select
            v-model="form.id_ekskul"
            required
            class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
          >
            <option value="" disabled>-- Pilih Ekskul --</option>
            <option v-for="e in ekskulList" :key="e.id_ekskul" :value="e.id_ekskul">
              {{ e.nama_ekskul }}
            </option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-semibold text-gray-700 mb-1">Peringkat / Prestasi</label>
          <input
            v-model="form.peringkat"
            type="text"
            required
            placeholder="Contoh: Juara 1 Lomba Robotik Kota"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold py-2.5 rounded-lg transition cursor-pointer"
        >
          Simpan Prestasi
        </button>
      </form>
    </div>

    <!-- Tabel Daftar Prestasi -->
    <div class="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-5">
      <h2 class="text-base font-bold text-gray-800 mb-4">Daftar Prestasi Siswa</h2>

      <p v-if="loading" class="text-sm text-gray-500">Memuat data...</p>

      <div v-else class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="border-b border-gray-200 text-xs uppercase text-gray-500">
              <th class="py-2.5 px-3">No</th>
              <th class="py-2.5 px-3">Siswa</th>
              <th class="py-2.5 px-3">Ekskul</th>
              <th class="py-2.5 px-3">Peringkat / Prestasi</th>
              <th class="py-2.5 px-3">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="(item, idx) in prestasiList" :key="item.id_prestasi">
              <td class="py-2.5 px-3">{{ idx + 1 }}</td>
              <td class="py-2.5 px-3">
                <div class="font-semibold text-gray-800">{{ item.nama_lengkap }}</div>
                <div class="text-xs text-gray-500">{{ item.kelas }}</div>
              </td>
              <td class="py-2.5 px-3">{{ item.nama_ekskul }}</td>
              <td class="py-2.5 px-3 font-medium text-blue-900">
                {{ item.peringkat }}
              </td>
              <td class="py-2.5 px-3">
                <button
                  @click="handleDelete(item.id_prestasi)"
                  class="px-2.5 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200 text-xs font-semibold cursor-pointer"
                >
                  Hapus
                </button>
              </td>
            </tr>
            <tr v-if="prestasiList.length === 0">
              <td colspan="5" class="py-6 text-center text-gray-400 text-sm">
                Belum ada data prestasi tercatat.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>