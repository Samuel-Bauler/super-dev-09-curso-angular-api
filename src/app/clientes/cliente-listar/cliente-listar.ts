import { Component, signal } from '@angular/core';
import { ClienteModel } from '../../models/cliente.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cliente-listar',
  imports: [RouterLink],
  templateUrl: './cliente-listar.html',
  styleUrl: './cliente-listar.scss',
})
export class ClienteListar {
  clientes = signal<ClienteModel[]>([]);
  
  ngOnInit() {
    this.carregarClientes();
  }

  carregarClientes(): void {
    const clientesString = localStorage.getItem("clientes")
    if (clientesString === null) {
      return;
    } 

    const clientesLista = JSON.parse(clientesString) as ClienteModel[];

    const ClientesOrdenados = clientesLista.sort((x,y) => x.nome.localeCompare(y.nome))
    this.clientes.set(ClientesOrdenados);

  }

  apagar(id: string):void {
    this.clientes.update(clientes => clientes.filter(x => x.id !== id))
    const clientesString = JSON.stringify(this.clientes());
    localStorage.setItem("clientes", clientesString);
  }

}

