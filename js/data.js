export const KENYAN_LOCATIONS = [
  { id: 'mwingi-cbd', name: 'Mwingi CBD', area: 'Mwingi Town', x: 132, y: 142 },
  { id: 'mwingi-town', name: 'Mwingi Town Stage', area: 'Mwingi Town', x: 245, y: 66 },
  { id: 'mwingi-hosp', name: 'Mwingi Level 4 Hospital', area: 'Kitui Road', x: 268, y: 175 },
  { id: 'waita', name: 'Waita Market', area: 'Mwingi East', x: 75, y: 68 },
  { id: 'nairobi-cbd', name: 'Kenyatta Avenue, CBD', area: 'Nairobi', x: 118, y: 150 },
  { id: 'westlands', name: 'Sarit Centre, Westlands', area: 'Nairobi', x: 248, y: 64 },
  { id: 'kilimani', name: 'Yaya Centre, Kilimani', area: 'Nairobi', x: 82, y: 185 },
  { id: 'jkia', name: 'JKIA Terminal 1A', area: 'Mombasa Road', x: 278, y: 172 }
];

export const RIDE_CATEGORIES = [
  {
    id: 'boda',
    name: 'GoCab Boda',
    eta: '2 min away',
    seats: '1 passenger',
    baseFare: 80,
    perKm: 35,
    minFare: 120,
    multiplier: 0.55,
    desc: 'Fast motorbike rides'
  },
  {
    id: 'standard',
    name: 'GoCab Standard',
    eta: '4 min away',
    seats: '4 passengers',
    baseFare: 150,
    perKm: 60,
    minFare: 250,
    multiplier: 1.0,
    desc: 'Everyday affordable sedans'
  },
  {
    id: 'comfort',
    name: 'GoCab Comfort',
    eta: '6 min away',
    seats: '4 passengers',
    baseFare: 220,
    perKm: 80,
    minFare: 350,
    multiplier: 1.35,
    desc: 'Newer cars with extra legroom'
  },
  {
    id: 'xl',
    name: 'GoCab XL',
    eta: '7 min away',
    seats: '6 passengers',
    baseFare: 300,
    perKm: 105,
    minFare: 500,
    multiplier: 1.75,
    desc: 'Spacious SUVs & vans for groups'
  }
];

export const INITIAL_CUSTOMERS = [
  { id: 'CUS-101', name: 'Faith Mutua', phone: '+254 712 345 678', email: 'faith.mutua@gmail.com', city: 'Mwingi', trips: 18, rating: 4.9, status: 'Active' },
  { id: 'CUS-102', name: 'Brian Ochieng', phone: '+254 722 891 044', email: 'brian.ochieng@yahoo.com', city: 'Nairobi', trips: 34, rating: 4.8, status: 'Active' },
  { id: 'CUS-103', name: 'Wanjiku Muthoni', phone: '+254 701 442 910', email: 'wanjiku.m@outlook.com', city: 'Nairobi', trips: 9, rating: 4.7, status: 'Active' },
  { id: 'CUS-104', name: 'Hassan Abdalla', phone: '+254 733 512 800', email: 'hassan.a@gmail.com', city: 'Mombasa', trips: 4, rating: 4.5, status: 'Suspended' }
];

