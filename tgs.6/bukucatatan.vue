<script setup>
import { ref, computed } from 'vue'

const inputJudul = ref('')
const pilihKategori = ref('')
const cekStatus = ref(false)

const listBuku = ref([
  { nama: 'Dunia Sophie', kat: 'Fiksi', dibaca: true },
  { nama: 'Dasar Pemrograman Web', kat: 'Teknologi', dibaca: false }
])

function tombolSimpan() {
  if (inputJudul.value == '' || pilihKategori.value == '') {
    alert('isi dulu bro jangan kosong')
    return
  }

  listBuku.value.push({
    nama: inputJudul.value,
    kat: pilihKategori.value,
    dibaca: cekStatus.value
  })

  inputJudul.value = ''
  pilihKategori.value = ''
  cekStatus.value = false
}

const hitungSelesai = computed(() => {
  let total = 0
  for (let i = 0; i < listBuku.value.length; i++) {
    if (listBuku.value[i].dibaca == true) {
      total++
    }
  }
  return total
})
</script>

<template>
  <div class="box-tugas">
    <h2>Tugas Praktikum - Catatan Buku</h2>
    <hr>

    <div class="inputan">
      <p>Judul Buku: <input v-model="inputJudul" type="text" placeholder="tulis judul..." /></p>
      
      <p>Kategori: 
        <select v-model="pilihKategori">
          <option value="">-- Pilih --</option>
          <option value="Teknologi">Teknologi</option>
          <option value="Fiksi">Fiksi</option>
          <option value="Lainnya">Lainnya</option>
        </select>
      </p>

      <p>
        <input type="checkbox" v-model="cekStatus" /> Sudah dibaca kawan
      </p>

      <button @click="tombolSimpan">Tambah ke Daftar</button>
    </div>

    <br>
    <div class="info-jumlah">
      <b>Buku yang sudah dibaca: {{ hitungSelesai }}</b>
    </div>

    <h3>Daftar Buku Kamu:</h3>
    <table border="1" cellpadding="8" style="width: 100%; border-collapse: collapse;">
      <thead>
        <tr style="background-color: #eee;">
          <th>No</th>
          <th>Judul</th>
          <th>Kategori</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in listBuku" :key="index">
          <td>{{ index + 1 }}</td>
          <td>{{ item.nama }}</td>
          <td>{{ item.kat }}</td>
          <td>
            <span v-if="item.dibaca" style="color: green; font-weight: bold;">Selesai</span>
            <span v-else style="color: red;">Belum</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.box-tugas {
  width: 500px;
  margin: 30px auto;
  padding: 15px;
  border: 2px solid #333;
  background-color: #fafafa;
  font-family: sans-serif;
}
.inputan {
  background: #fff;
  padding: 10px;
  border: 1px dashed #999;
}
.inputan input[type="text"], .inputan select {
  padding: 5px;
}
.info-jumlah {
  background: #e6f7ff;
  padding: 8px;
  border-left: 4px solid #1890ff;
}
</style>