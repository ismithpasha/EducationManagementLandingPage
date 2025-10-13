import { Routes } from '@angular/router';
import { NoticeDetailComponent } from './notice-detail.component';

// Only detail route; landing rendered by root component outside router outlet.
export const routes: Routes = [
	{ path: 'notice/:id', component: NoticeDetailComponent }
];
