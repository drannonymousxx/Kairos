import React from 'react';

interface PipelineStep {
  stepNumber: string;
  title: string;
  description: string;
  command: string;
  outputLabel?: string;
  outputValue: string;
  alignRightOnDesktop: boolean;
}

export const HowItWorksSection: React.FC = () => {
  const steps: PipelineStep[] = [
    {
      stepNumber: '01',
      title: 'Download Kairos',
      description:
        'Get the Kairos client and install it on your device. Everything starts with your own local identity.',
      command: 'kairos init',
      outputLabel: 'Identity generated:',
      outputValue: '0x8f...4a2b',
      alignRightOnDesktop: false,
    },
    {
      stepNumber: '02',
      title: 'Create Your Identity',
      description:
        'Initialize your personal identity once. Kairos generates the cryptographic identity that represents you on the network.',
      command: 'kairos identity',
      outputLabel: 'Identity ready:',
      outputValue: '0x8f...4a2b',
      alignRightOnDesktop: true,
    },
    {
      stepNumber: '03',
      title: 'Connect With Trusted Peers',
      description:
        'Share your public identity with people you trust and grant them access. No central server stands between you and your peers.',
      command: 'kairos grant 0x8f...4a2b',
      outputValue: 'Access granted.',
      alignRightOnDesktop: false,
    },
    {
      stepNumber: '04',
      title: 'Work Together',
      description:
        'Make changes locally and sync with trusted peers. Your work stays distributed instead of depending on a single centralized service.',
      command: 'kairos sync',
      outputValue: 'State synchronized with 4 peers.',
      alignRightOnDesktop: true,
    },
  ];

  return (
    <section
      className="py-16 md:py-32 px-margin-mobile md:px-margin-desktop border-b border-outline-variant bg-surface-container-lowest"
      id="how-it-works"
    >
      <div className="max-w-max-width mx-auto w-full reveal">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-12 md:mb-20 text-center">
          The Pipeline
        </h2>

        <div className="space-y-6 md:space-y-8 w-full">
          {steps.map((step) => (
            <div
              key={step.stepNumber}
              className="bg-surface border border-outline-variant p-6 sm:p-8 hover:border-outline transition-colors min-w-0 w-full"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center min-w-0 w-full">
                {/* Step Info */}
                <div
                  className={`flex flex-col justify-center min-w-0 ${
                    step.alignRightOnDesktop ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <span className="font-label-caps text-label-caps text-outline mb-2">
                    {step.stepNumber}
                  </span>
                  <h3 className="text-primary font-bold text-xl sm:text-2xl mb-3">
                    {step.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Terminal Box */}
                <div
                  className={`w-full min-w-0 ${
                    step.alignRightOnDesktop ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <div className="bg-surface-container-lowest border border-outline-variant p-4 sm:p-5 font-code-sm text-xs sm:text-sm text-on-surface-variant overflow-x-auto min-w-0 w-full">
                    <div>
                      <span className="text-outline-variant">$</span> {step.command}
                    </div>
                    <div className="mt-1">
                      {step.outputLabel && (
                        <span className="text-primary">{step.outputLabel} </span>
                      )}
                      <span
                        className={
                          step.outputLabel ? 'text-on-surface-variant' : 'text-primary'
                        }
                      >
                        {step.outputValue}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

