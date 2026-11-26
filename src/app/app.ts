import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WebServices } from '../services/web-services';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { provideGlobalGridOptions } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);
provideGlobalGridOptions({ theme: "legacy" });

@Component({
  imports: [RouterOutlet, AgGridAngular],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('datagrid');
  webServices = inject(WebServices);

  headings: ColDef[] = [
   { field: "name" },
   { field: "town", filter: true, floatingFilter: true },
   { field: "rating" },
   { field: "num_employees", headerName: "Workforce" },
   { valueGetter: "this.data.profit[0].gross", headerName: "2022"},
   { valueGetter: "this.data.profit[1].gross", headerName: "2023"},
   { valueGetter: "this.data.profit[2].gross", headerName: "2024"}

 ];

 data = signal<unknown[]>([]);

 pagination = true;
 paginationPageSize = 10;
 paginationPageSizeSelector = [10, 25, 50];

 ngOnInit(){
  this.webServices.getBusinesses().subscribe((response: any) => {
    this.data.set(response);
  });
 }

}
