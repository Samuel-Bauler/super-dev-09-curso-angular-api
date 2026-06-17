// src/app/models/produto.model.ts
export interface ProdutoModel{
    id: string;
    nome: string;
    estoque: number | null;
    preco: number | null;
}