export interface FooterProps {
  className?: string;
}

export interface FooterLinkProps {
  label: string;
  href: string;
}

export interface FooterColumnProps {
  title: string;
  links: FooterLinkProps[];
}

export interface ContactFormData {
  fullName: string;
  email: string;
  userType: 'creator' | 'brand';
  contactNo: string;
  message: string;
}

