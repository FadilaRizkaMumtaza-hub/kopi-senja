const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxvAqGO14LtrHA3YYavACaDxyq8pRkTLYcbmkQe2GGUj-Dznr3lIcmoy-QDcsCj6AYB/exec';

function kirimForm(form, namaSheet) {
  const data = new URLSearchParams(new FormData(form));
  data.append('sheet', namaSheet);

  fetch(GOOGLE_SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: data })
    .then(() => {
      alert('Pesanan berhasil dikirim! Data telah tersimpan.');
      form.reset();
    })
    .catch(() => alert('Terjadi kesalahan, silakan coba lagi.'));
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('formAcara').addEventListener('submit', function (e) {
    e.preventDefault();
    kirimForm(this, 'Pemesanan Acara');
  });
  document.getElementById('formOnline').addEventListener('submit', function (e) {
    e.preventDefault();
    kirimForm(this, 'Pemesanan Online');
  });
});
