import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { F1ApiService } from '../../core/services/f1-api.service';
import { Driver } from '../../core/models/driver.model';

@Component({
  selector: 'app-drivers-list',
  templateUrl: './drivers-list.component.html',
  styleUrl: './drivers-list.component.scss',
  standalone: false,
})
export class DriversListComponent implements OnInit {
  displayedColumns: string[] = ['number', 'name', 'nationality', 'birthday'];
  data: Driver[] = [];
  totalResults = 0;
  limit = 10;
  offset = 0;

  constructor(private api: F1ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getCurrentDrivers(this.limit, this.offset).subscribe((res) => {
      this.data = res.drivers;
      this.totalResults = res.totalResults;
    });
  }

  onPageChange(event: PageEvent): void {
    this.limit = event.pageSize;
    this.offset = event.pageIndex * event.pageSize;
    this.load();
  }
}
