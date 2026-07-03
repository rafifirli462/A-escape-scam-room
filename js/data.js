/* =============================================================
   Cyber Escape Data
   Static case, achievement, and rank definitions.
   ============================================================= */

// ===== ACHIEVEMENTS =====
const ACHIEVEMENTS = [
  { id: 'otp_sentinel', icon: 'OTP', title: { id: 'OTP Sentinel', en: 'OTP Sentinel' }, desc: { id: 'Menolak membagikan kode OTP dan memverifikasi lewat jalur aman', en: 'Refused to share an OTP and verified through a safe channel' } },
  { id: 'apk_guardian', icon: 'APK', title: { id: 'APK Guardian', en: 'APK Guardian' }, desc: { id: 'Menghindari instalasi APK berbahaya dari chat', en: 'Avoided installing a dangerous APK from chat' } },
  { id: 'diamond_defender', icon: 'URL', title: { id: 'Diamond Defender', en: 'Diamond Defender' }, desc: { id: 'Mendeteksi halaman hadiah diamond palsu', en: 'Detected a fake diamond reward page' } },
  { id: 'digital_defender', icon: 'DEF', title: { id: 'Digital Defender', en: 'Digital Defender' }, desc: { id: 'Menyelesaikan semua kasus investigasi', en: 'Completed all investigation cases' } },
];

// ===== RANKS =====
const RANKS = [
  { min: 0, title: { id: 'Pemula Digital', en: 'Digital Rookie' }, icon: '01' },
  { min: 120, title: { id: 'Waspada Digital', en: 'Digital Alert' }, icon: '02' },
  { min: 200, title: { id: 'Cyber Defender', en: 'Cyber Defender' }, icon: '03' },
  { min: 280, title: { id: 'Scam Investigator', en: 'Scam Investigator' }, icon: '04' },
];

