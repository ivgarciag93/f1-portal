import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { TeamsListComponent } from './teams-list/teams-list.component';

@NgModule({
  declarations: [TeamsListComponent],
  imports: [CommonModule, SharedModule],
  exports: [TeamsListComponent],
})
export class TeamsModule {}
