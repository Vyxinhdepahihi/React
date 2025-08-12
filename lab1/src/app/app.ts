import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Inventor } from './inventor'; 
import { IProduct } from './product';

@Component({
  selector: 'app-root',
standalone: true,
  imports: [CommonModule], 
    templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'FPT Poly';

  student = {
    hoten: 'Trần Nguyễn Phương Vy',
    ngaysinh: '27/09/2000',
    gioitinh: 'Nữ',
    diemTB: 8.5,
    hinhanh: 'bee.jpg'
  }




  inventors:Inventor[]= [
    {
     id:1, first: 'Marie', last: 'Curie', year: 1867, passed: 1934
    },
    {
      id:2, first: 'Albert', last: 'Einstein', year: 1879, passed: 1955
    },
    {
      id:3, first: 'Isaac', last: 'Newton', year: 1643, passed: 1727
    },
    {
      id:4, first: 'Galileo', last: 'Galilei', year: 1564, passed: 1642
    },
    {
      id:5, first: 'Nikola', last: 'Tesla', year: 1856, passed: 1943
    },
    {
      id:6, first: 'Ada', last: 'Lovelace', year: 1815, passed: 1852
    },
    {
      id:7, first: 'Charles', last: 'Darwin', year: 1809, passed: 1882
    },
    {
      id:8, first: 'James', last: 'Watson', year: 1920, passed: 2020
    },
    {
      id:9, first: 'Rosalind', last: 'Franklin', year: 1920, passed: 1958
    },
    {
      id:10, first: 'Stephen', last: 'Hawking', year: 1942, passed: 2018
    }

  ];
   products: IProduct[] = [
    {
    productId: 1,
    productName: "Leaf Rake",
    productCode: "GDN-0011",
    releaseDate: "March 19, 2016",
    description: "Leaf rake with 48-inch wooden handle.",
    price: 19.95,
    starRating: 3.2,
    imageUrl: "http://openclipart.org/image/300px/svg_to_png/26215/Anonymous_Leaf_Rake.png"
  },
  {
    productId: 2,
    productName: "Garden Cart",
    productCode: "GDN-0023",
    releaseDate: "March 18, 2016",
    description: "15 gallon capacity rolling garden cart",
    price: 32.99,
    starRating: 4.2,
    imageUrl: "http://openclipart.org/image/300px/svg_to_png/58471/garden_cart.png"
  },
  {
    productId: 5,
    productName: "Hammer",
    productCode: "TBX-0048",
    releaseDate: "May 21, 2016",
    description: "Curved claw steel hammer",
    price: 8.9,
    starRating: 4.8,
    imageUrl: "http://openclipart.org/image/300px/svg_to_png/73/rejon_Hammer.png"
  },
  {
    productId: 8,
    productName: "Saw",
    productCode: "TBX-0022",
    releaseDate: "May 15, 2016",
    description: "15-inch steel blade hand saw",
    price: 11.55,
    starRating: 3.7,
    imageUrl: "http://openclipart.org/image/300px/svg_to_png/27070/egore911_saw.png"
  },
  {
    productId: 10,
    productName: "Video Game Controller",
    productCode: "GMG-0042",
    releaseDate: "October 15, 2015",
    description: "Standard two-button video game controller",
    price: 35.95,
    starRating: 4.6,
    imageUrl: "http://openclipart.org/image/300px/svg_to_png/120337/xbox-controller_01.png"
  }
  ];


  render(callback: (html: string) => void) {
    const innerHTML = this.inventors.map(i => `
      <tr>
        <td>${i.id}</td>
        <td>${i.first}</td>
        <td>${i.last}</td>
        <td>${i.year}</td>
        <td>${i.passed}</td>
      </tr>
    `).join('');
    callback(innerHTML);
  }

  show(html: string) {
    const el = document.querySelector('#inventor');
    if (el) el.innerHTML = html;
  }

  ngOnInit() {
    this.render((html) => this.show(html));
  }
}



