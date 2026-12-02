import type { Category, Product } from "../domain/models";
import {resolveProductImages} from "./editorial";
export const categories: Category[] = [
  {
    "id": "computacion",
    "name": "Computación"
  },
  {
    "id": "audio",
    "name": "Audio"
  },
  {
    "id": "telefonia",
    "name": "Telefonía"
  },
  {
    "id": "perifericos",
    "name": "Periféricos"
  },
  {
    "id": "electronica",
    "name": "Electrónica"
  },
  {
    "id": "accesorios",
    "name": "Accesorios"
  }
];
const baseProducts: Product[] = [
  {
    "id": "notebook-14",
    "slug": "notebook-14",
    "name": "Notebook 14 pulgadas",
    "categoryId": "computacion",
    "description": "Equipo portátil para estudio y trabajo",
    "priceCLP": 549990,
    "availability": "available",
    "featured": true,
    "images": [
      {
        "src": "/images/notebook-14.svg",
        "alt": "Ilustración de Notebook 14 pulgadas",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/notebook-14-detail.svg",
        "alt": "Vista alternativa ilustrativa de Notebook 14 pulgadas",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "16 GB RAM"
      },
      {
        "label": "Característica adicional",
        "value": "512 GB SSD"
      }
    ]
  },
  {
    "id": "monitor-27",
    "slug": "monitor-27",
    "name": "Monitor IPS 27 pulgadas",
    "categoryId": "computacion",
    "description": "Pantalla de escritorio con imagen nítida",
    "priceCLP": 239990,
    "availability": "available",
    "featured": false,
    "images": [
      {
        "src": "/images/monitor-27.svg",
        "alt": "Ilustración de Monitor IPS 27 pulgadas",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/monitor-27-detail.svg",
        "alt": "Vista alternativa ilustrativa de Monitor IPS 27 pulgadas",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "27 pulgadas"
      },
      {
        "label": "Característica adicional",
        "value": "QHD IPS"
      }
    ]
  },
  {
    "id": "mini-pc",
    "slug": "mini-pc",
    "name": "Mini PC compacto",
    "categoryId": "computacion",
    "description": "Computador compacto para oficina",
    "priceCLP": 329990,
    "availability": "limited",
    "featured": false,
    "images": [
      {
        "src": "/images/mini-pc.svg",
        "alt": "Ilustración de Mini PC compacto",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/mini-pc-detail.svg",
        "alt": "Vista alternativa ilustrativa de Mini PC compacto",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "16 GB RAM"
      },
      {
        "label": "Característica adicional",
        "value": "256 GB SSD"
      }
    ]
  },
  {
    "id": "ssd-1tb",
    "slug": "ssd-1tb",
    "name": "SSD NVMe 1 TB",
    "categoryId": "computacion",
    "description": "Almacenamiento rápido para equipos compatibles",
    "priceCLP": 79990,
    "availability": "available",
    "featured": false,
    "images": [
      {
        "src": "/images/ssd-1tb.svg",
        "alt": "Ilustración de SSD NVMe 1 TB",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/ssd-1tb-detail.svg",
        "alt": "Vista alternativa ilustrativa de SSD NVMe 1 TB",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "1 TB"
      },
      {
        "label": "Característica adicional",
        "value": "PCIe 4.0"
      }
    ]
  },
  {
    "id": "audifonos-anc",
    "slug": "audifonos-anc",
    "name": "Audífonos inalámbricos ANC",
    "categoryId": "audio",
    "description": "Escucha música con cancelación activa de ruido",
    "priceCLP": 129990,
    "availability": "available",
    "featured": true,
    "images": [
      {
        "src": "/images/audifonos-anc.svg",
        "alt": "Ilustración de Audífonos inalámbricos ANC",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/audifonos-anc-detail.svg",
        "alt": "Vista alternativa ilustrativa de Audífonos inalámbricos ANC",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "Bluetooth 5.3"
      },
      {
        "label": "Característica adicional",
        "value": "40 h de autonomía"
      }
    ]
  },
  {
    "id": "earbuds",
    "slug": "earbuds",
    "name": "Audífonos True Wireless",
    "categoryId": "audio",
    "description": "Audio compacto para llevar",
    "priceCLP": 59990,
    "availability": "available",
    "featured": false,
    "images": [
      {
        "src": "/images/earbuds.svg",
        "alt": "Ilustración de Audífonos True Wireless",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/earbuds-detail.svg",
        "alt": "Vista alternativa ilustrativa de Audífonos True Wireless",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "Bluetooth 5.3"
      },
      {
        "label": "Característica adicional",
        "value": "Estuche de carga"
      }
    ]
  },
  {
    "id": "parlante",
    "slug": "parlante",
    "name": "Parlante portátil Bluetooth",
    "categoryId": "audio",
    "description": "Sonido portátil para interiores y exteriores",
    "priceCLP": 89990,
    "availability": "limited",
    "featured": false,
    "images": [
      {
        "src": "/images/parlante.svg",
        "alt": "Ilustración de Parlante portátil Bluetooth",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/parlante-detail.svg",
        "alt": "Vista alternativa ilustrativa de Parlante portátil Bluetooth",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "Bluetooth"
      },
      {
        "label": "Característica adicional",
        "value": "12 h de autonomía"
      }
    ]
  },
  {
    "id": "microfono",
    "slug": "microfono",
    "name": "Micrófono USB",
    "categoryId": "audio",
    "description": "Micrófono para reuniones y grabaciones",
    "priceCLP": 49990,
    "availability": "unavailable",
    "featured": false,
    "images": [
      {
        "src": "/images/microfono.svg",
        "alt": "Ilustración de Micrófono USB",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/microfono-detail.svg",
        "alt": "Vista alternativa ilustrativa de Micrófono USB",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "USB-C"
      },
      {
        "label": "Característica adicional",
        "value": "Patrón cardioide"
      }
    ]
  },
  {
    "id": "smartphone-5g",
    "slug": "smartphone-5g",
    "name": "Smartphone 5G",
    "categoryId": "telefonia",
    "description": "Teléfono móvil para uso cotidiano",
    "priceCLP": 329990,
    "availability": "available",
    "featured": true,
    "images": [
      {
        "src": "/images/smartphone-5g.svg",
        "alt": "Ilustración de Smartphone 5G",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/smartphone-5g-detail.svg",
        "alt": "Vista alternativa ilustrativa de Smartphone 5G",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "128 GB"
      },
      {
        "label": "Característica adicional",
        "value": "5G"
      }
    ]
  },
  {
    "id": "smartphone-lite",
    "slug": "smartphone-lite",
    "name": "Smartphone Lite",
    "categoryId": "telefonia",
    "description": "Teléfono ligero y práctico",
    "priceCLP": 159990,
    "availability": "available",
    "featured": false,
    "images": [
      {
        "src": "/images/smartphone-lite.svg",
        "alt": "Ilustración de Smartphone Lite",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/smartphone-lite-detail.svg",
        "alt": "Vista alternativa ilustrativa de Smartphone Lite",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "64 GB"
      },
      {
        "label": "Característica adicional",
        "value": "4G"
      }
    ]
  },
  {
    "id": "smartphone-pro",
    "slug": "smartphone-pro",
    "name": "Smartphone Pro",
    "categoryId": "telefonia",
    "description": "Teléfono de alto rendimiento",
    "priceCLP": 599990,
    "availability": "limited",
    "featured": false,
    "images": [
      {
        "src": "/images/smartphone-pro.svg",
        "alt": "Ilustración de Smartphone Pro",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/smartphone-pro-detail.svg",
        "alt": "Vista alternativa ilustrativa de Smartphone Pro",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "256 GB"
      },
      {
        "label": "Característica adicional",
        "value": "OLED"
      }
    ]
  },
  {
    "id": "smartphone-plus",
    "slug": "smartphone-plus",
    "name": "Smartphone Plus",
    "categoryId": "telefonia",
    "description": "Pantalla amplia para contenido",
    "priceCLP": 449990,
    "availability": "unavailable",
    "featured": false,
    "images": [
      {
        "src": "/images/smartphone-plus.svg",
        "alt": "Ilustración de Smartphone Plus",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/smartphone-plus-detail.svg",
        "alt": "Vista alternativa ilustrativa de Smartphone Plus",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "256 GB"
      },
      {
        "label": "Característica adicional",
        "value": "6.7 pulgadas"
      }
    ]
  },
  {
    "id": "teclado-mecanico",
    "slug": "teclado-mecanico",
    "name": "Teclado mecánico RGB",
    "categoryId": "perifericos",
    "description": "Teclado compacto para escribir",
    "priceCLP": 79990,
    "availability": "available",
    "featured": true,
    "images": [
      {
        "src": "/images/teclado-mecanico.svg",
        "alt": "Ilustración de Teclado mecánico RGB",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/teclado-mecanico-detail.svg",
        "alt": "Vista alternativa ilustrativa de Teclado mecánico RGB",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "Switches mecánicos"
      },
      {
        "label": "Característica adicional",
        "value": "USB-C"
      }
    ]
  },
  {
    "id": "mouse-ergonomico",
    "slug": "mouse-ergonomico",
    "name": "Mouse inalámbrico ergonómico",
    "categoryId": "perifericos",
    "description": "Ratón cómodo para jornadas largas",
    "priceCLP": 29990,
    "availability": "available",
    "featured": false,
    "images": [
      {
        "src": "/images/mouse-ergonomico.svg",
        "alt": "Ilustración de Mouse inalámbrico ergonómico",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/mouse-ergonomico-detail.svg",
        "alt": "Vista alternativa ilustrativa de Mouse inalámbrico ergonómico",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "1600 DPI"
      },
      {
        "label": "Característica adicional",
        "value": "2.4 GHz"
      }
    ]
  },
  {
    "id": "webcam-hd",
    "slug": "webcam-hd",
    "name": "Webcam Full HD",
    "categoryId": "perifericos",
    "description": "Cámara para videollamadas",
    "priceCLP": 39990,
    "availability": "limited",
    "featured": false,
    "images": [
      {
        "src": "/images/webcam-hd.svg",
        "alt": "Ilustración de Webcam Full HD",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/webcam-hd-detail.svg",
        "alt": "Vista alternativa ilustrativa de Webcam Full HD",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "1080p"
      },
      {
        "label": "Característica adicional",
        "value": "Micrófono integrado"
      }
    ]
  },
  {
    "id": "mousepad",
    "slug": "mousepad",
    "name": "Mousepad de escritorio",
    "categoryId": "perifericos",
    "description": "Superficie amplia para periféricos",
    "priceCLP": 14990,
    "availability": "available",
    "featured": false,
    "images": [
      {
        "src": "/images/mousepad.svg",
        "alt": "Ilustración de Mousepad de escritorio",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/mousepad-detail.svg",
        "alt": "Vista alternativa ilustrativa de Mousepad de escritorio",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "800 × 300 mm"
      },
      {
        "label": "Característica adicional",
        "value": "Base antideslizante"
      }
    ]
  },
  {
    "id": "esp32",
    "slug": "esp32",
    "name": "Placa de desarrollo ESP32",
    "categoryId": "electronica",
    "description": "Placa para prototipos conectados",
    "priceCLP": 12990,
    "availability": "available",
    "featured": true,
    "images": [
      {
        "src": "/images/esp32.svg",
        "alt": "Ilustración de Placa de desarrollo ESP32",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/esp32-detail.svg",
        "alt": "Vista alternativa ilustrativa de Placa de desarrollo ESP32",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "Wi-Fi y Bluetooth"
      },
      {
        "label": "Característica adicional",
        "value": "GPIO"
      }
    ]
  },
  {
    "id": "arduino",
    "slug": "arduino",
    "name": "Placa de desarrollo compatible Uno",
    "categoryId": "electronica",
    "description": "Controlador para proyectos electrónicos",
    "priceCLP": 19990,
    "availability": "available",
    "featured": false,
    "images": [
      {
        "src": "/images/arduino.svg",
        "alt": "Ilustración de Placa de desarrollo compatible Uno",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/arduino-detail.svg",
        "alt": "Vista alternativa ilustrativa de Placa de desarrollo compatible Uno",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "ATmega328P"
      },
      {
        "label": "Característica adicional",
        "value": "5 V"
      }
    ]
  },
  {
    "id": "sensor",
    "slug": "sensor",
    "name": "Sensor ambiental digital",
    "categoryId": "electronica",
    "description": "Módulo para medir temperatura y humedad",
    "priceCLP": 8990,
    "availability": "limited",
    "featured": false,
    "images": [
      {
        "src": "/images/sensor.svg",
        "alt": "Ilustración de Sensor ambiental digital",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/sensor-detail.svg",
        "alt": "Vista alternativa ilustrativa de Sensor ambiental digital",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "I2C"
      },
      {
        "label": "Característica adicional",
        "value": "3.3 V"
      }
    ]
  },
  {
    "id": "multimetro",
    "slug": "multimetro",
    "name": "Multímetro digital",
    "categoryId": "electronica",
    "description": "Instrumento de medición eléctrica",
    "priceCLP": 24990,
    "availability": "available",
    "featured": false,
    "images": [
      {
        "src": "/images/multimetro.svg",
        "alt": "Ilustración de Multímetro digital",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/multimetro-detail.svg",
        "alt": "Vista alternativa ilustrativa de Multímetro digital",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "Voltaje y resistencia"
      },
      {
        "label": "Característica adicional",
        "value": "Pantalla LCD"
      }
    ]
  },
  {
    "id": "hub-usbc",
    "slug": "hub-usbc",
    "name": "Hub USB-C 6 en 1",
    "categoryId": "accesorios",
    "description": "Adaptador multipuerto para notebooks",
    "priceCLP": 39990,
    "availability": "available",
    "featured": true,
    "images": [
      {
        "src": "/images/hub-usbc.svg",
        "alt": "Ilustración de Hub USB-C 6 en 1",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/hub-usbc-detail.svg",
        "alt": "Vista alternativa ilustrativa de Hub USB-C 6 en 1",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "HDMI"
      },
      {
        "label": "Característica adicional",
        "value": "USB 3.0"
      }
    ]
  },
  {
    "id": "cargador-usbc",
    "slug": "cargador-usbc",
    "name": "Cargador USB-C 65 W",
    "categoryId": "accesorios",
    "description": "Adaptador compacto de alimentación",
    "priceCLP": 34990,
    "availability": "available",
    "featured": false,
    "images": [
      {
        "src": "/images/cargador-usbc.svg",
        "alt": "Ilustración de Cargador USB-C 65 W",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/cargador-usbc-detail.svg",
        "alt": "Vista alternativa ilustrativa de Cargador USB-C 65 W",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "65 W"
      },
      {
        "label": "Característica adicional",
        "value": "USB Power Delivery"
      }
    ]
  },
  {
    "id": "cable-usbc",
    "slug": "cable-usbc",
    "name": "Cable USB-C trenzado",
    "categoryId": "accesorios",
    "description": "Cable de conexión y carga",
    "priceCLP": 9990,
    "availability": "available",
    "featured": false,
    "images": [
      {
        "src": "/images/cable-usbc.svg",
        "alt": "Ilustración de Cable USB-C trenzado",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/cable-usbc-detail.svg",
        "alt": "Vista alternativa ilustrativa de Cable USB-C trenzado",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "2 m"
      },
      {
        "label": "Característica adicional",
        "value": "USB-C"
      }
    ]
  },
  {
    "id": "soporte",
    "slug": "soporte",
    "name": "Soporte ajustable para notebook",
    "categoryId": "accesorios",
    "description": "Base de escritorio ajustable",
    "priceCLP": 27990,
    "availability": "unavailable",
    "featured": false,
    "images": [
      {
        "src": "/images/soporte.svg",
        "alt": "Ilustración de Soporte ajustable para notebook",
        "width": 640,
        "height": 480
      },
      {
        "src": "/images/soporte-detail.svg",
        "alt": "Vista alternativa ilustrativa de Soporte ajustable para notebook",
        "width": 640,
        "height": 480
      }
    ],
    "specifications": [
      {
        "label": "Característica principal",
        "value": "Aluminio"
      },
      {
        "label": "Característica adicional",
        "value": "Altura regulable"
      }
    ]
  }
];
export const products: Product[] = baseProducts.map(resolveProductImages);
export function getProduct(slug:string):Product|undefined {return products.find(p=>p.slug===slug);}
