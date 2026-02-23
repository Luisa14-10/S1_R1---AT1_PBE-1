import { Router } from "express";
import uploadImage from "../middlewares/uploadImage.middlewares.js";
import produtoController from "../controllers/produto.controller.js";
import categoriaController from "../controllers/categoria.controller.js";

const produtoRoutes = Router();

produtoRoutes.post("/categoria", categoriaController.criar);
produtoRoutes.get("/categoria", categoriaController.listar);
produtoRoutes.get("/categoria/:id", categoriaController.buscarPorId);
produtoRoutes.put("/categoria/:id", categoriaController.atualizar);
produtoRoutes.delete("/categoria/:id", categoriaController.excluir);

export default produtoRoutes;