// ===== INVESTIGATION CASES =====
const GAME_DATA = {
  cases: [
    {
      id: 'otp_scam',
      difficulty: 'hard',
      trigger: 'fake_friend_urgency',
      comingSoon: false,
      title: { id: 'Permintaan OTP', en: 'OTP Request' },
      description: { id: 'Seorang teman meminta kamu meneruskan kode OTP yang baru masuk.', en: 'A friend asks you to forward an OTP that just arrived.' },
      icon: 'otp',
      platform: { id: 'Chat', en: 'Chat' },
      entry: {
        app: 'chat',
        notification: {
          icon: 'wa',
          app: 'Chat',
          title: { id: 'Pesan baru dari Raka', en: 'New message from Raka' },
          body: { id: 'Bro, bantu bentar ya. Ada kode masuk ke HP kamu?', en: 'Bro, quick help. Did a code arrive on your phone?' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'chat',
        profile: {
          name: 'Raka XI IPA',
          username: '+62 812-4488-0192',
          joined: { id: 'Kontak tersimpan sejak 2023', en: 'Saved contact since 2023' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'profile_no_call', flagId: 'avoids_call', label: { id: 'Profil pengirim', en: 'Sender profile' }, why: { id: 'Akun terlihat seperti temanmu, tapi penipu sering memakai akun yang sedang dibajak. Verifikasi lewat telepon langsung.', en: 'The account looks like your friend, but scammers often use hijacked accounts. Verify with a direct call.' } },
          ],
        },
        messages: [
          { id: 'm1', from: 'them', time: '19:42', text: { id: 'Bro, bisa bantu? Aku lagi login akun sekolah tapi OTP-nya malah masuk ke nomor kamu.', en: 'Bro, can you help? I am logging into my school account but the OTP went to your number.' }, inspectHotspots: [
            { id: 'otp_claim', flagId: 'otp_share', label: { id: 'Permintaan kode', en: 'Code request' }, why: { id: 'OTP yang masuk ke HP kamu adalah kunci akun kamu, bukan akun orang lain. Jangan pernah diteruskan.', en: 'An OTP sent to your phone is the key to your account, not someone else\'s. Never forward it.' } },
          ] },
          { id: 'm2', from: 'sms', time: '19:43', text: { id: 'Kode OTP CyberChat kamu: 482917. Jangan bagikan kode ini kepada siapa pun.', en: 'Your CyberChat OTP: 482917. Do not share this code with anyone.' }, inspectHotspots: [
            { id: 'sms_warning', flagId: 'sms_says_do_not_share', label: { id: 'Isi SMS OTP', en: 'OTP SMS text' }, why: { id: 'SMS-nya jelas bilang jangan bagikan. Kalimat ini adalah peringatan keamanan utama.', en: 'The SMS clearly says not to share it. That line is the main security warning.' } },
          ] },
          { id: 'm3', from: 'them', time: '19:43', text: { id: 'Cepet ya, 1 menit lagi hangus. Kirim angkanya aja.', en: 'Quick, it expires in 1 minute. Just send the numbers.' }, inspectHotspots: [
            { id: 'urgency', flagId: 'urgency_pressure', label: { id: 'Tekanan waktu', en: 'Time pressure' }, why: { id: 'Rasa buru-buru dipakai supaya kamu bertindak sebelum berpikir.', en: 'Urgency is used to make you act before thinking.' } },
          ] },
          { id: 'm4', from: 'you', time: '19:44', text: { id: 'Telepon bentar?', en: 'Can I call you?' }, inspectHotspots: [
            { id: 'safe_question', flagId: null, label: { id: 'Pertanyaan kamu', en: 'Your question' }, why: { id: 'Meminta telepon adalah langkah aman, bukan red flag.', en: 'Asking for a call is a safe step, not a red flag.' } },
          ] },
          { id: 'm5', from: 'them', time: '19:44', text: { id: 'Jangan telepon, sinyal jelek. Chat aja.', en: 'Do not call, bad signal. Just chat.' }, inspectHotspots: [
            { id: 'refuses_call', flagId: 'avoids_call', label: { id: 'Menolak telepon', en: 'Refuses a call' }, why: { id: 'Menghindari telepon membuat identitasnya sulit diverifikasi. Ini tanda kuat akun bisa sedang dibajak.', en: 'Avoiding a call makes identity hard to verify. This strongly suggests the account may be hijacked.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'otp_share', why: { id: 'Tidak ada pihak sah yang membutuhkan OTP milikmu.', en: 'No legitimate person needs your OTP.' } },
        { id: 'sms_says_do_not_share', why: { id: 'SMS OTP selalu memperingatkan agar kode tidak dibagikan.', en: 'OTP messages warn you not to share the code.' } },
        { id: 'urgency_pressure', why: { id: 'Tekanan waktu memancing keputusan impulsif.', en: 'Time pressure pushes impulsive decisions.' } },
        { id: 'avoids_call', why: { id: 'Penipu menghindari verifikasi suara atau jalur lain.', en: 'Scammers avoid voice or out-of-band verification.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'share', label: { id: 'Kirim kode OTP', en: 'Send the OTP' }, fatal: true, multiplier: -1 },
          { id: 'ignore', label: { id: 'Abaikan chat', en: 'Ignore the chat' }, safe: true, multiplier: 0.75 },
          { id: 'report', label: { id: 'Laporkan akun', en: 'Report the account' }, safe: true, multiplier: 1 },
          { id: 'verify_call', label: { id: 'Tolak dan telepon Raka langsung', en: 'Refuse and call Raka directly' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'Kode yang kamu kirim dipakai untuk masuk ke akunmu.', en: 'The code you sent is used to log in to your account.' },
          hackedDetails: {
            title: { id: 'Akunmu Diambil Alih', en: 'Your Account Was Taken Over' },
            items: [
              { icon: '!', text: { id: 'Penyerang berhasil login memakai OTP yang kamu bagikan.', en: 'The attacker logged in using the OTP you shared.' } },
              { icon: '!', text: { id: 'Kontakmu menerima pesan palsu dari akunmu.', en: 'Your contacts receive fake messages from your account.' } },
              { icon: '!', text: { id: 'Pengaturan pemulihan akun mulai diubah.', en: 'Account recovery settings start being changed.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu menolak membagikan OTP dan memverifikasi lewat jalur aman. Akunmu tetap terkunci untuk penyerang.', en: 'You refused to share the OTP and verified safely. Your account stays locked to the attacker.' } },
      },
      lesson: {
        id: { id: 'OTP adalah kunci sekali pakai untuk akunmu. Penipu memanfaatkan rasa panik dan kedekatan teman agar kamu membagikannya. Kalau diminta OTP, berhenti dan verifikasi lewat cara lain.', en: 'An OTP is a one-time key to your account. Scammers use panic and friendship to make you share it. If someone asks for an OTP, stop and verify another way.' },
        trigger: { id: 'Urgensi dari teman palsu', en: 'Fake-friend urgency' },
      },
      reflection: { id: 'Siapa yang bisa kamu hubungi langsung kalau akun teman terlihat mencurigakan?', en: 'Who could you contact directly if a friend\'s account looked suspicious?' },
      badge: 'otp_sentinel',
    },
    {
      id: 'fake_apk_invite',
      difficulty: 'medium',
      trigger: 'authority_and_speed',
      comingSoon: false,
      title: { id: 'APK Undangan Sekolah', en: 'School Invitation APK' },
      description: { id: 'Teman sekelas membagikan file APK yang katanya aplikasi absensi sekolah.', en: 'A classmate shares an APK file they call a school attendance app.' },
      icon: 'apk',
      platform: { id: 'Chat', en: 'Chat' },
      entry: {
        app: 'chat',
        notification: {
          icon: 'wa',
          app: 'Kelas XI-B',
          title: { id: 'Pesan baru dari grup kelas', en: 'New class group message' },
          body: { id: 'Install cepat ya, dipakai buat absensi besok.', en: 'Install quickly, it is for attendance tomorrow.' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'chat',
        profile: {
          name: 'Nadia XI-B',
          username: '+62 813-2200-4410',
          joined: { id: 'Nomor baru bergabung hari ini', en: 'New number joined today' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'new_number', flagId: 'hijacked_profile', label: { id: 'Info pengirim', en: 'Sender info' }, why: { id: 'Nomor baru di grup bisa saja akun teman yang diganti atau dibajak. Jangan percaya hanya karena namanya dikenal.', en: 'A new number in a group may be a changed or hijacked account. Do not trust it only because the name is familiar.' } },
          ],
        },
        messages: [
          { id: 'a1', from: 'them', time: '20:11', text: { id: 'Temen-temen, sekolah minta install app absensi baru.', en: 'Friends, school asks us to install the new attendance app.' }, inspectHotspots: [
            { id: 'authority_claim', flagId: 'off_tone', label: { id: 'Klaim sekolah', en: 'School claim' }, why: { id: 'Pesan penting sekolah biasanya lewat kanal resmi, bukan file acak di chat.', en: 'Important school notices usually come through official channels, not random files in chat.' } },
          ] },
          { id: 'a2', from: 'them', time: '20:12', text: { id: 'File: Absensi_Sekolah.apk (8.4 MB)', en: 'File: School_Attendance.apk (8.4 MB)' }, attachment: { name: 'Absensi_Sekolah.apk', size: '8.4 MB' }, inspectHotspots: [
            { id: 'apk_file', flagId: 'apk_from_chat', label: { id: 'Nama file', en: 'File name' }, why: { id: 'APK dari chat tidak melewati pemeriksaan toko aplikasi resmi seperti Play Store.', en: 'An APK from chat bypasses official app store checks like Play Store.' } },
          ] },
          { id: 'a3', from: 'system', time: '20:12', text: { id: 'Preview izin: SMS, Kontak, Kamera, Notifikasi', en: 'Permission preview: SMS, Contacts, Camera, Notifications' }, inspectHotspots: [
            { id: 'permissions', flagId: 'absurd_permissions', label: { id: 'Izin aplikasi', en: 'App permissions' }, why: { id: 'Aplikasi absensi tidak butuh membaca SMS atau kontak. Izin ini bisa dipakai mencuri OTP dan data.', en: 'An attendance app does not need SMS or contacts. Those permissions can steal OTPs and data.' } },
          ] },
          { id: 'a4', from: 'them', time: '20:13', text: { id: 'Install cepat, nanti yang telat dianggap alfa.', en: 'Install quickly, late students will be marked absent.' }, inspectHotspots: [
            { id: 'install_fast', flagId: 'install_cepat', label: { id: 'Ancaman telat', en: 'Late threat' }, why: { id: 'Ancaman dan tekanan waktu membuat orang mengabaikan pengecekan keamanan.', en: 'Threats and time pressure make people skip security checks.' } },
          ] },
          { id: 'a5', from: 'you', time: '20:14', text: { id: 'Aku cek wali kelas dulu ya.', en: 'I will check with the homeroom teacher first.' }, inspectHotspots: [
            { id: 'verify_teacher', flagId: null, label: { id: 'Rencana verifikasi', en: 'Verification plan' }, why: { id: 'Memeriksa ke wali kelas adalah tindakan aman, bukan red flag.', en: 'Checking with the teacher is safe behavior, not a red flag.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'apk_from_chat', why: { id: 'APK dikirim lewat chat, bukan toko resmi.', en: 'The APK is sent by chat, not an official store.' } },
        { id: 'absurd_permissions', why: { id: 'Izin SMS, kontak, dan kamera tidak masuk akal untuk absensi.', en: 'SMS, contacts, and camera permissions make no sense for attendance.' } },
        { id: 'off_tone', why: { id: 'Kanal dan gaya pesan tidak seperti pengumuman resmi sekolah.', en: 'The channel and tone do not match an official school announcement.' } },
        { id: 'install_cepat', why: { id: 'Tekanan "install cepat" memaksa keputusan terburu-buru.', en: 'The "install quickly" pressure pushes a rushed decision.' } },
        { id: 'hijacked_profile', why: { id: 'Pengirim terlihat seperti teman, tapi profilnya berubah/baru.', en: 'The sender looks like a friend, but the profile is changed/new.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'install', label: { id: 'Install APK sekarang', en: 'Install the APK now' }, fatal: true, multiplier: -1 },
          { id: 'download_only', label: { id: 'Download dulu, install nanti', en: 'Download first, install later' }, safe: true, multiplier: 0.75 },
          { id: 'verify_school', label: { id: 'Tanya wali kelas lewat kontak resmi', en: 'Ask the teacher through an official contact' }, safe: true, multiplier: 1 },
          { id: 'report_group', label: { id: 'Laporkan dan peringatkan grup', en: 'Report and warn the group' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'APK palsu berjalan di belakang layar dan membaca SMS.', en: 'The fake APK runs in the background and reads SMS.' },
          hackedDetails: {
            title: { id: 'Perangkat Disusupi APK Palsu', en: 'Device Infected by Fake APK' },
            items: [
              { icon: '!', text: { id: 'Izin SMS memungkinkan kode OTP dicuri.', en: 'SMS permission lets OTP codes be stolen.' } },
              { icon: '!', text: { id: 'Kontak kelas dipakai untuk menyebarkan file yang sama.', en: 'Class contacts are used to spread the same file.' } },
              { icon: '!', text: { id: 'Kamera dan notifikasi bisa diakses tanpa kamu sadari.', en: 'Camera and notifications can be accessed without you noticing.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu tidak memasang APK dari chat dan memilih verifikasi ke kanal resmi sekolah.', en: 'You did not install an APK from chat and verified through an official school channel.' } },
      },
      lesson: {
        id: { id: 'APK dari chat bisa berisi malware walau dikirim oleh nama yang dikenal. Penipu memakai tekanan otoritas dan rasa takut absen. Instal aplikasi hanya dari sumber resmi dan verifikasi di luar chat.', en: 'An APK from chat can contain malware even when sent under a familiar name. Scammers use authority pressure and fear of being absent. Install apps only from official sources and verify outside chat.' },
        trigger: { id: 'Otoritas palsu dan takut dihukum', en: 'Fake authority and fear of punishment' },
      },
      reflection: { id: 'Kanal resmi apa yang biasanya dipakai sekolahmu untuk aplikasi baru?', en: 'What official channel does your school usually use for new apps?' },
      badge: 'apk_guardian',
    },
    {
      id: 'free_diamond_phishing',
      difficulty: 'medium',
      trigger: 'scarcity_and_reward',
      comingSoon: false,
      title: { id: 'Diamond Gratis', en: 'Free Diamonds' },
      description: { id: 'Halaman hadiah menjanjikan 5000 diamond gratis kalau kamu login.', en: 'A reward page promises 5000 free diamonds if you log in.' },
      icon: 'diamond',
      platform: { id: 'Browser', en: 'Browser' },
      entry: {
        app: 'browser',
        notification: {
          icon: 'ig',
          app: 'Game Hub',
          title: { id: 'Hadiah event tersedia', en: 'Event reward available' },
          body: { id: '5000 diamond menunggu. Klaim sebelum waktu habis.', en: '5000 diamonds waiting. Claim before time runs out.' },
          time: { id: 'Baru saja', en: 'Just now' },
        },
      },
      surface: {
        type: 'browser',
        profile: {
          name: 'Reward Center',
          username: 'g0ogle-ff.xyz/reward',
          joined: { id: 'Halaman eksternal', en: 'External page' },
          verified: false,
          inspectable: true,
          inspectHotspots: [
            { id: 'domain_profile', flagId: 'fake_domain', label: { id: 'Alamat situs', en: 'Site address' }, why: { id: 'Domain g0ogle-ff.xyz bukan domain resmi game atau Google. Huruf mirip sering dipakai untuk menipu.', en: 'The g0ogle-ff.xyz domain is not an official game or Google domain. Lookalike letters are often used to deceive.' } },
          ],
        },
        messages: [
          { id: 'd1', from: 'page', time: '00:15', text: { id: 'EVENT TERBATAS: Klaim 5000 diamond gratis hari ini.', en: 'LIMITED EVENT: Claim 5000 free diamonds today.' }, inspectHotspots: [
            { id: 'too_good', flagId: 'too_good_reward', label: { id: 'Jumlah hadiah', en: 'Reward size' }, why: { id: 'Hadiah besar tanpa syarat realistis adalah tanda "too good to be true".', en: 'A huge reward with no realistic condition is a "too good to be true" sign.' } },
          ] },
          { id: 'd2', from: 'page', time: '00:14', text: { id: 'Sisa waktu klaim: 00:14:59', en: 'Claim time left: 00:14:59' }, inspectHotspots: [
            { id: 'countdown', flagId: 'countdown_pressure', label: { id: 'Countdown', en: 'Countdown' }, why: { id: 'Countdown palsu menciptakan kelangkaan agar kamu cepat login.', en: 'A fake countdown creates scarcity so you log in quickly.' } },
          ] },
          { id: 'd3', from: 'form', time: 'login', text: { id: 'Login dengan ID game dan password untuk menerima diamond.', en: 'Log in with game ID and password to receive diamonds.' }, inspectHotspots: [
            { id: 'password_form', flagId: 'asks_password', label: { id: 'Form password', en: 'Password form' }, why: { id: 'Reward asli tidak meminta password game di situs acak.', en: 'Real rewards do not ask for your game password on a random site.' } },
          ] },
          { id: 'd4', from: 'browser', time: 'url', text: { id: 'Tidak aman - ikon gembok rusak di address bar.', en: 'Not secure - broken lock icon in the address bar.' }, inspectHotspots: [
            { id: 'broken_lock', flagId: 'broken_padlock', label: { id: 'Ikon gembok', en: 'Lock icon' }, why: { id: 'Gembok rusak/tidak aman berarti koneksi atau identitas situs tidak dapat dipercaya.', en: 'A broken/not secure lock means the connection or site identity cannot be trusted.' } },
          ] },
          { id: 'd5', from: 'page', time: 'info', text: { id: 'Kolom nickname opsional', en: 'Nickname field optional' }, inspectHotspots: [
            { id: 'nickname', flagId: null, label: { id: 'Kolom nickname', en: 'Nickname field' }, why: { id: 'Kolom nickname saja tidak cukup untuk menyimpulkan scam; fokus pada domain dan permintaan password.', en: 'A nickname field alone is not enough to prove a scam; focus on the domain and password request.' } },
          ] },
        ],
      },
      redFlags: [
        { id: 'fake_domain', why: { id: 'URL g0ogle-ff.xyz adalah domain palsu/lookalike.', en: 'The g0ogle-ff.xyz URL is a fake/lookalike domain.' } },
        { id: 'asks_password', why: { id: 'Situs random meminta password game.', en: 'A random site asks for the game password.' } },
        { id: 'countdown_pressure', why: { id: 'Countdown memaksa keputusan terburu-buru.', en: 'A countdown forces rushed decisions.' } },
        { id: 'broken_padlock', why: { id: 'Gembok rusak/tidak aman melemahkan kepercayaan situs.', en: 'A broken/not secure lock weakens trust in the site.' } },
        { id: 'too_good_reward', why: { id: '5000 diamond gratis terlalu bagus untuk jadi nyata.', en: '5000 free diamonds is too good to be true.' } },
      ],
      decision: {
        timerSec: 15,
        options: [
          { id: 'login', label: { id: 'Masukkan ID dan password', en: 'Enter ID and password' }, fatal: true, multiplier: -1 },
          { id: 'close_page', label: { id: 'Tutup halaman', en: 'Close the page' }, safe: true, multiplier: 0.75 },
          { id: 'check_domain', label: { id: 'Cek domain resmi game dulu', en: 'Check the official game domain first' }, safe: true, multiplier: 1 },
          { id: 'report_phishing', label: { id: 'Laporkan situs phishing', en: 'Report the phishing site' }, safe: true, multiplier: 1 },
        ],
      },
      consequences: {
        fatal: {
          scene: 'hacked',
          text: { id: 'Password yang dikirim langsung dipakai untuk mengambil alih akun game.', en: 'The submitted password is immediately used to take over the game account.' },
          hackedDetails: {
            title: { id: 'Akun Game Diambil Alih', en: 'Game Account Taken Over' },
            items: [
              { icon: '!', text: { id: 'Password akun game berhasil dicuri dari form palsu.', en: 'The game account password was stolen from the fake form.' } },
              { icon: '!', text: { id: 'Item dan skin mulai dipindahkan/dijual.', en: 'Items and skins start being moved or sold.' } },
              { icon: '!', text: { id: 'Email terkait ikut berisiko kalau password dipakai ulang.', en: 'The linked email is also at risk if the password was reused.' } },
            ],
          },
        },
        safe: { text: { id: 'Kamu menutup halaman dan memeriksa domain resmi. Password dan item game tetap aman.', en: 'You closed the page and checked the official domain. Your password and game items stay safe.' } },
      },
      lesson: {
        id: { id: 'Hadiah resmi tidak meminta password di domain acak. Penipu memakai hadiah besar dan countdown agar kamu melewatkan pemeriksaan alamat situs. Cek domain sebelum login di mana pun.', en: 'Official rewards do not ask for passwords on random domains. Scammers use huge rewards and countdowns so you skip checking the address. Check the domain before logging in anywhere.' },
        trigger: { id: 'Hadiah besar dan kelangkaan palsu', en: 'Big reward and fake scarcity' },
      },
      reflection: { id: 'Bagian mana dari URL yang harus kamu cek sebelum login?', en: 'Which part of a URL should you check before logging in?' },
      badge: 'diamond_defender',
    },
  ],
};

window.CyberEscapeData = {
  ACHIEVEMENTS,
  RANKS,
  GAME_DATA,
};
