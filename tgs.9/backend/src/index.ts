import { Hono } from 'hono'

const app = new Hono()

let inventaris = [
  { id: 1, nama: 'Komputer PC Lab 1', kategori: 'Komputer', jumlah: 20 },
  { id: 2, nama: 'Proyektor Epson', kategori: 'Proyektor', jumlah: 2 },
  { id: 3, nama: 'Switch Cisco 24 Port', kategori: 'Switch', jumlah: 4 },
  { id: 4, nama: 'Router Mikrotik', kategori: 'Router', jumlah: 3 }
]

app.get('/api/inventaris', (c) => {
  return c.json({
    status: 'berhasil',
    data: inventaris
  })
})

app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))
  const barang = inventaris.find((item) => item.id === id)

  if (!barang) {
    return c.json({ status: 'gagal', pesan: 'Barang tidak ditemukan' }, 404)
  }

  return c.json({ status: 'berhasil', data: barang })
})


app.post('/api/inventaris', async (c) => {
  const body = await c.req.json()

  if (!body.nama || !body.kategori || !body.jumlah) {
    return c.json({ status: 'gagal', pesan: 'Nama, kategori, dan jumlah harus diisi' }, 400)
  }

  const barangBaru = {
    id: inventaris.length + 1,
    nama: body.nama,
    kategori: body.kategori,
    jumlah: Number(body.jumlah)
  }

  inventaris.push(barangBaru)

  return c.json({
    status: 'berhasil',
    pesan: 'Barang baru berhasil ditambahkan',
    data: barangBaru
  }, 201)
})

export default app
