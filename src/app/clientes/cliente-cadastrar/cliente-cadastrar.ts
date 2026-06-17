import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClienteModel } from '../../models/cliente.model';

@Component({
  selector: 'app-cliente-cadastrar',
  imports: [FormsModule],
  templateUrl: './cliente-cadastrar.html',
  styleUrl: './cliente-cadastrar.scss',
})
export class ClienteCadastrar {
  cliente = signal<ClienteModel>({
    id: crypto.randomUUID(),
    nome: "",
    email: "",
    telefone: ""
  })

  salvar(): void {
    const clientes = this.carregarProdutosDoLocalStorage();

    clientes.push(this.cliente());

    const clienteString = JSON.stringify(clientes);
    localStorage.setItem("clientes", clienteString) 

    alert("Produto cadastrado com sucesso");
  }

  carregarProdutosDoLocalStorage(): ClienteModel[] {
    const produtosString = localStorage.getItem("clientes")

    if ( produtosString === null) {
      return [];
    }

    return JSON.parse(produtosString) as ClienteModel[];
  }

}


