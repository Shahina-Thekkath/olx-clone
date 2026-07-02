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
      image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=300&h=200&fit=crop',
      location: 'Mumbai',
      category: 'Mobiles',
      description: 'Used for 6 months only, no scratches, all accessories included.',
      postedDate: new Date()
    },
    {
      id: 2,
      title: 'Honda City 2020 - Single Owner',
      price: 750000,
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=300&h=200&fit=crop',
      location: 'Delhi',
      category: 'Cars',
      description: 'Single owner, excellent condition, full insurance.',
      postedDate: new Date()
    },
    {
      id: 3,
      title: 'Samsung 55 inch Smart TV',
      price: 35000,
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=200&fit=crop',
      location: 'Bangalore',
      category: 'Electronics',
      description: 'Brand new condition, warranty remaining 1 year.',
      postedDate: new Date()
    },
    {
      id: 4,
      title: 'Wooden Study Table',
      price: 5000,
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=300&h=200&fit=crop',
      location: 'Chennai',
      category: 'Furniture',
      description: 'Solid wood, very sturdy, minor scratches.',
      postedDate: new Date()
    },
    {
      id: 5,
      title: 'Royal Enfield Classic 350',
      price: 120000,
      image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=300&h=200&fit=crop',
      location: 'Hyderabad',
      category: 'Bikes',
      description: '2019 model, 15000 km driven, excellent condition.',
      postedDate: new Date()
    },
    {
      id: 6,
      title: 'MacBook Pro M1 2021',
      price: 85000,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=200&fit=crop',    //  free random image service so our cards have real images           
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