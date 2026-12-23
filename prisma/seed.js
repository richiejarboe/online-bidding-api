import bcrypt from 'bcrypt';
import prisma from '../src/config/db.js';

try {
  await prisma.$queryRaw`TRUNCATE "User", "Category", "Listing", "Bid", "Watchlist" RESTART IDENTITY CASCADE;`;

  const usersData = [
    {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      password: 'Password123!',
    },
    {
      name: 'Bob Smith',
      email: 'bob@example.com',
      password: 'Password123!',
    },
    {
      name: 'Carol White',
      email: 'carol@example.com',
      password: 'Password123!',
    },
  ];

  const users = [];

  for (const userData of usersData) {
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const user = await prisma.user.create({
      data: {
        name: userData.name,
        email: userData.email,
        password: hashedPassword,
        role: 'USER',
      },
    });

    users.push(user);
  }

  await prisma.category.create({ data: { name: 'Electronics' } });
  const furniture = await prisma.category.create({
    data: { name: 'Furniture' },
  });
  const collectibles = await prisma.category.create({
    data: { name: 'Collectibles' },
  });

  await prisma.listing.createMany({
    data: [
      {
        title: 'Vintage Camera',
        startingPrice: 50,
        categoryId: collectibles.id,
        sellerId: users[0].id,
        status: 'OPEN',
      },
      {
        title: 'Office Desk',
        startingPrice: 120,
        categoryId: furniture.id,
        sellerId: users[0].id,
        status: 'OPEN',
      },
    ],
  });

  console.log('Database seeded successfully!');
} catch (error) {
  console.error('Seed failed:', error);
  process.exit(1);
} finally {
  await prisma.$disconnect();
}
