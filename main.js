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
const guruCollection = collection(db, "guru")

export async function tampilkanDaftarGuru() {
  // ambil snapshot data dari koleksi barang
  const snapshot = await getDocs(guruCollection)
  
  // ambil element tabel data
  const tabel = document.getElementById("tabelData")
  
  //kosongkan isi tablel 
  tabel.innerHTML = ""
  
  //loop setiap dokumen dalam snapshot
  snapshot.forEach((doc) => {
    // variabel untuk menyimpan data 
    const data = doc.data()
    const id = doc.id
    
    // buat element baris baru
    const baris = document.createElement("tr")
    
    //buat element kolom untuk nama barang 
    const kolomNip = document.createElement("td")
    kolomNip.textContent = data.nip
    
    //buat element kolom untuk harga
    const kolomNama = document.createElement("td")
    kolomNama.textContent = data.nama
    
    // buat kolom stok
    const kolomJeniskelamin = document.createElement("td")
    kolomJeniskelamin.textContent = data.jeniskelamin
    
    const kolomTgllahir = document.createElement("td")
    kolomTgllahir.textContent = data.tgllahir
    
    const kolomMapel = document.createElement("td")
    kolomMapel.textContent = data.mapel 
    
    const kolomAlamat = document.createElement("td")
    kolomAlamat.textContent = data.alamat
    
    const kolomNotlpn =document.createElement("td")
    kolomNotlpn.textContent= data.notlpn 
    
    const kolomEmail = document.createElement("td")
    kolomEmail.textContent = data.email 
    
    const  kolomPendidikanterakhir = document.createElement("td")
    kolomPendidikanterakhir.textContent= data.pendidikanterakhir
    // buat element kolom untuk Aksi
    const kolomAksi = document.createElement("td")
    
    // buat tombol edit
    const tombolEdit = document.createElement("a")
    tombolEdit.textContent = "Edit"
    tombolEdit.href = "edit.html?id=" + id
    tombolEdit.className = "button edit"
    
    //buat tombol hapus
    const tombolHapus = document.createElement("button")
    tombolHapus.textContent = "Hapus"
    tombolHapus.className = "button delete"
    tombolHapus.onclick = async () => {
      await hapusGuru(id)
    }
    
    //tambahkan element ke dalam kolom aksi
    kolomAksi.appendChild(tombolEdit)
    kolomAksi.appendChild(tombolHapus)
    
    //tambah kolom kedalam baris
    baris.appendChild(kolomNip)
    baris.appendChild(kolomNama)
    baris.appendChild(kolomJeniskelamin)
    baris.appendChild(kolomTgllahir)
    baris.appendChild(kolomMapel)
    baris.appendChild(kolomAlamat)
    baris.appendChild(kolomNotlpn)
    baris.appendChild(kolomEmail)
    baris.appendChild(kolomPendidikanterakhir)
    baris.appendChild(kolomAksi)
    
    //tambahkan baris kedalam tabel
    tabel.appendChild(baris)
  })
}

//fungsi untuk menambahkan data guru
export async function tambahDataGuru() {
  //ambil nilai dari form
  const nip = document.getElementById('nip').value
      const nama = document.getElementById('nama').value
      const jeniskelamin = document.getElementById('jeniskelamin').value 
      const tgllahir = document.getElementById('tgllahir').value 
      const mapel = document.getElementById('mapel').value
      const alamat = document.getElementById('alamat').value 
      const notlpn = document.getElementById('notlpn').value 
      const email = document.getElementById('email').value 
      const pendidikanterakhir = document.getElementById('pendidikanterakhir').value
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
  
  //alihkan ke halaman daftar guru
  window.location.href = 'daftar.html'
}

//fungsi untuk menghapus data gu
export async function hapusGuru(id) {
  if (!confirm("yakin ingin menghapus data ini?")) return
  //menghapus dokumen barang berdasarkan id
  await deleteDoc(doc(db, "guru", id))
  
  // refresh data guru
  await tampilkanDaftarGuru()
}


//fungsi untuk menampilkan data barang berdasarkan id
export async function ambilDataGuru(id) {
  const docRef = doc(db, "guru", id)
  const docSnap = await getDoc(docRef)
  
  return await docSnap.data()
}

//fiungsi untuk mengubah data barang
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
  
  //alihlkan ke halaman daftar guru
  window.location.href = 'daftar.html'
  // Tab to edit
}