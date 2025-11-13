import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { EventsRoutingModule } from './events-routing.module';
import { EventsComponent } from './events.component';
import { ListEventComponent } from './list-event/list-event.component';
import { DetailEventComponent } from './detail-event/detail-event.component';
import { AddEventComponent } from './add-event/add-event.component';
import { CardEventComponent } from './card-event/card-event.component';
import { BestEventComponent } from './best-event/best-event.component';
import { OrderByLikesPipe } from '../../shared/pipes/order-by-likes.pipe';


@NgModule({
  declarations: [
    EventsComponent,
    ListEventComponent,
    DetailEventComponent,
    AddEventComponent,
    CardEventComponent,
    BestEventComponent,
    OrderByLikesPipe
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    EventsRoutingModule,
  ]
})
export class EventsModule { }
