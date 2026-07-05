import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { F1ApiService } from '../../core/services/f1-api.service';
import { Season } from '../../core/models/season.model';

@Component({
  selector: 'app-seasons-list',
  templateUrl: './seasons-list.component.html',
  styleUrl: './seasons-list.component.scss',
  standalone: false,
})
export class SeasonsListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns: string[] = ['year', 'name', 'url'];
  data: Season[] = [];
  totalResults = 0;
  limit = 10;
  offset = 0;

  constructor(private api: F1ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getSeasons(this.limit, this.offset).subscribe((res) => {
      this.data = res.championships;
      this.totalResults = res.totalResults;
    });
  }

  onPageChange(event: PageEvent): void {
    this.limit = event.pageSize;
    this.offset = event.pageIndex * event.pageSize;
    this.load();
  }
}
