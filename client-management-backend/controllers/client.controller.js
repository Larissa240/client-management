const { Client } = require('../models');

exports.create = async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;
        if (!name) return res.status(400).send({ message: 'O campo nome é obrigatório' });
        const newClient = await Client.create({ name, email, phone, address });
        res.status(201).send(newClient);
    } catch (error) {
        res.status(500).send({ message: 'Erro ao criar cliente', error: error.message });
    }
};

exports.findAll = async (req, res) => {
    try {
        const clients = await Client.findAll();
        res.status(200).send(clients);
    } catch (error) {
        res.status(500).send({ message: 'Erro ao buscar clientes', error: error.message });
    }
};

exports.findOne = async (req, res) => {
    try {
        const { id } = req.params;
        const client = await Client.findByPk(id);
        if (!client) return res.status(404).send({ message: 'Cliente não encontrado' });
        res.status(200).send(client);
    } catch (error) {
        res.status(500).send({ message: 'Erro ao buscar cliente', error: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const client = await Client.findByPk(id);
        if (!client) return res.status(404).send({ message: 'Cliente não encontrado' });
        const { name, email, phone, address } = req.body;
        await client.update({ name, email, phone, address });
        await client.reload();
        res.status(200).send(client);
    } catch (error) {
        res.status(500).send({ message: 'Erro ao atualizar cliente', error: error.message });
    }
};

exports.delete = async (req, res) => {
    try {
        const { id } = req.params;
        const client = await Client.findByPk(id);
        if (!client) return res.status(404).send({ message: 'Cliente não encontrado' });
        await client.destroy();
        res.status(204).send();
    } catch (error) {
        res.status(500).send({ message: 'Erro ao deletar cliente', error: error.message });
    }
};