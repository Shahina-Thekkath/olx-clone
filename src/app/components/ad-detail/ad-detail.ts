import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Ad } from '../../models/ad.models';
import { AdService } from '../../srvices/ad.service';
import { DecimalPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-ad-detail',
  imports: [RouterLink, DecimalPipe, DatePipe],
  templateUrl: './ad-detail.html',
  styleUrl: './ad-detail.css',
})
export class AdDetail {
  ad: Ad | undefined;

  constructor(
    private route: ActivatedRoute,
    private adService: AdService
  ){}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.ad = this.adService.getAdById(id);
  }
}
