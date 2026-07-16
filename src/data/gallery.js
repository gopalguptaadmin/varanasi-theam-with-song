// All photo IDs sourced directly from Unsplash Indian wedding search results — verified working
const galleryData = [
  // Pre Wedding — 6 photos
  { id: 1, category: 'Pre Wedding', title: 'Golden Hour Dreams', image: 'https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=600&h=800&q=80', description: 'A magical golden hour shoot at the ghats', date: '2024-11-15' },
  { id: 2, category: 'Pre Wedding', title: 'By the River', image: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=800&h=600&q=80', description: 'Riverside romance at sunset', date: '2024-11-15' },
  { id: 3, category: 'Pre Wedding', title: 'City of Light', image: 'https://images.unsplash.com/photo-1587271315307-eaebc181c749?auto=format&fit=crop&w=600&h=900&q=80', description: 'Kashi glows as bright as their love', date: '2024-11-16' },
  { id: 4, category: 'Pre Wedding', title: 'Temple Bliss', image: 'https://images.unsplash.com/photo-1633104502699-b2ecf0fee294?auto=format&fit=crop&w=800&h=700&q=80', description: 'Blessings from the ancient temple', date: '2024-11-16' },
  { id: 5, category: 'Pre Wedding', title: 'Silk & Gold', image: 'https://images.unsplash.com/photo-1601121868898-4581104b29de?auto=format&fit=crop&w=700&h=900&q=80', description: 'Adorned in Banarasi silk', date: '2024-11-17' },
  { id: 6, category: 'Pre Wedding', title: 'Forever in Your Eyes', image: 'https://images.unsplash.com/photo-1587271339318-2e78fdf79586?auto=format&fit=crop&w=900&h=600&q=80', description: 'A gaze that tells a thousand stories', date: '2024-11-17' },

  // Haldi — 4 photos
  { id: 7, category: 'Haldi', title: 'Golden Glow', image: 'https://images.unsplash.com/photo-1735052709798-2abcc8c0d6e1?auto=format&fit=crop&w=600&h=800&q=80', description: 'Blessed with haldi by loving hands', date: '2025-02-11' },
  { id: 8, category: 'Haldi', title: 'Sunshine Ritual', image: 'https://images.unsplash.com/photo-1680491024206-7321f775d538?auto=format&fit=crop&w=800&h=600&q=80', description: 'The golden ceremony begins', date: '2025-02-11' },
  { id: 9, category: 'Haldi', title: 'Sisters Love', image: 'https://images.unsplash.com/photo-1680491026542-a99730a0e235?auto=format&fit=crop&w=600&h=700&q=80', description: 'Family bonds shine bright', date: '2025-02-11' },
  { id: 10, category: 'Haldi', title: 'Laughter and Turmeric', image: 'https://images.unsplash.com/photo-1679937698873-6065742c8d32?auto=format&fit=crop&w=700&h=800&q=80', description: 'Pure joy in every moment', date: '2025-02-11' },

  // Mehendi — 4 photos
  { id: 11, category: 'Mehendi', title: 'Intricate Patterns', image: 'https://images.unsplash.com/photo-1741201864879-c5e7f81c98b0?auto=format&fit=crop&w=600&h=900&q=80', description: 'Ancient art adorns her hands', date: '2025-02-12' },
  { id: 12, category: 'Mehendi', title: 'Stories in Henna', image: 'https://images.unsplash.com/photo-1680490964562-60ee7fd82944?auto=format&fit=crop&w=800&h=600&q=80', description: 'Their love story etched in mehendi', date: '2025-02-12' },
  { id: 13, category: 'Mehendi', title: 'Bridal Beauty', image: 'https://images.unsplash.com/photo-1726068449701-4e11c5d64b11?auto=format&fit=crop&w=600&h=800&q=80', description: 'Radiant in traditional glory', date: '2025-02-12' },
  { id: 14, category: 'Mehendi', title: 'Evening Glow', image: 'https://images.unsplash.com/photo-1741201864710-8c031ebd13bc?auto=format&fit=crop&w=900&h=600&q=80', description: 'Diyas and mehendi light the night', date: '2025-02-12' },

  // Sangeet — 4 photos
  { id: 15, category: 'Sangeet', title: 'Night of Music', image: 'https://images.unsplash.com/photo-1660455559502-8f71b47443c4?auto=format&fit=crop&w=700&h=900&q=80', description: 'Melodies fill the air', date: '2025-02-13' },
  { id: 16, category: 'Sangeet', title: 'Dance of Joy', image: 'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&h=600&q=80', description: 'Two families become one', date: '2025-02-13' },
  { id: 17, category: 'Sangeet', title: 'Grand Stage', image: 'https://images.unsplash.com/photo-1600685890506-593fdf55949b?auto=format&fit=crop&w=900&h=700&q=80', description: 'The celebration in full glory', date: '2025-02-13' },
  { id: 18, category: 'Sangeet', title: 'Love Duet', image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&h=800&q=80', description: 'Their first dance as one', date: '2025-02-13' },

  // Wedding — 6 photos
  { id: 19, category: 'Wedding', title: 'Sacred Vows', image: 'https://images.unsplash.com/photo-1654764746225-e63f5e90facd?auto=format&fit=crop&w=700&h=900&q=80', description: 'Promises made before the sacred fire', date: '2025-02-14' },
  { id: 20, category: 'Wedding', title: 'Seven Steps', image: 'https://images.unsplash.com/photo-1665960213508-48f07086d49c?auto=format&fit=crop&w=900&h=600&q=80', description: 'Saat Phere - seven promises, one soul', date: '2025-02-14' },
  { id: 21, category: 'Wedding', title: 'Ganga Witness', image: 'https://images.unsplash.com/photo-1619516388835-2b60acc4049e?auto=format&fit=crop&w=600&h=800&q=80', description: 'The holy river blesses their union', date: '2025-02-14' },
  { id: 22, category: 'Wedding', title: 'Sindoor Moment', image: 'https://images.unsplash.com/photo-1597157639073-69284dc0fdaf?auto=format&fit=crop&w=800&h=700&q=80', description: 'The sacred red marks forever', date: '2025-02-14' },
  { id: 23, category: 'Wedding', title: 'Royal Couple', image: 'https://images.unsplash.com/photo-1617633150878-7df1d12a9a57?auto=format&fit=crop&w=700&h=900&q=80', description: 'King and Queen of hearts', date: '2025-02-14' },
  { id: 24, category: 'Wedding', title: 'Blessed Moment', image: 'https://images.unsplash.com/photo-1610047614301-13c63f00c032?auto=format&fit=crop&w=900&h=600&q=80', description: 'Divine blessings on their sacred day', date: '2025-02-14' },

  // Reception — 4 photos
  { id: 25, category: 'Reception', title: 'Grand Entrance', image: 'https://images.unsplash.com/photo-1542042161784-26ab9e041e89?auto=format&fit=crop&w=800&h=700&q=80', description: 'They arrive as Mr. and Mrs. Sharma', date: '2025-02-15' },
  { id: 26, category: 'Reception', title: 'First Dance', image: 'https://images.unsplash.com/photo-1611106211090-8f3c79eb8552?auto=format&fit=crop&w=700&h=900&q=80', description: 'Dancing into their forever', date: '2025-02-15' },
  { id: 27, category: 'Reception', title: 'Celebration', image: 'https://images.unsplash.com/photo-1670774837214-21b88943a6bb?auto=format&fit=crop&w=900&h=600&q=80', description: 'Joy overflows as friends celebrate', date: '2025-02-15' },
  { id: 28, category: 'Reception', title: 'Cake Cutting', image: 'https://images.unsplash.com/photo-1670774544351-96d2464fd873?auto=format&fit=crop&w=600&h=800&q=80', description: 'Sweet beginnings for a sweet life', date: '2025-02-15' },

  // Family — 3 photos
  { id: 29, category: 'Family', title: 'Two Families One Heart', image: 'https://images.unsplash.com/photo-1681717075175-19feb7a6f664?auto=format&fit=crop&w=900&h=600&q=80', description: 'The union of two loving families', date: '2025-02-14' },
  { id: 30, category: 'Family', title: 'Grandparents Blessings', image: 'https://images.unsplash.com/photo-1697347816275-83728d258959?auto=format&fit=crop&w=600&h=800&q=80', description: 'Wisdom and love from elders', date: '2025-02-14' },
  { id: 31, category: 'Family', title: 'Siblings Forever', image: 'https://images.unsplash.com/photo-1703044412383-fa6b9884e802?auto=format&fit=crop&w=800&h=600&q=80', description: 'Brothers and sisters through thick and thin', date: '2025-02-14' },

  // Friends — 3 photos
  { id: 32, category: 'Friends', title: 'Best Friends Forever', image: 'https://images.unsplash.com/photo-1703045199207-5312874d9e54?auto=format&fit=crop&w=800&h=700&q=80', description: 'The squad that never leaves', date: '2025-02-13' },
  { id: 33, category: 'Friends', title: 'Celebration Crew', image: 'https://images.unsplash.com/photo-1698460918119-7359a8a945a0?auto=format&fit=crop&w=700&h=800&q=80', description: 'Friends who feel like family', date: '2025-02-14' },
  { id: 34, category: 'Friends', title: 'Group Joy', image: 'https://images.unsplash.com/photo-1671339911465-7e8c3944a762?auto=format&fit=crop&w=900&h=600&q=80', description: 'Laughter echoes through the night', date: '2025-02-15' },

  // Drone — 3 photos
  { id: 35, category: 'Drone', title: 'Kashi from Above', image: 'https://images.unsplash.com/photo-1671339911435-9c5b004eb5bf?auto=format&fit=crop&w=900&h=600&q=80', description: 'The ancient city in all its glory', date: '2025-02-14' },
  { id: 36, category: 'Drone', title: 'Ganga Birds Eye', image: 'https://images.unsplash.com/photo-1671339911501-622930e159ee?auto=format&fit=crop&w=1000&h=600&q=80', description: 'The sacred river from the skies', date: '2025-02-14' },
  { id: 37, category: 'Drone', title: 'Ghat Aerial', image: 'https://images.unsplash.com/photo-1730003727902-3643640a3d43?auto=format&fit=crop&w=900&h=700&q=80', description: 'The ghats shimmer in evening light', date: '2025-02-14' },

  // Couple — 3 photos
  { id: 38, category: 'Couple', title: 'Our Forever', image: 'https://images.unsplash.com/photo-1727430256509-0f897d6f4765?auto=format&fit=crop&w=700&h=900&q=80', description: 'Two hearts, one destiny', date: '2025-02-14' },
  { id: 39, category: 'Couple', title: 'Sunset Love', image: 'https://images.unsplash.com/photo-1681717166573-f71589207785?auto=format&fit=crop&w=900&h=600&q=80', description: 'Love like the setting sun - golden and eternal', date: '2025-02-14' },
  { id: 40, category: 'Couple', title: 'Just the Two of Us', image: 'https://images.unsplash.com/photo-1634693343333-9b6013c30d57?auto=format&fit=crop&w=600&h=800&q=80', description: 'The world fades when we are together', date: '2025-02-14' },
];

export default galleryData;
