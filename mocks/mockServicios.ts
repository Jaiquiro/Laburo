// 📁 mocks/mockServicios.ts

// Modelo de tipo de servicio
export type Servicio = {
  id: string;
  nombre: string;
  descripcion: string;
  proveedorId: string;      // ID único del proveedor (para chat)
  proveedorNombre: string;  // Nombre del proveedor
  calificacion: number;
  resena: string;
};

// 🧪 Datos simulados (mock) de servicios
export const mockServicios: Servicio[] = [
  {
    id: '1',
    nombre: 'Maestro Albañil',
    descripcion: 'Construcción y reparación de muros, pisos y estructuras en general.',
    proveedorId: 'u1',
    proveedorNombre: 'Juan Pérez',
    calificacion: 4.8,
    resena: 'Muy responsable y profesional, lo recomiendo totalmente.',
  },
  {
    id: '2',
    nombre: 'Electricista',
    descripcion: 'Instalaciones eléctricas residenciales y mantenimiento preventivo.',
    proveedorId: 'u2',
    proveedorNombre: 'Lucía Gómez',
    calificacion: 4.5,
    resena: 'Trabajo rápido y eficiente.',
  },
  {
    id: '3',
    nombre: 'Plomería',
    descripcion: 'Reparación de tuberías y mantenimiento de instalaciones sanitarias.',
    proveedorId: 'u3',
    proveedorNombre: 'Carlos Mamani',
    calificacion: 4.6,
    resena: 'Eficiente y puntual.',
  },
  {
    id: '4',
    nombre: 'Gasfitería',
    descripcion: 'Instalación de gas domiciliario y mantenimiento.',
    proveedorId: 'u4',
    proveedorNombre: 'Ana Rivera',
    calificacion: 4.3,
    resena: 'Trabajo con mucha precaución y profesionalismo.',
  },
  {
    id: '5',
    nombre: 'Carpintería',
    descripcion: 'Diseño y construcción de muebles a medida.',
    proveedorId: 'u5',
    proveedorNombre: 'Luis Quispe',
    calificacion: 4.7,
    resena: 'Muy detallista, excelente calidad.',
  },
  {
    id: '6',
    nombre: 'Pintor',
    descripcion: 'Pintado interior y exterior de viviendas.',
    proveedorId: 'u6',
    proveedorNombre: 'Mario Salvatierra',
    calificacion: 4.2,
    resena: 'Buen acabado y puntual.',
  },
  {
    id: '7',
    nombre: 'Cerrajero',
    descripcion: 'Apertura de puertas, cambios de cerradura.',
    proveedorId: 'u7',
    proveedorNombre: 'Jorge Méndez',
    calificacion: 4.4,
    resena: 'Muy rápido y profesional.',
  },
  {
    id: '8',
    nombre: 'Jardinero',
    descripcion: 'Mantenimiento de áreas verdes y diseño de jardines.',
    proveedorId: 'u8',
    proveedorNombre: 'Teresa Choque',
    calificacion: 4.9,
    resena: 'Jardín impecable y servicio excelente.',
  },
  {
    id: '9',
    nombre: 'Técnico en refrigeración',
    descripcion: 'Reparación y mantenimiento de refrigeradores y aires acondicionados.',
    proveedorId: 'u9',
    proveedorNombre: 'Marco Condori',
    calificacion: 4.5,
    resena: 'Rápido diagnóstico y solución efectiva.',
  },
  {
    id: '10',
    nombre: 'Técnico computadoras',
    descripcion: 'Reparación y mantenimiento de PCs y laptops.',
    proveedorId: 'u10',
    proveedorNombre: 'Brenda Fernández',
    calificacion: 4.6,
    resena: 'Muy buena atención y solución definitiva.',
  },
];
