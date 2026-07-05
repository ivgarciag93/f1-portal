import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { F1ApiService } from '../../core/services/f1-api.service';
import { Team } from '../../core/models/team.model';

@Component({
  selector: 'app-teams-list',
  templateUrl: './teams-list.component.html',
  styleUrl: './teams-list.component.scss',
  standalone: false,
})
export class TeamsListComponent implements OnInit {
  displayedColumns: string[] = ['name', 'nationality', 'driverWins', 'teamWins', 'year'];
  data: Team[] = [];
  totalResults = 0;
  limit = 10;
  offset = 0;

  constructor(private api: F1ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.api.getCurrentTeams(this.limit, this.offset).subscribe((res) => {
      this.data = res.teams;
      this.totalResults = res.totalResults;
    });
  }

  onPageChange(event: PageEvent): void {
    this.limit = event.pageSize;
    this.offset = event.pageIndex * event.pageSize;
    this.load();
  }
}
