// Central business data — edit here to update content site-wide.

export const business = {
  name: 'Guru Color Lab',
  owner: 'Guru',
  established: 2020,
  phone: '+91 99653 02603',
  phoneRaw: '919965302603',
  whatsapp: '919965302603',
  email: 'hello@gurucolorlab.com',
  address: '23, Ashok Nagar, Vadakuthu, Tamil Nadu 607308',
  mapEmbedQuery: 'JGFX%2BCWW+GURU+COLOR+LAB,+23,+Ashok+Nagar,+Vadakuthu,+Tamil+Nadu+607308',
  mapLink: 'https://maps.app.goo.gl/Gg2yazdmx6mfXS9k9',
  hours: [
    { day: 'Monday – Saturday', time: '9:00 AM – 9:00 PM' },
    { day: 'Sunday', time: '10:00 AM – 8:00 PM' }
  ],
  social: {
    instagram: 'https://instagram.com/gurucolorlab',
    facebook: 'https://facebook.com/gurucolorlab',
    youtube: 'https://youtube.com/@gurucolorlab'
  }
}

// id doubles as the i18n key suffix: services.items.<id>.*
export const services = [
  { id: 'passport', category: 'portrait', icon: 'IdCard' },
  { id: 'wedding-photo', category: 'wedding', icon: 'Camera' },
  { id: 'wedding-video', category: 'wedding', icon: 'Video' },
  { id: 'pre-wedding', category: 'wedding', icon: 'Heart' },
  { id: 'baby', category: 'baby', icon: 'Baby' },
  { id: 'birthday', category: 'birthday', icon: 'PartyPopper' },
  { id: 'portrait', category: 'portrait', icon: 'Aperture' },
  { id: 'printing', category: 'printing', icon: 'Printer' },
  { id: 'lamination', category: 'printing', icon: 'Layers' },
  { id: 'frames', category: 'printing', icon: 'Frame' },
  { id: 'id-card', category: 'printing', icon: 'CreditCard' },
  { id: 'flex-banner', category: 'printing', icon: 'FlagTriangleRight' },
  { id: 'album', category: 'album', icon: 'BookImage' },
  { id: 'drone', category: 'drone', icon: 'Plane' }
]

export const galleryCategories = ['all', 'wedding', 'baby', 'birthday', 'portrait', 'drone', 'printing', 'album']

// Placeholder frames — swap `src` for real studio photography before launch.
// (See README: "Replacing gallery photos".)
export const galleryImages = [
  { id: 1, category: 'wedding', src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop' },
  { id: 2, category: 'wedding', src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop' },
  { id: 3, category: 'portrait', src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop' },
  { id: 4, category: 'baby', src: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=1200&auto=format&fit=crop' },
  { id: 5, category: 'birthday', src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200&auto=format&fit=crop' },
  { id: 6, category: 'drone', src: 'https://images.unsplash.com/photo-1508444845599-5c89863b1c4a?q=80&w=1200&auto=format&fit=crop' },
  { id: 7, category: 'album', src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200&auto=format&fit=crop' },
  { id: 8, category: 'printing', src: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop' },
  { id: 9, category: 'wedding', src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop' },
  { id: 10, category: 'portrait', src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop' },
  { id: 11, category: 'baby', src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop' },
  { id: 12, category: 'drone', src: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=1200&auto=format&fit=crop' }
]

export const pricingPlans = [
  {
    id: 'starter',
    frame: '01',
    price: '₹4,999',
    unit: '/ session',
    featured: false
  },
  {
    id: 'signature',
    frame: '02',
    price: '₹19,999',
    unit: '/ event',
    featured: true
  },
  {
    id: 'heritage',
    frame: '03',
    price: '₹49,999',
    unit: '/ wedding',
    featured: false
  }
]

export const testimonials = [
  { id: 1, name: 'Priya & Karthik', role: 'Wedding, 2025' },
  { id: 2, name: 'Meena R.', role: 'Baby shoot' },
  { id: 3, name: 'Suresh Kumar', role: 'Passport & ID prints' },
  { id: 4, name: 'Anitha V.', role: 'Birthday shoot' },
  { id: 5, name: 'Dinesh & Family', role: 'Album design' }
]

export const faqs = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
  { id: 4 },
  { id: 5 }
]
