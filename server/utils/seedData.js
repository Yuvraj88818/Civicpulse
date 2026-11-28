const mongoose = require('mongoose');
const path = require('path');
const dotenv = require('dotenv');
const User = require('../models/User');
const Complaint = require('../models/Complaint');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const daysAgo = (days) => new Date(Date.now() - days * 86400000);
const hoursAgo = (hours) => new Date(Date.now() - hours * 3600000);

const seedDatabase = async ({ reset = false } = {}) => {
  if (reset) {
    await User.deleteMany();
    await Complaint.deleteMany();
    console.log('[Seed] Existing collections cleared.');
  }

  // Create Admin & Indian Citizen Accounts
  const admin = await User.create({
    name: 'Rajesh Sharma',
    email: 'admin@civicpulse.gov',
    password: 'admin123',
    role: 'admin',
    phone: '+91 98100 11223',
    address: 'Municipal Corporation Bhavan, Connaught Place, New Delhi'
  });

  const citizen1 = await User.create({
    name: 'Aarav Verma',
    email: 'aarav.verma@example.com',
    password: 'citizen123',
    role: 'citizen',
    phone: '+91 98765 43210',
    address: '42, 100 Feet Road, Indiranagar, Bengaluru'
  });

  const citizen2 = await User.create({
    name: 'Priya Nair',
    email: 'priya.nair@example.com',
    password: 'citizen123',
    role: 'citizen',
    phone: '+91 98112 76543',
    address: '18, Pali Hill, Bandra West, Mumbai'
  });

  const citizen3 = await User.create({
    name: 'Rohan Kulkarni',
    email: 'rohan.kulkarni@example.com',
    password: 'citizen123',
    role: 'citizen',
    phone: '+91 97654 22334',
    address: '204, Fergusson College Road, Shivajinagar, Pune'
  });

  const citizen4 = await User.create({
    name: 'Ananya Iyer',
    email: 'ananya.iyer@example.com',
    password: 'citizen123',
    role: 'citizen',
    phone: '+91 98401 55667',
    address: '15, 2nd Main Road, Besant Nagar, Chennai'
  });

  console.log('[Seed] Admin & Indian citizen demo accounts created.');

  const complaintsData = [
    {
      complaintId: 'CP-2026-0001',
      title: 'Severe Pothole Cluster near Indiranagar Metro Station',
      description:
        'Deep potholes have formed across the main carriageway outside Gate 2, causing severe traffic bottlenecks and two-wheeler skids during peak morning hours.',
      category: 'Roads & Infrastructure',
      location: {
        address: '100 Feet Road, Opposite Indiranagar Metro Gate 2',
        area: 'Indiranagar',
        city: 'Bengaluru',
        pincode: '560038'
      },
      priority: 'High',
      status: 'In Progress',
      userId: citizen1._id,
      adminNotes: 'BBMP road maintenance division assigned. Hot-mix asphalt patching scheduled tonight.',
      createdAt: daysAgo(5),
      updatedAt: daysAgo(2),
      timeline: [
        { status: 'Pending', note: 'Complaint logged by citizen', updatedBy: citizen1.name, timestamp: daysAgo(5) },
        { status: 'In Progress', note: 'Road maintenance crew dispatched for site inspection', updatedBy: admin.name, timestamp: daysAgo(2) }
      ]
    },
    {
      complaintId: 'CP-2026-0002',
      title: 'Overflowing Garbage Bins at Bandra Market Lane',
      description:
        'Municipal waste containers near the vegetable market have not been cleared for three days, leading to foul odor and stray animal gathering.',
      category: 'Garbage & Waste',
      location: {
        address: 'Chapel Road Junction, Near Bandra Market',
        area: 'Bandra West',
        city: 'Mumbai',
        pincode: '400050'
      },
      priority: 'High',
      status: 'Pending',
      userId: citizen2._id,
      createdAt: daysAgo(1),
      updatedAt: daysAgo(1),
      timeline: [
        { status: 'Pending', note: 'Submitted with urgent sanitation flag', updatedBy: citizen2.name, timestamp: daysAgo(1) }
      ]
    },
    {
      complaintId: 'CP-2026-0003',
      title: 'Low Drinking Water Pressure during Morning Supply',
      description:
        'Residential taps in Shivajinagar Block B receive barely a trickle between 6:00 AM and 8:30 AM, affecting over 40 households.',
      category: 'Water Supply',
      location: {
        address: 'Lane 4, Near Gokhale Institute, Shivajinagar',
        area: 'Shivajinagar',
        city: 'Pune',
        pincode: '411004'
      },
      priority: 'Medium',
      status: 'Resolved',
      userId: citizen3._id,
      adminNotes: 'Faulty distribution valve at Tank Substation 3 replaced and pressure normalized.',
      createdAt: daysAgo(18),
      updatedAt: daysAgo(11),
      timeline: [
        { status: 'Pending', note: 'Ticket registered', updatedBy: citizen3.name, timestamp: daysAgo(18) },
        { status: 'In Progress', note: 'Waterworks engineers inspecting pressure valve', updatedBy: admin.name, timestamp: daysAgo(15) },
        { status: 'Resolved', note: 'Valve replaced and morning supply pressure restored', updatedBy: admin.name, timestamp: daysAgo(11) }
      ]
    },
    {
      complaintId: 'CP-2026-0004',
      title: 'Non-Functional Streetlights along Besant Avenue',
      description:
        'Ten consecutive LED streetlight poles from Elliots Beach road to 4th Main have been dark for five nights, raising pedestrian safety concerns.',
      category: 'Street Lights',
      location: {
        address: '2nd Avenue & 4th Main Intersection, Besant Nagar',
        area: 'Adyar',
        city: 'Chennai',
        pincode: '600020'
      },
      priority: 'Medium',
      status: 'In Progress',
      userId: citizen4._id,
      adminNotes: 'Underground feeder cable fault isolated; electrical team replacing relay box.',
      createdAt: daysAgo(12),
      updatedAt: daysAgo(4),
      timeline: [
        { status: 'Pending', note: 'Reported by resident', updatedBy: citizen4.name, timestamp: daysAgo(12) },
        { status: 'In Progress', note: 'Electrical maintenance van deployed', updatedBy: admin.name, timestamp: daysAgo(4) }
      ]
    },
    {
      complaintId: 'CP-2026-0005',
      title: 'Choked Stormwater Drain near Koramangala 4th Block',
      description:
        'Silt and plastic debris have completely blocked the main stormwater culvert, causing knee-deep waterlogging even after brief showers.',
      category: 'Drainage & Sewage',
      location: {
        address: '80 Feet Road, Near Sony World Signal',
        area: 'Koramangala',
        city: 'Bengaluru',
        pincode: '560034'
      },
      priority: 'High',
      status: 'Pending',
      userId: citizen1._id,
      createdAt: hoursAgo(6),
      updatedAt: hoursAgo(6),
      timeline: [
        { status: 'Pending', note: 'Drain desilting request submitted', updatedBy: citizen1.name, timestamp: hoursAgo(6) }
      ]
    },
    {
      complaintId: 'CP-2026-0006',
      title: 'Damaged Swing Set & Walking Track Lights at Nehru Park',
      description:
        'Two children swings have broken chains and three bollard lights along the evening jogging track are shattered.',
      category: 'Parks & Recreation',
      location: {
        address: 'Nehru Children Park, Hill Road',
        area: 'Bandra West',
        city: 'Mumbai',
        pincode: '400050'
      },
      priority: 'Low',
      status: 'Resolved',
      userId: citizen2._id,
      adminNotes: 'Swings replaced with galvanized chains and walking path LEDs restored.',
      createdAt: daysAgo(38),
      updatedAt: daysAgo(30),
      timeline: [
        { status: 'Pending', note: 'Submitted by resident', updatedBy: citizen2.name, timestamp: daysAgo(38) },
        { status: 'In Progress', note: 'Parks & Gardens team assigned', updatedBy: admin.name, timestamp: daysAgo(34) },
        { status: 'Resolved', note: 'Play equipment repaired and safety checked', updatedBy: admin.name, timestamp: daysAgo(30) }
      ]
    },
    {
      complaintId: 'CP-2026-0007',
      title: 'Open Feeder Pillar Box near Deccan Bus Stop',
      description:
        'Roadside electricity distribution box door is missing, leaving live busbars exposed near a busy school bus pickup point.',
      category: 'Electricity',
      location: {
        address: 'JM Road, Beside Deccan Gymkhana Bus Stop',
        area: 'Deccan',
        city: 'Pune',
        pincode: '411004'
      },
      priority: 'High',
      status: 'In Progress',
      userId: citizen3._id,
      adminNotes: 'Temporary barricade placed; new locked steel enclosure scheduled for installation.',
      createdAt: daysAgo(45),
      updatedAt: daysAgo(40),
      timeline: [
        { status: 'Pending', note: 'High-priority electrical hazard logged', updatedBy: citizen3.name, timestamp: daysAgo(45) },
        { status: 'In Progress', note: 'MSEDCL safety crew secured perimeter', updatedBy: admin.name, timestamp: daysAgo(40) }
      ]
    },
    {
      complaintId: 'CP-2026-0008',
      title: 'Public Restroom Sanitation & Tap Leakage at Adyar Depot',
      description:
        'Community toilet block near the bus terminus lacks regular cleaning and has two continuously leaking overhead taps.',
      category: 'Sanitation & Hygiene',
      location: {
        address: 'LB Road, Adjacent to Adyar Bus Depot',
        area: 'Adyar',
        city: 'Chennai',
        pincode: '600020'
      },
      priority: 'Medium',
      status: 'Resolved',
      userId: citizen4._id,
      adminNotes: 'Plumbing fixtures replaced and sanitation contractor placed on twice-daily roster.',
      createdAt: daysAgo(72),
      updatedAt: daysAgo(65),
      timeline: [
        { status: 'Pending', note: 'Sanitation complaint created', updatedBy: citizen4.name, timestamp: daysAgo(72) },
        { status: 'In Progress', note: 'Sanitation inspector & plumber dispatched', updatedBy: admin.name, timestamp: daysAgo(68) },
        { status: 'Resolved', note: 'Repairs completed and cleaning schedule updated', updatedBy: admin.name, timestamp: daysAgo(65) }
      ]
    },
    {
      complaintId: 'CP-2026-0009',
      title: 'Malfunctioning Pedestrian Signal at Connaught Circle',
      description:
        'Pedestrian crossing timer at Outer Circle Gate 5 stays stuck on red, forcing commuters to cross amidst fast-moving traffic.',
      category: 'Public Safety',
      location: {
        address: 'Outer Circle, Block H Crossing, Connaught Place',
        area: 'Central Delhi',
        city: 'New Delhi',
        pincode: '110001'
      },
      priority: 'High',
      status: 'Resolved',
      userId: citizen1._id,
      adminNotes: 'Signal controller board replaced and synchronized with traffic police feed.',
      createdAt: daysAgo(102),
      updatedAt: daysAgo(96),
      timeline: [
        { status: 'Pending', note: 'Logged with traffic safety details', updatedBy: citizen1.name, timestamp: daysAgo(102) },
        { status: 'In Progress', note: 'Traffic engineering unit investigating controller', updatedBy: admin.name, timestamp: daysAgo(99) },
        { status: 'Resolved', note: 'Signal timer restored and verified', updatedBy: admin.name, timestamp: daysAgo(96) }
      ]
    },
    {
      complaintId: 'CP-2026-0010',
      title: 'Duplicate Request for Speed Breaker Painting on Ring Road',
      description:
        'Requesting reflective yellow paint strips on the speed breaker near the community hall entrance.',
      category: 'Other',
      location: {
        address: 'Jawahar Nagar Main Road, Near Community Hall',
        area: 'Jawahar Nagar',
        city: 'Jaipur',
        pincode: '302004'
      },
      priority: 'Low',
      status: 'Rejected',
      userId: citizen3._id,
      adminNotes: 'Closed as duplicate of an active zonal road-marking work order already scheduled.',
      createdAt: daysAgo(125),
      updatedAt: daysAgo(120),
      timeline: [
        { status: 'Pending', note: 'Complaint submitted', updatedBy: citizen3.name, timestamp: daysAgo(125) },
        { status: 'Rejected', note: 'Merged with existing municipal road-marking work order #WO-412', updatedBy: admin.name, timestamp: daysAgo(120) }
      ]
    }
  ];

  await Complaint.insertMany(complaintsData);
  console.log(`[Seed] ${complaintsData.length} Indian municipal complaints seeded successfully.`);
};

