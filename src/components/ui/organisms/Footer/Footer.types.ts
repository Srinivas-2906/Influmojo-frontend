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
  isCreator: boolean;
  isBrand: boolean;
  contactNo: string;
  message: string;
}

