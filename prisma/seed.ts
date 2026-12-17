import { PrismaClient, UserRole } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Create admin user
  const adminPassword = await hashPassword("admin123");
  const admin = await prisma.user.upsert({
    where: { email: "admin@studio.com" },
    update: {},
    create: {
      email: "admin@studio.com",
      name: "Admin User",
      passwordHash: adminPassword,
      role: UserRole.ADMIN,
      emailVerified: new Date(),
    },
  });
  console.log("✅ Admin user created:", admin.email);

  // Create photographer users
  const photographerPassword = await hashPassword("photo123");
  
  const photographer1 = await prisma.user.upsert({
    where: { email: "sarah@studio.com" },
    update: {},
    create: {
      email: "sarah@studio.com",
      name: "Sarah Johnson",
      passwordHash: photographerPassword,
      role: UserRole.PHOTOGRAPHER,
      emailVerified: new Date(),
      phone: "+1-555-0101",
      timezone: "America/New_York",
    },
  });

  const photographer2 = await prisma.user.upsert({
    where: { email: "mike@studio.com" },
    update: {},
    create: {
      email: "mike@studio.com",
      name: "Mike Chen",
      passwordHash: photographerPassword,
      role: UserRole.PHOTOGRAPHER,
      emailVerified: new Date(),
      phone: "+1-555-0102",
      timezone: "America/Los_Angeles",
    },
  });

  const photographer3 = await prisma.user.upsert({
    where: { email: "emma@studio.com" },
    update: {},
    create: {
      email: "emma@studio.com",
      name: "Emma Davis",
      passwordHash: photographerPassword,
      role: UserRole.PHOTOGRAPHER,
      emailVerified: new Date(),
      phone: "+1-555-0103",
      timezone: "America/Chicago",
    },
  });
  console.log("✅ Photographer users created");

  // Create photographer profiles
  await prisma.photographer.upsert({
    where: { userId: photographer1.id },
    update: {},
    create: {
      userId: photographer1.id,
      bio: "Award-winning wedding and portrait photographer with over 10 years of experience. Known for capturing authentic moments and creating timeless images.",
      shortBio: "Award-winning wedding & portrait photographer",
      specialties: ["WEDDING", "PORTRAIT", "ENGAGEMENT", "FAMILY"],
      experienceYears: 12,
      baseLocation: "New York, NY",
      travelRadius: 100,
      travelFee: 150,
      equipment: [
        "Canon R5", "Canon R3", "RF 24-70mm f/2.8", "RF 70-200mm f/2.8",
        "RF 85mm f/1.2", "RF 35mm f/1.4", "Profoto A10", "DJI Mavic 3"
      ],
      portfolioImages: [
        "/portfolio/sarah-1.jpg",
        "/portfolio/sarah-2.jpg",
        "/portfolio/sarah-3.jpg"
      ],
      socialLinks: {
        instagram: "sarahjohnsonphoto",
        website: "sarahjohnson.com",
        facebook: "sarahjohnsonphotography"
      },
      hourlyRate: 400,
      dayRate: 3000,
      isActive: true,
    },
  });

  await prisma.photographer.upsert({
    where: { userId: photographer2.id },
    update: {},
    create: {
      userId: photographer2.id,
      bio: "Commercial and product photographer specializing in brand storytelling. Worked with Fortune 500 companies and startups alike.",
      shortBio: "Commercial & product photographer",
      specialties: ["COMMERCIAL", "PRODUCT", "REAL_ESTATE", "HEADSHOT"],
      experienceYears: 8,
      baseLocation: "Los Angeles, CA",
      travelRadius: 50,
      travelFee: 200,
      equipment: [
        "Sony A7R IV", "Sony A1", "FE 24-70mm f/2.8 GM", "FE 90mm f/2.8 Macro",
        "FE 16-35mm f/2.8 GM", "Profoto B10", "Capture One"
      ],
      portfolioImages: [
        "/portfolio/mike-1.jpg",
        "/portfolio/mike-2.jpg"
      ],
      socialLinks: {
        instagram: "mikechenphoto",
        website: "mikechen.com",
        linkedin: "mikechenphoto"
      },
      hourlyRate: 350,
      dayRate: 2500,
      isActive: true,
    },
  });

  await prisma.photographer.upsert({
    where: { userId: photographer3.id },
    update: {},
    create: {
      userId: photographer3.id,
      bio: "Event and documentary photographer with a photojournalistic approach. Capturing the energy and emotion of every event.",
      shortBio: "Event & documentary photographer",
      specialties: ["EVENT", "WEDDING", "COMMERCIAL"],
      experienceYears: 6,
      baseLocation: "Chicago, IL",
      travelRadius: 75,
      travelFee: 100,
      equipment: [
        "Nikon Z9", "Nikon Z8", "Z 24-70mm f/2.8", "Z 70-200mm f/2.8",
        "Z 85mm f/1.8", "SB-5000", "DJI Mini 3 Pro"
      ],
      portfolioImages: [
        "/portfolio/emma-1.jpg",
        "/portfolio/emma-2.jpg"
      ],
      socialLinks: {
        instagram: "emmadavisphoto",
        website: "emmadavis.com"
      },
      hourlyRate: 300,
      dayRate: 2200,
      isActive: true,
    },
  });
  console.log("✅ Photographer profiles created");

  // Fetch photographer profiles to get their IDs
  const photographerProfiles = await prisma.photographer.findMany({
    where: {
      userId: { in: [photographer1.id, photographer2.id, photographer3.id] },
    },
  });

  const photographer1Profile = photographerProfiles.find(p => p.userId === photographer1.id)!;
  const photographer2Profile = photographerProfiles.find(p => p.userId === photographer2.id)!;
  const photographer3Profile = photographerProfiles.find(p => p.userId === photographer3.id)!;

  // Create availability for photographers (using create since no unique constraint)
  const availabilityData = [
    // Sarah - Mon, Wed, Fri 9am-5pm
    { photographerId: photographer1Profile.id, dayOfWeek: 1, startTime: "09:00", endTime: "17:00" },
    { photographerId: photographer1Profile.id, dayOfWeek: 3, startTime: "09:00", endTime: "17:00" },
    { photographerId: photographer1Profile.id, dayOfWeek: 5, startTime: "09:00", endTime: "17:00" },
    // Mike - Tue, Thu 10am-6pm
    { photographerId: photographer2Profile.id, dayOfWeek: 2, startTime: "10:00", endTime: "18:00" },
    { photographerId: photographer2Profile.id, dayOfWeek: 4, startTime: "10:00", endTime: "18:00" },
    // Emma - Mon-Fri 11am-7pm
    { photographerId: photographer3Profile.id, dayOfWeek: 1, startTime: "11:00", endTime: "19:00" },
    { photographerId: photographer3Profile.id, dayOfWeek: 2, startTime: "11:00", endTime: "19:00" },
    { photographerId: photographer3Profile.id, dayOfWeek: 3, startTime: "11:00", endTime: "19:00" },
    { photographerId: photographer3Profile.id, dayOfWeek: 4, startTime: "11:00", endTime: "19:00" },
    { photographerId: photographer3Profile.id, dayOfWeek: 5, startTime: "11:00", endTime: "19:00" },
  ];

  for (const avail of availabilityData) {
    await prisma.availability.create({
      data: avail,
    });
  }
  console.log("✅ Availability schedules created");

  // Create packages for each photographer
  const packages = [
    // Sarah's packages
    {
      photographerId: photographer1Profile.id,
      name: "Essential Wedding",
      slug: "essential-wedding",
      description: "Perfect for intimate weddings and elopements. Includes 6 hours of coverage and 300+ edited images.",
      shortDescription: "6 hours • 300+ images • Online gallery",
      sessionType: "WEDDING",
      durationMinutes: 360,
      basePrice: 3000,
      depositType: "PERCENTAGE",
      depositValue: 25,
      includes: [
        "6 hours of coverage",
        "300+ professionally edited images",
        "Online gallery (1 year access)",
        "USB drive with high-res images",
        "Print release",
        "Engagement session (1 hour)"
      ],
      excludes: ["Second shooter", "Album", "Parent albums", "Drone coverage"],
      maxAttendees: 100,
      deliveryTimeDays: 30,
      revisionsIncluded: 2,
      isActive: true,
      isFeatured: false,
      sortOrder: 1,
    },
    {
      photographerId: photographer1Profile.id,
      name: "Premium Wedding",
      slug: "premium-wedding",
      description: "Our most popular package for full-day weddings. Includes 10 hours, second shooter, and premium album.",
      shortDescription: "10 hours • 2 shooters • 600+ images • Album",
      sessionType: "WEDDING",
      durationMinutes: 600,
      basePrice: 5500,
      depositType: "PERCENTAGE",
      depositValue: 25,
      includes: [
        "10 hours of coverage",
        "Lead + second shooter",
        "600+ professionally edited images",
        "Online gallery (lifetime access)",
        "Custom USB drive",
        "Premium wedding album (20 spreads)",
        "Engagement session (2 hours)",
        "Print release"
      ],
      excludes: ["Parent albums", "Drone coverage", "Raw files"],
      maxAttendees: 200,
      deliveryTimeDays: 45,
      revisionsIncluded: 3,
      isActive: true,
      isFeatured: true,
      sortOrder: 2,
    },
    {
      photographerId: photographer1Profile.id,
      name: "Luxury Wedding",
      slug: "luxury-wedding",
      description: "The ultimate wedding experience with 12+ hours, multiple shooters, and heirloom-quality products.",
      shortDescription: "12+ hours • 3 shooters • 1000+ images • Heirloom album",
      sessionType: "WEDDING",
      durationMinutes: 720,
      basePrice: 8500,
      depositType: "PERCENTAGE",
      depositValue: 30,
      includes: [
        "12+ hours of coverage",
        "Lead + 2nd shooter + assistant",
        "1000+ professionally edited images",
        "Online gallery (lifetime access)",
        "Custom USB + Cloud backup",
        "Heirloom wedding album (30 spreads)",
        "2 Parent albums",
        "Engagement session (2 hours)",
        "Bridal session (2 hours)",
        "Drone coverage",
        "Same-day edit slideshow",
        "Print release"
      ],
      excludes: [],
      maxAttendees: 300,
      deliveryTimeDays: 60,
      revisionsIncluded: 5,
      isActive: true,
      isFeatured: false,
      sortOrder: 3,
    },
    // Mike's packages
    {
      photographerId: photographer2Profile.id,
      name: "Essential Commercial",
      slug: "essential-commercial",
      description: "Half-day commercial session for products, headshots, or real estate.",
      shortDescription: "4 hours • 100+ images • Commercial license",
      sessionType: "COMMERCIAL",
      durationMinutes: 240,
      basePrice: 1500,
      depositType: "PERCENTAGE",
      depositValue: 50,
      includes: [
        "4 hours of shooting",
        "100+ retouched images",
        "Commercial usage license",
        "Online delivery",
        "Basic retouching"
      ],
      excludes: ["Advanced retouching", "Models", "Styling", "Location fees"],
      maxAttendees: 10,
      deliveryTimeDays: 14,
      revisionsIncluded: 2,
      isActive: true,
      isFeatured: true,
      sortOrder: 1,
    },
    {
      photographerId: photographer2Profile.id,
      name: "Full-Day Commercial",
      slug: "full-day-commercial",
      description: "Full-day commercial production for brands, campaigns, and catalogs.",
      shortDescription: "8 hours • 200+ images • Full commercial rights",
      sessionType: "COMMERCIAL",
      durationMinutes: 480,
      basePrice: 4000,
      depositType: "PERCENTAGE",
      depositValue: 50,
      includes: [
        "8 hours of shooting",
        "200+ retouched images",
        "Full commercial usage rights",
        "Online + USB delivery",
        "Advanced retouching",
        "Color grading"
      ],
      excludes: ["Models", "Styling", "Location fees", "Video"],
      maxAttendees: 20,
      deliveryTimeDays: 21,
      revisionsIncluded: 3,
      isActive: true,
      isFeatured: false,
      sortOrder: 2,
    },
    // Emma's packages
    {
      photographerId: photographer3Profile.id,
      name: "Event Coverage",
      slug: "event-coverage",
      description: "Hourly event photography for corporate events, parties, and conferences.",
      shortDescription: "Hourly • 50+ images/hr • Online gallery",
      sessionType: "EVENT",
      durationMinutes: 60,
      basePrice: 300,
      depositType: "FIXED",
      depositValue: 300,
      includes: [
        "Per hour of coverage",
        "50+ edited images per hour",
        "Online gallery (1 year)",
        "Print release"
      ],
      excludes: ["Album", "Prints", "Same-day delivery"],
      maxAttendees: 500,
      deliveryTimeDays: 14,
      revisionsIncluded: 1,
      isActive: true,
      isFeatured: true,
      sortOrder: 1,
    },
    {
      photographerId: photographer3Profile.id,
      name: "Full-Day Event",
      slug: "full-day-event",
      description: "Full-day event coverage with second shooter for large events.",
      shortDescription: "8+ hours • 2 shooters • 500+ images",
      sessionType: "EVENT",
      durationMinutes: 480,
      basePrice: 2200,
      depositType: "PERCENTAGE",
      depositValue: 25,
      includes: [
        "8+ hours of coverage",
        "Lead + second shooter",
        "500+ edited images",
        "Online gallery (lifetime)",
        "USB drive",
        "Print release"
      ],
      excludes: ["Album", "Video"],
      maxAttendees: 500,
      deliveryTimeDays: 21,
      revisionsIncluded: 2,
      isActive: true,
      isFeatured: false,
      sortOrder: 2,
    },
  ];

  const createdPackages: { id: string; photographerId: string }[] = [];
  for (const pkg of packages) {
    const created = await prisma.package.upsert({
      where: {
        photographerId_slug: {
          photographerId: pkg.photographerId,
          slug: pkg.slug,
        },
      },
      update: {},
      create: pkg,
    });
    createdPackages.push({ id: created.id, photographerId: pkg.photographerId });
  }
  console.log("✅ Packages created");

  // Create package add-ons
  const addOns = [
    { packageId: createdPackages.find(p => p.photographerId === photographer1Profile.id && p.id.includes("essential"))?.id || createdPackages[0].id, name: "Second Shooter", description: "Additional photographer for different angles", price: 500, type: "SECOND_SHOOTER", isRequired: false, maxQuantity: 1, sortOrder: 1 },
    { packageId: createdPackages.find(p => p.photographerId === photographer1Profile.id && p.id.includes("essential"))?.id || createdPackages[0].id, name: "Drone Coverage", description: "Aerial photos and video", price: 300, type: "DRONE", isRequired: false, maxQuantity: 1, sortOrder: 2 },
    { packageId: createdPackages.find(p => p.photographerId === photographer1Profile.id && p.id.includes("essential"))?.id || createdPackages[0].id, name: "Rush Delivery (2 weeks)", description: "Expedited editing and delivery", price: 400, type: "RUSH_DELIVERY", isRequired: false, maxQuantity: 1, sortOrder: 3 },
    { packageId: createdPackages.find(p => p.photographerId === photographer1Profile.id && p.id.includes("premium"))?.id || createdPackages[1].id, name: "Parent Album", description: "Duplicate 8x8 album for parents", price: 400, type: "PARENT_ALBUM", isRequired: false, maxQuantity: 4, sortOrder: 1 },
    { packageId: createdPackages.find(p => p.photographerId === photographer2Profile.id && p.id.includes("essential"))?.id || createdPackages[3].id, name: "Advanced Retouching", description: "High-end skin and product retouching", price: 200, type: "OTHER", isRequired: false, maxQuantity: 1, sortOrder: 1 },
    { packageId: createdPackages.find(p => p.photographerId === photographer3Profile.id && p.id.includes("event"))?.id || createdPackages[5].id, name: "Same-Day Highlights", description: "10 edited images delivered same day", price: 250, type: "RUSH_DELIVERY", isRequired: false, maxQuantity: 1, sortOrder: 1 },
  ];

  for (const addon of addOns) {
    await prisma.packageAddOn.create({
      data: addon,
    });
  }
  console.log("✅ Package add-ons created");

  // Create sample products
  const products = [
    {
      photographerId: photographer1Profile.id,
      name: "Wedding Preset Pack",
      slug: "wedding-preset-pack",
      description: "15 Lightroom presets designed for wedding photography. Includes color and B&W variations.",
      shortDescription: "15 Lightroom presets for weddings",
      type: "PRESET_PACK",
      basePrice: 49,
      compareAtPrice: 79,
      isDigital: true,
      isActive: true,
      isFeatured: true,
      requiresShipping: false,
      tags: ["lightroom", "presets", "wedding", "editing"],
      collections: ["presets", "wedding"],
      digitalFiles: [],
      coverImage: "/shop/preset-wedding.jpg",
    },
    {
      photographerId: photographer1Profile.id,
      name: "Fine Art Print - 8x10",
      slug: "fine-art-print-8x10",
      description: "Museum-quality fine art print on Hahnemühle Photo Rag paper. Signed and numbered.",
      shortDescription: "8x10 Fine Art Print • Signed",
      type: "PHYSICAL_PRINT",
      basePrice: 85,
      costPrice: 25,
      trackInventory: true,
      inventoryCount: 50,
      weight: 200,
      dimensions: { length: 25, width: 20, height: 2 },
      shippingClass: "fragile",
      isActive: true,
      requiresShipping: true,
      tags: ["prints", "fine-art", "signed"],
      collections: ["prints", "fine-art"],
      coverImage: "/shop/print-8x10.jpg",
    },
    {
      photographerId: photographer2Profile.id,
      name: "Commercial Photography Masterclass",
      slug: "commercial-masterclass",
      description: "8-hour video course covering lighting, composition, client management, and post-processing for commercial photography.",
      shortDescription: "8-hour video course • Lifetime access",
      type: "COURSE",
      basePrice: 299,
      compareAtPrice: 399,
      isDigital: true,
      isActive: true,
      isFeatured: true,
      requiresShipping: false,
      tags: ["course", "education", "commercial", "lighting"],
      collections: ["courses", "education"],
      coverImage: "/shop/course-commercial.jpg",
    },
    {
      photographerId: photographer3Profile.id,
      name: "Monthly Session Retainer",
      slug: "monthly-retainer",
      description: "Monthly photography session (1 hour) + 20 edited images. Perfect for content creators and personal branding.",
      shortDescription: "Monthly 1hr session • 20 images • Priority booking",
      type: "SUBSCRIPTION",
      basePrice: 299,
      isDigital: true,
      isActive: true,
      isFeatured: false,
      requiresShipping: false,
      tags: ["subscription", "retainer", "monthly", "content"],
      collections: ["subscriptions"],
      coverImage: "/shop/subscription-monthly.jpg",
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: {
        photographerId_slug: {
          photographerId: product.photographerId,
          slug: product.slug,
        },
      },
      update: {},
      create: product,
    });
  }
  console.log("✅ Products created");

  // Create studio settings
  await prisma.studioSettings.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      id: "singleton",
      studioName: "Studio",
      studioTagline: "Capturing Moments, Creating Memories",
      studioEmail: "hello@studio.com",
      studioPhone: "+1-555-STUDIO",
      studioAddress: {
        line1: "123 Photography Lane",
        city: "New York",
        state: "NY",
        postalCode: "10001",
        country: "US",
      },
      timezone: "America/New_York",
      currency: "USD",
      bookingEnabled: true,
      minBookingNotice: 24,
      maxBookingWindow: 365,
      depositRequired: true,
      defaultDepositPct: 25,
      cancellationPolicy: "Full refund if cancelled 30+ days before event. 50% refund 14-30 days. No refund within 14 days.",
      reschedulePolicy: "One free reschedule if requested 14+ days before. $100 fee within 14 days.",
      defaultWatermark: "Studio Photography",
      watermarkOpacity: 30,
      watermarkPosition: "center",
      defaultGalleryExpiryDays: 30,
      galleryDownloadDefault: true,
      shopEnabled: true,
      taxIncluded: false,
      taxRate: 0.08,
      freeShippingThreshold: 100,
      maintenanceMode: false,
    },
  });
  console.log("✅ Studio settings created");

  // Create email templates
  const templates = [
    {
      name: "booking-confirmation",
      subject: "Your Session is Confirmed! 📸",
      htmlContent: `<h1>Hi {{clientName}},</h1><p>Your {{sessionType}} session is booked for {{date}} at {{time}}.</p><p>Booking #: {{bookingNumber}}</p><p><a href="{{portalLink}}">View in Portal</a></p>`,
      textContent: "Hi {{clientName}},\nYour {{sessionType}} session is booked for {{date}} at {{time}}.\nBooking #: {{bookingNumber}}\nView in Portal: {{portalLink}}",
      variables: ["clientName", "bookingNumber", "sessionType", "date", "time", "location", "photographer", "package", "depositAmount", "portalLink"],
      isSystem: true,
    },
    {
      name: "deposit-received",
      subject: "Deposit Received - Thank You! 💰",
      htmlContent: `<h1>Hi {{clientName}},</h1><p>We've received your deposit of \${{amount}} for booking #{{bookingNumber}}.</p><p>Balance due: \${{balanceDue}}</p>`,
      variables: ["clientName", "bookingNumber", "amount", "balanceDue", "receiptLink"],
      isSystem: true,
    },
    {
      name: "gallery-ready",
      subject: "Your Gallery is Ready! 🖼️",
      htmlContent: `<h1>Hi {{clientName}},</h1><p>Your gallery "{{galleryName}}" is ready for viewing.</p><p><a href="{{galleryLink}}">View Gallery</a></p><p>Expires: {{expiresAt}}</p>`,
      variables: ["clientName", "galleryName", "galleryLink", "expiresAt", "downloadInstructions"],
      isSystem: true,
    },
    {
      name: "welcome",
      subject: "Welcome to Studio! 🎉",
      htmlContent: `<h1>Welcome {{clientName}}!</h1><p>Thanks for joining Studio. Access your portal: <a href="{{portalLink}}">{{portalLink}}</a></p>`,
      variables: ["clientName", "portalLink", "photographerName", "nextSteps"],
      isSystem: true,
    },
  ];

  for (const template of templates) {
    await prisma.emailTemplate.upsert({
      where: { name: template.name },
      update: {},
      create: template,
    });
  }
  console.log("✅ Email templates created");

  // Create sample client users
  const clientPassword = await hashPassword("client123");
  
  const client1 = await prisma.user.upsert({
    where: { email: "emily@client.com" },
    update: {},
    create: {
      email: "emily@client.com",
      name: "Emily Rodriguez",
      passwordHash: clientPassword,
      role: UserRole.CLIENT,
      emailVerified: new Date(),
      phone: "+1-555-0201",
    },
  });

  const client2 = await prisma.user.upsert({
    where: { email: "james@client.com" },
    update: {},
    create: {
      email: "james@client.com",
      name: "James Wilson",
      passwordHash: clientPassword,
      role: UserRole.CLIENT,
      emailVerified: new Date(),
      phone: "+1-555-0202",
    },
  });

  await prisma.client.upsert({
    where: { userId: client1.id },
    update: {},
    create: {
      userId: client1.id,
      referralSource: "Instagram",
      tags: ["VIP", "wedding"],
    },
  });

  await prisma.client.upsert({
    where: { userId: client2.id },
    update: {},
    create: {
      userId: client2.id,
      referralSource: "Referral",
      tags: ["corporate", "repeat"],
    },
  });
  console.log("✅ Sample clients created");

  console.log("🎉 Database seeding completed!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });