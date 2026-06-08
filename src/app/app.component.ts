import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'stdform-task4';
   @ViewChild('studentform') studentform!:NgForm
genders: string[] = ['Male', 'Female'];
  onSubmit(){
    if(this.studentform.invalid){
      this.studentform.form.markAllAsTouched()
    }else{
    this.studentform.reset()
    }
  }
onlyNumbers(event: KeyboardEvent) {
  const key = event.key;

  if (!/^[0-9]$/.test(key)) {
    event.preventDefault();
  }
}

onMobileInput(event: any) {
  event.target.value = event.target.value.replace(/[^0-9]/g, '');
}
}
