import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SignalRServiceService {

  private hubConnection!: signalR.HubConnection;

  public message$: BehaviorSubject<any[]> = new BehaviorSubject<any[]>([]);
  private messagesList: any[] = [];

  constructor() { }

  public startConnection(): Promise<void> {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('https://localhost:44355/chathub', {
        skipNegotiation: true,
        transport: signalR.HttpTransportType.WebSockets
      })
      .withAutomaticReconnect()
      .build();

    return this.hubConnection.start()
      .then(() => {
        console.log('SignalR connection started')
      })
      .catch(err => console.log(`Error while starting signalR connection: ${err}`));
  }

  private registerHandlers(): void {
    this.hubConnection.on()
  }
}
