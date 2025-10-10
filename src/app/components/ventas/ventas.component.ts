import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ventas.component.html',
  styleUrls: ['./ventas.component.css']
})
export class VentasComponent {
  ventaForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.ventaForm = this.fb.group({
      clienteId: ['', Validators.required],
      usuarioId: ['', Validators.required],
      sedeId: ['', Validators.required],
      total: ['', [Validators.required, Validators.min(0)]]
    });
  }

  registrarVenta() {
    if (this.ventaForm.valid) {
      console.log('Venta registrada:', this.ventaForm.value);
      // Aquí puedes llamar a tu VentaService para guardar la venta
    } else {
      console.log('Formulario inválido');
    }
  }
}
