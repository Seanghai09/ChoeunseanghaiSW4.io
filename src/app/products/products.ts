import { CommonModule,} from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [FormsModule,CommonModule],
  standalone:true,
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
})
export class Products 
{
  Student = {
    id: 101,
    name: 'Choeun Seanghai',
    dob: new Date('2000-02-11')
  };

  searchText: string = "";
  selectedCategory: string = "";
  showDeleteModal=false;
  showEditModal=false;
  selectedID:number=0;
  editData:any={};


 
  product=
  [
    {
      productid: 1,
      productname: 'Coca',
      price: 1.50,
      qty: 300,
      description: 'List product coca',
      created_Date: new Date('2026-05-29'),
      categoryname: 'Soft Drink',
      images:"https://e7.pngegg.com/pngimages/742/816/png-clipart-coca-cola-can-illustration-coca-cola-soft-drink-surge-pepsi-coke-sweetness-cola-thumbnail.png"
    },
    {
      productid: 2,
      productname: 'ABC',
      price: 2.70,
      qty: 1200,
      description: 'List product abc',
      created_Date: new Date('2026-05-30'),
      categoryname: 'Beer',
      images:"https://beercartel.com.au/cdn/shop/files/apex-nuclear-option-neipa-440ml-can-craft-beer-apex-brewing-company-1183510704.png?v=1755208930"
    },
    {
      productid: 3,
      productname: 'Cambodia',
      price: 1.20,
      qty: 3000,
      description: 'List product cambodia',
      created_Date: new Date('2026-05-30'),
      categoryname: 'Water',
      images:"https://www.monde-selection.com/wp-content/uploads/2026/05/1046881-768x768.png"
    },
    {
      productid: 4,
      productname: 'Angkor',
      price: 3.10,
      qty: 800,
      description: 'List product angkor',
      created_Date: new Date('2026-05-30'),
      categoryname: 'Beer',
      images:"https://cdn11.bigcommerce.com/s-55de4/images/stencil/original/products/3478/9567/angkorbeer_can-330ml__99736.1692093978.png?c=2"
    },
     {
      productid: 5,
      productname: 'Sting',
      price: 1.30,
      qty: 700,
      description: 'List product sting',
      created_Date: new Date('2026-05-30'),
      categoryname: 'Soft Drink',
      images:"https://zaiqacork.com/wp-content/uploads/2024/10/STING-CAN-250ML-zaiqacork.png"
    }
  ];

  // filer-box
    get filteredProducts() {
      return this.product.filter((p) => {
        const matchSearch =
          p.productname.toLowerCase().includes(this.searchText.toLowerCase()) 
          || p.productid.toString().includes(this.searchText);
        const matchCategory =
          this.selectedCategory === '' || p.categoryname === 
          this.selectedCategory;

        return matchSearch && matchCategory;
      });
    }

  //  Create product delet 
  deleteProduct(id:number){
    this.selectedID=id;
    this.showDeleteModal=true;
  }
  confirmDelete(){
    this.product=this.product.filter(
      (p)=> p.productid !==this.selectedID
    );
    this.showDeleteModal=false;
    alert("Product Delete Successfully!");
  }
  cancalDelete(){
    this.showDeleteModal=false;
  }


  editProduct(product: any) {
    this.editData = {
        ...product,
        created_Date: product.created_Date 
            ? new Date(product.created_Date).toISOString().split('T')[0]
            : ''
    };
    this.showEditModal = true;
  }

updateProduct() {
    const index = this.product.findIndex(
        p => p.productid === this.editData.productid
    );
    if (index !== -1) {
        this.product[index] = {
            ...this.editData,
            created_Date: new Date(this.editData.created_Date) 
        };
    }
    this.showEditModal = false;
    alert("Product Updated Successfully!");
} 
}



