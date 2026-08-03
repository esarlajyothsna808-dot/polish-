import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [FormsModule,CommonModule],

  templateUrl: './app.html'
  
})
export class App {
employees=[
{
  id:'1',Name:'harry',Designation:'IT'
},
{
  id:'2',Name:'rahul',Designation:'Finance'
},
{
  id:'3',Name:'bean',Designation:'HR'
},
{
  id:'4',Name:'nisha',Designation:'Account'
},
{
  id:'5',Name:'achsah',Designation:'CA'
},
{
 id:'6', Name:'ramya',Designation:'Seniorenginer'
},
{
  id:'7',Name:'teja',Designation:'Softwareenginer'
},
{
 id:'8',Name:'uma',Designation:'Digitalmarket' 
},
{
 id:'9',Name:'sky',Designation:'Juniorsoftwareenginer'  
},
{
 id:'10',Name:'tara',Designation:'Marketing' 
},
{
  id:'11',Name:'dia',Designation:'Sales'
},
{
  id:'12',Name:'ligth',Designation:'Distrbution'
},
{
 id:'13',Name:'louis',Designation:'Productions' 
},
{
  id:'14',Name:'michal',Designation:'Services'
},
{
 id:'15',Name:'charle',Designation:'Transporation' 
},
  ];
SearchText='';
 get Filteredemployees() {

  let result = [...this.employees];

  // Search
  result = result.filter((emp: any) =>
    emp.Name.toLowerCase().includes(this.SearchText.toLowerCase().trim())
  ); 
    return result;
 }

SortDirection:'asc'|'desc'='asc';
toggleSort() {
  this.SortDirection==='asc' ?'desc':'asc';
  this.Sortemployee();
}
Sortemployee()
{
    this.employees.sort((a: any, b: any) => {

    if (this.SortDirection === 'asc') {
      return a.Name.localeCompare(b.Name);
    } else {
      return b.Name.localeCompare(a.Name);
    }
  });
  
  }
   

   


}
