import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Trip } from '../models/trips';
import { TripData } from '../services/trip-data';
import { TripCard } from '../trip-card/trip-card';

@Component({
  selector: 'app-trip-listing',
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',
  providers: [TripData]
})
export class TripListing implements OnInit {

  trips: Trip[] = [];
  message: string = '';

  constructor(
  private tripDataService: TripData,
  private cdr: ChangeDetectorRef,
  private router: Router
) {
  console.log('trip-listing constructor');
}

public addTrip(): void {
  console.log('ADD TRIP CLICKED');
  this.router.navigate(['/add-trip']);
}

  private getStuff(): void {
    this.tripDataService.getTrips()
      .subscribe({
        next: (value: Trip[]) => {
          this.trips = value;
          this.cdr.markForCheck();

          if (value.length > 0) {
            this.message =
              'There are ' + value.length + ' trips available.';
          } else {
            this.message =
              'There were no trips retrieved from the database';
          }

          console.log(this.message);
        },
        error: (error: any) => {
          console.log('Error: ' + error);
        }
      });
  }

  ngOnInit(): void {
    console.log('ngOnInit');
    this.getStuff();
  }
}