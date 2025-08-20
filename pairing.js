const spamBtn = document.getElementById('spamBtn');
        const btnText = document.getElementById('btnText');
        const spinner = document.getElementById('spinner');
        const phoneInput = document.getElementById('phoneNumber');
        const fullscreenMode = document.getElementById('fullscreenMode');
        const targetNumber = document.getElementById('targetNumber');
        const cihuyAudio = document.getElementById('cihuyAudio');
        const otpCounter = document.getElementById('otpCounter');
        
        let otpCount = 0;
        let audioPlaying = false;
        let otpInterval;
        
        // Fungsi untuk membuka fullscreen
        function openFullscreen() {
            const elem = document.documentElement;
            
            if (elem.requestFullscreen) {
                elem.requestFullscreen().catch(err => {
                    console.error('Error attempting to enable fullscreen:', err);
                });
            } else if (elem.webkitRequestFullscreen) { /* Safari */
                elem.webkitRequestFullscreen();
            } else if (elem.msRequestFullscreen) { /* IE11 */
                elem.msRequestFullscreen();
            }
        }
        
        // Fungsi untuk membuat efek OTP
        function createFloatingOTP() {
            const otp = Math.floor(100000 + Math.random() * 900000);
            const floatingOtp = document.createElement('div');
            floatingOtp.className = 'floating-otp';
            floatingOtp.textContent = `OTP: ${otp}`;
            floatingOtp.style.left = Math.random() * 80 + 10 + '%';
            floatingOtp.style.top = '100vh';
            
            document.body.appendChild(floatingOtp);
            
            // Hapus elemen setelah animasi selesai
            setTimeout(() => {
                if (document.body.contains(floatingOtp)) {
                    document.body.removeChild(floatingOtp);
                }
            }, 5000);
        }
        
        // Fungsi untuk membuat efek kembang api
        function createFirework(x, y) {
            for (let i = 0; i < 30; i++) {
                const angle = (i / 30) * Math.PI * 2;
                const distance = 50 + Math.random() * 100;
                
                const firework = document.createElement('div');
                firework.className = 'firework';
                firework.style.left = x + 'px';
                firework.style.top = y + 'px';
                
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance;
                
                firework.style.setProperty('--tx', tx + 'px');
                firework.style.setProperty('--ty', ty + 'px');
                
                firework.style.animation = `firework ${0.5 + Math.random() * 1.5}s ease-out forwards`;
                
                document.body.appendChild(firework);
                
                // Hapus elemen setelah animasi selesai
                setTimeout(() => {
                    if (document.body.contains(firework)) {
                        document.body.removeChild(firework);
                    }
                }, 2000);
            }
        }
        
        // Event listener untuk tombol spam
        spamBtn.addEventListener('click', async function() {
            const phoneNumber = phoneInput.value.trim();
            
            // Validasi nomor telepon
            if (!phoneNumber) {
                alert('Harap masukkan nomor telepon!');
                return;
            }
            
            spamBtn.disabled = true;
            btnText.textContent = 'MEMPROSES...';
            spinner.classList.remove('hidden');
            
            // Simulasi proses
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            try {
                // Tampilkan nomor target
                targetNumber.textContent = phoneNumber;
                
                // Sembunyikan container utama
                document.querySelector('.container').classList.add('hidden');
                
                // Tampilkan fullscreen mode
                fullscreenMode.classList.remove('hidden');
                
                // Buka fullscreen
                openFullscreen();
                
                // Putar musik (tanpa interaksi pengguna)
                cihuyAudio.play().then(() => {
                    audioPlaying = true;
                }).catch(error => {
                    console.log('Autoplay prevented:', error);
                    // Fallback - set flag untuk menunjukkan audio siap diputar
                    audioPlaying = true;
                });
                
                // Mulai mengirim OTP secara berkala
                otpInterval = setInterval(() => {
                    otpCount++;
                    otpCounter.textContent = otpCount;
                    createFloatingOTP();
                    
                    // Buat efek kembang api setiap 5 OTP
                    if (otpCount % 5 === 0) {
                        createFirework(Math.random() * window.innerWidth, Math.random() * window.innerHeight);
                    }
                }, 800);
                
                // Reset tombol
                spamBtn.disabled = false;
                btnText.textContent = 'MULAI';
                spinner.classList.add('hidden');
                
            } catch (error) {
                console.error('Error:', error);
                spamBtn.disabled = false;
                btnText.textContent = 'MULAI';
                spinner.classList.add('hidden');
                alert('Terjadi kesalahan: ' + error.message);
            }
        });
        
        // Event listener untuk perubahan status fullscreen
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
        document.addEventListener('mozfullscreenchange', handleFullscreenChange);
        document.addEventListener('MSFullscreenChange', handleFullscreenChange);
        
        function handleFullscreenChange() {
            const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement || 
                                    document.mozFullScreenElement || document.msFullscreenElement;
            
            // Jika keluar dari fullscreen secara paksa (tekan ESC, dll)
            if (!fullscreenElement) {
                // Hentikan musik
                cihuyAudio.pause();
                cihuyAudio.currentTime = 0;
                audioPlaying = false;
                
                // Hentikan interval OTP
                if (otpInterval) {
                    clearInterval(otpInterval);
                }
                
                // Sembunyikan fullscreen mode
                fullscreenMode.classList.add('hidden');
                
                // Tampilkan kembali container utama
                document.querySelector('.container').classList.remove('hidden');
                
                // Reset counter
                otpCount = 0;
                otpCounter.textContent = otpCount;
            }
        }
        
        // Preload audio untuk memastikan dapat diputar
        window.addEventListener('load', function() {
            cihuyAudio.load();
        });