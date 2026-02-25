import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-account-view',
  templateUrl: './account-view.component.html',
  styleUrls: ['./account-view.component.scss']
})
export class AccountViewComponent {

  @Input() accountAlias: string = 'Main Checking';
  @Input() accountType: string = 'checking';
  @Input() accountBalance: number = 8450.00;
  @Input() accountLasTransactionDate: string = new Date().toISOString();
}
