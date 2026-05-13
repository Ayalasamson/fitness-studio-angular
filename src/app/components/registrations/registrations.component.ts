import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ColDef, CellClickedEvent, GridReadyEvent } from 'ag-grid-community';
import { Enrollee } from '../../models/models';
import { DataService } from '../../services/data.service';
import { EnrolleeDetailsDialogComponent } from './enrollee-details-dialog.component';
import { AddEnrolleeDialogComponent } from './add-enrollee-dialog.component';

@Component({
    selector: 'app-registrations',
    templateUrl: './registrations.component.html',
    styleUrls: ['./registrations.component.scss']
})
export class RegistrationsComponent implements OnInit {
    rowData: Enrollee[] = [];
    columnDefs: ColDef[] = [
        { field: 'firstName', headerName: 'שם פרטי', filter: 'agTextColumnFilter', sortable: true, resizable: true },
        { field: 'lastName', headerName: 'שם משפחה', filter: 'agTextColumnFilter', sortable: true, resizable: true },
        { field: 'phone', headerName: 'טלפון', filter: 'agTextColumnFilter', sortable: true, resizable: true },
        { field: 'idNumber', headerName: 'מספר זהות', filter: 'agTextColumnFilter', sortable: true, resizable: true },
        { field: 'lesson', headerName: 'שיעור', filter: 'agTextColumnFilter', sortable: true, resizable: true },
        { field: 'price', headerName: 'מחיר', filter: 'agNumberColumnFilter', sortable: true, resizable: true, valueFormatter: params => '₪' + params.value },
        {
            field: 'paid',
            headerName: 'שולם',
            filter: 'agSetColumnFilter',
            valueFormatter: params => params.value ? 'כן' : 'לא',
            cellClass: params => params.value ? '' : 'unpaid-cell'
        },
        {
            field: 'details',
            headerName: 'פרטים',
            sortable: false,
            filter: false,
            cellRenderer: () => '<button class="details-button">פרטים</button>',
            minWidth: 120
        }
    ];
    defaultColDef: ColDef = {
        sortable: true,
        filter: true,
        resizable: true,
        minWidth: 120
    };
    rowClassRules = {
        'unpaid-row': (params: any) => params.data && !params.data.paid
    };

    constructor(
        private dataService: DataService,
        private dialog: MatDialog
    ) { }

    ngOnInit(): void {
        this.refreshGrid();
    }

    refreshGrid(): void {
        this.rowData = [...this.dataService.getEnrollees()];
    }

    onGridReady(event: GridReadyEvent): void {
        event.api.sizeColumnsToFit();
    }

    onCellClicked(event: CellClickedEvent): void {
        if (event.colDef.field === 'details' && event.data) {
            this.showDetails(event.data as Enrollee);
        }
    }

    showDetails(enrollee: Enrollee): void {
        this.dialog.open(EnrolleeDetailsDialogComponent, {
            data: enrollee,
            width: '420px'
        });
    }

    addNewEnrollee(): void {
        const dialogRef = this.dialog.open(AddEnrolleeDialogComponent, {
            width: '480px'
        });

        dialogRef.afterClosed().subscribe((result: Enrollee | undefined) => {
            if (result) {
                this.dataService.addEnrollee(result);
                this.refreshGrid();
            }
        });
    }
}