export const INITIAL_DRIVERS = [
  {
    id: 'DRV-201',
    name: 'Kamau Njoroge',
    phone: '+254 720 654 321',
    city: 'Mwingi',
    vehicle: 'Toyota Axio (White)',
    plate: 'KDM 482Q',
    category: 'GoCab Standard',
    rating: 4.92,
    trips: 312,
    earnings: 148500,
    status: 'Approved',
    online: true,
    docs: { nationalId: 'Verified', drivingLicense: 'Verified', ntsa: 'Verified', insurance: 'Verified' }
  },
  {
    id: 'DRV-202',
    name: 'Dennis Kiprop',
    phone: '+254 715 998 112',
    city: 'Nairobi',
    vehicle: 'Mazda Demio (Silver)',
    plate: 'KDL 915M',
    category: 'GoCab Standard',
    rating: 4.85,
    trips: 194,
    earnings: 92400,
    status: 'Approved',
    online: true,
    docs: { nationalId: 'Verified', drivingLicense: 'Verified', ntsa: 'Verified', insurance: 'Verified' }
  },
  {
    id: 'DRV-203',
    name: 'Peter Musyoka',
    phone: '+254 790 223 441',
    city: 'Mwingi',
    vehicle: 'Boxer BM 150 (Red)',
    plate: 'KMFT 318P',
    category: 'GoCab Boda',
    rating: 4.78,
    trips: 87,
    earnings: 31200,
    status: 'Pending',
    online: false,
    docs: { nationalId: 'Verified', drivingLicense: 'Verified', ntsa: 'Pending', insurance: 'Verified' }
  },
  {
    id: 'DRV-204',
    name: 'Mercy Chebet',
    phone: '+254 741 607 889',
    city: 'Nairobi',
    vehicle: 'Toyota Vanguard (Pearl)',
    plate: 'KDJ 204W',
    category: 'GoCab XL',
    rating: 4.96,
    trips: 140,
    earnings: 118900,
    status: 'Pending',
    online: false,
    docs: { nationalId: 'Verified', drivingLicense: 'Verified', ntsa: 'Pending', insurance: 'Pending' }
  }
];

export const INITIAL_RIDES = [
  {
    id: 'GC-8941',
    customer: 'Faith Mutua',
    driver: 'Kamau Njoroge',
    pickup: 'Mwingi CBD',
    destination: 'Mwingi Town Stage',
    category: 'GoCab Standard',
    fare: 450,
    payment: 'M-Pesa',
    status: 'Completed',
    date: 'Today, 2:15 PM',
    rating: 5
  },
  {
    id: 'GC-8940',
    customer: 'Brian Ochieng',
    driver: 'Dennis Kiprop',
    pickup: 'Kenyatta Avenue, CBD',
    destination: 'Sarit Centre, Westlands',
    category: 'GoCab Standard',
    fare: 550,
    payment: 'M-Pesa',
    status: 'In Progress',
    date: 'Today, 5:42 PM',
    rating: null
  },
  {
    id: 'GC-8939',
    customer: 'Wanjiku Muthoni',
    driver: 'Kamau Njoroge',
    pickup: 'Waita Market',
    destination: 'Mwingi Level 4 Hospital',
    category: 'GoCab Standard',
    fare: 380,
    payment: 'Cash',
    status: 'Completed',
    date: 'Yesterday, 11:20 AM',
    rating: 5
  },
  {
    id: 'GC-8938',
    customer: 'Faith Mutua',
    driver: 'Peter Musyoka',
    pickup: 'Mwingi CBD',
    destination: 'Waita Market',
    category: 'GoCab Boda',
    fare: 180,
    payment: 'Cash',
    status: 'Cancelled',
    date: '24 Dec, 4:05 PM',
    rating: null
  }
];

export const INITIAL_PAYMENTS = [
  { id: 'PAY-501', rideId: 'GC-8941', customer: 'Faith Mutua', method: 'M-Pesa', code: 'UBK49X2M1P', amount: 450, status: 'Paid', date: 'Today, 2:29 PM' },
  { id: 'PAY-502', rideId: 'GC-8940', customer: 'Brian Ochieng', method: 'M-Pesa', code: 'UBK51Q9L8T', amount: 550, status: 'Pending', date: 'Today, 5:45 PM' },
  { id: 'PAY-503', rideId: 'GC-8939', customer: 'Wanjiku Muthoni', method: 'Cash', code: 'CASH-8939', amount: 380, status: 'Paid', date: 'Yesterday, 11:42 AM' }
];
