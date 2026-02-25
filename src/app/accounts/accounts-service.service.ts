import {Injectable} from '@angular/core';
import {AccountDto} from "./dtos/account-dto";

interface AccountResponse {
  data: AccountDto;
  timestamp: string;
}

interface AccountsResponse {
  data: AccountDto[];
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})
export class AccountsServiceService {

  constructor() {
  }


}
