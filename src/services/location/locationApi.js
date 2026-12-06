const BASE_URL = "https://countriesnow.space/api/v0.1/countries";

const fetchData = async (url, options = {}) => {
  const response = await fetch(url, {
    ...options,
    signal: options.signal,
  });

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  const result = await response.json();

  if (result.error) {
    throw new Error(result.msg || "Something went wrong.");
  }

  return result.data;
};

export const getCountries = (signal) => {
  return fetchData(`${BASE_URL}/iso`, { signal });
};

export const getCitiesByCountry = (country, signal) => {
  return fetchData(`${BASE_URL}/cities`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ country }),
    signal,
  });
};
