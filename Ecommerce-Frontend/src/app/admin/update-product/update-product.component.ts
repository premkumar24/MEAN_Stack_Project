import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Validators, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-update-product',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './update-product.component.html',
  styleUrl: './update-product.component.css'
})
export class UpdateProductComponent implements OnInit {

  updateProductForm!: FormGroup;
  selectedFile: File | null = null;
  @Input() Product: any;
  @Output() updateComplete = new EventEmitter<any>();

  constructor(private fb: FormBuilder, private apiService: ApiService) { }

  ngOnInit(): void {
    console.log("product Inputs " + JSON.stringify(this.Product))
    this.fetchProductDetails();
  }

  fetchProductDetails() {
    this.updateProductForm = this.fb.group({
      id: [this.Product.Id],
      name: [this.Product.Name, Validators.required],
      cost: [this.Product.Cost, Validators.required],
      image: [this.Product.Image, Validators.required]
    })
  }

  onFileSelect(event: any) {
    this.selectedFile = event.target.files[0];
  }


  convertBase64ToBlob(base64: string) {
    const byteString = atob(base64); // Remove header
    const arrayBuffer = new ArrayBuffer(byteString.length);
    const uint8Array = new Uint8Array(arrayBuffer);
    for (let i = 0; i < byteString.length; i++) {
      uint8Array[i] = byteString.charCodeAt(i);
    }

    var selectedBlob = new Blob([uint8Array], { type: 'image/png' }); // Adjust type if needed
    console.log("data "+Array.from(uint8Array))
    return selectedBlob;
  }

  onSubmit() {
    console.log("Submiting");
    if (this.updateProductForm.invalid){
      console.log(this.updateProductForm);
      return;
    }
      
    var base64Data = this.Product.Image; 
    var blob = this.convertBase64ToBlob(base64Data);
    if(this.selectedFile){
      blob = this.selectedFile;
    }
    const formData = new FormData();

    formData.append('id', this.updateProductForm.get('id')?.value);
    formData.append('name', this.updateProductForm.get('name')?.value);
    formData.append('cost', this.updateProductForm.get('cost')?.value);
    formData.append('image', blob,'image.jpg');

    this.apiService.updateProduct(formData).subscribe(({
      next : (data:any)=>{
        this.updateComplete.emit(data.message);
      } ,
      error : (err:any)=>{
        this.updateComplete.emit(err.message);
      }
    }))
  }

}