const seedIfEmpty = async () => {
  try {
    const [userCount, complaintCount] = await Promise.all([
      User.countDocuments(),
      Complaint.countDocuments()
    ]);

    if (userCount === 0 && complaintCount === 0) {
      console.log('[Seed] Empty database detected. Seeding Indian demo dataset...');
      await seedDatabase({ reset: false });
    }
  } catch (error) {
    console.error('[Auto-Seed Warning]', error.message);
  }
};

const runCliSeed = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/civicpulse_db';
    await mongoose.connect(mongoUri);
    console.log('[Seed] Database connected for seeding...');

    await seedDatabase({ reset: true });

    console.log('\n--- DEMO ACCOUNTS CREATED ---');
    console.log('Admin Account:   admin@civicpulse.gov        / admin123   (Rajesh Sharma)');
    console.log('Citizen Account: aarav.verma@example.com     / citizen123 (Aarav Verma)');
    console.log('Citizen Account: priya.nair@example.com      / citizen123 (Priya Nair)');
    console.log('Citizen Account: rohan.kulkarni@example.com  / citizen123 (Rohan Kulkarni)');
    console.log('Citizen Account: ananya.iyer@example.com     / citizen123 (Ananya Iyer)');
    console.log('-------------------------------\n');

    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]', error);
    process.exit(1);
  }
};

if (require.main === module) {
  runCliSeed();
}

module.exports = { seedDatabase, seedIfEmpty };
