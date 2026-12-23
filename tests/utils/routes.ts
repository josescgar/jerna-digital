import { Route } from '../../src/features/common/routes.utils';

export { Route };

/** Links on the site always end in a slash. */
export function href(path: string): string {
  return path.endsWith('/') ? path : `${path}/`;
}

export function spanishPath(path: string): string {
  return href(`/es${path}`);
}
