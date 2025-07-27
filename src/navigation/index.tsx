import { AuthNavigation } from './auth.navigation';
import { AppNavigation } from './app.navigation';
export function NavigationRoute() {
  const signed = true;

  return signed ? <AppNavigation /> : <AuthNavigation />;
}
