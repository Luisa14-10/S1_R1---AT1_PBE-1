import pool from "../config/db.js";

const categoriaModel = {
    cadastrarCategoria: async (categoria) => {
        const sql = `
            INSERT INTO categoria
            (descricaoCategoria, dataCad)
            VALUES (?, ?)
        `;
        const values = [categoria.descricaoCategoria, new Date()];
        const [rows] = await pool.execute(sql, values);
        return rows;
    },

    listarCategorias: async () => {
        const sql = "SELECT * FROM categoria";
        const [rows] = await pool.execute(sql);
        return rows;
    },

    buscarCategoriaPorId: async (idCategoria) => {
        const sql = "SELECT * FROM categoria WHERE idCategoria = ?";
        const [rows] = await pool.execute(sql, [idCategoria]);
        return rows;
    },

    atualizarCategoria: async (idCategoria, descricaoCategoria) => {
        const sql = `
            UPDATE categoria
            SET descricaoCategoria = ?
            WHERE idCategoria = ?
        `;
        const [rows] = await pool.execute(sql, [descricaoCategoria, idCategoria]);
        return rows;
    },

    excluirCategoria: async (idCategoria) => {
        const sql = "DELETE FROM categoria WHERE idCategoria = ?";
        const [rows] = await pool.execute(sql, [idCategoria]);
        return rows;
    }
};

export default categoriaModel;