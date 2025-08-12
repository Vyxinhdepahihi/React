import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  rating: string;
  releaseDate: string;
}

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class Admin implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];  // danh sách đã lọc/sắp xếp

  searchTerm = ''; // từ khóa tìm kiếm
  sortKey: keyof Product | '' = ''; // khóa sắp xếp
  sortAsc = true; // true: tăng dần, false: giảm dần

  model: Partial<Product> = {};
  isEditing = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.http.get<Product[]>('http://localhost:3001/products').subscribe(data => {
      this.products = data;
      this.applyFilters();
    });
  }

  applyFilters() {
    // Lọc theo tên (không phân biệt hoa thường)
    this.filteredProducts = this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );

    // Sắp xếp nếu có chọn khóa sắp xếp
    if (this.sortKey !== '') {
      const key = this.sortKey as keyof Product; // ép kiểu rõ ràng

      this.filteredProducts.sort((a, b) => {
        let valA = a[key];
        let valB = b[key];

        // Nếu là string thì chuyển về chữ thường để so sánh
        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA > valB) return this.sortAsc ? 1 : -1;
        if (valA < valB) return this.sortAsc ? -1 : 1;
        return 0;
      });
    }
  }

  onSearchChange() {
    this.applyFilters();
  }

  onSort(key: keyof Product) {
    if (this.sortKey === key) {
      this.sortAsc = !this.sortAsc; // đổi chiều sắp xếp nếu click cột đang chọn
    } else {
      this.sortKey = key;
      this.sortAsc = true; // mặc định tăng dần khi đổi cột sắp xếp
    }
    this.applyFilters();
  }

  addProduct() {
    if (!this.model.name || !this.model.price) {
      alert('Vui lòng nhập tên và giá sản phẩm');
      return;
    }

    this.http.post<Product>('http://localhost:3001/products', this.model).subscribe(() => {
      alert('Thêm sản phẩm thành công');
      this.model = {};
      this.loadProducts();
    });
  }

  editProduct(product: Product) {
    this.isEditing = true;
    this.model = { ...product };
  }

  updateProduct() {
    if (!this.model.id) return;

    this.http.put<Product>(`http://localhost:3001/products/${this.model.id}`, this.model).subscribe(() => {
      alert('Cập nhật sản phẩm thành công');
      this.isEditing = false;
      this.model = {};
      this.loadProducts();
    });
  }

  deleteProduct(id: number) {
    if (!confirm('Bạn chắc chắn muốn xóa sản phẩm này?')) return;

    this.http.delete(`http://localhost:3001/products/${id}`).subscribe(() => {
      alert('Xóa sản phẩm thành công');
      this.loadProducts();  
    });
  }

  cancelEdit() {
    this.isEditing = false;
    this.model = {};
  }
}
