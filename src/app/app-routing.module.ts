import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SoftwareLifecycleComponent } from './components/software-lifecycle/software-lifecycle.component';

const routes: Routes = [
  { path: '', component: SoftwareLifecycleComponent, pathMatch: 'full' },
  { path: ':product', component: SoftwareLifecycleComponent },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
