const Login = {
    template: `
        <div class="login-container">
            <div class="login-box">
                <h2>Form Login Admin</h2>
                <form @submit.prevent="handleLogin">
                    <div class="form-group">
                        <label>Username / Email</label>
                        <input type="text" v-model="username" placeholder="Masukkan username" required>
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" v-model="password" placeholder="Masukkan password" required>
                    </div>
                    <button type="submit" class="btn-login">Masuk Aplikasi</button>
                </form>
                <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>
            </div>
        </div>
    `,
    data() {
        return {
            username: '',
            password: '',
            errorMessage: ''
        }
    },
    methods: {
        handleLogin() {
            this.errorMessage = '';
            
            console.log('🔐 Mencoba Login');
            console.log('Username:', this.username);
            
            // ============================================
            // UPDATE URL - Tambahkan .php
            // ============================================
            axios.post(apiUrl + '/api/login.php', {
                username: this.username,
                password: this.password
            })
            .then(response => {
                console.log('Response:', response.data);
                
                if (response.data.status === 200) {
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('userToken', response.data.data.token);
                    localStorage.setItem('userName', response.data.data.fullname || response.data.data.username);
                    
                    this.$root.isLoggedIn = true;
                    this.$router.push('/artikel');
                } else {
                    this.errorMessage = response.data.messages || 'Login gagal!';
                }
            })
            .catch(error => {
                console.error('Error:', error);
                
                if (error.response) {
                    this.errorMessage = error.response.data.messages || 'Login gagal!';
                } else if (error.request) {
                    this.errorMessage = 'Tidak dapat terhubung ke server!';
                } else {
                    this.errorMessage = 'Terjadi kesalahan: ' + error.message;
                }
            });
        }
    }
};