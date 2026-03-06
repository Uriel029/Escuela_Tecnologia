export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface Section {
  id: string;
  title: string;
  component: React.ComponentType;
}

export interface CareerCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface ScrollDirection {
  direction: 'up' | 'down';
  lastScrollY: number;
}
