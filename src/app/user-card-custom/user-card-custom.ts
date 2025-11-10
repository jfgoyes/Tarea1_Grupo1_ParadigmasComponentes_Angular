import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user-card-custom',
  imports: [],
  template: `
    <div class="card">
      <h3>{{ name }}</h3>
      <p>{{ email }}</p>
    </div>
  `,
  styles: [`
    .card {
      border: 1px solid #ccc;
      padding: 10px;
      border-radius: 8px;
      width: 250px;
      text-align: center;
      background-color: #f9f9f9;
      margin: 10px auto;
      box-shadow: 2px 2px 5px rgba(0,0,0,0.1);
    }
  `]
})
export class UserCardCustom {
  @Input() name!: string;
  @Input() email!: string;
}
