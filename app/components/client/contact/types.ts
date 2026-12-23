export type Office = {
  name: string;
  address: string;
  phones: string[];
  fax?: string;
  email: string;
  website?: string;
  map?: string;
};

export type Country = {
  label: string;
  title: string;
  image: string;
  offices: Office[];
};

export type LocationsData = {
  ring: string;
  icons: { phone: string; fax: string; mail: string; web: string };
  mapLabel: string;
  defaultCountry: string;
  countries: Country[];
};

export type ContactFormData = {
  enquiryTypes: string[];
  submitLabel: string;
  successMessage: string;
};

export type ContactData = {
  titleOne: string;
  description: string;
  intro: string;
  email: string;
  form: ContactFormData;
};
