import { Component, Input } from '@angular/core';
import { Ad } from '../../models/ad.models';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-ad-card',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './ad-card.html',
  styleUrl: './ad-card.css',
})
export class AdCard {
  @Input() ad!: Ad;
}
