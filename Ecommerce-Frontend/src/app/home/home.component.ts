import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-home',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
  images = [
    '/Asset/Image_1.jpg',
    'Asset/Image_2.jpg',
    '/Asset/Image_3.jpg',
    'Asset/Image_4.jpg',
    'Asset/Image_5.jpg',
  ];
  
  currentIndex = 0;

  ngOnInit(): void {
    setInterval(()=>{
      this.nextSlide();
    },2000)
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevSlide() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

}
