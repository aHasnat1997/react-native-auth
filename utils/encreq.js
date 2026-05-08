// Minimal axios-compatible fetch wrapper used by auth components
const encreq = {
  async post(url, data) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = new Error("Request failed");
      error.response = { status: response.status };
      throw error;
    }
    const responseData = await response.json();
    return { data: responseData };
  },
};

export default encreq;
