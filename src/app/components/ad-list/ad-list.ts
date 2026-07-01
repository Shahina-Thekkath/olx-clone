import { Component, OnInit } from '@angular/core';
import { Ad } from '../../models/ad.models';
import { AdService } from '../../srvices/ad.service';
import { AdCard } from '../ad-card/ad-card';


@Component({
  selector: 'app-ad-list',
  imports: [AdCard],
  templateUrl: './ad-list.html',
  styleUrl: './ad-list.css',
})
export class AdList {
  ads: Ad[] = [];

  constructor(private adService: AdService) {}

  ngOnInit() {
    this.ads = this.adService.getAds();
  }
}
