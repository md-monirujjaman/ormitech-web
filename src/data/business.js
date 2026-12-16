// The business's registered details, shown in the footer, on the Contact page and in the policies. One place, so they cannot drift apart.
export const business = {
  name: "OrmiTech IT",
  tradeLicenseNo: "19/737",
  tradeLicenseAuthority: "Khulna City Corporation",
  tradeLicenseValidUntil: "30 June 2027",
  startedOn: "9 September 2026",
  address: "5, National Boys Government Primary School Road, Dal Mill, K.D.A Avenue, Khulna 9100, Bangladesh",
  postalCode: "9100",
  email: "support@ormitechit.com",
  contactEmail: "contact@ormitechit.com",
  phones: ["+880 1407752887", "+880 1814634028", "+880 1568842688"]
};

export const tradeLicenseLine = `Trade Licence No. ${business.tradeLicenseNo} · ${business.tradeLicenseAuthority}`;
