import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';  
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],  
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About {
  info: string = 'This is the About page for your Angular app.';
}
