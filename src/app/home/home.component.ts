import { Component, OnDestroy, OnInit } from '@angular/core';
import { SignalRServiceService } from '../service/signal-rservice.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {

  messages: any[] = [];
  userName: string = '';
  messageText: string = '';

  constructor(private signalRService: SignalRServiceService) { }

  ngOnInit(): void {
    this.signalRService.startConnection();
    this.signalRService.message$.subscribe(msgs => {
      this.messages = msgs;
    })
  }

  sendMessage() {
    if (this.userName && this.messageText) {
      this.signalRService.sendMessage(this.userName, this.messageText);
      this.messageText = '';
    }
  }

  ngOnDestroy(): void {
    this.signalRService.stopConnecton();
  }
}
