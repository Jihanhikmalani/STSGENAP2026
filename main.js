// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// GANTI DENGAN FIREBASE CONFIG ANDA
const firebaseConfig = {
  apiKey: "AIzaSyA2uMQ-SO6cfFcAmoKbaBNDh_N34TYU68o",
  authDomain: "insancemerlang-c6ff2.firebaseapp.com",
  projectId: "insancemerlang-c6ff2",
  storageBucket: "insancemerlang-c6ff2.firebasestorage.app",
  messagingSenderId: "996228614767",
  appId: "1:996228614767:web:715bac465789728e9b9b9a"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)
const dataguruCollection = collection(db, "dataguru")

// fungsi untuk menampilkan daftar barang
export async function tampilkanDaftarDataGuru() {
  // ambil snapshot data dari koleksi barang
  const snapshot = await getDocs(dataguruCollection)
  
  // ambil elemen tabel data
  const tabel = document.getElementById("tabelData")
  
  // kosongkan isi tabel
  tabel.innerHTML = ""
  
  // loop setiap dokumen dalam snapshot 
  snapshot.forEach((doc) => {
    // variabel untuk menyimpan data
    const data = doc.data()
    const id = doc.id
    
    // buat elemen baris baru
    const baris = document.createElement("tr")
    const kolomNip = document.createElement('td')
    kolomNip.textContent = tabel.rows.length+1
    
    // buat elemen kolom untuk NIS
    const kolomNama = document.createElement("td")
    kolomNama.textContent = data.nama
    
    // buat elemen kolom untuk nama
    const kolomJeniskelamin = document.createElement("td")
    kolomJeniskelamin.textContent = data.jeniskelamin
    
    //bual elemen kolom untuk kelas
    const kolomTgllahir = document.createElement("td")
    kolomTgllahir.textContent = data.tgllahir
    
    // buat elemen kolom untuk aksi
    const kolomMapel = document.createElement("td")
    kolomMapel.textContent = data.mapel
    
    const kolomAlamat = document.createComment("td")
    kolomAlamat.textContent = data.alamat
    
    const kolomNotlpn = document.createComment("td")
    kolomNotlpn.textContent = data.notlpn
    
    const kolomEmail = document.createComment("td")
    kolomEmail.textContent = data.email
    
    const kolomPendidikanTerrakhir = document.createComment("td")
    kolomPendidikanTerakhir.createComment = data.pendidikanterakhir 
    
    
    
    //buat tombol edit
    const tombolEdit = document.createElement("a")
    tombolEdit.textContent = "edit"
    tombolEdit.href = "edit.html?id=" + id
    tombolEdit.className = "button edit"
    
    //buat tombol hapus
    const tombolHapus = document.createElement("button")
    tombolHapus.textContent = "Hapus"
    tombolHapus.className = "button delete"
    tombolHapus.onclick = async () => {
      await hapusDataGuru(id)
    }
    
    //tambahkan elemen ke dalam kolom Aksi
    kolomAksi.appendChild(tombolEdit)
    kolomAksi.appendChild(tombolHapus)
    
    //tambah kolom ke dalam baris
    baris.appendChild(kolomNip)
    baris.appendChild(kolomNama)
    baris.appendChild(kolomJeniskelamin)
    baris.appendChild(kolomTgllahie)
    baris.appendChild(kolomMapel)
    baris.appendChild(kolomAlamat)
    baris.appendChild(kolomNotlpn)
    baris.appendChild(kolomEmail)
    baris.appendChild(kolomPendidikanTerakhir)
    
    
    
    //tambahkan baris ke dalam tabel
    tabel.appendChild(baris)
  })
}

//fungsi untuk menambah data siswa
export async function tambahDataGuru() {
  //ambil nilai dari form
  const nip = document.getElementById('nip').value
  const nama = document.getElementById('nama').value
  const jeniskelamin = document.getElementById('jeniskelamin').value
  const tgllahir = document.getElementById('tgllahir').value
  const mapel = document.getElementById('mapel').value
  const alamat = document.getElementById('alamat').value
  const notlpn = document.getElementById('notlpn')
  const email = document.getElementById('email').value
  const pendidikanterakhir = document.getElementById('pendidikan-terakhir').value
  
  
  
  //tambahkan data ke firestore
  await addDoc(guruCollection, {
    nip: nip,
    nama: nama,
    jeniskelamin: jeniskelamin,
    tgllahir: tgllahir,
    mapel: mapel,
    alamat: alamat,
    notlpn: notlpn,
    email: email,
    pendidikanterakhir: pendidikanterakhir
  })
  
  //alihkan ke halaman daftar siswa
  window.location.href = 'daftar.html'
}

//fungsi untuk menghapus daftar siswa
export async function hapusGuru(id) {
  //konfrimasi sebelum menghapus
  if (!confirm("yakin ingin menghapus data guru?")) return
  //menghapus dokumen siswa berdasarkan id
  await deleteDoc(doc(db, "guru", id))
  //refsesh daftar siswa
  await tampilkanDaftarGuru()
  
}

// fungsi untuk mengambil data siswa berdasarkan id
export async function ambilDataGuru(id) {
  const docRef = doc(db, "guru", id)
  const docSnap = await getDoc(docRef)
  
  return await docSnap.data()
}

// fungsi untuk mengubah data siswa
export async function ubahDataGuru(id, nip, nama, jeniskelamin, tgllahir, mapel, alamat, notlpn, email, pendidikanterakhir) {
  await updateDoc(doc(db, "guru", id), {
    nip: nip,
    nama: nama,
    jeniskelamin: jeniskelamin,
    tgllahir: tgllahir,
    mapel: mapel,
    alamat: alamat,
    notlpn: notlpn,
    email: email,
    pendidikanterakhir: pendidikanterakhir
  })
  
  // alihkan ke halaman daftar siswa 
  window. location. href = 'daftar.html'
}
