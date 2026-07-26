import {  Injectable } from '@angular/core';
import { IAllCategoriesResponse, ICategory } from '../interfaces/IAllCategoriesResponse';
import { BaseHttp } from '../../../core/services/utilities/base-http.service';
import { environment } from '../../../../environments/environment';
import { APP_APIS } from '../../../core/constants/App-apis';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService extends BaseHttp {



  allCategories!:ICategory[]

  GetAllCategories(){
    return this.http.get<IAllCategoriesResponse>
    (APP_APIS.CATEGORIES.allCategories).subscribe(response =>{
      this.allCategories =response.data
    }
    )
  }
  
}
