import { Request, Response } from 'express';
import { CENTRAL_CATEGORIES } from '../../shared/constants/categories';
import { logger } from '../utils/logger';

export const serveSitemap = (req: Request, res: Response) => {
  try {
    const baseUrl = 'https://globalhrindex.com';
    const currentDate = new Date().toISOString().split('T')[0];

    // Core URLs
    const coreUrls = [
      { loc: `${baseUrl}/`, priority: '1.0', changefreq: 'daily' },
      { loc: `${baseUrl}/rankings`, priority: '0.9', changefreq: 'daily' },
      { loc: `${baseUrl}/resources`, priority: '0.8', changefreq: 'weekly' },
      { loc: `${baseUrl}/categories`, priority: '0.8', changefreq: 'weekly' },
      { loc: `${baseUrl}/advertise`, priority: '0.7', changefreq: 'monthly' },
    ];

    // Dynamic Category URLs from CENTRAL_CATEGORIES
    const categoryUrls = CENTRAL_CATEGORIES.map(cat => ({
      loc: `${baseUrl}/category/${cat.slug}`,
      priority: '0.9',
      changefreq: 'daily'
    }));

    // Seeded/Stored Company URLs
    // These can be extended as a database grows. For now, we seed the standard directory leaders.
    const companySlugs = [
      'northbridge-hr-solutions',
      'peoplecore-technologies',
      'summit-payroll-systems',
      'talentaxis-partners',
      'worksphere-analytics'
    ];
    const companyUrls = companySlugs.map(slug => ({
      loc: `${baseUrl}/company/${slug}`,
      priority: '0.8',
      changefreq: 'weekly'
    }));

    const allUrls = [...coreUrls, ...categoryUrls, ...companyUrls];

    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

    allUrls.forEach(url => {
      xml += '  <url>\n';
      xml += `    <loc>${url.loc}</loc>\n`;
      xml += `    <lastmod>${currentDate}</lastmod>\n`;
      xml += `    <changefreq>${url.changefreq}</changefreq>\n`;
      xml += `    <priority>${url.priority}</priority>\n`;
      xml += '  </url>\n';
    });

    xml += '</urlset>';

    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
    res.status(200).send(xml);

    logger.info('Served dynamic sitemap.xml');
  } catch (err: any) {
    logger.error('Failed to generate dynamic sitemap:', { error: err.message });
    res.status(500).send('Internal Server Error generating sitemap');
  }
};
