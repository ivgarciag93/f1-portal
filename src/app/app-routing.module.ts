import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SeasonsListComponent } from './seasons/seasons-list/seasons-list.component';
import { DriversListComponent } from './drivers/drivers-list/drivers-list.component';
import { TeamsListComponent } from './teams/teams-list/teams-list.component';

const routes: Routes = [
  { path: '', redirectTo: '/seasons', pathMatch: 'full' },
  { path: 'seasons', component: SeasonsListComponent },
  { path: 'drivers', component: DriversListComponent },
  { path: 'teams', component: TeamsListComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
