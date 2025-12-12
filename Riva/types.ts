export interface MegaMenuItem {
  title: string;
  icon: string;
  link: string;
}

export interface HeaderProps {
  aboutMenu: MegaMenuItem[];
  servicesMenu: MegaMenuItem[];
}

export interface OfficeLocation {
  id: number;
  country: string;
  image: string;
  address: string;
  phone: string;
}

export interface ContactData {
  pageTitle: {
    title: string;
    breadcrumb: {
      parent: string;
      current: string;
    };
    background: string;
  };
  intro: {
    heading: string;
    description: string;
  };
  contactInfo: OfficeLocation[];
}
