const input = require('prompt-sync')({sigint: true})

const nama = input("Masukkan nama: ")
const umur = Number(input("Masukkan umur: "))
const uang = Number(input("Masukkan Uang: "))

if (umur < 21) {
    console.log(`Maaf ${nama}, umur kamu kuramg 4 tahun lagi`)
} else if(uang < 500000){
    console.log(`Maaf ${nama}, uang kamu cuman ${uang}, ribu, datang lagi lain kali`)
} else {
    console.log(`Selamat Datang, ${nama}`)
}