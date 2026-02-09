import * as model from '../models/comidaModel.js';

export const getAll = async (req, res) => {
    try {
        const comidas = await model.findAll(req.query);

        if (!comidas || comidas.length === 0) {
            return res.status(200).json({
                message: 'Nenhum registro encontrado.',
            });
        }
        res.json(comidas);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar registros' });
    }
};
