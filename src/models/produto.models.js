import pool from "../config/db.js";

const produtoModel = {
    cadastrarProduto: async (produto) => {

        console.log(produto)
    const sql = `
        INSERT INTO produto
        (idCategoriaFk, nomeProduto, valorProduto, vinculoImagem, dataCad)
        VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
        produto.idCategoria,
        produto.nomeProduto,
        produto.valorProduto,
        produto.vinculoImagem ?? null,
        produto.dataCad
    ];

    const [rows] = await pool.execute(sql, values);
    return rows;
},
    listarProdutos: async () => {
        const sql = "SELECT * FROM produto";
        const [rows] = await pool.execute(sql);
        return rows;
    },

    buscarProdutoPorId: async (idProduto) => {
        const sql = "SELECT * FROM produto WHERE idProduto = ?";
        const [rows] = await pool.execute(sql, [idProduto]);
        return rows;
    },

    atualizarProduto: async (idProduto, dados) => {
        const sql = `
            UPDATE produto
            SET idCategoria = ?, nomeProduto = ?, valorProduto = ?
            WHERE idProduto = ?
        `;
        const values = [
            dados.idCategoria,
            dados.nomeProduto,
            dados.valorProduto,
            idProduto
        ];
        const [rows] = await pool.execute(sql, values);
        return rows;
    },

    excluirProduto: async (idProduto) => {
        const sql = "DELETE FROM produto WHERE idProduto = ?";
        const [rows] = await pool.execute(sql, [idProduto]);
        return rows;
    }
};

export default produtoModel;