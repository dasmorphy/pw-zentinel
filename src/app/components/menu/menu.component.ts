import { Component, OnInit, computed, inject } from '@angular/core';

import { ButtonModule } from 'primeng/button';
import { PanelMenuModule } from 'primeng/panelmenu';
import { MenuService } from 'src/app/services/menu.service';
import { MessageService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { AuthService } from 'src/app/services/auth.service';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { LogbookService } from 'src/app/services/logbook.service';
import { UtilsService } from 'src/app/services/utils.service';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    PanelMenuModule,
    DialogModule,
    DropdownModule,
    ProgressSpinnerModule
  ],
  // providers: [MessageService],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.sass']
})
export class MenuComponent implements OnInit {

  private readonly authService = inject(AuthService)
  private readonly menuService = inject(MenuService);
  private readonly logbookService = inject(LogbookService);
  private readonly utilsService = inject(UtilsService);
  private readonly userService = inject(UserService);

  toggle = computed(() => this.menuService.toggle());
  // user_storage = computed(() => this.userService.user_storage());
  user_permissions_signal = computed(() => this.authService.user_permissions_signal());
  
  user_permissions: string[] = [];
  user_session: any;
  showGenerateReport: boolean = false;
  isLoading: boolean = false;
  optionsReport = [
    'Pdf', 'Excel'
  ];
  optionSelected = '';


