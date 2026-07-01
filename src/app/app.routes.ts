import { Routes } from '@angular/router';
import { AdList } from './components/ad-list/ad-list';
import { AdDetail } from './components/ad-detail/ad-detail';
import { PostAd } from './components/post-ad/post-ad';

export const routes: Routes = [
    { path: '', component: AdList },
    { path: 'ad/:id', component: AdDetail },
    { path: 'post-ad', component: PostAd }
];
