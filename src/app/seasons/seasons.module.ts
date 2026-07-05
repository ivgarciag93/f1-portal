import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { SeasonsListComponent } from './seasons-list/seasons-list.component';

@NgModule({
  declarations: [SeasonsListComponent],
  imports: [CommonModule, SharedModule],
  exports: [SeasonsListComponent],
})
export class SeasonsModule {}
