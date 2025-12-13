const input = require('prompt-sync')({sigint: true})

const nama = input("Masukkan nama: ")
const umur = Number(input("Masukkan umur: "))

if (umur < 21) {
    console.log(`Maaf ${nama}, umur kamu kuramg 4 tahun lagi`)
} else {
    console.log("Selamat datang")
}