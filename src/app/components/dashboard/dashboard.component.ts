import { Component, OnInit, AfterViewInit, AfterViewChecked } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { filter } from 'rxjs/operators';

interface MenuItem {
  id: string;
  icon: string;
  label: string;
  path: string;
  badge?: number;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  sidebarOpen = true;
  activeMenu = 'productos';
  searchQuery = '';
  usuario: any;

  menuItems: MenuItem[] = [
    {
      id: 'productos',
      icon: 'package',
      label: 'Productos',
      path: '/dashboard/productos',
      color: 'blue'
    },

    {
      id: 'TomaDecsiciones',
      icon: 'package',
      label: 'TomaDecsiciones',
      path: '/dashboard/TomaDecsiciones',
      color: 'green'
    },



    {
      id: 'alertas',
      icon: 'alert-triangle',
      label: 'Alertas Stock',
      path: '/dashboard/alertas',
      badge: 5,
      color: 'red'
    },
    {
      id: 'categorias',
      icon: 'folder-tree',
      label: 'Categorías',
      path: '/dashboard/categorias',
      color: 'purple'
    },
    {
      id: 'clientes',
      icon: 'users',
      label: 'Clientes',
      path: '/dashboard/clientes',
      color: 'green'
    },
    {
      id: 'proveedores',
      icon: 'truck',
      label: 'Proveedores',
      path: '/dashboard/proveedores',
      color: 'orange'
    },
    {
      id: 'ventas',
      icon: 'shopping-cart',
      label: 'Ventas',
      path: '/dashboard/ventas',
      color: 'indigo'
    },
    {
     id: 'historial',
     icon: 'clock',
     label: 'Historial Ventas',
     path: '/dashboard/historial',
      color: 'teal'
     },

    {
      id: 'stock',
      icon: 'bar-chart-3',
      label: 'Stock',
      path: '/dashboard/stock',
      color: 'cyan'
    },
    {
      id: 'reportes',
      icon: 'file-text',
      label: 'Reportes',
      path: '/dashboard/reportes',
      color: 'gray'
    },
    {
      id: 'sede',
      icon: 'map-pin',
      label: 'Sede',
      path: '/dashboard/sede',
      color: 'pink'
    },
    {
      id: 'prediccion',
      icon: 'trending-up',
      label: 'Predicción',
      path: '/dashboard/prediccion',
      color: 'emerald'
    },
    {
      id: 'usuarios',
      icon: 'user-circle',
      label: 'Usuarios',
      path: '/dashboard/usuarios',
      color: 'violet'
    },
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Inicialización del componente
    const usuarioStorage = localStorage.getItem('usuario');
    if (usuarioStorage) {
      this.usuario = JSON.parse(usuarioStorage);
    }
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  setActiveMenu(menuId: string, path: string): void {
    this.activeMenu = menuId;
    this.router.navigate([path]);
  }

  logout(): void {
    localStorage.removeItem('usuario');
    this.router.navigate(['/login']);
  }

  getFilteredMenuItems(): MenuItem[] {
    return this.menuItems.filter(item =>
      item.label.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  getColorClasses(color: string, isActive: boolean): string {
    const colorMap: { [key: string]: { active: string; inactive: string } } = {
      blue: {
        active: 'bg-blue-500 text-white',
        inactive: 'text-blue-600 hover:bg-blue-50'
      },
      red: {
        active: 'bg-red-500 text-white',
        inactive: 'text-red-600 hover:bg-red-50'
      },
      purple: {
        active: 'bg-purple-500 text-white',
        inactive: 'text-purple-600 hover:bg-purple-50'
      },
      green: {
        active: 'bg-green-500 text-white',
        inactive: 'text-green-600 hover:bg-green-50'
      },
      orange: {
        active: 'bg-orange-500 text-white',
        inactive: 'text-orange-600 hover:bg-orange-50'
      },
      indigo: {
        active: 'bg-indigo-500 text-white',
        inactive: 'text-indigo-600 hover:bg-indigo-50'
      },
      cyan: {
        active: 'bg-cyan-500 text-white',
        inactive: 'text-cyan-600 hover:bg-cyan-50'
      },
      gray: {
        active: 'bg-gray-500 text-white',
        inactive: 'text-gray-600 hover:bg-gray-50'
      },
      pink: {
        active: 'bg-pink-500 text-white',
        inactive: 'text-pink-600 hover:bg-pink-50'
      },
      emerald: {
        active: 'bg-emerald-500 text-white',
        inactive: 'text-emerald-600 hover:bg-emerald-50'
      },
      violet: {
        active: 'bg-violet-500 text-white',
        inactive: 'text-violet-600 hover:bg-violet-50'
      }
    };

    const colors = colorMap[color] || colorMap['blue'];
    return isActive ? colors.active : colors.inactive;
  }

  getActiveMenuItem(): MenuItem | undefined {
    return this.menuItems.find(item => item.id === this.activeMenu);
  }
}
