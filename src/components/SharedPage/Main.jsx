import React from 'react';
import { Outlet } from 'react-router-dom';
import { Footer, SiteNav } from '../portfolio/Layout';
export default function Main() {
  return <div className="portfolio-site"><SiteNav /><main id="main-content" tabIndex={-1}><Outlet /></main><Footer /></div>;
}
