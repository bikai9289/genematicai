import { createFileRoute, redirect } from '@tanstack/react-router';

import { envConfigs } from '@/config';
import { getLocale, localizeUrl } from '@/paraglide/runtime.js';

export const Route = createFileRoute('/(pages)/terms')({
  loader: () => {
    const locale = getLocale();
    throw redirect({
      href: localizeUrl(`${envConfigs.app_url}/terms-of-service`, { locale })
        .href,
      statusCode: 301,
    });
  },
  component: () => null,
});
