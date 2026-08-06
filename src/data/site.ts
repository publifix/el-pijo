export const SITE = {
  name: 'El Pijo Taberna de Barrio',
  shortName: 'El Pijo',
  tagline: 'Taberna de Barrio',
  description:
    'Restaurante-bar español con tres sucursales en Querétaro: Jurica, Campestre y Campanario. Tapeo español contemporáneo, tapas, raciones y coctelería en un ambiente cálido de taberna de barrio.',
  url: 'https://publifix.github.io/el-pijo',
  locale: 'es_MX',
  whatsapp: {
    display: '442 829 2570',
    international: '+52 442 829 2570',
    href: 'https://wa.me/524428292570?text=Hola%2C%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n%20sobre%20El%20Pijo%20Taberna%20de%20Barrio',
  },
  hours: {
    weekday: { days: 'Lunes a Sábado', range: '1:30 pm – 11:30 pm' },
    sunday: { days: 'Domingo', range: '1:30 pm – 6:30 pm' },
  },
  hoursSchema: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '13:30',
      closes: '23:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday'],
      opens: '13:30',
      closes: '18:30',
    },
  ],
  social: {
    instagram: '',
    facebook: '',
  },
} as const;
