export const countryFlags = {
  Australia: "au", Austria: "at", Canada: "ca", Luxembourg: "lu", Sweden: "se", "United Arab Emirates": "ae",
  Belgium: "be", China: "cn", Denmark: "dk", France: "fr", Germany: "de",
  Ireland: "ie", Italy: "it", Japan: "jp", Netherlands: "nl", Norway: "no",
  Portugal: "pt", "South Korea": "kr", Spain: "es", Switzerland: "ch",
  "United Kingdom": "gb", "United States": "us",
};

const flagCodes = new Map(Object.entries(countryFlags));

export function getCompanyRegions(countryRegion: string) {
  return countryRegion.split("/").map((region) => region.trim()).filter(Boolean)
    .map((name) => ({ name, code: flagCodes.get(name) }));
}
