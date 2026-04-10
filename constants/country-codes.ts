export const countryCallingCodes = [
  { country: "India", code: "+91", regex: /^\+91\d{10}$/ }, // 10 digits
  { country: "United Arab Emirates", code: "+971", regex: /^\+971\d{7,9}$/ }, // 7-9 digits
  { country: "United States", code: "+1", regex: /^\+1\d{10}$/ }, // 10 digits
  { country: "United Kingdom", code: "+44", regex: /^\+44\d{9,10}$/ }, // 9-10 digits
  { country: "Australia", code: "+61", regex: /^\+61\d{9}$/ }, // 9 digits
  { country: "Germany", code: "+49", regex: /^\+49\d{10,11}$/ }, // 10-11 digits
  { country: "France", code: "+33", regex: /^\+33\d{9}$/ }, // 9 digits
  { country: "China", code: "+86", regex: /^\+86\d{11}$/ }, // 11 digits
  { country: "Japan", code: "+81", regex: /^\+81\d{9,10}$/ }, // 9-10 digits
  { country: "Brazil", code: "+55", regex: /^\+55\d{10,11}$/ }, // 10-11 digits
  { country: "South Africa", code: "+27", regex: /^\+27\d{9}$/ }, // 9 digits
  { country: "Russia", code: "+7", regex: /^\+7\d{10}$/ }, // 10 digits
  { country: "South Korea", code: "+82", regex: /^\+82\d{9,10}$/ }, // 9-10 digits
  { country: "Italy", code: "+39", regex: /^\+39\d{9,10}$/ }, // 9-10 digits
  { country: "Spain", code: "+34", regex: /^\+34\d{9}$/ }, // 9 digits
  { country: "Mexico", code: "+52", regex: /^\+52\d{10}$/ }, // 10 digits
  { country: "Nigeria", code: "+234", regex: /^\+234\d{7,8}$/ }, // 7-8 digits
  { country: "Pakistan", code: "+92", regex: /^\+92\d{10}$/ }, // 10 digits
  { country: "Saudi Arabia", code: "+966", regex: /^\+966\d{9}$/ }, // 9 digits
];

export const countryCodes = [
  { code: "+1", flag: "🇺🇸", name: "US/Canada" },
  { code: "+44", flag: "🇬🇧", name: "UK" },
  { code: "+91", flag: "🇮🇳", name: "India" },
  { code: "+86", flag: "🇨🇳", name: "China" },
  { code: "+81", flag: "🇯🇵", name: "Japan" },
  { code: "+49", flag: "🇩🇪", name: "Germany" },
  { code: "+33", flag: "🇫🇷", name: "France" },
  { code: "+39", flag: "🇮🇹", name: "Italy" },
  { code: "+34", flag: "🇪🇸", name: "Spain" },
  { code: "+7", flag: "🇷🇺", name: "Russia" },
  { code: "+971", flag: "🇦🇪", name: "UAE" },
];

// Phone regex patterns for each country
export const phonePatterns: Record<string, RegExp> = {
  "+1": /^[2-9]\d{2}[2-9]\d{2}\d{4}$/, // US/Canada: 10 digits, no leading 0/1
  "+44": /^[1-9]\d{8,10}$/, // UK: 9-11 digits
  "+91": /^[6-9]\d{9}$/, // India: 10 digits starting with 6-9
  "+86": /^1[3-9]\d{9}$/, // China: 11 digits starting with 1
  "+81": /^[1-9]\d{8,9}$/, // Japan: 9-10 digits
  "+49": /^[1-9]\d{9,11}$/, // Germany: 10-12 digits
  "+33": /^[1-9]\d{8}$/, // France: 9 digits
  "+39": /^[1-9]\d{8,10}$/, // Italy: 9-11 digits
  "+34": /^[6-9]\d{8}$/, // Spain: 9 digits starting with 6-9
  "+7": /^[1-9]\d{9}$/, // Russia: 10 digits
  "+971": /^[2-9]\d{7,8}$/, // UAE: 8-9 digits starting with 2-9
};
