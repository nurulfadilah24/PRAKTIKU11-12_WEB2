# Praktikum 11 - VueJS

## Nama

Nurul Fadilah

## NIM

(312410689)

## Mata Kuliah

Pemrograman Web 2

## Praktikum 11: VueJS

### Tujuan Praktikum

1. Memahami konsep dasar API.
2. Memahami konsep dasar Framework VueJS.
3. Membuat Frontend API menggunakan Framework VueJS 3.

---

# Penjelasan VueJS

VueJS merupakan framework JavaScript yang digunakan untuk membangun antarmuka pengguna (User Interface) yang interaktif. VueJS memiliki konsep reactive data binding yang memungkinkan perubahan data ditampilkan secara otomatis pada halaman web tanpa perlu melakukan refresh halaman.

Pada praktikum ini VueJS digunakan sebagai frontend untuk mengakses REST API yang telah dibuat pada praktikum sebelumnya menggunakan CodeIgniter 4.

---

# Persiapan

## Struktur Direktori

```text
lab8_vuejs/
│
├── index.html
│
└── assets/
    ├── css/
    │   └── style.css
    │
    └── js/
        └── app.js
```

---

# Langkah 1 - Menambahkan Library VueJS dan Axios

Library yang digunakan:

```html
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
<script src="https://unpkg.com/axios/dist/axios.min.js"></script>
```

### Fungsi Library

* VueJS digunakan untuk membuat tampilan web yang interaktif.
* Axios digunakan untuk melakukan komunikasi dengan REST API.

### Screenshot

Tambahkan screenshot struktur project.

### v

# Langkah 2 - Membuat Tampilan Daftar Artikel

File: `index.html`

Fungsi halaman ini adalah menampilkan seluruh data artikel yang berasal dari REST API.

Komponen yang ditampilkan:

* ID Artikel
* Judul Artikel
* Status Artikel
* Tombol Edit
* Tombol Hapus

### Screenshot

Tambahkan screenshot hasil daftar artikel.

### vv

# Langkah 3 - Membuat Koneksi API Menggunakan Axios

File: `app.js`

Endpoint API:

```javascript
const apiUrl = 'http://localhost/labci4/public';
```

Mengambil data artikel:

```javascript
axios.get(apiUrl + '/post')
```

Data yang diterima dari API kemudian ditampilkan menggunakan VueJS dengan perintah:

```html
<tr v-for="(row, index) in artikel">
```

### Screenshot

Tambahkan screenshot data berhasil ditampilkan dari API.

---

# Langkah 4 - Menampilkan Status Artikel

Method yang digunakan:

```javascript
statusText(status) {
    if (!status) return '';
    return status == 1 ? 'Publish' : 'Draft';
}
```

Keterangan:

* Status 1 = Publish
* Status 0 = Draft

### Screenshot

Tambahkan screenshot status artikel.

---

# Langkah 5 - Membuat Form Tambah Data

Form ditampilkan dalam bentuk Modal.

Fitur yang tersedia:

* Input Judul
* Input Isi Artikel
* Pilihan Status
* Tombol Simpan
* Tombol Batal

Method:

```javascript
tambah()
```

Method ini digunakan untuk membuka form dan mengosongkan data sebelumnya.

### Screenshot

Tambahkan screenshot form tambah data.

---

# Langkah 6 - Menyimpan Data Baru

Method:

```javascript
axios.post(apiUrl + '/post', this.formData)
```

Fungsi:

Mengirim data artikel baru ke REST API menggunakan metode POST.

### Screenshot

Tambahkan screenshot proses tambah data.

---

# Langkah 7 - Mengubah Data Artikel

Method:

```javascript
edit(data)
```

Fungsi:

Mengambil data artikel yang dipilih kemudian menampilkannya pada form.

Update data dilakukan menggunakan:

```javascript
axios.put(apiUrl + '/post/' + this.formData.id, this.formData)
```

### Screenshot

Tambahkan screenshot proses edit data.

---

# Langkah 8 - Menghapus Data Artikel

Method:

```javascript
hapus(index, id)
```

Menggunakan request:

```javascript
axios.delete(apiUrl + '/post/' + id)
```

Sebelum data dihapus akan muncul konfirmasi:

```javascript
confirm('Yakin menghapus data?')
```

### Screenshot

Tambahkan screenshot proses hapus data.

---

# Langkah 9 - Styling Halaman

File:

```text
assets/css/style.css
```

CSS digunakan untuk:

* Mengatur tampilan tabel
* Mengatur tombol
* Mengatur form modal
* Mengatur warna dan tata letak halaman

### Screenshot

Tambahkan screenshot tampilan akhir aplikasi.

---

# Hasil Praktikum

Fitur yang berhasil dibuat:

✅ Menampilkan data artikel dari REST API

✅ Menambah data artikel

✅ Mengubah data artikel

✅ Menghapus data artikel

✅ Menampilkan status artikel

✅ Menggunakan VueJS 3

✅ Menggunakan Axios untuk komunikasi API

---

# Kesimpulan

