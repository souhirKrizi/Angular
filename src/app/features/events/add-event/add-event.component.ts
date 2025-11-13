import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EventsService } from '../../../shared/service/events.service';
import { futureDateValidator } from '../../../shared/validators/futur-date.validator';

@Component({
  selector: 'app-add-event',
  templateUrl: './add-event.component.html',
  styleUrls: ['./add-event.component.css']
})
export class AddEventComponent implements OnInit {

  eventForm: FormGroup;

  constructor(private fb: FormBuilder, private eventsService: EventsService, private router: Router) {
    this.eventForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5), Validators.pattern('^[A-Za-zÀ-ÖØ-öø-ÿ ]+$')]],
      description: ['', [Validators.required, Validators.minLength(30)]],
      date: [null, [Validators.required, futureDateValidator(7)]],
      price: ['', [Validators.required, Validators.pattern('^\\d+(\\.\\d+)?$')]],
      nbPlaces: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
      place: ['', [Validators.required]],
      imageUrl: [''],
      domains: this.fb.array([ this.fb.control('', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]) ]),
      detailedAddress: this.fb.group({
        street: [''],
        city: [''],
        governorate: [''],
        zipcode: ['']
      })
    });
  }

  ngOnInit(): void {
  }

  get domains(): FormArray {
    return this.eventForm.get('domains') as FormArray;
  }

  addDomain() {
    this.domains.push(this.fb.control('', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]));
  }

  removeDomain(index: number) {
    if (this.domains.length > 1) {
      this.domains.removeAt(index);
    }
  }

  onSubmit() {
    if (this.eventForm.invalid) {
      this.eventForm.markAllAsTouched();
      return;
    }

    const value = this.eventForm.value;
    const newEvent = {
      id: this.eventsService.events.length ? Math.max(...this.eventsService.events.map(e => e.id)) + 1 : 1,
      title: value.title,
      description: value.description,
      date: new Date(value.date),
      location: value.place,
      price: Number(value.price),
      organizerId: 0,
      imageUrl: value.imageUrl || '',
      nbPlaces: Number(value.nbPlaces),
      nbrLike: 0,
      detailedAddress: value.detailedAddress && Object.keys(value.detailedAddress).length ? {
        street: value.detailedAddress.street || '',
        city: value.detailedAddress.city || '',
        governorate: value.detailedAddress.governorate || '',
        zipcode: value.detailedAddress.zipcode || ''
      } : undefined
    };

    this.eventsService.events.push(newEvent);
    // navigate back to list
    this.router.navigate(['/events']);
  }

}
