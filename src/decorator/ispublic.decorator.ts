import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

/**
 * Marks route as public (skip auth guard & middleware)
 */
export const IsPublic = () => SetMetadata(IS_PUBLIC_KEY, true);
