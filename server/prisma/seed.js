// prisma/seed.js
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seeding database...');

  // 1. Create Admin User
  const adminEmail = 'admin@ujjwalinterior.com';
  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail }
  });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash('ujjwaladmin123', 10);
    await prisma.user.create({
      data: {
        email: adminEmail,
        password: hashedPassword,
        name: 'Ujjwal Admin',
        role: 'admin'
      }
    });
    console.log('Admin user created successfully! (admin@ujjwalinterior.com / ujjwaladmin123)');
  } else {
    console.log('Admin user already exists.');
  }

  // 2. Clear existing data to avoid duplication on re-run
  await prisma.project.deleteMany({});
  await prisma.lead.deleteMany({});
  await prisma.testimonial.deleteMany({});
  await prisma.blogPost.deleteMany({});

  // 3. Create Sample Projects (Luxury Interiors from Unsplash)
  const projects = [
    {
      title: 'Grand Villa Living Room',
      description: 'A neoclassical, double-height ceiling living room combining rich beige textures with elegant custom gold-leaf trims, premium Italian marble flooring, and bespoke velvet seating.',
      category: 'Residential',
      images: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200,https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1200',
      beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
      afterImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
      area: '2,400 Sq Ft',
      timeline: '60 Days',
      budgetRange: '₹18L - ₹22L',
      featured: true
    },
    {
      title: 'Royal Modular Kitchen',
      description: 'Ultra-modern, handleless acrylic finished modular kitchen with smart-pull mechanisms, built-in premium oven and microwave, quartz countertop, and integrated profile lighting.',
      category: 'Modular Kitchen',
      images: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200,https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      beforeImage: 'https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&q=80&w=800',
      afterImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
      area: '350 Sq Ft',
      timeline: '25 Days',
      budgetRange: '₹4.5L - ₹6.5L',
      featured: true
    },
    {
      title: 'Tech-Hub Corporate Office',
      description: 'Modern open-plan office layout for a software company featuring glass partitions, acoustic ceilings, customized ergonomic workspaces, and a dynamic green-wall entrance lounge.',
      category: 'Office',
      images: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200,https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200',
      beforeImage: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800',
      afterImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
      area: '5,000 Sq Ft',
      timeline: '75 Days',
      budgetRange: '₹35L - ₹40L',
      featured: false
    },
    {
      title: 'The Golden Cup Cafe',
      description: 'A chic, instagrammable cafe design in Dhanbad, focusing on rustic brick elements, accent gold ceiling mesh, custom ambient pendant lights, and space-optimized banquet seating.',
      category: 'Commercial',
      images: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200,https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1200',
      beforeImage: 'https://images.unsplash.com/photo-1463797900201-8158092a9d58?auto=format&fit=crop&q=80&w=800',
      afterImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800',
      area: '1,200 Sq Ft',
      timeline: '45 Days',
      budgetRange: '₹12L - ₹15L',
      featured: true
    },
    {
      title: 'Elevate Heights duplex elevation',
      description: 'Modern elevation and building layout featuring a combination of structural steel, composite wood panels, and smart glazing facades to capture maximum natural light.',
      category: 'Architecture',
      images: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200,https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200',
      beforeImage: 'https://images.unsplash.com/photo-1506974210756-8e1b8985d348?auto=format&fit=crop&q=80&w=800',
      afterImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800',
      area: '3,200 Sq Ft',
      timeline: '90 Days',
      budgetRange: '₹45L - ₹55L',
      featured: false
    }
  ];

  for (const project of projects) {
    await prisma.project.create({ data: project });
  }
  console.log('Sample projects created.');

  // 4. Create Sample Testimonials
  const testimonials = [
    {
      clientName: 'Rajesh Sharma',
      companyName: 'Owner, Horizon Ventures',
      review: 'Ujjwal Interior transformed our duplex home into a masterwork of luxury. Their attention to material selection and timeline discipline was exceptional. Highly recommended in Dhanbad!',
      rating: 5,
      beforeAfterStory: 'Turned a dusty brick skeleton into an executive residential retreat.',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder embed
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
    },
    {
      clientName: 'Priya Agarwal',
      companyName: 'Homemaker',
      review: 'I got my modular kitchen done by Ujjwal Interior. It is stylish, incredibly functional, and easy to maintain. Their smart storage layout suggestion doubled our space!',
      rating: 5,
      beforeAfterStory: 'Revamped an outdated 90s kitchen layout into a modern seamless space.',
      videoUrl: null,
      imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
    },
    {
      clientName: 'Dr. Amit Verma',
      companyName: 'CEO, Verma Clinics',
      review: 'Outstanding space planning. They designed our clinic keeping both sterile guidelines and high-end aesthetic values in mind. Patient feedback has been phenomenal.',
      rating: 5,
      beforeAfterStory: 'Optimized workspace waiting areas for better patient flow.',
      videoUrl: null,
      imageUrl: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=200'
    }
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({ data: testimonial });
  }
  console.log('Sample testimonials created.');

  // 5. Create Sample Blog Posts
  const blogs = [
    {
      title: '5 Modern Trends for Modular Kitchens in 2026',
      excerpt: 'Discover the latest designs combining handleless acrylic cabinets, smart pullout counters, and gold profile lighting.',
      content: 'Modular kitchens have evolved from simple kitchen arrangements to core lifestyle centers of the modern household. In 2026, we are seeing major trends: 1. Clean Handleless Cabinets (Push-to-open or Gola profiles) which give a sleek look. 2. Quartz and Dekton countertops for scratches and heat resistance. 3. Hidden pantry units with intelligent pull-out trays maximizing corner space. 4. Luxury gold profile lighting beneath overhead cabinets.',
      coverImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
      author: 'Ujjwal Kumar'
    },
    {
      title: 'How to Choose the Right Materials for Luxury False Ceilings',
      excerpt: 'A comprehensive guide on combining gypsum, wooden louvers, and cove LED lighting for an exquisite ceiling layout.',
      content: 'Ceilings are often called the fifth wall. To make them stand out, a premium interior requires selecting materials that offer visual depth. We suggest Gypsum boards for standard clean drop ceilings, veneered wooden rafters or louvers to add warmth, and hidden profile LED lighting to create a glowing border effect.',
      coverImage: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=800',
      author: 'Anoop Singh'
    }
  ];

  for (const blog of blogs) {
    await prisma.blogPost.create({ data: blog });
  }
  console.log('Sample blogs created.');

  // 6. Create CRM Leads in various pipeline stages
  const leads = [
    {
      name: 'Suresh Mahato',
      email: 'suresh.mahato@gmail.com',
      phone: '9876543210',
      projectType: 'Modular Kitchen',
      estimatedCost: 550000.0,
      status: 'New',
      notes: 'Interested in premium acrylic finish and quartz countertop. Wants site survey on Sunday.',
      assignedTo: 'Ujjwal Kumar'
    },
    {
      name: 'Aditi Roy',
      email: 'aditi.roy@outlook.com',
      phone: '8765432109',
      projectType: 'Living Room Design',
      estimatedCost: 350000.0,
      status: 'Contacted',
      notes: 'Initial call done. Shared rough layout design ideas. Neoclassical style liked by client.',
      assignedTo: 'Anoop Singh'
    },
    {
      name: 'Ramesh Singh',
      email: 'ramesh.singh@yahoo.com',
      phone: '7654321098',
      projectType: 'Luxury Home Interiors',
      estimatedCost: 1500000.0,
      status: 'Proposal',
      notes: '3D views shared. Waiting for budget confirmation and final material selection adjustments.',
      assignedTo: 'Ujjwal Kumar'
    },
    {
      name: 'Neha Chaurasia',
      email: 'neha.c@gmail.com',
      phone: '6543210987',
      projectType: 'Commercial Office',
      estimatedCost: 2800000.0,
      status: 'In Progress',
      notes: 'Site work ongoing. Gypsum partition and false ceiling installation are under progress.',
      assignedTo: 'Ujjwal Kumar'
    },
    {
      name: 'Vikram Aditya',
      email: 'vikram.aditya@gmail.com',
      phone: '9988776655',
      projectType: 'Duplex Architect Plan',
      estimatedCost: 800000.0,
      status: 'Closed Won',
      notes: 'Elevation approved, layouts delivered, payment completed. Client is very happy.',
      assignedTo: 'Anoop Singh'
    }
  ];

  for (const lead of leads) {
    await prisma.lead.create({ data: lead });
  }
  console.log('Sample CRM leads created.');

  console.log('Database seeding completed successfully!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
