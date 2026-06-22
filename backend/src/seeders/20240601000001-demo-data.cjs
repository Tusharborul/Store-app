'use strict';

const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const now = new Date();

    const adminPass = await bcrypt.hash('Admin@123', 10);
    const ownerPass = await bcrypt.hash('Owner@123', 10);
    const userPass = await bcrypt.hash('User@12345', 10);

    await queryInterface.bulkInsert('users', [
      {
        name: 'Vikram Sharma Singh',
        email: 'vikram.sharma@localdukaan.in',
        password: adminPass,
        address: 'Flat 302, Block C, Rajouri Garden, New Delhi, Delhi 110027',
        role: 'admin',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Rajesh Patel',
        email: 'rajesh.patel@gmail.com',
        password: ownerPass,
        address: '14, Ring Road, Nanpura, Surat, Gujarat 395001',
        role: 'store_owner',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Meena Krishnan Iyer',
        email: 'meena.iyer@yahoo.co.in',
        password: ownerPass,
        address: '88, Mahatma Gandhi Road, Bengaluru, Karnataka 560001',
        role: 'store_owner',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Arjun Nair',
        email: 'arjun.nair@gmail.com',
        password: userPass,
        address: 'House No. 42, Panampilly Nagar, Kochi, Kerala 682036',
        role: 'user',
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Divya Reddy',
        email: 'divya.reddy@gmail.com',
        password: userPass,
        address: 'Plot 15, HITEC City, Madhapur, Hyderabad, Telangana 500081',
        role: 'user',
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('stores', [
      {
        name: 'Patel Kirana & General Store',
        email: 'patel.kirana.surat@gmail.com',
        address: 'Shop 7, Ghod Dod Road, Athwa, Surat, Gujarat 395007',
        owner_id: 2,
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Iyer Electronics & Mobiles',
        email: 'iyer.electronics.blr@gmail.com',
        address: '102, Brigade Road, Shanthala Nagar, Bengaluru, Karnataka 560025',
        owner_id: 3,
        created_at: now,
        updated_at: now,
      },
      {
        name: 'Gupta Medical & Provisions',
        email: 'gupta.medical.jaipur@gmail.com',
        address: 'B-12, MI Road, Panch Batti, Jaipur, Rajasthan 302001',
        owner_id: 2,
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('ratings', [
      { user_id: 4, store_id: 1, rating_value: 4, created_at: now, updated_at: now },
      { user_id: 5, store_id: 1, rating_value: 5, created_at: now, updated_at: now },
      { user_id: 4, store_id: 2, rating_value: 3, created_at: now, updated_at: now },
      { user_id: 5, store_id: 2, rating_value: 4, created_at: now, updated_at: now },
      { user_id: 4, store_id: 3, rating_value: 5, created_at: now, updated_at: now },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('ratings', null, {});
    await queryInterface.bulkDelete('stores', null, {});
    await queryInterface.bulkDelete('users', null, {});
  },
};
