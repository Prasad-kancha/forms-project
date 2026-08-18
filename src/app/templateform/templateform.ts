import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-templateform',
  imports: [FormsModule],
  templateUrl: './templateform.html',
  styleUrl: './templateform.css',
})
export class Templateform {
  // studentName = '';
  // email='';
  // course='';

  // onSubmit(){
  //   console.log('Student Name:',this.studentName);
  //   console.log('Email:',this.email);
  //   console.log('Course:',this.course);
  // }

  // email='';
  // password='';

  // onSubmit(){
  //   console.log('Login submitted');
  //   console.log('Email:',this.email);
  //   console.log('password',this.password);
  // }

  // resetForm(form: any){
  //   form.resetForm();
  // }

  name = '';
  email = '';
  phone = '';
  gender = '';
  department = '';
  experience = '';
  joiningDate = '';
  address = '';
  termsAccepted = '';

  onSubmit() {
    console.log('Employee Details');
    console.log('Name', this.name);
    console.log('Email', this.email);
    console.log('Phone', this.phone);
    console.log('Gender', this.gender);
    console.log('Department', this.department);
    console.log('Experience', this.experience);
    console.log('JoiningDate', this.joiningDate);
    console.log('Address', this.address);
    console.log('TermsAccepted', this.termsAccepted);
  }
}

export function phoneValidation(control: AbstractControl): ValidationErrors | null {
  const value = control.value;

  if (!value) {
    return null;
  }
  const phonePattern = /^[0-9]{10}$/;
  if (phonePattern.test(value)) {
    return null;
  }
  return {
    invalidPhone: true,
  };
}
