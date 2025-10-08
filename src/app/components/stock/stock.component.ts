import { Component, OnInit } from '@angular/core';
import { StockService, StockActual } from '../../services/stockService';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [CommonModule],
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

  // Cambia el color de la fila según la cantidad
  getRowColor(cantidad: number): string {
    if (cantidad === 0) return '#f8d7da';      // rojo para agotado
    if (cantidad < 5) return '#fff3cd';        // amarillo para poco stock
    return '#d4edda';                          // verde para suficiente
  }
}
