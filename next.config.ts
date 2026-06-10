import type { NextConfig } from 'next';

import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
	typedRoutes: true,
	allowedDevOrigins: ['192.168.191.97']
};

const withNextIntl: (nextConfig?: NextConfig) => NextConfig = createNextIntlPlugin();

export default withNextIntl(nextConfig);
