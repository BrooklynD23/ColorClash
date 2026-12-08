/**
 * Team 1 · CS 4750-01 Mobile App Development · Fall 2026
 * Color Clash — src/hooks/use-color-scheme.web.ts
 *
 * Web color-scheme hook. Expo picks this file over use-color-scheme.ts on
 * web. It returns the current system scheme, falling back to 'light' when
 * React Native reports no scheme.
 */
import { useColorScheme as useRNColorScheme } from 'react-native';

/**
 * To support static rendering, this value needs to be re-calculated on the
 * client side for web.
 *
 * @returns The current system scheme, or 'light' when no scheme is reported.
 */
export function useColorScheme() {
  // React Native already subscribes to system color-scheme changes. Returning
  // its value directly avoids a synchronous state update inside an effect,
  // which newer React lint rules reject.
  return useRNColorScheme() ?? 'light';
}
