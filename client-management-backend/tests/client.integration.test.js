const request = require('supertest');
const app = require('../app');
const db = require('../models');

describe('Testes de Integração para a API de Clientes', () => {
  beforeAll(async () => {
    await db.sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await db.sequelize.close();
  });

  it('Deve criar um novo cliente', async () => {
    const response = await request(app)
      .post('/api/clients')
      .send({
        name: 'Cliente Teste',
        email: 'teste@exemplo.com',
        phone: '999999999',
        address: 'Rua dos Testes, 123'
      });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe('Cliente Teste');
  });

  it('Deve listar todos os clientes', async () => {
    const response = await request(app).get('/api/clients');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0].name).toBe('Cliente Teste');
  });

  it('Deve buscar um cliente pelo ID', async () => {
    const response = await request(app).get('/api/clients/1');

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(1);
  });
  
  it('Deve atualizar um cliente existente', async () => {
    const response = await request(app)
      .put('/api/clients/1')
      .send({
        name: 'Cliente Teste Atualizado',
        email: 'teste.atualizado@exemplo.com'
      });
    
    expect(response.status).toBe(200);

    const updatedClient = await db.Client.findByPk(1);
    expect(updatedClient.name).toBe('Cliente Teste Atualizado');
  });

  it('Deve deletar um cliente', async () => {
    const response = await request(app).delete('/api/clients/1');
    expect(response.status).toBe(204);

    const deletedClient = await db.Client.findByPk(1);
    expect(deletedClient).toBeNull();
  });
});