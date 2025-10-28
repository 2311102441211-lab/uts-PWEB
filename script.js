document.getElementById("studentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Ambil nilai input
  const nama = document.getElementById("nama").value;
  const nim = document.getElementById("nim").value;
  const semester = document.getElementById("semester").value;
  const prodi = document.getElementById("prodi").value;
  const email = document.getElementById("email").value;

  // Ambil tabel dan buat baris baru
  const table = document.getElementById("dataTable").getElementsByTagName("tbody")[0];
  const newRow = table.insertRow();

  // Tambahkan sel data
  newRow.insertCell(0).innerText = nama;
  newRow.insertCell(1).innerText = nim;
  newRow.insertCell(2).innerText = semester;
  newRow.insertCell(3).innerText = prodi;
  newRow.insertCell(4).innerText = email;

  // Kosongkan form setelah disubmit
  document.getElementById("studentForm").reset();
});
