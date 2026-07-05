import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { DriversListComponent } from './drivers-list/drivers-list.component';

@NgModule({
  declarations: [DriversListComponent],
  imports: [CommonModule, SharedModule],
  exports: [DriversListComponent],
})
export class DriversModule {}
