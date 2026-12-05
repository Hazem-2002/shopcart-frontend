const BASE_URL = "https://countriesnow.space/api/v0.1/countries";

// Get all countries
export const getCountries = async () => {
  const response = await fetch(`${BASE_URL}/iso`);
  const result = await response.json();

  if (result.error) {
    throw new Error(result.msg);
  }

  return result.data;
};

// Get cities by country
export const getCitiesByCountry = async (country) => {
  const response = await fetch(`${BASE_URL}/cities`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ country }),
  });

  const result = await response.json();

  if (result.error) {
    throw new Error(result.msg);
  }

  return result.data;
};
