import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { organizationSelectedGuard } from './core/guards/organization-selected.guard';
import { roleGuard } from './core/guards/role.guard';
import { Role } from './core/models/domain.models';
import { ShellLayoutComponent } from './layout/shell-layout.component';
import { AuthLoginPage } from './auth/login/login.page';
import { SelectOrganizationPage } from './auth/select-organization/select-organization.page';
import { CheckoutPage } from './public/checkout/checkout.page';
import { CheckoutSuccessPage } from './public/checkout-success/checkout-success.page';
import { PublicLandingPage } from './public/landing/landing.page';
import { PricingPage } from './public/pricing/pricing.page';
import { AccessDeniedPage } from './pages/access-denied.page';
import { ApiDetailPage } from './pages/api-detail.page';
import { ApisPage } from './pages/apis.page';
import { IncidentsPage } from './pages/incidents.page';
import { NotificationsPage } from './pages/notifications.page';
import { OrgAdminsPage } from './pages/org-admins.page';
import { OrgDashboardPage } from './pages/org-dashboard.page';
import { OrgSettingsPage } from './pages/org-settings.page';
import { OrganizationsPage } from './pages/organizations.page';
import { SuperAdminDashboardPage } from './pages/super-admin-dashboard.page';
import { SystemSettingsPage } from './pages/system-settings.page';
import { UsersPage } from './pages/users.page';

export const routes: Routes = [
  { path: '', component: PublicLandingPage, pathMatch: 'full' },
  { path: 'pricing', component: PricingPage },
  { path: 'checkout/:planId', component: CheckoutPage },
  { path: 'checkout-success', component: CheckoutSuccessPage },
  { path: 'login', component: AuthLoginPage },
  { path: 'selecionar-organizacao', component: SelectOrganizationPage, canActivate: [authGuard] },
  { path: 'access-denied', component: AccessDeniedPage },
  {
    path: 'app',
    component: ShellLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'super-admin/dashboard', component: SuperAdminDashboardPage, canActivate: [roleGuard([Role.SUPER_ADMIN])] },
      { path: 'super-admin/organizations', component: OrganizationsPage, canActivate: [roleGuard([Role.SUPER_ADMIN])] },
      { path: 'super-admin/admins', component: OrgAdminsPage, canActivate: [roleGuard([Role.SUPER_ADMIN])] },
      { path: 'super-admin/system-settings', component: SystemSettingsPage, canActivate: [roleGuard([Role.SUPER_ADMIN])] },

      { path: 'org/dashboard', component: OrgDashboardPage, canActivate: [organizationSelectedGuard, roleGuard([Role.ADMIN, Role.USER])] },
      { path: 'org/apis', component: ApisPage, canActivate: [organizationSelectedGuard, roleGuard([Role.ADMIN, Role.USER])] },
      { path: 'org/apis/:id', component: ApiDetailPage, canActivate: [organizationSelectedGuard, roleGuard([Role.ADMIN, Role.USER])] },
      { path: 'org/incidents', component: IncidentsPage, canActivate: [organizationSelectedGuard, roleGuard([Role.ADMIN, Role.USER])] },
      { path: 'org/users', component: UsersPage, canActivate: [organizationSelectedGuard, roleGuard([Role.ADMIN])] },
      { path: 'org/notifications', component: NotificationsPage, canActivate: [organizationSelectedGuard, roleGuard([Role.ADMIN])] },
      { path: 'org/settings', component: OrgSettingsPage, canActivate: [organizationSelectedGuard, roleGuard([Role.ADMIN])] },
      { path: '', redirectTo: '/login', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];
