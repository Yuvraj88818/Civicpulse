const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Complaint = require('../models/Complaint');

dotenv.config({ path: '../.env' });

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/civicpulse_db';
    await mongoose.connect(mongoUri);
    console.log('[Seed] Database connected for seeding...');

    // Clear existing data
    await User.deleteMany();
    await Complaint.deleteMany();
    console.log('[Seed] Existing collections cleared.');

    // Create Users
    const admin = await User.create({
      name: 'Municipal Admin Officer',
      email: 'admin@civicpulse.gov',
      password: 'admin123',
      role: 'admin',
      phone: '+1 (555) 019-2831',
      address: 'City Hall Annex, Department of Public Works'
    });

    const citizen1 = await User.create({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'citizen123',
      role: 'citizen',
      phone: '+1 (555) 438-9901',
      address: '742 Evergreen Terrace, Sector 4'
    });

    const citizen2 = await User.create({
      name: 'Sarah Smith',
      email: 'sarah.smith@example.com',
      password: 'citizen123',
      role: 'citizen',
      phone: '+1 (555) 882-1049',
      address: '104 West Oak Street, Downtown'
    });

    console.log('[Seed] Admin & Citizen accounts created.');

    // Sample complaints
    const complaintsData = [
      {
        complaintId: 'CP-2026-0001',
        title: 'Severe Pothole Cluster near Central Metro Station',
        description: 'Large hazardous potholes occupying the right lane heading north. Multiple vehicles reported tire damage during peak morning transit hours.',
        category: 'Roads & Infrastructure',
        location: {
          address: 'Station Road, Opposite Gate 2 Central Metro',
          area: 'Central District',
          city: 'Metropolis',
          pincode: '10001'
        },
        priority: 'High',
        status: 'In Progress',
        userId: citizen1._id,
        adminNotes: 'Field engineering inspection team assigned. Asphalt patching scheduled.',
        timeline: [
          { status: 'Pending', note: 'Complaint logged by citizen', updatedBy: 'John Doe', timestamp: new Date(Date.now() - 5 * 86400000) },
          { status: 'In Progress', note: 'Road maintenance unit dispatched for site survey', updatedBy: 'Municipal Admin Officer', timestamp: new Date(Date.now() - 2 * 86400000) }
        ]
      },
      {
        complaintId: 'CP-2026-0002',
        title: 'Overflowing Waste Containers at Community Park Gate',
        description: 'Commercial waste bins have not been cleared for 4 days. Strong odor and sanitation hazard developing near child play area.',
        category: 'Garbage & Waste',
        location: {
          address: 'Greenwood Park South Entrance',
          area: 'Sector 4',
          city: 'Metropolis',
          pincode: '10004'
        },
        priority: 'High',
        status: 'Pending',
        userId: citizen1._id,
        timeline: [
          { status: 'Pending', note: 'Complaint submitted with high urgency request', updatedBy: 'John Doe', timestamp: new Date(Date.now() - 1 * 86400000) }
        ]
      },
      {
        complaintId: 'CP-2026-0003',
        title: 'Low Water Supply Pressure during Morning Hours',
        description: 'Residential water pressure drops below operational levels between 6:00 AM and 9:00 AM daily across West Oak Street block.',
        category: 'Water Supply',
        location: {
          address: '100-150 West Oak Street Block',
          area: 'Downtown West',
          city: 'Metropolis',
          pincode: '10002'
        },
        priority: 'Medium',
        status: 'Resolved',
        userId: citizen2._id,
        adminNotes: 'Booster pump failure at Substation 3 replaced and tested clean.',
        timeline: [
          { status: 'Pending', note: 'Ticket created', updatedBy: 'Sarah Smith', timestamp: new Date(Date.now() - 10 * 86400000) },
          { status: 'In Progress', note: 'Hydraulic technicians investigating valve pressure', updatedBy: 'Municipal Admin Officer', timestamp: new Date(Date.now() - 8 * 86400000) },
          { status: 'Resolved', note: 'Substation pump replaced. Pressure restored to 45 PSI.', updatedBy: 'Municipal Admin Officer', timestamp: new Date(Date.now() - 3 * 86400000) }
        ]
      },
      {
        complaintId: 'CP-2026-0004',
        title: 'Non-functional Streetlights on 5th Avenue Boulevard',
        description: 'Entire sequence of 8 LED street lights out from 5th Ave crossing to 8th St, creating safety concerns at night for pedestrians.',
        category: 'Street Lights',
        location: {
          address: '5th Avenue & 8th Street Intersection',
          area: 'North Hills',
          city: 'Metropolis',
          pincode: '10008'
        },
        priority: 'Medium',
        status: 'In Progress',
        userId: citizen2._id,
        adminNotes: 'Electrical circuit breaker fault identified.',
        timeline: [
          { status: 'Pending', note: 'Reported by resident', updatedBy: 'Sarah Smith', timestamp: new Date(Date.now() - 4 * 86400000) },
          { status: 'In Progress', note: 'Municipal electrician deployed', updatedBy: 'Municipal Admin Officer', timestamp: new Date(Date.now() - 1 * 86400000) }
        ]
      },
      {
        complaintId: 'CP-2026-0005',
        title: 'Blockage in Main Stormwater Drain on Riverbed Lane',
        description: 'Debris buildup preventing rainfall drainage. Street experiences waterlogging during moderate rain.',
        category: 'Drainage & Sewage',
        location: {
          address: 'Riverbed Lane near Bridge 3',
          area: 'Eastside',
          city: 'Metropolis',
          pincode: '10005'
        },
        priority: 'High',
        status: 'Pending',
        userId: citizen1._id,
        timeline: [
          { status: 'Pending', note: 'Drainage clearing ticket initiated', updatedBy: 'John Doe', timestamp: new Date(Date.now() - 2 * 3600000) }
        ]
      },
      {
        complaintId: 'CP-2026-0006',
        title: 'Damaged Playground Equipment in Sunshine Park',
        description: 'Swing set chain snapped and slide ladder steps loose. Risk to children.',
        category: 'Parks & Recreation',
        location: {
          address: 'Sunshine Community Park',
          area: 'Sector 4',
          city: 'Metropolis',
          pincode: '10004'
        },
        priority: 'Low',
        status: 'Resolved',
        userId: citizen2._id,
        adminNotes: 'Equipment replaced with safety certified stainless steel fixtures.',
        timeline: [
          { status: 'Pending', note: 'Submitted', updatedBy: 'Sarah Smith', timestamp: new Date(Date.now() - 14 * 86400000) },
          { status: 'Resolved', note: 'Repaired by Municipal Parks Department', updatedBy: 'Municipal Admin Officer', timestamp: new Date(Date.now() - 6 * 86400000) }
        ]
      }
    ];

    await Complaint.insertMany(complaintsData);
    console.log('[Seed] Sample municipal complaints seeded successfully.');

    console.log('\n--- DEMO ACCOUNTS CREATED ---');
    console.log('Admin Account:   admin@civicpulse.gov   / admin123');
    console.log('Citizen Account: john.doe@example.com   / citizen123');
    console.log('Citizen Account: sarah.smith@example.com / citizen123');
    console.log('-------------------------------\n');

    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]', error);
    process.exit(1);
  }
};

seedDB();
