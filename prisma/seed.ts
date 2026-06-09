import { PrismaClient } from '../src/generated/prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';

const url = process.env.DATABASE_URL || 'file:dev.db';
const adapter = new PrismaLibSql({ url });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Clearing database...');
  await prisma.review.deleteMany();
  await prisma.cutoff.deleteMany();
  await prisma.course.deleteMany();
  await prisma.college.deleteMany();

  console.log('Seeding colleges...');

  const iitb = await prisma.college.create({
    data: {
      name: 'Indian Institute of Technology Bombay',
      slug: 'iit-bombay',
      location: 'Powai, Mumbai',
      state: 'Maharashtra',
      city: 'Mumbai',
      fees: 220000,
      rating: 4.8,
      type: 'Public',
      established: 1958,
      nirfRank: 3,
      bannerImage: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1600&auto=format&fit=crop&q=80',
      logoImage: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=120&auto=format&fit=crop&q=80',
      overview: 'Established in 1958, the Indian Institute of Technology Bombay (IITB) is one of the premier public engineering institutions in India. Located in Powai, Mumbai, it offers world-class research facilities, highly qualified faculty, and an vibrant campus life between Vihar and Powai lakes.',
      medianPackage: 21.82,
      highestPackage: 85.00,
      topRecruiters: 'Google, Microsoft, Apple, Qualcomm, Tower Research, McKinsey & Company',
      courses: {
        create: [
          { name: 'B.Tech Computer Science & Engineering', degree: 'B.Tech', duration: '4 Years', fees: 220000, seats: 120 },
          { name: 'B.Tech Electrical Engineering', degree: 'B.Tech', duration: '4 Years', fees: 220000, seats: 100 },
          { name: 'B.Tech Mechanical Engineering', degree: 'B.Tech', duration: '4 Years', fees: 220000, seats: 120 },
          { name: 'M.Tech Microelectronics', degree: 'M.Tech', duration: '2 Years', fees: 50000, seats: 40 }
        ]
      },
      cutoffs: {
        create: [
          { exam: 'JEE Advanced', branch: 'Computer Science & Engineering', category: 'General', quota: 'AI', cutoffRank: 67, year: 2025 },
          { exam: 'JEE Advanced', branch: 'Computer Science & Engineering', category: 'OBC', quota: 'AI', cutoffRank: 35, year: 2025 },
          { exam: 'JEE Advanced', branch: 'Computer Science & Engineering', category: 'SC', quota: 'AI', cutoffRank: 15, year: 2025 },
          { exam: 'JEE Advanced', branch: 'Electrical Engineering', category: 'General', quota: 'AI', cutoffRank: 480, year: 2025 },
          { exam: 'JEE Advanced', branch: 'Mechanical Engineering', category: 'General', quota: 'AI', cutoffRank: 1600, year: 2025 }
        ]
      },
      reviews: {
        create: [
          { author: 'Rahul Sharma', rating: 5, comment: 'Undoubtedly the best college in India for tech. The coding culture and the exposure you get here are unparalleled. Mood Indigo is fantastic.' },
          { author: 'Sneha Patel', rating: 4, comment: 'Amazing campus life and academic rigor. Professors are extremely helpful, though the workload can get quite high sometimes.' }
        ]
      }
    }
  });

  const iitd = await prisma.college.create({
    data: {
      name: 'Indian Institute of Technology Delhi',
      slug: 'iit-delhi',
      location: 'Hauz Khas, New Delhi',
      state: 'Delhi',
      city: 'New Delhi',
      fees: 230000,
      rating: 4.7,
      type: 'Public',
      established: 1961,
      nirfRank: 2,
      bannerImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&auto=format&fit=crop&q=80',
      logoImage: 'https://images.unsplash.com/photo-1594312915251-48db9280c8f1?w=120&auto=format&fit=crop&q=80',
      overview: 'Located in the historic neighborhood of Hauz Khas, New Delhi, IIT Delhi is a public research university and Institute of Eminence. It is renowned for its academic excellence, cutting-edge labs, and its strong placement connections in tech, consulting, and finance.',
      medianPackage: 20.00,
      highestPackage: 80.00,
      topRecruiters: 'Microsoft, Goldman Sachs, Uber, Intel, NVIDIA, BCG, Bain',
      courses: {
        create: [
          { name: 'B.Tech Computer Science & Engineering', degree: 'B.Tech', duration: '4 Years', fees: 230000, seats: 110 },
          { name: 'B.Tech Electrical Engineering', degree: 'B.Tech', duration: '4 Years', fees: 230000, seats: 100 },
          { name: 'B.Tech Chemical Engineering', degree: 'B.Tech', duration: '4 Years', fees: 230000, seats: 90 }
        ]
      },
      cutoffs: {
        create: [
          { exam: 'JEE Advanced', branch: 'Computer Science & Engineering', category: 'General', quota: 'AI', cutoffRank: 115, year: 2025 },
          { exam: 'JEE Advanced', branch: 'Electrical Engineering', category: 'General', quota: 'AI', cutoffRank: 550, year: 2025 }
        ]
      },
      reviews: {
        create: [
          { author: 'Amit Verma', rating: 5, comment: 'Hauz Khas is the perfect location for a college! Great placements, world-class infrastructure, and amazing peer groups.' }
        ]
      }
    }
  });

  const bitsp = await prisma.college.create({
    data: {
      name: 'Birla Institute of Technology and Science, Pilani',
      slug: 'bits-pilani',
      location: 'Vidya Vihar, Pilani',
      state: 'Rajasthan',
      city: 'Pilani',
      fees: 540000,
      rating: 4.6,
      type: 'Private',
      established: 1964,
      nirfRank: 25,
      bannerImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&auto=format&fit=crop&q=80',
      logoImage: 'https://images.unsplash.com/photo-1560780552-ba54683cb263?w=120&auto=format&fit=crop&q=80',
      overview: 'BITS Pilani is one of the most prestigious private technical universities in India. With a unique "No Attendance Policy" and the popular "Dual Degree" system, it promotes entrepreneurship and individual academic freedom. It has a stellar alumni network.',
      medianPackage: 18.00,
      highestPackage: 60.75,
      topRecruiters: 'Google, Salesforce, Amazon, Barclays, Nvidia, Ernst & Young',
      courses: {
        create: [
          { name: 'B.E. Computer Science', degree: 'B.E.', duration: '4 Years', fees: 540000, seats: 120 },
          { name: 'B.E. Electronics & Communication Engineering', degree: 'B.E.', duration: '4 Years', fees: 540000, seats: 100 },
          { name: 'B.E. Mechanical Engineering', degree: 'B.E.', duration: '4 Years', fees: 540000, seats: 100 }
        ]
      },
      cutoffs: {
        create: [
          // BITSAT score cutoffs are formatted as ranks or scores. Let's seed score out of 390
          { exam: 'BITSAT', branch: 'Computer Science', category: 'General', quota: 'AI', cutoffRank: 331, year: 2025 },
          { exam: 'BITSAT', branch: 'Electronics & Communication Engineering', category: 'General', quota: 'AI', cutoffRank: 295, year: 2025 }
        ]
      },
      reviews: {
        create: [
          { author: 'Tanmay Bhatia', rating: 5, comment: 'Its zero attendance policy allows you to explore coding, sports, or startup ideas. High fees but totally worth the ROI due to BITSian network.' }
        ]
      }
    }
  });

  const dtu = await prisma.college.create({
    data: {
      name: 'Delhi Technological University',
      slug: 'dtu-delhi',
      location: 'Bawana Road, Shahbad Daulatpur',
      state: 'Delhi',
      city: 'Delhi',
      fees: 200000,
      rating: 4.4,
      type: 'Public',
      established: 1941,
      nirfRank: 35,
      bannerImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&auto=format&fit=crop&q=80',
      logoImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=120&auto=format&fit=crop&q=80',
      overview: 'Delhi Technological University (formerly Delhi College of Engineering - DCE) is a premier public university in New Delhi. Known for its strong placements and research, it offers 85% seat reservation for Delhi region candidates via JAC Delhi.',
      medianPackage: 13.00,
      highestPackage: 52.00,
      topRecruiters: 'Amazon, Adobe, Uber, Sprinklr, Deloitte, KPMG, PwC',
      courses: {
        create: [
          { name: 'B.Tech Computer Science & Engineering', degree: 'B.Tech', duration: '4 Years', fees: 200000, seats: 360 },
          { name: 'B.Tech Software Engineering', degree: 'B.Tech', duration: '4 Years', fees: 200000, seats: 180 },
          { name: 'B.Tech Electronics & Communication Engineering', degree: 'B.Tech', duration: '4 Years', fees: 200000, seats: 240 }
        ]
      },
      cutoffs: {
        create: [
          { exam: 'JEE Main', branch: 'Computer Science & Engineering', category: 'General', quota: 'HS', cutoffRank: 12500, year: 2025 },
          { exam: 'JEE Main', branch: 'Computer Science & Engineering', category: 'General', quota: 'AI', cutoffRank: 4200, year: 2025 },
          { exam: 'JEE Main', branch: 'Software Engineering', category: 'General', quota: 'HS', cutoffRank: 17800, year: 2025 },
          { exam: 'JEE Main', branch: 'Electronics & Communication Engineering', category: 'General', quota: 'HS', cutoffRank: 24500, year: 2025 }
        ]
      },
      reviews: {
        create: [
          { author: 'Vikram Singh', rating: 4, comment: 'Placements are neck-to-neck with IITs for tech branches. The campus is huge (160+ acres) and has top sports infrastructure.' }
        ]
      }
    }
  });

  const nitt = await prisma.college.create({
    data: {
      name: 'National Institute of Technology Trichy',
      slug: 'nit-trichy',
      location: 'Tiruchirappalli',
      state: 'Tamil Nadu',
      city: 'Tiruchirappalli',
      fees: 150000,
      rating: 4.5,
      type: 'Public',
      established: 1964,
      nirfRank: 9,
      bannerImage: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1600&auto=format&fit=crop&q=80',
      logoImage: 'https://images.unsplash.com/photo-1544717302-de29042820dd?w=120&auto=format&fit=crop&q=80',
      overview: 'NIT Tiruchirappalli (also known as NIT Trichy) is a public engineering university and the highest-ranked NIT in India under the NIRF ranking. It has a beautiful campus spanning 800 acres, offering a wide array of clubs, symposia, and research centers.',
      medianPackage: 15.00,
      highestPackage: 50.00,
      topRecruiters: 'Morgan Stanley, Texas Instruments, Nvidia, Amazon, Siemens',
      courses: {
        create: [
          { name: 'B.Tech Computer Science & Engineering', degree: 'B.Tech', duration: '4 Years', fees: 150000, seats: 110 },
          { name: 'B.Tech Electronics & Communication Engineering', degree: 'B.Tech', duration: '4 Years', fees: 150000, seats: 100 }
        ]
      },
      cutoffs: {
        create: [
          { exam: 'JEE Main', branch: 'Computer Science & Engineering', category: 'General', quota: 'AI', cutoffRank: 1500, year: 2025 },
          { exam: 'JEE Main', branch: 'Computer Science & Engineering', category: 'General', quota: 'HS', cutoffRank: 4800, year: 2025 }
        ]
      },
      reviews: {
        create: [
          { author: 'Karthik Raja', rating: 5, comment: 'Superb peer group and a very active campus life. Pragyan and Festember are legendary festivals. Top-tier placements.' }
        ]
      }
    }
  });

  const vit = await prisma.college.create({
    data: {
      name: 'Vellore Institute of Technology',
      slug: 'vit-vellore',
      location: 'Katpadi, Vellore',
      state: 'Tamil Nadu',
      city: 'Vellore',
      fees: 198000,
      rating: 4.1,
      type: 'Private',
      established: 1984,
      nirfRank: 11,
      bannerImage: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=1600&auto=format&fit=crop&q=80',
      logoImage: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=120&auto=format&fit=crop&q=80',
      overview: 'VIT Vellore is a private university located in Tamil Nadu, India. It has been recognized as an Institution of Eminence by the Government of India. The campus is known for its modern architecture, fully equipped hostels, and its diverse student community from all states.',
      medianPackage: 9.00,
      highestPackage: 44.00,
      topRecruiters: 'TCS, Wipro, Cognizant, Infosys, Cisco, Microsoft',
      courses: {
        create: [
          { name: 'B.Tech Computer Science & Engineering', degree: 'B.Tech', duration: '4 Years', fees: 198000, seats: 1200 },
          { name: 'B.Tech Information Technology', degree: 'B.Tech', duration: '4 Years', fees: 198000, seats: 360 }
        ]
      },
      cutoffs: {
        create: [
          // VITEEE ranks are custom. We can model them under VITEEE exam.
          { exam: 'VITEEE', branch: 'Computer Science & Engineering', category: 'General', quota: 'AI', cutoffRank: 8000, year: 2025 }
        ]
      },
      reviews: {
        create: [
          { author: 'Anjali Sharma', rating: 4, comment: 'Excellent campus infrastructure. Fully automated services. Some rules are a bit strict for hostelers, but placements are highly active.' }
        ]
      }
    }
  });

  const iima = await prisma.college.create({
    data: {
      name: 'Indian Institute of Management Ahmedabad',
      slug: 'iim-ahmedabad',
      location: 'Vastrapur, Ahmedabad',
      state: 'Gujarat',
      city: 'Ahmedabad',
      fees: 2500000,
      rating: 4.9,
      type: 'Public',
      established: 1961,
      nirfRank: 1,
      bannerImage: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5c?w=1600&auto=format&fit=crop&q=80',
      logoImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=120&auto=format&fit=crop&q=80',
      overview: 'Established in 1961, IIM Ahmedabad is the premier business school in India. It is famous for its iconic brick architecture designed by Louis Kahn, its highly rigorous Case Study method, and producing global business leaders, CEOs, and economists.',
      medianPackage: 31.50,
      highestPackage: 115.00,
      topRecruiters: 'Goldman Sachs, Morgan Stanley, McKinsey, Boston Consulting Group, Bain & Company, Tata Group',
      courses: {
        create: [
          { name: 'Post Graduate Programme in Management (MBA)', degree: 'MBA', duration: '2 Years', fees: 1250000, seats: 390 },
          { name: 'PGP in Food and Agri-Business Management', degree: 'MBA', duration: '2 Years', fees: 1100000, seats: 50 }
        ]
      },
      cutoffs: {
        create: [
          // CAT Cutoff (Percentiles are stored as cutoffRank, here we use percentiles multiplied by 100 for precision, or actual CAT rank)
          // Let's seed CAT Percentile Cutoff. Percentile 99.5 = 9950, or let's use the Rank in CAT exam. Let's use Percentile * 100 (e.g. 9900 for 99.0%)
          { exam: 'CAT', branch: 'Post Graduate Programme in Management (MBA)', category: 'General', quota: 'AI', cutoffRank: 9900, year: 2025 },
          { exam: 'CAT', branch: 'Post Graduate Programme in Management (MBA)', category: 'OBC', quota: 'AI', cutoffRank: 9500, year: 2025 }
        ]
      },
      reviews: {
        create: [
          { author: 'Meera Nair', rating: 5, comment: 'An absolute life-changing experience. The Case Method teaches you real-life decision-making. Placements are legendary; you can get roles in top global buy-side funds.' }
        ]
      }
    }
  });

  const iimb = await prisma.college.create({
    data: {
      name: 'Indian Institute of Management Bangalore',
      slug: 'iim-bangalore',
      location: 'Bannerghatta Road, Bengaluru',
      state: 'Karnataka',
      city: 'Bengaluru',
      fees: 2450000,
      rating: 4.8,
      type: 'Public',
      established: 1973,
      nirfRank: 2,
      bannerImage: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1600&auto=format&fit=crop&q=80',
      logoImage: 'https://images.unsplash.com/photo-1541829011-856ed62d5292?w=120&auto=format&fit=crop&q=80',
      overview: 'Located in India\'s silicon valley, IIM Bangalore is famous for its stone architecture and lush green canopy. The school is highly valued for its strong digital business focus and close linkages with tech giants and global consulting groups.',
      medianPackage: 30.00,
      highestPackage: 100.00,
      topRecruiters: 'McKinsey, BCG, Accenture Strategy, Microsoft, Amazon, RPG Group',
      courses: {
        create: [
          { name: 'Post Graduate Programme in Management (MBA)', degree: 'MBA', duration: '2 Years', fees: 1225000, seats: 410 }
        ]
      },
      cutoffs: {
        create: [
          { exam: 'CAT', branch: 'Post Graduate Programme in Management (MBA)', category: 'General', quota: 'AI', cutoffRank: 9850, year: 2025 }
        ]
      },
      reviews: {
        create: [
          { author: 'Rohan Gupta', rating: 5, comment: 'Lush green campus, fantastic professors, and excellent industry interactions. Placements are completed within 3 days.' }
        ]
      }
    }
  });

  const aiims = await prisma.college.create({
    data: {
      name: 'All India Institute of Medical Sciences, New Delhi',
      slug: 'aiims-delhi',
      location: 'Ansari Nagar, New Delhi',
      state: 'Delhi',
      city: 'New Delhi',
      fees: 1628, // Yes, AIIMS yearly fees are extremely low!
      rating: 4.9,
      type: 'Public',
      established: 1956,
      nirfRank: 1,
      bannerImage: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=1600&auto=format&fit=crop&q=80',
      logoImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=120&auto=format&fit=crop&q=80',
      overview: 'AIIMS New Delhi is the leading medical school and public hospital in India. Established in 1956, it is ranked #1 in the medical category by NIRF. It offers cutting-edge clinical exposure and handles millions of patients annually, offering unmatched hands-on learning.',
      medianPackage: 18.00,
      highestPackage: 35.00,
      topRecruiters: 'Apollo Hospitals, Max Healthcare, Fortis, WHO, Mount Sinai, Mayo Clinic',
      courses: {
        create: [
          { name: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)', degree: 'MBBS', duration: '5.5 Years', fees: 1628, seats: 125 }
        ]
      },
      cutoffs: {
        create: [
          { exam: 'NEET', branch: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)', category: 'General', quota: 'AI', cutoffRank: 55, year: 2025 },
          { exam: 'NEET', branch: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)', category: 'OBC', quota: 'AI', cutoffRank: 250, year: 2025 },
          { exam: 'NEET', branch: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)', category: 'SC', quota: 'AI', cutoffRank: 900, year: 2025 }
        ]
      },
      reviews: {
        create: [
          { author: 'Dr. Vivek Anand', rating: 5, comment: 'The ultimate dream for any medical aspirant. Virtually zero fees and the highest patient load. The residency matches for USA/UK are also incredibly high.' }
        ]
      }
    }
  });

  const mahe = await prisma.college.create({
    data: {
      name: 'Manipal Academy of Higher Education',
      slug: 'manipal-university',
      location: 'Madhav Nagar, Manipal',
      state: 'Karnataka',
      city: 'Manipal',
      fees: 325000,
      rating: 4.3,
      type: 'Private',
      established: 1953,
      nirfRank: 16,
      bannerImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&auto=format&fit=crop&q=80',
      logoImage: 'https://images.unsplash.com/photo-1590012314607-cda9d9b6a9a9?w=120&auto=format&fit=crop&q=80',
      overview: 'MAHE (Manipal University) is a private deemed university located in Manipal, Karnataka. It offers diverse streams including Engineering (MIT), Medicine (KMC), and Communication. The campus is a vibrant student town on a scenic plateau overlooking the Arabian Sea.',
      medianPackage: 8.50,
      highestPackage: 42.00,
      topRecruiters: 'Amazon, Microsoft, Cisco, Intel, Philips, GE Healthcare',
      courses: {
        create: [
          { name: 'B.Tech Computer Science & Engineering', degree: 'B.Tech', duration: '4 Years', fees: 325000, seats: 180 },
          { name: 'MBBS (Kasturba Medical College)', degree: 'MBBS', duration: '5.5 Years', fees: 1780000, seats: 250 }
        ]
      },
      cutoffs: {
        create: [
          { exam: 'MET', branch: 'Computer Science & Engineering', category: 'General', quota: 'AI', cutoffRank: 1050, year: 2025 },
          { exam: 'NEET', branch: 'MBBS (Kasturba Medical College)', category: 'General', quota: 'AI', cutoffRank: 42000, year: 2025 }
        ]
      },
      reviews: {
        create: [
          { author: 'Siddharth Roy', rating: 4, comment: 'Manipal is a student paradise. The town is built around the university. Placements are very decent, and you get to meet people from all over the world.' }
        ]
      }
    }
  });

  const fmsd = await prisma.college.create({
    data: {
      name: 'Faculty of Management Studies, Delhi University',
      slug: 'fms-delhi',
      location: 'Malka Ganj, New Delhi',
      state: 'Delhi',
      city: 'New Delhi',
      fees: 100000,
      rating: 4.7,
      type: 'Public',
      established: 1954,
      nirfRank: 30,
      bannerImage: 'https://images.unsplash.com/photo-1527891751199-7225231a68dd?w=1600&auto=format&fit=crop&q=80',
      logoImage: 'https://images.unsplash.com/photo-1560780552-ba54683cb263?w=120&auto=format&fit=crop&q=80',
      overview: 'FMS Delhi is a premier public business school affiliated with the University of Delhi. Known as the "Red Building of Dreams", it has the absolute best return on investment (ROI) in management education globally, with nominal fees and placements at par with IIM A/B/C.',
      medianPackage: 28.20,
      highestPackage: 58.00,
      topRecruiters: 'HUL, P&G, EY, McKinsey, BCG, Amazon, Morgan Stanley, HSBC',
      courses: {
        create: [
          { name: 'MBA Full Time', degree: 'MBA', duration: '2 Years', fees: 50000, seats: 287 }
        ]
      },
      cutoffs: {
        create: [
          { exam: 'CAT', branch: 'MBA Full Time', category: 'General', quota: 'AI', cutoffRank: 9800, year: 2025 }
        ]
      },
      reviews: {
        create: [
          { author: 'Neha Aggarwal', rating: 5, comment: 'Unmatched ROI. You pay practically nothing compared to IIMs and get placed in the same consulting and marketing roles. Highly collaborative culture.' }
        ]
      }
    }
  });

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
