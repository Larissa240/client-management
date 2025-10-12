'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Clients', [{
      name: 'Cliente Exemplo',
      email: 'cliente@example.com',
      phone: '(47) 99999-9999',
      address: 'Rua Exemplo, 123'
    }]);
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Clients', null, {});
  }
};
