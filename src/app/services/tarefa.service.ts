import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../environments/environments';
import { Observable } from 'rxjs';
import { TarefaModel } from '../models/tarefa.model';

@Injectable({
  providedIn: 'root',
})
export class TarefaService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = `${environment.apiUrl}/api/v1/trabalho/tarefas`;

  listar(): Observable<TarefaModel[]> {
    return this.http.get<TarefaModel[]>(this.baseUrl);
  }

  cadastrar(tarefa: TarefaModel): Observable<TarefaModel> {
    return this.http.post<TarefaModel>(this.baseUrl, tarefa);
  }

  apagar(id: string): Observable<void> {
    const url = `${this.baseUrl}/${id}`
    return this.http.delete<void>(url);
  }

  obterPorId(id: string): Observable<TarefaModel> {
    const url = `${this.baseUrl}/${id}`
    return this.http.get<TarefaModel>(url)
  }

  editar(id: string, tarefa: TarefaModel): Observable<void> {
    const url = `${this.baseUrl}/${id}`
    return this.http.put<void>(url, tarefa);
  }
}
