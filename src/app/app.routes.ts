import { Routes } from '@angular/router';
import { CidadeBlumenau } from './cidade-blumenau/cidade-blumenau';
import { CidadeIndaial } from './cidade-indaial/cidade-indaial';
import { FormCamposBasico } from './form-campos-basico/form-campos-basico';
import { ProdutoCadastrar } from './produtos/produto-cadastrar/produto-cadastrar';
import { ProdutoListar } from './produtos/produto-listar/produto-listar';
import { ProdutoEditar } from './produtos/produto-editar/produto-editar';
import { ClienteCadastrar } from './clientes/cliente-cadastrar/cliente-cadastrar';
import { ClienteEditar } from './clientes/cliente-editar/cliente-editar';
import { ClienteListar } from './clientes/cliente-listar/cliente-listar';
import { TarefaCadastrar } from './tarefas/tarefa-cadastrar/tarefa-cadastrar';
import { TarefaListar } from './tarefas/tarefa-listar/tarefa-listar';
import { TarefaEditar } from './tarefas/tarefa-editar/tarefa-editar';

export const routes: Routes = [
    { path: "cidade/blumenau", loadComponent: () => CidadeBlumenau},
    { path: "cidade/indaial", loadComponent: () => CidadeIndaial},
    { path: "formulario/campos-basico", loadComponent: () => FormCamposBasico},
    { path: "produtos/cadastrar", loadComponent: () => ProdutoCadastrar },
    { path: "produtos", loadComponent: () => ProdutoListar},
    { path: "produtos/editar/:id", loadComponent: () => ProdutoEditar},
    { path: "clientes/editar/:id", loadComponent: () => ClienteEditar},
    { path: "clientes", loadComponent: () => ClienteListar},
    { path: "cliente/cadastrar", loadComponent: () =>  ClienteCadastrar},
    { path: "tarefas/cadastrar", loadComponent: () => TarefaCadastrar },
    { path: "tarefas", loadComponent: () => TarefaListar },
    { path: "tarefas/editar/:id", loadComponent: () => TarefaEditar },
];