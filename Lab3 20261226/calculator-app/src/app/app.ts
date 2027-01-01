import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HistoryList } from './history-list/history-list';

@Component({
  selector: 'app-root',
  imports: [FormsModule, HistoryList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  num1 = signal('');
  operator = signal('+');
  num2 = signal('');
  error = signal('');
  history = signal<string[]>([]);

  calculate() {
    const a = Number(this.num1().trim());
    const b = Number(this.num2().trim());
    const op = this.operator().trim();

    if (this.num1().trim() === '' || this.num2().trim() === '' || Number.isNaN(a) || Number.isNaN(b)) {
      this.error.set('กรุณากรอกตัวเลขให้ถูกต้องทั้ง 2 ช่อง');
      return;
    }

    let result: number;
    if (op === '+') {
      result = a + b;
    } else if (op === '-') {
      result = a - b;
    } else if (op === '*') {
      result = a * b;
    } else if (op === '/') {
      if (b === 0) {
        this.error.set('ไม่สามารถหารด้วย 0 ได้');
        return;
      }
      result = a / b;
    } else {
      this.error.set('กรุณากรอก Operator เป็น +, -, * หรือ /');
      return;
    }

    this.error.set('');
    const record = `${a} ${op} ${b} = ${result}`;
    this.history.update((list) => [...list, record]);
  }

  clearHistory() {
    this.history.set([]);
  }
}
