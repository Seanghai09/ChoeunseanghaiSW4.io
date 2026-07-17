import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-contact',
  imports: [CommonModule,FormsModule],
  standalone:true,
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  contact = {
    fullname: '',
    email: '',
    phone: '',
    message: ''
  };
  listContacts: any[] = [];
  editIndex: number = -1;
  saveData() {

    if (
      !this.contact.fullname ||
      !this.contact.email ||
      !this.contact.phone ||
      !this.contact.message
    ) {
      alert("Please input all fields!");
      return;
    }
    if (this.editIndex === -1) {
      this.listContacts.push({
        fullname: this.contact.fullname,
        email: this.contact.email,
        phone: this.contact.phone,
        message: this.contact.message
      });
      alert("Contact added successfully!");
    } else {
      this.listContacts[this.editIndex] = {
        fullname: this.contact.fullname,
        email: this.contact.email,
        phone: this.contact.phone,
        message: this.contact.message
      };
      alert("Contact updated successfully!");
      this.editIndex = -1;
    }
    this.contact = {
      fullname: '',
      email: '',
      phone: '',
      message: ''
    };
  }
  editData(index: number) {
    this.contact = {
      fullname: this.listContacts[index].fullname,
      email: this.listContacts[index].email,
      phone: this.listContacts[index].phone,
      message: this.listContacts[index].message
    };
    this.editIndex = index;
  }
  deleteData(index: number) {
    if (confirm("Are you sure you want to delete this contact?")) {
      this.listContacts.splice(index, 1);
      if (this.editIndex === index) {
        this.editIndex = -1;
      }
    }
  }
}

