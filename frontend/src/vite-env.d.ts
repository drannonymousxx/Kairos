/// <reference types="vite/client" />

declare module 'lucide-react' {
  import * as React from 'react';
  export interface IconProps extends React.SVGProps<SVGSVGElement> {
    size?: number | string;
    color?: string;
    strokeWidth?: number | string;
  }
  export const ArrowRight: React.FC<IconProps>;
  const icons: { [key: string]: React.FC<IconProps> };
  export default icons;
}