  items = computed(() => {
    return [
      {
        label: 'Inicio',
        icon: 'pi pi-chart-pie',
        routerLink: ['dashboard'],
        command: () => { this.clickHiddenToggle(true) },
      },
      {
        label: 'Bitácoras',
        icon: 'pi pi-list-check',
        visible: this.user_permissions_signal()?.includes('VER_BITACORAS'),
        command: () => { this.clickHiddenToggle(true) },
        items: [
          {
            label: 'Todas las bitácoras',
            icon: 'pi pi-list-check',
            visible: this.user_permissions_signal()?.includes('VER_BITACORAS'),
            routerLink: ['tablero-bitacoras'],
            command: () => { this.clickHiddenToggle() }
          },
          {
            label: 'Nuevo registro de entrada',
            icon: 'pi pi-file-check',
            visible: this.user_permissions_signal()?.includes('NUEVA_BITACORA_INGRESO'),
            routerLink: ['reporte-entrada'],
            command: () => { this.clickHiddenToggle() }
          },
          {
            label: 'Nuevo registro de salida',
            icon: 'pi pi-file-export',
            visible: this.user_permissions_signal()?.includes('NUEVA_BITACORA_SALIDA'),
            routerLink: ['reporte-salida'],
            command: () => { this.clickHiddenToggle() }
          },
        ]
      },
      {
        label: 'Personal Interno',
        icon: 'pi pi-list-check',
        visible: this.user_permissions_signal()?.includes('VER_PERSONAL_INTERNO'),
        command: () => { this.clickHiddenToggle(true) },
        items: [
          {
            label: 'Todos',
            icon: 'pi pi-list-check',
            visible: this.user_permissions_signal()?.includes('VER_PERSONAL_INTERNO'),
            routerLink: ['tablero-bitacoras'],
            command: () => { this.clickHiddenToggle() }
          },
          {
            label: 'Nuevo personal interno',
            icon: 'pi pi-file-check',
            visible: this.user_permissions_signal()?.includes('NUEVO_PERSONAL_INTERNO'),
            routerLink: ['reporte-entrada'],
            command: () => { this.clickHiddenToggle() }
          },
          {
            label: 'Movimientos',
            icon: 'pi pi-file-export',
            visible: this.user_permissions_signal()?.includes('VER_MOVIMIENTOS_PERSONAL_INTERNO'),
            routerLink: ['reporte-salida'],
            command: () => { this.clickHiddenToggle() }
          },
          {
            label: 'Nuevo movimiento',
            icon: 'pi pi-file-export',
            visible: this.user_permissions_signal()?.includes('NUEVO_MOVIMIENTO_PERSONAL_INTERNO'),
            routerLink: ['reporte-salida'],
            command: () => { this.clickHiddenToggle() }
          },
        ]
      },
      {
        label: 'Órdenes de compra',
        icon: 'pi pi-shopping-cart',
        routerLink: ['ordenes-compra'],
        visible: this.user_session?.user == 'dmales',
        command: () => { this.clickHiddenToggle(true); console.log (this.user_session)},
      },
      {
        label: 'Técnicos',
        icon: 'pi pi-folder-open',
        visible: this.user_permissions_signal()?.includes('VER_PROYECTOS'),
        items: [
          {
            label: 'Proyectos técnicos',
            icon: 'pi pi-list-check',
            visible: this.user_permissions_signal()?.includes('VER_PROYECTOS'),
            routerLink: ['proyectos-tecnicos'],
            command: () => { this.clickHiddenToggle() }
          },
          {
            label: 'Fiscalización',
            icon: 'pi pi-list-check',
            visible: this.user_permissions_signal()?.includes('VER_FISCALIZACION'),
            routerLink: ['fiscalizaciones'],
            command: () => { this.clickHiddenToggle() }
          },
          {
            label: 'Nueva fiscalización',
            icon: 'pi pi-file-check',
            visible: this.user_permissions_signal()?.includes('NUEVA_FISCALIZACION'),
            routerLink: ['nueva-fiscalizacion'],
            command: () => { this.clickHiddenToggle() }
          }
        ]
      },
      {
        label: 'Lista negra',
        icon: 'pi pi-user-minus',
        routerLink: ['lista-negra'],
        visible: this.user_permissions_signal()?.includes('VER_LISTA_NEGRA'),
        command: () => { this.clickHiddenToggle(true) },
      },
      {
        label: 'Materia prima',
        icon: 'pi pi-truck',
        visible: this.user_permissions_signal()?.includes('VER_DESPACHOS'),
        command: () => { this.clickHiddenToggle(true) },
        items: [
          {
            label: 'Ver despachos materia prima',
            icon: 'pi pi-list-check',
            visible: this.user_permissions_signal()?.includes('VER_DESPACHOS'),
            routerLink: ['tablero-despacho'], queryParams: {
              type_process: 'dispatch'
            },
            command: () => { this.clickHiddenToggle() }
          },
          {
            label: 'Crear despacho',
            icon: 'pi pi-file-check',
            visible: this.user_permissions_signal()?.includes('NUEVO_DESPACHO'),
            routerLink: ['crear-despacho'], queryParams: {
              type_process: 'dispatch'
            },
            command: () => { this.clickHiddenToggle() }
          },
        ]
      },
      {
        label: 'Producto terminado',
        icon: 'pi pi-box',
        visible: this.user_permissions_signal()?.includes('VER_PRODUCTOS_TERMINADOS'),
        command: () => { this.clickHiddenToggle(true) },
        items: [
          {
            label: 'Ver producto terminado',
            icon: 'pi pi-list-check',
            visible: this.user_permissions_signal()?.includes('VER_PRODUCTOS_TERMINADOS'),
            routerLink: ['tablero-despacho'], queryParams: {
              type_process: 'product'
            },
            command: () => { this.clickHiddenToggle() }
          },
          {
            label: 'Crear producto terminado',
            icon: 'pi pi-file-check',
            visible: this.user_permissions_signal()?.includes('NUEVO_PRODUCTO_INTERNO'),
            routerLink: ['crear-despacho'], queryParams: {
              type_process: 'product'
            },
            command: () => { this.clickHiddenToggle() }
          },
        ]
      },
      {
        label: 'Ingresos',
        icon: 'pi pi-id-card',
        visible: this.user_permissions_signal()?.includes('VER_INGRESOS_BIOMAR'),
        command: () => { this.clickHiddenToggle(true) },
        items: [
          {
            label: 'Ver registros de entrada',
            icon: 'pi pi-list-check',
            visible: this.user_permissions_signal()?.includes('VER_INGRESOS_BIOMAR'),
            routerLink: ['tablero-ingresos'],
            command: () => { this.clickHiddenToggle() }
          },
          {
            label: 'Nuevo registro de entrada',
            icon: 'pi pi-pen-to-square',
            visible: this.user_permissions_signal()?.includes('NUEVO_INGRESO_BIOMAR'),
            routerLink: ['nuevo-ingreso'],
            command: () => { this.clickHiddenToggle() }
          },
        ]
      },
      {
        label: 'Registro Leads',
        icon: 'pi pi-list-check',
        visible: this.user_permissions_signal()?.includes('CREAR_LEAD'),
        items: [
          {
            label: 'Ver registros',
            icon: 'pi pi-list-check',
            visible: this.user_permissions_signal()?.includes('CREAR_LEAD'),
            routerLink: ['tablero-lead'],
            command: () => { this.clickHiddenToggle() }
          },
          {
            label: 'Nuevo Lead',
            icon: 'pi pi-pen-to-square',
            visible: this.user_permissions_signal()?.includes('CREAR_LEAD'),
            routerLink: ['nuevo-lead'],
            command: () => { this.clickHiddenToggle() }
          },
        ],
        command: () => { this.clickHiddenToggle() }
      },
      {
        label: 'Reportes',
        icon: 'pi pi-file',
        visible: this.user_permissions_signal()?.includes('GENERAR_REPORTES'),
        command: () => { this.clickHiddenToggle(true) },
        items: [
          // {
          //   label: 'Listado de reportes',
          //   icon: 'pi pi-fw pi-table',
          //   // visible: this.user_permissions?.includes('VENTAS_VER_TODAS'),
          //   command: () => {
          //     this.clickHiddenToggle()
          //     this.showGenerateReport = true;
          //   }
          // },
          {
            label: 'Generar reportes',
            icon: 'pi pi-fw pi-table',
            visible: this.user_permissions_signal()?.includes('GENERAR_REPORTES'),
            // routerLink: ['ventas'],
            command: () => {
              this.clickHiddenToggle()
              this.showGenerateReport = true;
            }
          }
          // {
          //   label: 'Nuevo registro de salida',
          //   icon: 'pi pi-fw pi-table',
          //   // visible: this.user_permissions?.includes('VENTAS_VER_TODAS'),
          //   routerLink: ['ventas'],
          //   command: () => { this.clickHiddenToggle()}
          // },
        ]
      },
      {
        label: 'Cerrar Sesión',
        icon: 'pi pi-sign-out',
        command: () => this.logout()
      }
    ];
  })

