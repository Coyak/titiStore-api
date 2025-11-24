const { sequelize, User, Category, Product } = require('../models');

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('Database connected!');

    // Limpia y sincroniza la base (solo para desarrollo/demo)
    await sequelize.sync({ force: true });
    console.log('Database cleared and synced!');

    // Crear usuarios (los hooks del modelo hashean la contraseña)
    await User.bulkCreate(
      [
        {
          name: 'Admin User',
          email: 'admin@titi.com',
          passwordHash: '123456',
          role: 'admin',
        },
        {
          name: 'Pepe User',
          email: 'pepe@titi.com',
          passwordHash: '123456',
          role: 'user',
        },
      ],
      {
        individualHooks: true, // ensure beforeCreate runs to hash password
      }
    );

    console.log('Users created!');

    // Crear categorías
    const categories = await Category.bulkCreate([
      { name: 'Smartphones', slug: 'smartphones' },
      { name: 'Laptops', slug: 'laptops' },
      { name: 'Audio', slug: 'audio' },
      { name: 'Accesorios', slug: 'accesorios' },
    ]);

    console.log('Categories created!');

    // Crear productos
    await Product.bulkCreate([
      {
        name: 'iPhone 15 Pro',
        shortDescription: 'El iPhone definitivo con titanio.',
        price: 999.99,
        stock: 50,
        imageUrl:
          'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-black-titanium-select-202309?wid=940&hei=1112&fmt=png-alpha&.v=1692879269818',
        categoryId: categories[0].id,
      },
      {
        name: 'Samsung Galaxy S24 Ultra',
        shortDescription: 'La mejor experiencia Android con IA.',
        price: 1199.99,
        stock: 40,
        imageUrl:
          'https://images.samsung.com/is/image/samsung/p6pim/es/2401/gallery/es-galaxy-s24-s928-sm-s928bztqeub-539613734?$650_519_PNG$',
        categoryId: categories[0].id,
      },
      {
        name: 'MacBook Air M2',
        shortDescription: 'Súper delgado. Súper rápido.',
        price: 1099.0,
        stock: 30,
        imageUrl:
          'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/macbook-air-midnight-select-20220606?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1653084303665',
        categoryId: categories[1].id,
      },
      {
        name: 'Sony WH-1000XM5',
        shortDescription: 'La mejor cancelación de ruido del mercado.',
        price: 349.99,
        stock: 100,
        imageUrl:
          'https://www.sony.es/image/6145c1d32e6ac8e63a46c912dc33c5bb?fmt=pjpeg&wid=330&bgcolor=FFFFFF&bgc=FFFFFF',
        categoryId: categories[2].id,
      },
      {
        name: 'Logitech MX Master 3S',
        shortDescription: 'Un icono remasterizado.',
        price: 99.99,
        stock: 150,
        imageUrl:
          'https://resource.logitech.com/w_692,c_lpad,ar_4:3,q_auto:best,f_auto,dpr_auto/content/dam/logitech/en/products/mice/mx-master-3s/gallery/mx-master-3s-mouse-top-view-graphite.png',
        categoryId: categories[3].id,
      },
    ]);

    console.log('Products created!');
    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
