import {Component, Input} from '@angular/core';
import {Account} from "../interfaces/account.model";

const accounts: Account[] = [
  {id: 1, alias: "Nose", balance: 4500, type: 'checking', lastOperation: "05/02/2025"},
  {id: 1, alias: "Nose", balance: 4500, type: 'checking', lastOperation: "05/02/2025"},
  {id: 1, alias: "Nose", balance: 4500, type: 'checking', lastOperation: "05/02/2025"},
];

@Component({
  selector: 'app-accounts-overview',
  templateUrl: './accounts-overview.component.html',
  styleUrls: ['./accounts-overview.component.scss']
})
export class AccountsOverviewComponent {
  @Input() accounts: Account[] = accounts;
}
