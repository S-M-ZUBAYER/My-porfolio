import React from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Main from './components/SharedPage/Main';
import HomePage from './components/HomePage/HomePage';
import ProjectDetail from './components/portfolio/ProjectDetail';
import Blog from './components/BlogPage/Blog';
import CricketLover from './components/detailsPages/CricketLover';
import SchoolManagement from './components/detailsPages/SchoolManagement';
import ExportImportSystem from './components/detailsPages/ExportImportSystem';
import AfterSalesManagement from './components/detailsPages/AfterSalesManagement';
import { projects } from './Data/portfolioData';

const routes = createBrowserRouter([{ path: '/', element: <Main />, children: [
  { index: true, element: <HomePage /> },
  { path: 'projects/:slug', element: <ProjectDetail /> },
  { path: 'about', element: <Navigate to="/#about" replace /> },
  ...projects.flatMap((project) => project.legacyPaths.map((path) => ({ path: path.slice(1), element: <ProjectDetail slug={project.slug} /> }))),
  // Keep existing links while the homepage highlights current work.
  { path: 'blog', element: <Blog /> },
  { path: 'cricketLover', element: <CricketLover /> },
  { path: 'School_Management_System', element: <SchoolManagement /> },
  { path: 'Export_Import_Management_system', element: <ExportImportSystem /> },
  { path: 'AfterSales_Management_System', element: <AfterSalesManagement /> },
  { path: '*', element: <ProjectDetail slug="not-found" /> },
] }]);
export default function App() {
  return <MotionConfig reducedMotion="user"><RouterProvider router={routes} /></MotionConfig>;
}
