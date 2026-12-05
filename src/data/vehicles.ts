import { Vehicle } from '../types';

export const VEHICLES: Vehicle[] = [
  {
    id: 'bugatti-tourbillon',
    make: 'Bugatti',
    model: 'Tourbillon',
    year: 2026,
    category: 'Hypercar',
    powertrainType: 'Hybrid',
    engine: '8.3L Naturally Aspirated V16 + 3 Electric Motors',
    horsepower: 1800,
    acceleration: '2.0s (0-100 km/h)',
    topSpeed: '445 km/h (276 mph)',
    transmission: '8-speed Dual-Clutch',
    drivetrain: 'All-Wheel Drive',
    priceNote: '€3,800,000 (Illustrative estimate / Contact for price)',
    estimatedValue: 4100000,
    availability: 'Allocated - Enquire',
    images: [
      'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'The Bugatti Tourbillon marks a transcendent new chapter in automotive haute horlogerie and kinetic art. Powered by a bespoke 8.3-liter Cosworth naturally aspirated V16 paired with tri-motor electric propulsion, it achieves an astronomical 1,800 horsepower with an analog instrument cluster crafted by Swiss watchmakers.',
    keyFeatures: [
      'Cosworth-engineered 8.3L 9,000 RPM V16',
      'Swiss horological titanium & sapphire instrument cluster',
      'Anhedral dihedral doors with integrated roof section',
      'Advanced active aerodynamic rear diffuser & airbrake'
    ]
  },
  {
    id: 'rolls-royce-phantom',
    make: 'Rolls-Royce',
    model: 'Phantom Extended',
    year: 2025,
    category: 'Ultra-Luxury Sedan',
    powertrainType: 'Petrol',
    engine: '6.75L Twin-Turbocharged V12',
    horsepower: 563,
    acceleration: '5.1s (0-100 km/h)',
    topSpeed: '250 km/h (governed)',
    transmission: '8-speed Satellite-Aided Automatic',
    drivetrain: 'Rear-Wheel Drive',
    priceNote: '$580,000 (Illustrative estimate / Contact for price)',
    estimatedValue: 580000,
    availability: 'Immediate Delivery',
    images: [
      'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'The definitive pinnacle of bespoke automotive luxury. The Rolls-Royce Phantom stands peerless in silent authority, featuring the revolutionary Architecture of Luxury aluminum spaceframe, acoustic double-glazing with 130 kg of sound insulation, and the peerless Starlight Headliner.',
    keyFeatures: [
      'Bespoke Starlight Headliner with shooting star sequence',
      'The Gallery: hermetically sealed glass dash art sanctuary',
      'Satellite-aided 8-speed transmission',
      'Self-leveling high-capacity active air suspension'
    ]
  },
  {
    id: 'lamborghini-revuelto',
    make: 'Lamborghini',
    model: 'Revuelto',
    year: 2025,
    category: 'Supercar',
    powertrainType: 'Hybrid',
    engine: '6.5L Naturally Aspirated V12 + 3 Electric Motors',
    horsepower: 1015,
    acceleration: '2.5s (0-100 km/h)',
    topSpeed: '350 km/h (217 mph)',
    transmission: '8-speed Dual-Clutch Transverse',
    drivetrain: 'Electric 4WD (Torque Vectoring)',
    priceNote: '$608,000 (Illustrative estimate / Contact for price)',
    estimatedValue: 608000,
    availability: 'Available for Commission',
    images: [
      'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'Lamborghini\'s inaugural V12 High Performance Electrified Vehicle (HPEV). Combining iconic Sant\'Agata Bolognese naturally aspirated roar with cutting-edge lithium-ion torque vectoring, the Revuelto produces a ferocious 1,015 CV within a groundbreaking Monofuselage carbon structure.',
    keyFeatures: [
      '6.5L naturally aspirated mid-mounted V12 (9,500 rpm limit)',
      'Full carbon-fiber Monofuselage chassis',
      '13 dynamic driving modes with Città full-electric mode',
      'Active rear wing integrated with dual hexagonal exhausts'
    ]
  },
  {
    id: 'ferrari-12cilindri',
    make: 'Ferrari',
    model: '12Cilindri',
    year: 2025,
    category: 'Grand Tourer',
    powertrainType: 'Petrol',
    engine: '6.5L 65° Naturally Aspirated V12 (F140HD)',
    horsepower: 830,
    acceleration: '2.9s (0-100 km/h)',
    topSpeed: '340 km/h (211 mph)',
    transmission: '8-speed Dual-Clutch F1',
    drivetrain: 'Rear-Wheel Drive',
    priceNote: '$440,000 (Illustrative estimate / Contact for price)',
    estimatedValue: 440000,
    availability: 'Available for Commission',
    images: [
      'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'An unapologetic tribute to Maranello\'s pure atmospheric grand-touring heritage. The Ferrari 12Cilindri unites sculptural 1960s GT cues with Formula 1 metallurgy, revving to 9,500 rpm while channeling 830 horsepower purely through the rear axle.',
    keyFeatures: [
      'Naturally aspirated F140HD V12 engine',
      'Independent four-wheel steering (4WS)',
      'Aspirated Torque Shaping software',
      'Dual cockpit architecture with 3 digital displays'
    ]
  },
  {
    id: 'mclaren-w1',
    make: 'McLaren',
    model: 'W1',
    year: 2026,
    category: 'Hypercar',
    powertrainType: 'Hybrid',
    engine: '4.0L Twin-Turbo V8 + Radial Flux E-module',
    horsepower: 1275,
    acceleration: '2.7s (0-100 km/h)',
    topSpeed: '350 km/h (217 mph)',
    transmission: '8-speed Dual-Clutch with E-reverse',
    drivetrain: 'Rear-Wheel Drive',
    priceNote: '$2,100,000 (Illustrative estimate / Contact for price)',
    estimatedValue: 2100000,
    availability: 'Collector Reservation',
    images: [
      'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'The legitimate successor to the legendary McLaren F1 and P1. The W1 features ground-effect aerodynamics developed in Formula 1 wind tunnels, producing 1,000 kg of downforce in Race mode while delivering an unprecedented power-to-weight ratio.',
    keyFeatures: [
      'McLaren Active Long Tail deploying 300mm rearward',
      'Formula 1-derived Ground Effect aerodynamic tunnel',
      'Aerocell monocoque with integral seating position',
      'Full rear-wheel drive configuration handling 1,275 PS'
    ]
  },
  {
    id: 'tesla-cybertruck-cyberbeast',
    make: 'Tesla',
    model: 'Cybertruck Cyberbeast',
    year: 2025,
    category: 'Electric Pickup',
    powertrainType: 'All-Electric',
    engine: 'Tri-Motor All-Wheel Drive (1 Front, 2 Rear)',
    horsepower: 845,
    acceleration: '2.6s (0-60 mph with rollout sub)',
    topSpeed: '209 km/h (130 mph)',
    transmission: 'Single-Speed Fixed Ratio',
    drivetrain: 'Tri-Motor All-Wheel Drive with Torque Vectoring',
    priceNote: '$99,990 (Illustrative estimate / Contact for price)',
    estimatedValue: 100000,
    availability: 'Immediate Delivery',
    images: [
      'https://images.unsplash.com/photo-1698778573682-346d21c402b5?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1400&q=80'
    ],
    description: 'The flagship tri-motor configuration of the stainless steel exoskeleton pickup. Armed with 845 electric horsepower, steer-by-wire technology, 48V low-voltage architecture, and bullet-resistant ultra-hard 30X cold-rolled steel skin.',
    keyFeatures: [
      'Ultra-hard 30X cold-rolled stainless steel exoskeleton',
      'Steer-by-wire variable steering with four-wheel turning',
      'Beast Mode 0-60 mph in 2.6 seconds',
      '11,000 lbs towing capacity with adaptive air suspension'
    ]
  }
];