Pada praktikum ini telah berhasil dibuat aplikasi frontend menggunakan VueJS 3 yang terhubung dengan REST API CodeIgniter 4. VueJS mempermudah pengelolaan tampilan web melalui konsep reactive data binding, sedangkan Axios digunakan untuk mengirim dan menerima data dari server menggunakan metode GET, POST, PUT, dan DELETE. Dengan menggabungkan VueJS dan REST API, proses pengelolaan data artikel dapat dilakukan secara dinamis tanpa perlu melakukan refresh halaman.



# Praktikum 12 - VueJS Component dan Routing (Single Page Application)

## Deskripsi Praktikum

Pada praktikum ini dilakukan pengembangan aplikasi frontend VueJS yang telah dibuat pada praktikum sebelumnya dengan menerapkan konsep **Vue Components** dan **Vue Router**. Tujuannya adalah membangun aplikasi **Single Page Application (SPA)** yang memungkinkan perpindahan halaman tanpa melakukan reload browser.

---

# Tujuan Praktikum

1. Memahami konsep komponen pada Framework VueJS.
2. Memahami konsep Client-Side Routing untuk membangun Single Page Application (SPA).
3. Mengimplementasikan komponen dan routing menggunakan Vue Router berbasis CDN pada aplikasi Frontend API.

---

# Struktur Direktori Project

```text
Lab11_vuejs/
│
├── index.html
│
└── assets/
    ├── css/
    │   └── style.css
    │
    └── js/
        ├── app.js
        │
        └── components/
            ├── Home.js
            ├── Artikel.js
            └── About.js
```

## Screenshot

Tambahkan screenshot struktur folder project.

---

# Langkah 1 - Menambahkan Vue Router

Tambahkan library Vue Router pada file `index.html`.

```html
<script src="https://unpkg.com/vue-router@4/dist/vue-router.global.js"></script>
```

### Hasil

Vue Router berhasil ditambahkan dan siap digunakan untuk mengelola navigasi halaman pada aplikasi VueJS.

## Screenshot

Tambahkan screenshot hasil penambahan library Vue Router.

---

# Langkah 2 - Membuat Komponen Home

Buat file `Home.js` untuk menampilkan halaman beranda aplikasi.

### Hasil

Halaman beranda berhasil ditampilkan menggunakan komponen VueJS yang terpisah sehingga kode menjadi lebih modular dan mudah dikelola.

## Screenshot

Tambahkan screenshot halaman Beranda.

---

# Langkah 3 - Membuat Komponen Artikel

Seluruh fitur CRUD artikel dipindahkan ke dalam komponen `Artikel.js`.

### Fitur

* Menampilkan data artikel
* Menambah artikel
* Mengubah artikel
* Menghapus artikel
* Menampilkan status artikel

## Screenshot

Tambahkan screenshot halaman Kelola Artikel.

---

# Langkah 4 - Konfigurasi Vue Router

Melakukan konfigurasi route pada file `app.js`.

### Route yang Digunakan

* `/` → Home
* `/artikel` → Artikel

### Hasil

Vue Router berhasil menghubungkan URL dengan komponen yang sesuai.

## Screenshot

Tambahkan screenshot konfigurasi router.

---

# Langkah 5 - Membuat Layout SPA

Menggunakan `router-link` sebagai menu navigasi dan `router-view` sebagai tempat menampilkan komponen berdasarkan route yang aktif.

### Hasil

Aplikasi berhasil menerapkan konsep Single Page Application (SPA).

## Screenshot

Tambahkan screenshot tampilan navigasi.

---

# Langkah 6 - Menambahkan CSS Navigasi

Menambahkan styling pada menu navigasi agar lebih menarik dan memberikan indikator halaman aktif.

## Screenshot

Tambahkan screenshot tampilan navigasi setelah diberi CSS.

---

# Tugas Tambahan - Halaman About

Membuat komponen `About.js` yang berisi informasi profil singkat dan foto/avatar.

### Route Baru

* `/about` → About

### Hasil

Halaman About berhasil ditambahkan ke dalam aplikasi dan dapat diakses melalui menu navigasi.

## Screenshot

Tambahkan screenshot halaman About.

---

# Pengujian Single Page Application (SPA)

Pengujian dilakukan dengan berpindah halaman:

1. Beranda
2. Kelola Artikel
3. About

### Hasil Pengujian

* Perpindahan halaman berjalan tanpa reload browser.
* URL berubah sesuai route yang dipilih.
* Komponen ditampilkan secara dinamis.
* CRUD artikel tetap berjalan dengan baik.

## Screenshot

Tambahkan screenshot pengujian perpindahan halaman.

---

# Kesimpulan

Pada praktikum ini berhasil diterapkan konsep Component dan Routing menggunakan Vue Router pada framework VueJS. Aplikasi berhasil dikembangkan menjadi Single Page Application (SPA) sehingga navigasi antar halaman dapat dilakukan tanpa melakukan refresh browser. Struktur aplikasi menjadi lebih modular karena setiap halaman dipisahkan ke dalam komponen yang berbeda, sehingga memudahkan proses pengembangan dan pemeliharaan aplikasi.

