const Artikel = {
    template: `
        <div>
            <h2>Manajemen Data Artikel</h2>
            <button id="btn-tambah" @click="tambah">Tambah Data</button>

            <!-- Modal Form -->
            <div class="modal" v-if="showForm">
                <div class="modal-content">
                    <span class="close" @click="showForm = false">×</span>
                    <form id="form-data" @submit.prevent="saveData">
                        <h3>{{ formTitle }}</h3>
                        <div>
                            <input type="text" v-model="formData.judul" placeholder="Judul Artikel" required>
                        </div>
                        <div>
                            <textarea v-model="formData.isi" rows="6" placeholder="Isi Artikel" required></textarea>
                        </div>
                        <div>
                            <select v-model="formData.status">
                                <option v-for="option in statusOptions" :value="option.value">
                                    {{ option.text }}
                                </option>
                            </select>
                        </div>
                        <input type="hidden" v-model="formData.id">
                        <button type="submit" id="btnSimpan">Simpan</button>
                        <button type="button" @click="showForm = false">Batal</button>
                    </form>
                </div>
            </div>

            <!-- Tabel Data -->
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Judul</th>
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(row, index) in artikel" :key="row.id">
                        <td class="center-text">{{ row.id }}</td>
                        <td>{{ row.judul }}</td>
                        <td>{{ statusText(row.status) }}</td>
                        <td class="center-text">
                            <a href="#" @click.prevent="edit(row)">Edit</a>
                            <a href="#" @click.prevent="hapus(index, row.id)">Hapus</a>
                        </td>
                    </tr>
                </tbody>
            </table>
            
            <p v-if="artikel.length === 0" style="text-align: center; margin-top: 20px; color: #999;">
                Belum ada data artikel.
            </p>
        </div>
    `,
    data() {
        return {
            artikel: [
                {
                    id: 1,
                    judul: "Panduan Belajar VueJS untuk Pemula",
                    isi: "VueJS adalah framework JavaScript yang populer...",
                    status: 1
                },
                {
                    id: 2,
                    judul: "Tips Optimasi Database MySQL",
                    isi: "MySQL adalah salah satu database yang paling banyak digunakan...",
                    status: 0
                },
                {
                    id: 3,
                    judul: "Membangun REST API dengan CodeIgniter 4",
                    isi: "CodeIgniter 4 menyediakan fitur bawaan untuk membangun REST API...",
                    status: 1
                }
            ],
            formData: { 
                id: null, 
                judul: '', 
                isi: '', 
                status: 0 
            },
            showForm: false,
            formTitle: 'Tambah Data',
            statusOptions: [
                { text: 'Draft', value: 0 },
                { text: 'Publish', value: 1 }
            ]
        }
    },
    mounted() {
        console.log('Artikel Component mounted, data:', this.artikel.length, 'items');
    },
    methods: {
        tambah() {
            this.showForm = true;
            this.formTitle = 'Tambah Data';
            this.formData = { id: null, judul: '', isi: '', status: 0 };
        },
        edit(data) {
            this.showForm = true;
            this.formTitle = 'Ubah Data';
            this.formData = { 
                id: data.id, 
                judul: data.judul, 
                isi: data.isi, 
                status: data.status 
            };
        },
        hapus(index, id) {
            if (confirm('Yakin menghapus data?')) {
                this.artikel.splice(index, 1);
            }
        },
        saveData() {
            if (this.formData.id) {
                const index = this.artikel.findIndex(item => item.id === this.formData.id);
                if (index !== -1) {
                    this.artikel[index] = {
                        id: this.formData.id,
                        judul: this.formData.judul,
                        isi: this.formData.isi,
                        status: this.formData.status
                    };
                }
            } else {
                const newId = this.artikel.length > 0 ? Math.max(...this.artikel.map(a => a.id)) + 1 : 1;
                this.artikel.push({
                    id: newId,
                    judul: this.formData.judul,
                    isi: this.formData.isi,
                    status: this.formData.status
                });
            }
            
            this.formData = { id: null, judul: '', isi: '', status: 0 };
            this.showForm = false;
        },
        statusText(status) {
            if (status === undefined || status === null) return 'Draft';
            return parseInt(status) == 1 ? 'Publish' : 'Draft';
        }
    }
};