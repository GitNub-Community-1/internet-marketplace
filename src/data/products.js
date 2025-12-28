export const products = [
  {
    id: 1,
    name: 'PC Ultra Pro',
    category: 'gaming',
    price: 45000,
    image: '/Materials/5368636913469820041_121.jpg',
    images: ['/Materials/5368636913469820041_121.jpg'],
    rating: 4.9,
    reviews: 324,
    stock: 5,
    description: 'Суперигровой ПК с самыми новейшими комплектующими для экстремального гейминга',
    specs: {
      cpu: 'Intel Core i9-13900KS (24 ядра, 32 потока, Turbo Boost до 6.2 ГГц)',
      gpu: 'NVIDIA GeForce RTX 4090 (24 ГБ GDDR6X)',
      ram: '64 ГБ DDR5 6000 МГц (2x32 ГБ, четырехканальный режим)',
      ssd: '2 ТБ M.2 NVMe PCIe 4.0',
      motherboard: 'ASUS ROG MAXIMUS Z790',
      cooling: 'Жидкостное охлаждение 360мм с RGB подсветкой (TDP 250W)',
      psu: '1200 Вт (80 Plus Platinum)',
      case: 'Full-Tower Mesh Black (Закаленное стекло, RGB вентиляторы)',
      monitor: '32" ASUS PG32UQX (IPS, 144 Гц, 4K, 1 мс)',
      os: 'Windows 11 Pro (Pre-installed)'
    }
  },
  {
    id: 2,
    name: 'PC Optima Pro',
    category: 'gaming',
    price: 28000,
    image: '/Materials/5368636913469820041_121.jpg',
    images: ['/Materials/5368636913469820041_121.jpg'],
    rating: 4.8,
    reviews: 256,
    stock: 8,
    description: 'Отличный выбор для гейминга с отличным соотношением цены и производительности',
    specs: {
      cpu: 'AMD Ryzen 7 7700X (8 ядер, 16 потоков, Turbo Boost до 5.4 ГГц)',
      gpu: 'NVIDIA GeForce RTX 3080 Ti (12 ГБ GDDR6X)',
      ram: '32 ГБ DDR5 5600 МГц (2x16 ГБ, двухканальный режим)',
      ssd: '1 ТБ M.2 NVMe PCIe 4.0',
      motherboard: 'ASUS ROG STRIX X870-F',
      cooling: 'Башенный кулер 240мм с RGB подсветкой (TDP 200W)',
      psu: '850 Вт (80 Plus Gold)',
      case: 'Mid-Tower Mesh (Закаленное стекло, 4x120мм RGB вентиляторы)',
      monitor: '27" LG 27GP850 (IPS, 165 Гц, 1440p, 1 мс)',
      os: 'Windows 11 Home (Pre-installed)'
    }
  },
  {
    id: 3,
    name: 'PC Budget Classic',
    category: 'office',
    price: 12800,
    image: '/Materials/5368636913469820041_121.jpg',
    images: ['/Materials/5368636913469820041_121.jpg'],
    rating: 4.6,
    reviews: 487,
    stock: 15,
    description: 'Надежный и экономичный ПК для офисной работы и повседневного использования',
    specs: {
      cpu: 'Intel Core i5-13400 (10 ядер, 16 потоков, Turbo Boost до 4.6 ГГц)',
      gpu: 'NVIDIA GeForce RTX 3060 (12 ГБ GDDR6)',
      ram: '16 ГБ DDR4 3200 МГц (2x8 ГБ, двухканальный режим)',
      ssd: '512 ГБ M.2 NVMe PCIe 3.0',
      motherboard: 'Chipset Intel B760M',
      cooling: 'Башенный кулер 120мм (TDP 130W)',
      psu: '650 Вт (80 Plus Bronze)',
      case: 'Mid-Tower (Сталь, 2x120мм вентиляторы)',
      monitor: '24" ASUS VP28U (TN, 60 Гц, 1080p)',
      os: 'Windows 10 Pro (Pre-installed)'
    }
  },
  {
    id: 4,
    name: 'PC Workstation Pro',
    category: 'workstation',
    price: 85000,
    image: '/Materials/5368636913469820041_121.jpg',
    images: ['/Materials/5368636913469820041_121.jpg'],
    rating: 4.95,
    reviews: 128,
    stock: 3,
    description: 'Профессиональная рабочая станция для рендеринга, 3D моделирования и научных вычислений',
    specs: {
      cpu: 'Intel Xeon W9-3495X (60 ядер, 120 потоков, Turbo Boost до 4.8 ГГц)',
      gpu: 'NVIDIA RTX 6000 Ada (48 ГБ GDDR6)',
      ram: '512 ГБ DDR5 5600 МГц (8x64 ГБ, восьмиканальный режим)',
      ssd: '4 ТБ M.2 NVMe PCIe 5.0',
      motherboard: 'ASUS Pro WS W790E-SAGE',
      cooling: 'Жидкостное охлаждение 480мм (TDP 300W)',
      psu: '3200 Вт (80 Plus Platinum)',
      case: 'Workstation Tower (4U, профессиональная сталь)',
      monitor: '43" Dell P4324Q (IPS, 60 Гц, 4K)',
      os: 'Ubuntu 22.04 Pro'
    }
  },
  {
    id: 5,
    name: 'PC Gaming Beast',
    category: 'gaming',
    price: 38000,
    image: '/Materials/5368636913469820041_121.jpg',
    images: ['/Materials/5368636913469820041_121.jpg'],
    rating: 4.85,
    reviews: 412,
    stock: 6,
    description: 'Мощный игровой ПК для высочайшей производительности в современных играх',
    specs: {
      cpu: 'AMD Ryzen 9 7950X3D (16 ядер, 32 потока, Turbo Boost до 5.7 ГГц)',
      gpu: 'NVIDIA GeForce RTX 4080 (16 ГБ GDDR6X)',
      ram: '48 ГБ DDR5 6400 МГц (2x24 ГБ, двухканальный режим)',
      ssd: '2 ТБ M.2 NVMe PCIe 4.0',
      motherboard: 'ASUS ROG CROSSHAIR X870-E',
      cooling: 'Жидкостное охлаждение 280мм с RGB подсветкой (TDP 280W)',
      psu: '1000 Вт (80 Plus Platinum)',
      case: 'Full-Tower Gaming (Закаленное стекло, 6x RGB вентиляторы)',
      monitor: '32" ASUS PG32UQ (IPS, 240 Гц, 1440p)',
      os: 'Windows 11 Home (Pre-installed)'
    }
  },
  {
    id: 6,
    name: 'PC Streaming Master',
    category: 'streaming',
    price: 35000,
    image: '/Materials/5368636913469820041_121.jpg',
    images: ['/Materials/5368636913469820041_121.jpg'],
    rating: 4.7,
    reviews: 189,
    stock: 7,
    description: 'Идеальный ПК для потокового вещания с максимальной производительностью',
    specs: {
      cpu: 'Intel Core i9-13900K (24 ядра, 32 потока, Turbo Boost до 5.8 ГГц)',
      gpu: 'NVIDIA GeForce RTX 4070 (12 ГБ GDDR6)',
      ram: '64 ГБ DDR5 6000 МГц (2x32 ГБ, четырехканальный режим)',
      ssd: '1 ТБ M.2 NVMe PCIe 4.0 + 2 ТБ HDD',
      motherboard: 'ASUS ROG STRIX Z790-F',
      cooling: 'Жидкостное охлаждение 360мм (TDP 250W)',
      psu: '1000 Вт (80 Plus Gold)',
      case: 'Mid-Tower Mesh (2x RGB вентиляторы спереди, 1x сзади)',
      monitor: '27" AOC CQ27G2 (VA, 165 Гц, 1440p)',
      os: 'Windows 11 Professional (Pre-installed)'
    }
  },
  {
    id: 7,
    name: 'PC Compact Lite',
    category: 'compact',
    price: 8500,
    image: '/Materials/5368636913469820041_121.jpg',
    images: ['/Materials/5368636913469820041_121.jpg'],
    rating: 4.5,
    reviews: 654,
    stock: 20,
    description: 'Компактный и легкий ПК идеален для путешествий и небольших помещений',
    specs: {
      cpu: 'Intel Core i7-13700U (14 ядер, 20 потоков, Turbo Boost до 5.0 ГГц)',
      gpu: 'Intel Iris Xe Graphics (80 EU)',
      ram: '16 ГБ LPDDR5 (встроенная)',
      ssd: '512 ГБ M.2 NVMe PCIe 4.0',
      motherboard: 'Встроенная (Asus)',
      cooling: 'Пассивное охлаждение',
      psu: '90 Вт (встроенный)',
      case: 'Mini-ITX Aluminum (Silver, 5 литров)',
      monitor: '21.5" Asus VA24EHE (VA, 60 Гц, 1080p)',
      os: 'Windows 11 Home (Pre-installed)'
    }
  },
  {
    id: 8,
    name: 'PC Office Essentials',
    category: 'office',
    price: 6500,
    image: '/Materials/5368636913469820041_121.jpg',
    images: ['/Materials/5368636913469820041_121.jpg'],
    rating: 4.4,
    reviews: 732,
    stock: 25,
    description: 'Надежный офисный ПК для работы и повседневных задач',
    specs: {
      cpu: 'Intel Core i5-12400 (6 ядер, 12 потоков, Turbo Boost до 4.4 ГГц)',
      gpu: 'Intel Integrated Graphics (UHD 730)',
      ram: '8 ГБ DDR4 3200 МГц (2x4 ГБ, двухканальный режим)',
      ssd: '256 ГБ M.2 NVMe PCIe 3.0',
      motherboard: 'Chipset Intel H670',
      cooling: 'Стандартный кулер с радиатором (TDP 65W)',
      psu: '400 Вт (80 Plus Bronze)',
      case: 'Mini-Tower (Пластик, 2x80мм вентилятора)',
      monitor: '24" LG 24UD58 (IPS, 60 Гц, 1080p)',
      os: 'Windows 11 Home (Pre-installed)'
    }
  },
  {
    id: 9,
    name: 'PC Premium Elite',
    category: 'gaming',
    price: 65000,
    image: '/Materials/5368636913469820043_120.jpg',
    images: ['/Materials/5368636913469820043_120.jpg'],
    rating: 4.92,
    reviews: 267,
    stock: 4,
    description: 'Премиум ПК высочайшего класса с удвоенной видеокартой для профессионального гейминга и VR',
    specs: {
      cpu: 'Intel Core i9-13900KF (24 ядра, 32 потока, Turbo Boost до 5.8 ГГц)',
      gpu: 'NVIDIA GeForce RTX 4090 (24 ГБ GDDR6X) + RTX 4070 (12 ГБ GDDR6)',
      ram: '128 ГБ DDR5 6400 МГц (4x32 ГБ, четырехканальный режим)',
      ssd: '4 ТБ M.2 NVMe PCIe 5.0 (Nraid 0)',
      motherboard: 'ASUS ROG MAXIMUS Z790 EXTREME',
      cooling: 'Жидкостное охлаждение 480мм с RGB (TDP 250W)',
      psu: '1600 Вт (80 Plus Platinum)',
      case: 'Full-Tower (Закаленное стекло, 8x RGB вентиляторов с контроллером)',
      monitor: '40" Dell UltraSharp UP4021Q (IPS, 60 Гц, 5K)',
      os: 'Windows 11 Pro (Pre-installed)'
    }
  },
  {
    id: 10,
    name: 'PC Server Enterprise',
    category: 'server',
    price: 180000,
    image: '/Materials/5368636913469820043_120.jpg',
    images: ['/Materials/5368636913469820043_120.jpg'],
    rating: 5.0,
    reviews: 42,
    stock: 2,
    description: 'Корпоративный сервер для больших вычислительных нагрузок, AI/ML приложений и виртуализации',
    specs: {
      cpu: '2x Intel Xeon Platinum 8490H (60 ядер, 120 потоков на ядро, Turbo до 4.0 ГГц)',
      gpu: '4x NVIDIA A100 (80 ГБ GDDR6 каждая)',
      ram: '1 ТБ DDR5 4800 МГц (16x64 ГБ, восьмиканальный режим)',
      ssd: '8 ТБ M.2 NVMe SSD (RAID 10) + 100 ТБ HDD (RAID 6)',
      motherboard: 'Supermicro X12DPI-NT',
      cooling: 'Жидкостное охлаждение на всех процессорах (TDP 700W)',
      psu: '6000 Вт (Platinum, Redundant PSU)',
      case: '4U Server Rack (профессиональная сталь)',
      monitor: 'KVM консоль с поддержкой IPMI',
      os: 'Ubuntu 22.04 Server LTS'
    }
  }
    ,
    {
      id: 11,
      name: 'NVIDIA GeForce RTX 4070 Ti (Component)',
      category: 'component',
      price: 22000,
      image: '/Materials/5368636913469820043_120.jpg',
      images: ['/Materials/5368636913469820043_120.jpg'],
      rating: 4.78,
      reviews: 134,
      stock: 10,
      description: 'Видеокарта для высокопроизводительного гейминга и креативных задач',
      specs: {
        vendor: 'NVIDIA',
        model: 'GeForce RTX 4070 Ti',
        memory: '12 ГБ GDDR6X',
        interface: 'PCIe 4.0 x16',
        tdp: '285W',
        features: 'Ray Tracing, DLSS, HDMI 2.1, DisplayPort 1.4a'
      }
    },
    {
      id: 12,
      name: 'AMD Ryzen 5 7600X (Component)',
      category: 'component',
      price: 5600,
      image: '/Materials/5368636913469820043_120.jpg',
      images: ['/Materials/5368636913469820043_120.jpg'],
      rating: 4.6,
      reviews: 98,
      stock: 18,
      description: 'Шестиядерный процессор для игровых и рабочих систем с отличным соотношением цена/производительность',
      specs: {
        cores: 6,
        threads: 12,
        baseClock: '3.8 ГГц',
        boost: 'до 5.3 ГГц',
        tdp: '105W',
        socket: 'AM5'
      }
    },
    {
      id: 13,
      name: '1TB NVMe SSD (Component)',
      category: 'component',
      price: 1700,
      image: '/Materials/5368636913469820043_120.jpg',
      images: ['/Materials/5368636913469820043_120.jpg'],
      rating: 4.55,
      reviews: 54,
      stock: 30,
      description: 'Быстрый 1 ТБ NVMe SSD для установки ОС и игр с отличной скоростью чтения/записи',
      specs: {
        capacity: '1 ТБ',
        interface: 'M.2 NVMe PCIe 4.0',
        sequentialRead: '7000 MB/s',
        sequentialWrite: '5000 MB/s',
        formFactor: 'M.2 2280'
      }
    },
    {
      id: 14,
      name: '32GB DDR5 Kit (2x16GB) (Component)',
      category: 'component',
      price: 2100,
      image: '/Materials/5368636913469820043_120.jpg',
      images: ['/Materials/5368636913469820043_120.jpg'],
      rating: 4.5,
      reviews: 76,
      stock: 22,
      description: 'Комплект высокоскоростной памяти DDR5 5600 МГц для современных платформ',
      specs: {
        capacity: '32 ГБ (2x16 ГБ)',
        type: 'DDR5',
        speed: '5600 МГц',
        voltage: '1.25V',
        timings: 'CL36'
      }
    },
    {
      id: 15,
      name: '27" 144Hz Monitor (Component)',
      category: 'monitor',
      price: 4900,
      image: '/Materials/5368636913469820043_120.jpg',
      images: ['/Materials/5368636913469820043_120.jpg'],
      rating: 4.67,
      reviews: 210,
      stock: 12,
      description: '27-дюймовый монитор 144Hz с разрешением 1440p — отличный выбор для игр и работы',
      specs: {
        size: '27"',
        resolution: '2560x1440',
        panel: 'IPS',
        refreshRate: '144 Hz',
        responseTime: '1 ms',
        inputs: 'HDMI 2.1, DisplayPort 1.4, USB-C'
      }
    }
  ,
  {
    id: 16,
    name: 'PC Standard i5-12400F RTX3060 Dual',
    category: 'office',
    price: 12800,
    image: '/images/pc_budget.jpg',
    images: ['/images/pc_budget.jpg'],
    rating: 4.6,
    reviews: 42,
    stock: 10,
    description: 'Балансный ПК для офиса и игр с Intel i5-12400F и RTX 3060 Dual',
    specs: {
      cpu: 'Intel Core i5-12400F (6 ядер, 12 потоков, Turbo Boost до 4.4 ГГц)',
      gpu: 'NVIDIA GeForce RTX 3060 Dual (12 ГБ GDDR6)',
      ram: '16 ГБ DDR4 3200 МГц (2x8 ГБ, двухканальный режим)',
      ssd: '1 ТБ M.2 NVMe PCIe 3.0',
      motherboard: 'Chipset Intel B660M',
      cooling: 'Башенный кулер 120мм с RGB подсветкой (TDP 180W)',
      psu: '650 Вт (80 Plus Bronze)',
      case: 'Mid-Tower Mesh Black (Закаленное стекло, 4x120мм RGB вентиляторы)',
      monitor: '23.8" AOC 24G2SP (IPS, 165 Гц, 1 мс)',
      os: 'Windows 10 Pro (Pre-installed)'
    },
    specsText: `-- ТЕХНИЧЕСКИЕ ХАРАКТЕРИСТИКИ --
1. Процессор (CPU): Intel Core i5-12400F (6 ядер, 12 потоков, Turbo Boost до 4.4 ГГц)
2. Видеокарта (GPU): NVIDIA GeForce RTX 3060 Dual (12 ГБ GDDR6)
3. Оперативная память (RAM): 16 ГБ DDR4 3200 МГц (2x8 ГБ, двухканальный режим)

4. Накопитель (SSD): 1 ТБ M.2 NVMe PCIe 3.0
5. Материнская плата: Chipset Intel B660M
6. Охлаждение процессора: Башенный кулер 120мм с RGB подсветкой (TDP 180W)
7. Блок питания: 650 Вт (80 Plus Bronze)
8. Корпус: Mid-Tower Mesh Black (Закаленное стекло, 4x120мм RGB вентиляторы)
9. Монитор: 23.8" AOC 24G2SP (IPS, 165 Гц, 1 мс)
10. Операционная система: Windows 10 Pro (Pre-installed)
Цена: 12800 сомони`,
  }
];

export const SHOP_INFO = {
  name: 'TechMart',
  address: 'Душанбе, Таджикистан',
  email: 'techmart@gmail.com',
  phone: '+992 700 800 900',
  workingHours: 'Пн-Вс: 09:00 - 21:00',
  description: 'Лучший маркетплейс компьютеров и комплектующих в Таджикистане'
};
