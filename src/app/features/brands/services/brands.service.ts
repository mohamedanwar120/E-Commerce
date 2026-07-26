import { APP_APIS } from './../../../core/constants/App-apis';
import { Injectable } from '@angular/core';
import { BaseHttp } from '../../../core/services/utilities/base-http.service';
import { Brand, GetAllBrandsResponse } from '../interfaces/IGetAllBrandsResponse';

@Injectable({
  providedIn: 'root',
})
export class BrandsService  extends BaseHttp{
  

  allBrands!:Brand[]

  getAllBrands(){
    this.http.get<GetAllBrandsResponse>(APP_APIS.BRANDS.allBrands).subscribe({
      next:response => {
        this.allBrands =response.data
      }
    })
  }
}
