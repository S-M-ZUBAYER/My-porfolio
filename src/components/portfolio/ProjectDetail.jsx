import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCheck, FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from 'react-icons/fi';
import { projects } from '../../Data/portfolioData';
import { ExternalLink, Reveal, updatePageMetadata } from './Layout';

export default function ProjectDetail({ slug: fixedSlug }) {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === (fixedSlug || slug));
  const projectSlug = project?.slug;
  const [expandedImage, setExpandedImage] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState('All screens');
  const dialogRef = useRef(null);
  const previewIsOpen = expandedImage !== null;
  const gallery = project?.gallery || [];
  const groups = [...new Set(gallery.map((item) => item.group).filter(Boolean))];
  const visibleImages = galleryFilter === 'All screens' ? gallery : gallery.filter((item) => item.group === galleryFilter);
  const selectedIndex = visibleImages.indexOf(expandedImage);

  useEffect(() => {
    if (project) updatePageMetadata(`${project.title} — S M Zubayer`, project.summary, `/projects/${project.slug}`);
    else document.title = 'Project not found — S M Zubayer';
  }, [project]);
  useEffect(() => {
    dialogRef.current?.close();
    setExpandedImage(null);
    setGalleryFilter('All screens');
  }, [projectSlug]);
  useEffect(() => {
    if (!previewIsOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [previewIsOpen]);

  const closePreview = () => {
    dialogRef.current?.close();
    setExpandedImage(null);
  };
  const movePreview = (direction) => {
    if (visibleImages.length < 2) return;
    setExpandedImage((current) => visibleImages[(visibleImages.indexOf(current) + direction + visibleImages.length) % visibleImages.length]);
  };
  if (!project) return <div className="site-container not-found"><p className="eyebrow">A SMALL DETOUR</p><h1>That project isn’t here.</h1><p>You can find my current work in the project collection.</p><Link to="/#work" className="button button-primary">Back to my work <FiArrowRight /></Link></div>;
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];

  return <div className="project-detail"><div className="site-container">
    <Link to="/#work" className="back-link"><FiArrowLeft /> Back to selected work</Link>
    <Reveal className="detail-heading">
      <div>
        <p className="eyebrow"><span>{project.number}</span> {project.kind === 'personal' ? 'PERSONAL PROJECT · IN DEVELOPMENT' : 'PROFESSIONAL WORK · THT-SPACE'}</p>
        <h1>{project.title}<span className="accent-period">.</span></h1>
        <p className="detail-subtitle">{project.subtitle}</p>
      </div>
      <div className="detail-actions">{project.links.map((link, index) => <ExternalLink href={link.url} key={link.url} className={`button ${index === 0 ? 'button-primary' : 'button-outline'}`}>{link.label} <FiArrowUpRight /></ExternalLink>)}</div>
    </Reveal>

    <Reveal className={`detail-hero tone-${project.tone}`}>
      <img src={project.image} alt={`${project.title} interface`} width={project.imageWidth} height={project.imageHeight} fetchPriority="high" />
      <span className="detail-hero-caption">{gallery[0].caption}</span>
    </Reveal>
    <nav className="detail-section-nav" aria-label="Project sections">
      <span>EXPLORE THIS PROJECT</span>
      <Link to="#project-overview">Overview</Link><Link to="#project-features">Features</Link>
      {project.workflow && <Link to="#project-workflow">Workflow</Link>}
      <Link to="#project-screenshots">Screenshots <small>{gallery.length}</small></Link>
    </nav>

    <div className="detail-information" id="project-overview">
      <Reveal className="detail-overview">
        <p className="eyebrow">THE OVERVIEW</p><h2>{project.shortTitle || project.subtitle}</h2>
        <p>{project.overview}</p>
        {project.purpose && <div className="project-goal"><span>THE GOAL</span><p>{project.purpose}</p></div>}
        {project.kind === 'personal' && <p className="project-development-note"><span className="status-dot" /> Personal project in active development and testing.</p>}
      </Reveal>
      <Reveal className="detail-facts">
        <div><span>MY ROLE</span><p>{project.role}</p>{project.contribution && <p className="contribution-detail">{project.contribution}</p>}</div>
        {project.audience && <div><span>BUILT FOR</span><p>{project.audience}</p></div>}
        <div><span>PROJECT TYPE</span><p>{project.kind === 'personal' ? 'Independent personal project' : 'Company project'}</p></div>
        <div><span>TECHNOLOGIES</span><div className="tag-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div>
      </Reveal>
    </div>

    <section className="detail-features detail-features-grouped" id="project-features" aria-labelledby="features-heading">
      <Reveal className="features-heading">
        <div><p className="eyebrow">WHAT I BUILT</p><h2 id="features-heading">Main features.<br /><em>The work behind the interface.</em></h2></div>
        <p>{project.featureIntro || 'The core capabilities, grouped by the work they support. Each module also includes detail pages, forms and settings beyond these highlights.'}</p>
      </Reveal>
      <div className="feature-group-grid">{project.featureGroups.map((group, index) => <Reveal className="feature-group" key={group.title} delay={(index % 2) * 0.04}>
        <div className="feature-group-heading"><span>0{index + 1}</span><h3>{group.title}</h3></div>
        <ul>{group.items.map((feature) => <li key={feature}><span><FiCheck /></span>{feature}</li>)}</ul>
      </Reveal>)}</div>
    </section>
    {project.workflow && <section className="detail-workflow" id="project-workflow" aria-labelledby="workflow-heading">
      <Reveal><p className="eyebrow">FROM START TO FINISH</p><h2 id="workflow-heading">A typical workflow.</h2></Reveal>
      <div className="workflow-grid">{project.workflow.map((step, index) => <Reveal className="workflow-step" key={step.title} delay={index * 0.05}>
        <span className="workflow-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p>
      </Reveal>)}</div>
    </section>}

    <section className="detail-gallery" id="project-screenshots" aria-label="Project screenshots">
      <Reveal className="gallery-heading"><p className="eyebrow">A CLOSER LOOK</p><h2>Selected screens.</h2><p>{project.galleryIntro}</p><p className="gallery-scope">These are selected main screens. The application includes additional interfaces and supporting pages. Open any preview to see the full image.</p></Reveal>
      {project.galleryNote && <p className="gallery-context-note">{project.galleryNote}</p>}
      {groups.length > 1 && <div className="gallery-filters" role="group" aria-label="Filter screenshots">
        {['All screens', ...groups].map((group) => <button key={group} type="button" aria-pressed={galleryFilter === group} onClick={() => setGalleryFilter(group)}>
          {group} <span>{group === 'All screens' ? gallery.length : gallery.filter((image) => image.group === group).length}</span>
        </button>)}
      </div>}
      <p className="gallery-results" role="status">{visibleImages.length} {visibleImages.length === 1 ? 'screen' : 'screens'}{galleryFilter !== 'All screens' ? ` · ${galleryFilter}` : ''}</p>
      <div className={`gallery-grid ${project.galleryLayout === 'phone' ? 'gallery-grid-phone' : ''}`}>
        {visibleImages.map((image) => <Reveal key={image.src} className="gallery-item">
          <button type="button" className="gallery-preview" onClick={() => setExpandedImage(image)} aria-label={`Expand screenshot: ${image.caption}`}>
            <img src={image.src} alt={image.caption} loading="lazy" decoding="async" width={image.width} height={image.height} /><span><FiMaximize2 /> Expand preview</span>
          </button>
          {image.group && <span className="gallery-category">{image.group}</span>}<p>{image.caption}</p>
        </Reveal>)}
      </div>
    </section>

    <Reveal className="next-project"><div><p className="eyebrow">KEEP EXPLORING</p><h2>{nextProject.title}</h2></div><Link to={`/projects/${nextProject.slug}`} className="circle-link" aria-label={`Next project: ${nextProject.title}`}><FiArrowUpRight /></Link></Reveal>
  </div>
    <dialog ref={dialogRef} className="screenshot-dialog" onClose={() => setExpandedImage(null)}
      onClick={(event) => { if (event.target === event.currentTarget) closePreview(); }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') { event.preventDefault(); movePreview(1); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); movePreview(-1); }
      }} aria-label="Expanded project screenshot">
      <div className="screenshot-dialog-inner">
        <div className="screenshot-toolbar">
          {visibleImages.length > 1 && <button type="button" className="dialog-step" onClick={() => movePreview(-1)} aria-label="Previous screenshot"><FiChevronLeft /></button>}
          <span className="dialog-position">{selectedIndex + 1} / {visibleImages.length}</span>
          {visibleImages.length > 1 && <button type="button" className="dialog-step" onClick={() => movePreview(1)} aria-label="Next screenshot"><FiChevronRight /></button>}
        </div>
        <button type="button" className="dialog-close" onClick={closePreview} aria-label="Close screenshot"><FiX /></button>
        {expandedImage && <><img src={expandedImage.src} alt={expandedImage.caption} /><p>{expandedImage.caption}</p></>}
      </div>
    </dialog>
  </div>;
}
