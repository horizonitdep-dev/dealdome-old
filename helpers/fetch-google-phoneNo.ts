export async function getPhoneNumber(accessToken: string) {
  const res = await fetch(
    "https://people.googleapis.com/v1/people/me?personFields=phoneNumbers",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  const data = await res.json();

  const phoneList = data.phoneNumbers;

  if (phoneList && phoneList.length > 0) {
    return phoneList[0].value;
  }

  return null;
}
