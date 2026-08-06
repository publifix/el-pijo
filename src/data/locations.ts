export interface Location {
  id: string;
  name: string;
  shortName: string;
  addressLines: string[];
  addressFull: string;
  opentableUrl: string;
  image: string;
  mapsQuery: string;
}

export const LOCATIONS: Location[] = [
  {
    id: 'campestre',
    name: 'El Pijo Campestre',
    shortName: 'Campestre',
    addressLines: ['Blvd. Hacienda del Jacal 412', 'Jardines de la Hacienda, Querétaro, Qro.'],
    addressFull: 'Blvd. Hacienda del Jacal 412, Jardines de la Hacienda, Querétaro, Qro.',
    opentableUrl:
      'https://www.opentable.com.mx/booking/restref/availability?lang=es-MX&restRef=1523653&otSource=Restaurant%20website',
    image: 'pijo-13.jpg',
    mapsQuery: 'Blvd. Hacienda del Jacal 412, Jardines de la Hacienda, Querétaro, Qro.',
  },
  {
    id: 'jurica',
    name: 'El Pijo Jurica',
    shortName: 'Jurica',
    addressLines: ['Ciruelos 137, Loc 32', 'Jurica Pinar, 76100, Santiago de Querétaro, Qro.'],
    addressFull: 'Ciruelos 137, Loc 32, Jurica Pinar, 76100, Santiago de Querétaro, Qro.',
    opentableUrl:
      'https://www.opentable.com.mx/r/el-pijo-taberna-de-barrio-jurica-reservations-santiago-de-queretaro?restref=1524121&lang=es-MX&ot_source=Instagram',
    image: 'pijo-7.jpg',
    mapsQuery: 'Ciruelos 137, Jurica Pinar, 76100, Santiago de Querétaro, Qro.',
  },
  {
    id: 'campanario',
    name: 'El Pijo Campanario',
    shortName: 'Campanario',
    addressLines: ['Av. Campanario 99, Loc 5B', 'El Campanario, 76146, Querétaro, Qro.'],
    addressFull: 'Av. Campanario 99, Loc 5B, El Campanario, 76146, Querétaro, Qro.',
    opentableUrl:
      'https://www.opentable.com.mx/booking/restref/availability?lang=es-MX&restRef=1523650&otSource=Instagram',
    image: 'pijo-15.jpg',
    mapsQuery: 'Av. Campanario 99, El Campanario, 76146, Querétaro, Qro.',
  },
];
