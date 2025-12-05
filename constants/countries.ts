export type CountryDialCode = {
  code: string; // ISO code
  flag: string;
  dialCode: string;
  name: string;
};

export const COUNTRY_DIAL_CODES: CountryDialCode[] = [
  { code: 'CM', flag: '🇨🇲', dialCode: '+237', name: 'Cameroun' },
  { code: 'FR', flag: '🇫🇷', dialCode: '+33', name: 'France' },
  { code: 'BJ', flag: '🇧🇯', dialCode: '+229', name: 'Bénin' },
  { code: 'CI', flag: '🇨🇮', dialCode: '+225', name: "Côte d'Ivoire" },
  { code: 'GA', flag: '🇬🇦', dialCode: '+241', name: 'Gabon' },
  { code: 'CG', flag: '🇨🇬', dialCode: '+242', name: 'République du Congo' },
  { code: 'CD', flag: '🇨🇩', dialCode: '+243', name: 'RDC' },
  { code: 'SN', flag: '🇸🇳', dialCode: '+221', name: 'Sénégal' },
  { code: 'TG', flag: '🇹🇬', dialCode: '+228', name: 'Togo' },
  { code: 'NG', flag: '🇳🇬', dialCode: '+234', name: 'Nigéria' },
  { code: 'US', flag: '🇺🇸', dialCode: '+1', name: 'États-Unis' },
];
