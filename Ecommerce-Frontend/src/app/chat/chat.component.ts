import { Component, OnInit ,AfterViewInit,ViewChild ,ElementRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebSocketService } from '../services/web-socket.service';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-chat',
  imports: [CommonModule,FormsModule],
  standalone: true,
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css'
})

export class ChatComponent implements OnInit,AfterViewInit {
  @ViewChild('chatBox') chatBox! : ElementRef
  message: string = "";
  messages: any = [];
  senderId :any = "";
  recieverId :any = "";
  isAdmin : any = false;
  userList : any = [];
  selectedUser : any = {};
  constructor(private webSocketService: WebSocketService,private apiService : ApiService) { }

  ngOnInit(): void {
    this.getRole();
    if(this.isAdmin) this.getUserList();
    if(!this.isAdmin)this.getOldChats();
    this.subscribeCurrentMessage();
  }

  ngAfterViewInit(): void {
    this.scrollToBottom();
  }

  scrollToBottom(){
    setTimeout(() => {
      this.chatBox.nativeElement.scrollTop = this.chatBox.nativeElement.scrollHeight;
    }, 100);
  }

  sendMessage(){
    if(this.message.trim()){
    this.webSocketService.sendMessage(this.senderId,this.recieverId,this.message);
    this.message = "";
    }
  }

  
  selectUser(user:any){
    this.selectedUser = user;
    this.getOldChats();
  }

  getUserList(){
    this.apiService.getUserNameChatList().subscribe({
      next : (data:any) =>{
        this.userList = data.users;
      },
      error : (err) =>{
        console.log("error "+err.error.message);
      }
    })
  }


  getRole(){
    this.apiService.role$.subscribe((data:any)=>{
      if(data == 'admin') this.isAdmin = true;
    })
  }

  getOldChats(){
    var dummyId = "12345"
    if(this.isAdmin){
      dummyId =  this.selectedUser._id;
    }
    this.apiService.getChat(dummyId).subscribe((data:any)=>{
      this.messages = data.chat;
      this.senderId = data.SenderId;
      this.recieverId = data.RecieverId;
      this.scrollToBottom();
    })
  }

  subscribeCurrentMessage(){
    this.webSocketService.recieveMessage().subscribe((data: any) => {
      if(!this.isAdmin || (this.isAdmin && (data.SenderId == this.selectedUser._id || data.RecieverId == this.selectedUser._id))){
        this.messages.push(data);
        this.scrollToBottom();
      }
    })
  }
}
