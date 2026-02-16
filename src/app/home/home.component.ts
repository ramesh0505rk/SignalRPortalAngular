import { Component, OnDestroy, OnInit } from '@angular/core';
import { SignalRServiceService } from '../service/signal-rservice.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  user: string = '';
  message: string = '';
  messages: any[] = [];

  constructor(private signalRService: SignalRServiceService) { }

  ngOnInit(): void {
    this.signalRService.startConnection();

    this.signalRService.message$.subscribe((messages) => {
      this.messages = messages;
    })
  }

  sendMessage(): void {
    if (this.user && this.message) {
      this.signalRService.sendMessage(this.user, this.message);
      this.message = '';
    }
  }

  ngOnDestroy(): void {
    this.signalRService.stopConnection();
  }
}
