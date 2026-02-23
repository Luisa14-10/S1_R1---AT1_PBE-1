import { Router } from "express";
import uploadImage from "../middlewares/uploadImage.middlewares.js";
import produtoController from "../controllers/produto.controller.js";
import categoriaController from "../controllers/categoria.controller.js";

const produtoRoutes = Router();


produtoRoutes.post("/produto", uploadImage, produtoController.criar);
produtoRoutes.get("/produto", produtoController.listar);
produtoRoutes.get("/produto/:id", produtoController.buscarPorId);
produtoRoutes.put("/produto/:id", produtoController.atualizar);
produtoRoutes.delete("/produto/:id", produtoController.excluir);


export default produtoRoutes;