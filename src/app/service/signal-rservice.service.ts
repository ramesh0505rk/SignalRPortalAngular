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
      .withUrl('http://192.168.0.6:44355/chathub', {
        skipNegotiation: true,
        transport: signalR.HttpTransportType.WebSockets
      })
      .withAutomaticReconnect()
      .build();

    return this.hubConnection.start()
      .then(() => {
        console.log('SignalR connection started')
        this.registerHandlers();
      })
      .catch(err => console.log(`Error while starting signalR connection: ${err}`));
  }

  private registerHandlers(): void {
    this.hubConnection.on('ReceiveMessage', (user: string, message: string) => {
      this.messagesList.push({ user, message, timestamp: new Date() });
      this.message$.next(this.messagesList);
    });

    this.hubConnection.on('UserConnected', (connectionId: string) => {
      console.log(`User connected: ${connectionId}`);
    })
  }

  public sendMessage(user: string, message: string) {
    this.hubConnection.invoke('SendMessage', user, message)
      .catch(err => console.error('Error sending message: ', err));
  }

  public stopConnecton() {
    this.hubConnection.stop();
  }
}
