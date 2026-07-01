import { Injectable } from '@angular/core';
import {Ad} from '../models/ad.models';

@Injectable({
    providedIn: 'root'
})

export class AdService {

    private ads: Ad[] = [
        {
      id: 1,
      title: 'iPhone 13 Pro - Excellent Condition',
      price: 45000,
      image: 'https://picsum.photos/300/200?random=1',
      location: 'Mumbai',
      category: 'Mobiles',
      description: 'Used for 6 months only, no scratches, all accessories included.',
      postedDate: new Date()
    },
    {
      id: 2,
      title: 'Honda City 2020 - Single Owner',
      price: 750000,
      image: 'https://picsum.photos/300/200?random=2',
      location: 'Delhi',
      category: 'Cars',
      description: 'Single owner, excellent condition, full insurance.',
      postedDate: new Date()
    },
    {
      id: 3,
      title: 'Samsung 55 inch Smart TV',
      price: 35000,
      image: 'https://picsum.photos/300/200?random=3',
      location: 'Bangalore',
      category: 'Electronics',
      description: 'Brand new condition, warranty remaining 1 year.',
      postedDate: new Date()
    },
    {
      id: 4,
      title: 'Wooden Study Table',
      price: 5000,
      image: 'https://picsum.photos/300/200?random=4',
      location: 'Chennai',
      category: 'Furniture',
      description: 'Solid wood, very sturdy, minor scratches.',
      postedDate: new Date()
    },
    {
      id: 5,
      title: 'Royal Enfield Classic 350',
      price: 120000,
      image: 'https://picsum.photos/300/200?random=5',
      location: 'Hyderabad',
      category: 'Bikes',
      description: '2019 model, 15000 km driven, excellent condition.',
      postedDate: new Date()
    },
    {
      id: 6,
      title: 'MacBook Pro M1 2021',
      price: 85000,
      image: 'https://picsum.photos/300/200?random=6',    //  free random image service so our cards have real images           
      location: 'Pune',
      category: 'Laptops',
      description: '8GB RAM, 256GB SSD, charger included.',
      postedDate: new Date()
    }
    ];

    getAds(): Ad[] {
        return this.ads;
    }
    
    getAdById(id: number): Ad | undefined {
        return this.ads.find(ad => ad.id === id);
    }

    postAd(ad: Ad): void {
        ad.id = this.ads.length + 1;
        ad.postedDate = new Date();
        this.ads.push(ad);
    }
}