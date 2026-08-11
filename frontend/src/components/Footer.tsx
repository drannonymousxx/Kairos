import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-background text-primary font-code-sm text-code-sm w-full py-16 border-t border-outline-variant">
      <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
        <div className="md:col-span-2">
          <p className="font-display-lg text-[24px] tracking-tighter text-primary mb-6 uppercase">Kairos</p>
          <p className="text-on-surface-variant max-w-sm">
            There is no upload. There is only permission.<br />
            A true peer-to-peer architecture eliminating centralized friction.
          </p>
          <p className="text-on-surface-variant mt-8 opacity-50">© 2026 Kairos Inc.</p>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-label-caps text-label-caps tracking-widest text-primary mb-2">Resources</h4>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors"
            href="/docs"
            onClick={(e) => {
              e.preventDefault();
              window.history.pushState({}, '', '/docs');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
          >
            Documentation
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors"
            href="/docs/cli"
            onClick={(e) => {
              e.preventDefault();
              window.history.pushState({}, '', '/docs/cli');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
          >
            CLI Reference
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors"
            href="/docs/architecture"
            onClick={(e) => {
              e.preventDefault();
              window.history.pushState({}, '', '/docs/architecture');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
          >
            Architecture
          </a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#" onClick={(e) => e.preventDefault()}>Blog</a>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-label-caps text-label-caps tracking-widest text-primary mb-2">Community</h4>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="https://github.com/drannonymousxx/Kairos" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#" onClick={(e) => e.preventDefault()}>Discord</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="#" target="_blank" rel="noopener noreferrer">Twitter / X</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors" href="https://github.com/drannonymousxx/Kairos" target="_blank" rel="noopener noreferrer">Contributors</a>
        </div>
      </div>
    </footer>
  );
};
