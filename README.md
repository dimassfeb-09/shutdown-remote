# Shutdown Remote via WhatsApp

Mematikan PC dari jarak jauh lewat pesan WhatsApp.

## Cara Pakai

1. **Install Node.js** – https://nodejs.org (minimum v18)

2. **Install dependensi**
   ```
   npm install
   ```

3. **Atur nomor HP** – Buka `index.js`, ganti `AUTHORIZED_NUMBER` dengan nomor WhatsApp kamu (tanpa `+` atau spasi).
   ```js
   const AUTHORIZED_NUMBER = '6281234567890';
   ```

4. **Jalankan**
   ```
   npm start
   ```

5. **Scan QR** – QR code akan muncul di terminal. Scan pakai WhatsApp > Linked Devices.

6. **Kirim perintah** – Dari nomor yang sudah didaftarkan, kirim pesan:
   ```
   shutdown
   ```

PC akan mati dalam beberapa detik.

## Catatan

- Hanya nomor yang tercantum di `AUTHORIZED_NUMBER` yang bisa menjalankan perintah.
- Jika ingin membatalkan shutdown sebelum sempat mati, jalankan `shutdown /a` di Command Prompt.
- whatsapp-web.js menyimpan sesi login secara lokal (folder `.wwebjs_auth/`). Scan QR hanya sekali.
