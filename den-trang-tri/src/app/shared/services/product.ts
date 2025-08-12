import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private sanPhams = [
    { id: 1, ten: 'Đèn ngủ LED', gia: 120000, hinhAnh: 'https://via.placeholder.com/150' },
    { id: 2, ten: 'Đèn thả trần nghệ thuật', gia: 350000, hinhAnh: 'https://via.placeholder.com/150' },
  ];

  getAll() {
    return this.sanPhams;
  }

  getById(id: number) {
    return this.sanPhams.find(sp => sp.id === id);
  }

  create(sp: any) {
    sp.id = Date.now();
    this.sanPhams.push(sp);
  }

  update(sp: any) {
    const index = this.sanPhams.findIndex(p => p.id === sp.id);
    if (index > -1) this.sanPhams[index] = sp;
  }

  delete(id: number) {
    this.sanPhams = this.sanPhams.filter(sp => sp.id !== id);
  }
}
