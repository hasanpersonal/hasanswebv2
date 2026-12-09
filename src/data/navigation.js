// One navigation source shared by every page using SiteLayout.
const homeBase = import.meta.env.BASE_URL || '/';

export const SITE_NAV_ITEMS = [
  { id: 'explore', title: 'Explore', href: `${homeBase}#explore` },
  { id: 'about', title: 'About me', href: `${homeBase}#about` },
  { id: 'projects', title: 'My projects', href: `${homeBase}#projects` },
];
