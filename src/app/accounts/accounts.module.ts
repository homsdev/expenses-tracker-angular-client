import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountsOverviewComponent } from './accounts-overview/accounts-overview.component';
import { AccountViewComponent } from './account-view/account-view.component';
import {MatCardModule} from "@angular/material/card";
import {MatIconModule} from "@angular/material/icon";
import {MatChipsModule} from "@angular/material/chips";
import {MatDividerModule} from "@angular/material/divider";
import {MatButtonModule} from "@angular/material/button";
import {MatTooltipModule} from "@angular/material/tooltip";



@NgModule({
  declarations: [
    AccountsOverviewComponent,
    AccountViewComponent
  ],
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatChipsModule,
    MatDividerModule,
    MatButtonModule,
    MatTooltipModule
  ],
  exports: [
    AccountsOverviewComponent,
    AccountViewComponent
  ]
})
export class AccountsModule { }
