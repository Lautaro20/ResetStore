import SamsungA17 from "../assets/ImagenesSamsung/Samsunga17.png"
import SamsungA26 from "../assets/ImagenesSamsung/Samsunga26.png"
import SamsungS25FE from "../assets/ImagenesSamsung/Samsungs25Fe.png"
import SamsungS26Ultra from "../assets/ImagenesSamsung/Samsungs26Ultra.png"
import SamsungZFold from "../assets/ImagenesSamsung/SamsungzFold.png"

export const Samsung = [
  {
    nombre: "Samsung Galaxy A17",
    precio: 250,
    imagen: SamsungA17,
    gama: "Económica",
    caracteristicas: {
      camara_frontal: "13 MP",
      camara_trasera: "50 MP + 5 MP + 2 MP",
      bateria: "5000 mAh",
      ram: "6 GB",
      almacenamiento: "128 GB",
      procesador: "Exynos 1380",
      tamaño_pantalla: "6.6 PLS LCD 90Hz",
      conectividad: "4G, WiFi 5"
    }
  },
  {
    nombre: "Samsung Galaxy A26 5G",
    precio: 350,
    imagen: SamsungA26,
    gama: "Media",
    caracteristicas: {
      camara_frontal: "16 MP",
      camara_trasera: "50 MP + 8 MP + 2 MP",
      bateria: "5000 mAh",
      ram: "8 GB",
      almacenamiento: "256 GB",
      procesador: "Exynos 1480",
      tamaño_pantalla: "6.7 AMOLED 120Hz",
      conectividad: "5G, WiFi 6"
    }
  },
  {
    nombre: "Samsung Galaxy S25 FE 5G",
    precio: 800,
    imagen: SamsungS25FE,
    gama: "Media Premium",
    caracteristicas: {
      camara_frontal: "32 MP",
      camara_trasera: "50 MP + 12 MP + 8 MP",
      bateria: "4700 mAh",
      ram: "12 GB",
      almacenamiento: "256 GB / 512 GB",
      procesador: "Exynos 2400",
      tamaño_pantalla: "6.7 AMOLED 120Hz",
      conectividad: "5G, WiFi 6E"
    }
  },
  {
    nombre: "Samsung Galaxy S26 Ultra 5G",
    precio: 1400,
    imagen: SamsungS26Ultra,
    gama: "Alta",
    caracteristicas: {
      camara_frontal: "12 MP",
      camara_trasera: "200 MP + 50 MP + 50 MP + 10 MP",
      bateria: "5500 mAh",
      ram: "16 GB",
      almacenamiento: "512 GB / 1 TB",
      procesador: "Snapdragon 8 Gen 5",
      tamaño_pantalla: "6.8 AMOLED LTPO 144Hz",
      conectividad: "5G, WiFi 7"
    }
  },
  {
    nombre: "Samsung Galaxy Z Fold 6",
    precio: 1600,
    imagen: SamsungZFold,
    gama: "Ultra Premium",
    caracteristicas: {
      camara_frontal: "10 MP (externa) + 4 MP (interna)",
      camara_trasera: "50 MP + 12 MP + 10 MP",
      bateria: "4800 mAh",
      ram: "12 GB",
      almacenamiento: "512 GB / 1 TB",
      procesador: "Snapdragon 8 Gen 3",
      tamaño_pantalla: "7.6 AMOLED plegable 120Hz",
      conectividad: "5G, WiFi 6E"
    }
  }
]