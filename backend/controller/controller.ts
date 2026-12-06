import type { Request, Response } from "express";
import Model from "../model/model.js";
import { error } from "console";

class CatalogController{
    constructor() {

    }
    BuscarJogos(req: Request, res: Response) {
       try {
        const jogos_d = new Model();
        const jogos = jogos_d.JogosDisponiveis();

        return res.status(200).json({
            message: 'Jogos listados',
            jogos
        });
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Erro ao listar os jogos';
        return res.status(500).json({ error: message });
    }

    }
}
export default CatalogController;