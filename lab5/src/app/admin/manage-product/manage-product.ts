import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; // ✅ thêm dòng này
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-manage-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './manage-product.html'
})
export class ManageProductComponent {
  productForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.productForm = this.fb.group({
      productName: ['', Validators.required],
      price: [0, Validators.required]
    });
  }

  onSubmit(): void {
    console.log(this.productForm.value);
  }
}
