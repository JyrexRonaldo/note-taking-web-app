const BACKEND_API_ENDPOINT = import.meta.env.VITE_BACKEND_DOMAIN;

async function getAllNotes() {
  try {
    const response = await fetch(`${BACKEND_API_ENDPOINT}/notes`, {
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();

    return data;
  } catch (error) {
    console.log(error);
  }
}

export { getAllNotes };
