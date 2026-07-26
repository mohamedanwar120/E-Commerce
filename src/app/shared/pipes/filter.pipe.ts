import { Pipe, PipeTransform } from "@angular/core";
@Pipe({
    name: 'filterItems',

})

export class FilterPipe implements PipeTransform {
    transform(items: any[], searchText: string, keys: string[]): any[] {
        return items.filter(item =>
            keys.some(key =>
                item[key] &&
                item[key].toString().toLowerCase().includes(searchText.toLowerCase())
            )
        );
    }


}
//i'm try but no working 

// transform(items: any[],searchText:string , keys:string[] ):any[]  {
//         return items.filter((item) =>

//             keys.some(key => item[key].toLowerCase().includes(searchText.toLowerCase()))
//         );
//     }
