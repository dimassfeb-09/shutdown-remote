const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { exec } = require('child_process');

const AUTHORIZED_NUMBER = '6281234567890'; // ganti dengan nomor HP kamu
const COMMAND = 'shutdown';

const client = new Client({ authStrategy: new LocalAuth() });

client.on('qr', qr => qrcode.generate(qr, { small: true }));

client.on('ready', () => console.log('WhatsApp terhubung'));

client.on('message', async msg => {
  const sender = msg.from.replace(/\D/g, '').slice(0, 15); // ambil nomor aja
  if (msg.body.toLowerCase() !== COMMAND) return;
  if (!sender.includes(AUTHORIZED_NUMBER)) {
    await msg.reply('Nomor tidak terdaftar.');
    return;
  }
  exec('shutdown /s /t 0', err => {
    const reply = err ? 'Gagal shutdown: ' + err.message : 'Shutdown dieksekusi.';
    msg.reply(reply);
    if (err) console.error(err);
  });
});

client.initialize();