  ngOnInit() {
    this.user_session = this.userService.getDataSession();
    const attributes = this.user_session?.attributes
    this.authService.setPermissionsUser(attributes.permissions);
    this.userService.setUserStorage(this.user_session)
    // this.calculateUserPermissions();
  }

  clickHiddenToggle(flag?: boolean) {
    const screenWidth = window.innerWidth;

    if (screenWidth <= 600 && !flag) {
      this.menuService.changeToggle();
    } else if (screenWidth > 600 && !this.toggle()) {
      this.menuService.changeToggle();
    }


  }

  calculateUserPermissions() {
    // Lógica para calcular y retornar los permisos del usuario
    if (this.user_session) {
      const rolePermissionsMap: { [key: string]: string } = {
        'VENTAS': 'VENTAS',
        'GESTION-USUARIO': 'GESTION-USUARIO',
        'PROSPECCION': 'PROSPECCION',
        'OFERTA': 'OFERTA',
        'DIRECCION': 'DIRECCION',
        'CONDICIONES-COMERCIALES': 'CONDICIONES-COMERCIALES',
        'PRODUCTOS': 'PRODUCTOS',
        'ENTIDADES-EXTERNAS': 'ENTIDADES-EXTERNAS',
        'PROCESOS': 'PROCESOS',
        'SEGURIDAD': 'SEGURIDAD',
        'METRICAS': 'METRICAS'
      };

      for (let permisos of this.user_session.groups) {
        const roles = permisos.realmRoles;

        if (roles?.length > 0) {
          for (let rol of roles) {
            const uppercaseRol = rol.toUpperCase();

            // Iterar sobre las claves (prefijos) del objeto rolePermissionsMap
            for (let prefix in rolePermissionsMap) {
              if (uppercaseRol.startsWith(prefix) && !this.user_permissions.includes(rolePermissionsMap[prefix])) {
                this.user_permissions.push(rolePermissionsMap[prefix]);
              }
            }

            this.user_permissions.push(uppercaseRol);
          }
        }
      }

      this.authService.setPermissionsUser(this.user_permissions)
    }

  }

  changeOptionReport(event: any) {
    this.optionSelected = event?.value;
  }

  generateReport() {
    this.showGenerateReport = false;
    this.isLoading = true;

    const isExcel = this.optionSelected === 'Excel';

    const request$ = isExcel
      ? this.logbookService.getGenerateReportExcel()
      : this.logbookService.getGenerateReportPdf();

    const defaultName = isExcel ? 'reporte_excel' : 'reporte_pdf';

    request$.subscribe({
      next: (response: any) => {
        this.isLoading = false;
        this.utilsService.downloadFile(response, defaultName);
      },
      error: () => {
        this.isLoading = false;
        this.utilsService.onError('Error al generar el archivo');
      }
    });
  }

  logout() {
    this.authService.logout()
  }

  toggleMenu() {
    this.menuService.changeToggle();
  }

  expandedSidenav() {
    if (!this.toggle()) {
      this.menuService.changeToggle();
    }
  }
}
