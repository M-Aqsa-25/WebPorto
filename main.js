
      // alert ("selamat datang di web porto");

      // let nama = prompt("siapa nama mu");

      // let konfirmasi = confirm("apa kamu ingin membuka web ini");
      let nama;
      let h1 = document.getElementById("nama");

      if (nama){
            h1.textContent = 'Profil ' + nama;
      } else {
            h1.textContent = 'Profil Saya'
      };

      let t1 = document.getElementById("tombol");
      t1.onmouseover = function() {
            t1.style.backgroundColor = "red";
            t1.style.color = "black"; 
      };
      let o1 = document.getElementById("tombol");
      o1.onmouseout = function(){
            t1.style.backgroundColor = "";
            t1.style.color = "";
      };
      // if (konfirmasi){
      // alert("anda sudah masuk " + nama);
      // } else {
      // alert("anda tidak mau masuk")    
      // }

      let daftarlink = document.querySelectorAll(".linkProyek");
      for(let link of daftarlink){
            link.onclick = function(event) {
                  let lanjut = confirm("Tindakan ini akan membuat berpindah halaman. Apakah anda yakin?");

                  if (!lanjut){
                        event.preventDefault();
                  }
            };
      }

      function updatejam(){
            let sekarang = new Date();
            let jam = String(sekarang.getHours()).padStart(2, '0');
            let menit = String(sekarang.getMinutes()).padStart(2, '0');
            let detik = String(sekarang.getSeconds()).padStart(2, '0');
      
            let elemenJam = document.getElementById("jamTerminal");
            if (elemenJam){
                  elemenJam.textContent = `[${jam}:${menit}:${detik}]`;
            }
 
      }
      updatejam();

      setInterval(updatejam, 1000);

      let formKontak = document.getElementById("formKontak");
      if (formKontak) { 
            formKontak.onsubmit = function (event) {
            event.preventDefault(); 
            let isiNama = document.getElementById("nama").value;
            let isiPesan = document.getElementById("pesan").value;
            let kotakHasil = document.getElementById("pesanForm");

            if (isiNama === "" || isiPesan === "") {
                  kotakHasil.textContent = "Semua kolom wajib diisi ya!";
                  kotakHasil.style.color = "#dc2626";
            } else {
                  kotakHasil.textContent = "Terima kasih " + isiNama + ", pesanmu sudah terkirim!";
                  kotakHasil.style.color = "#16a34a";
            }
    };
}
let kotakPesan = document.getElementById("pesan");
if (kotakPesan) {
    kotakPesan.oninput = function(){
        let jumlah = kotakPesan.value.length;
        document.getElementById("jumlahKarakter").textContent = jumlah + " karakter";
    };
}

let daftarKeahlian = [
    "Design Jaringan",
    "Instalasi Jaringan",
    "Pemrograman Dasar (C & Python)",
    "Pengembangan Web Dasar"
];

let isiList = "";
for (let i = 0; i < daftarKeahlian.length; i++) {
    isiList += "<li>" + daftarKeahlian[i] + "</li>";
}

let elemenKeahlian = document.getElementById("listKeahlian");
if (elemenKeahlian) {
    elemenKeahlian.innerHTML = isiList;
}