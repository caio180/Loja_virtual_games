import { Router } from "express";
import CatalogController from "../controller/controller.js";
const busca = new CatalogController
const router = Router();


router.get('/', (req, res) => busca.BuscarJogos(req, res));



export default router;