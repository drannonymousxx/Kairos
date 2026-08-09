import React from 'react';

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: 'fingerprint',
      title: 'Passwordless Auth',
      description: 'Cryptographic identity verification out of the box. No more rotating tokens or managing SSH agents.',
    },
    {
      icon: 'admin_panel_settings',
      title: 'Permissions',
      description: 'Granular access control defined by public keys. Grant read/write access without centralized user management.',
    },
    {
      icon: 'terminal',
      title: 'CLI First',
      description: 'Built in Rust for native performance. A robust CLI experience designed for power users and CI/CD pipelines.',
    },
    {
      icon: 'sync_alt',
      title: 'Collaboration',
      description: 'Sync state across active nodes instantly. Real-time awareness of team activity without a central server.',
    },
    {
      icon: 'difference',
      title: 'Visual Resolution',
      description: 'Semantic diffing for complex structural changes. Resolve conflicts visually with an understanding of code logic.',
    },
    {
      icon: 'code',
      title: 'Open Source',
      description: 'Fully auditable, community-driven development. Inspect the code, compile it yourself, own your infrastructure.',
    },
  ];

  return (
    <section className="py-32 px-margin-mobile md:px-margin-desktop border-b border-outline-variant" id="features">
      <div className="max-w-max-width mx-auto w-full">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-16 reveal">
          Core Architecture
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 border border-outline-variant bg-outline-variant reveal">
          {features.map((feature, index) => (
            <div key={index} className="bg-surface p-5 sm:p-6 md:p-8 hover:bg-surface-container-low transition-colors group">
              <div className="w-12 h-12 border border-outline-variant flex items-center justify-center mb-6 group-hover:border-primary transition-colors bg-surface-container-lowest">
                <span className="material-symbols-outlined text-primary">{feature.icon}</span>
              </div>
              <h3 className="text-primary font-bold mb-3 text-lg">{feature.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
