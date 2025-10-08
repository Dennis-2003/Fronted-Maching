import { Component, OnInit } from '@angular/core';
import { CommonModule,NgIf } from '@angular/common';  // 🔹 Necesario
import { StockService, StockActual } from '../../services/stockService';

@Component({
  selector: 'app-stock',
  standalone: true,       // ⚡ Componente independiente
  imports: [CommonModule, NgIf], // 🔹 Permite usar *ngIf y *ngFor
  templateUrl: './stock.component.html',
  styleUrls: ['./stock.component.css']
})
export class StockComponent implements OnInit {
  stock: StockActual[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private stockService: StockService) {}

  ngOnInit(): void {
    this.loadStock();
  }

  loadStock(): void {
    this.loading = true;
    this.errorMessage = '';

    this.stockService.getStock().subscribe({
      next: (data: StockActual[]) => {
        this.stock = data;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error al cargar stock', err);
        this.errorMessage = 'No se pudo cargar el stock. Intente nuevamente.';
        this.loading = false;
      }
    });
    
  }
  

  deleteStock(id?: number): void {
    if (!id) return;
    if (!confirm('¿Está seguro de eliminar este stock?')) return;

    this.stockService.deleteStock(id).subscribe({
      next: () => {
        this.stock = this.stock.filter(item => item.id !== id);
      },
      error: (err: any) => {
        console.error('Error al eliminar stock', err);
        alert('No se pudo eliminar el stock.');
      }
    });
    
  }
  getRowColor(cantidad: number): string {
  if (cantidad < 5) return '#f8d7da';   // rojo claro
  if (cantidad <= 10) return '#fff3cd'; // naranja claro
  return '#d4edda';                      // verde claro
}
}