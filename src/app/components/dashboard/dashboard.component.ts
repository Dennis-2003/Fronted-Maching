import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

// Interfaz mejorada con tipos más específicos
interface MenuItem {
  id: string;
  icon: string;
  label: string;
  path: string;
  badge?: number;
  color: MenuColor;
  isDropdown?: boolean;
  children?: MenuItem[];
  permissions?: string[]; // Control de acceso por roles
}

type MenuColor = 'blue' | 'red' | 'purple' | 'green' | 'orange' | 'indigo' | 'cyan' | 'gray' | 'pink' | 'teal' | 'violet';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  sidebarOpen = true;
  activeMenu = 'productos';
  searchQuery = '';
  usuario: any;

  private destroy$ = new Subject<void>();

  // Control de menús desplegables con Enum
  private readonly DROPDOWN_KEYS = {
    PREDICCIONES: 'predicciones',
    SISTEMA_EXPERTO: 'sistema-experto'
  } as const;

  expandedMenus: { [key: string]: boolean } = {
    [this.DROPDOWN_KEYS.PREDICCIONES]: false,
    [this.DROPDOWN_KEYS.SISTEMA_EXPERTO]: false
  };

  // Menú items como constante para prevenir mutaciones
  readonly menuItems: MenuItem[] = [
    {
      id: 'productos',
      icon: 'package',
      label: 'Productos',
      path: '/dashboard/productos',
      color: 'blue'
    },
    {
      id: 'alertas',
      icon: 'alert-triangle',
      label: 'Alertas Stock',
      path: '/dashboard/alertas',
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
      icon: 'layers',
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
      id: 'usuarios',
      icon: 'user-circle',
      label: 'Usuarios',
      path: '/dashboard/usuarios',
      color: 'violet'
    },
    {
      id: 'predicciones',
      icon: 'bar-chart-3',
      label: 'Predicciones IA',
      path: '/dashboard/predicciones',
      color: 'purple',
      isDropdown: true,
      children: [
        {
          id: 'predicciones-dashboard',
          icon: 'chart-bar',
          label: 'Dashboard',
          path: '/dashboard/predicciones',
          color: 'purple'
        },
        {
          id: 'predicciones-abc',
          icon: 'star',
          label: 'Clasificación ABC',
          path: '/dashboard/predicciones/abc',
          color: 'purple'
        }
      ]
    },
    {
      id: 'sistema-experto',
      icon: 'cpu',
      label: 'Sistema Experto',
      path: '/dashboard/sistema-experto',
      color: 'teal',
      isDropdown: true,
      children: [
        {
          id: 'sistema-experto-recomendaciones',
          icon: 'lightbulb',
          label: 'Recomendaciones',
          path: '/dashboard/sistema-experto/recomendaciones',
          color: 'teal'
        },
        {
          id: 'sistema-experto-alertas',
          icon: 'bell',
          label: 'Alertas Inteligentes',
          path: '/dashboard/sistema-experto/alertas',
          color: 'teal'
        },
        {
          id: 'sistema-experto-estadisticas',
          icon: 'chart-pie',
          label: 'Estadísticas',
          path: '/dashboard/sistema-experto/estadisticas',
          color: 'teal'
        }
      ]
    }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadUsuario();
    this.setupNavigationListener();
    this.updateActiveMenuFromRoute(this.router.url);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadUsuario(): void {
    try {
      const usuarioStorage = localStorage.getItem('usuario');
      if (usuarioStorage) {
        this.usuario = JSON.parse(usuarioStorage);
      }
    } catch (error) {
      console.error('Error al cargar usuario:', error);
      this.usuario = { nombre: 'Usuario', rol: 'Invitado' };
    }
  }

  private setupNavigationListener(): void {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((event: NavigationEnd) => {
        console.log('🔄 URL detectada:', event.urlAfterRedirects);
        this.updateActiveMenuFromRoute(event.urlAfterRedirects);
      });
  }

  private updateActiveMenuFromRoute(url: string): void {
    const normalizedUrl = this.normalizeUrl(url);

    // Buscar primero en los hijos de dropdowns
    for (const menuItem of this.menuItems) {
      if (menuItem.children) {
        const foundChild = menuItem.children.find(child =>
          this.isUrlMatchingMenuItem(normalizedUrl, child)
        );

        if (foundChild) {
          this.setActiveMenuInternal(foundChild.id, menuItem.id);
          return;
        }
      }

      // Buscar en menús principales
      if (this.isUrlMatchingMenuItem(normalizedUrl, menuItem)) {
        this.setActiveMenuInternal(menuItem.id);
        return;
      }
    }

    // Fallback: intentar con el último segmento
    this.fallbackMenuSelection(normalizedUrl);
  }

  private isUrlMatchingMenuItem(url: string, menuItem: MenuItem): boolean {
    if (menuItem.isDropdown) {
      return url === menuItem.path || url.startsWith(menuItem.path + '/');
    }
    return url === menuItem.path;
  }

  private setActiveMenuInternal(menuId: string, parentMenuId?: string): void {
    this.activeMenu = menuId;
    if (parentMenuId) {
      this.expandedMenus[parentMenuId] = true;
    }
    console.log('✅ Menú activo establecido:', menuId);
  }

  private fallbackMenuSelection(url: string): void {
    const segments = url.split('/');
    const lastSegment = segments[segments.length - 1];

    if (lastSegment && lastSegment !== 'dashboard') {
      const foundMenuItem = this.menuItems.find(item => item.id === lastSegment);
      if (foundMenuItem) {
        this.setActiveMenuInternal(foundMenuItem.id);
      } else {
        console.warn('❌ No se encontró menú para URL:', url);
      }
    }
  }

  private normalizeUrl(url: string): string {
    return url.split('?')[0].split('#')[0];
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  toggleDropdown(menuId: string): void {
    if (this.expandedMenus[menuId] !== undefined) {
      this.expandedMenus[menuId] = !this.expandedMenus[menuId];

      if (this.expandedMenus[menuId]) {
        const menuItem = this.menuItems.find(item => item.id === menuId);
        if (menuItem && !menuItem.children?.some(child => child.id === this.activeMenu)) {
          this.activeMenu = menuId;
        }
      }
    }
  }

  setActiveMenu(menuId: string, path: string): void {
    this.activeMenu = menuId;
    this.expandParentMenuIfNeeded(menuId);

    this.router.navigate([path]).then(success => {
      if (!success) {
        console.error('❌ Error en navegación a:', path);
      }
    });
  }

  private expandParentMenuIfNeeded(menuId: string): void {
    for (const menuItem of this.menuItems) {
      if (menuItem.children?.some(child => child.id === menuId)) {
        this.expandedMenus[menuItem.id] = true;
        break;
      }
    }
  }

  logout(): void {
    localStorage.removeItem('usuario');
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  getFilteredMenuItems(): MenuItem[] {
    const query = this.searchQuery.toLowerCase().trim();
    if (!query) return this.menuItems;

    return this.menuItems.filter(item =>
      item.label.toLowerCase().includes(query) ||
      item.children?.some(child => child.label.toLowerCase().includes(query))
    );
  }

  getColorClasses(color: MenuColor, isActive: boolean): string {
    const colorClasses = {
      blue: { active: 'bg-blue-600 text-white', inactive: 'text-blue-700 hover:bg-blue-50' },
      red: { active: 'bg-red-600 text-white', inactive: 'text-red-700 hover:bg-red-50' },
      purple: { active: 'bg-purple-600 text-white', inactive: 'text-purple-700 hover:bg-purple-50' },
      green: { active: 'bg-green-600 text-white', inactive: 'text-green-700 hover:bg-green-50' },
      orange: { active: 'bg-orange-600 text-white', inactive: 'text-orange-700 hover:bg-orange-50' },
      indigo: { active: 'bg-indigo-600 text-white', inactive: 'text-indigo-700 hover:bg-indigo-50' },
      cyan: { active: 'bg-cyan-600 text-white', inactive: 'text-cyan-700 hover:bg-cyan-50' },
      gray: { active: 'bg-gray-600 text-white', inactive: 'text-gray-700 hover:bg-gray-50' },
      pink: { active: 'bg-pink-600 text-white', inactive: 'text-pink-700 hover:bg-pink-50' },
      teal: { active: 'bg-teal-600 text-white', inactive: 'text-teal-700 hover:bg-teal-50' },
      violet: { active: 'bg-violet-600 text-white', inactive: 'text-violet-700 hover:bg-violet-50' }
    };

    const colors = colorClasses[color] || colorClasses.blue;
    return isActive ? colors.active : colors.inactive;
  }

  getActiveMenuItem(): MenuItem | undefined {
    return this.menuItems.find(item => item.id === this.activeMenu);
  }

  isDropdownOpen(menuId: string): boolean {
    return this.expandedMenus[menuId] || false;
  }
}
