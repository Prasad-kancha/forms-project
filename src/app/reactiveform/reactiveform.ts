import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-reactiveform',
  imports: [ReactiveFormsModule],
  templateUrl: './reactiveform.html',
  styleUrl: './reactiveform.css',
})
export class Reactiveform {
  //  studentForm = new FormGroup({
  //   name:new FormControl(''),
  //   email:new FormControl(''),
  //   course:new FormControl('')
  //  });

  //  onSubmit(){
  //   console.log(this.studentForm.value);
  //  }

  // studentForm = new FormGroup({
  //   name: new FormControl(''),
  //   email: new FormControl(''),
  //   phone: new FormControl(''),
  //   course: new FormControl(''),
  // });
  // onSubmit() {
  //   console.log(this.studentForm.value);
  // }
  // resetForm() {
  //   this.studentForm.reset();
  // }

  employeeForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    department: new FormControl(''),
    designation: new FormControl(''),
    salary: new FormControl(''),
    experience: new FormControl(''),
    joiningDate: new FormControl(''),
  });

  onSubmit() {
    console.log('Employee Details:');
    console.log(this.employeeForm.value);
  }

  resetForm() {
    this.employeeForm.reset();
  }
}
