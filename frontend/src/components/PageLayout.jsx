/**
 * PageLayout — uniform page wrapper for consistent look and feel.
 * Uses design tokens (--content-narrow, --content-medium, --content-wide).
 */
import React from 'react';
import Footer from './Footer';
import './PageLayout.css';

/**
 * @param {Object} props
 * @param {string} [props.title] - Page title (h1)
 * @param {string} [props.description] - Subtitle/description below title
 * @param {React.ReactNode} [props.breadcrumb] - Back link or breadcrumb
 * @param {'narrow'|'medium'|'wide'|'xl'} [props.maxWidth='medium'] - Content max-width
 * @param {boolean} [props.footer=true] - Show Footer
 * @param {string} [props.className] - Extra class for the page wrapper
 * @param {boolean} [props.withSidebar] - Use 2-column layout (main + sidebar)
 * @param {React.ReactNode} [props.sidebar] - Sidebar content when withSidebar
 * @param {React.ReactNode} props.children
 */
export default function PageLayout({
  title,
  description,
  breadcrumb,
  maxWidth = 'medium',
  footer = true,
  className = '',
  withSidebar = false,
  sidebar,
  children,
}) {
  const widthClass = `page-layout--${maxWidth}`;
  const layoutClass = withSidebar ? 'page-layout--has-sidebar' : '';

  return (
    <div className={`page-layout ${widthClass} ${layoutClass} ${className}`.trim()}>
      <main className="page-layout-main">
        {(breadcrumb || title) && (
          <header className="page-layout-header">
            {breadcrumb && <div className="page-layout-breadcrumb">{breadcrumb}</div>}
            {title && <h1 className="page-layout-title">{title}</h1>}
            {description && <p className="page-layout-desc">{description}</p>}
          </header>
        )}
        <div className={`page-layout-content ${withSidebar ? 'page-layout-content-with-sidebar' : ''}`}>
          {withSidebar ? (
            <>
              <div className="page-layout-main-col">{children}</div>
              {sidebar && <aside className="page-layout-sidebar">{sidebar}</aside>}
            </>
          ) : (
            children
          )}
        </div>
      </main>
      {footer && <Footer />}
    </div>
  );
}
