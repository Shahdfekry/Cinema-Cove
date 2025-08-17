import axios from "axios";

const apiKey = "9813ce01a72ca1bd2ae25f091898b1c7";
const baseURL = "https://api.themoviedb.org/3";

export default async function movieLoader({ params }) {
  const { id } = params;

  try {
    const res = await axios.get(`${baseURL}/movie/${id}?api_key=${apiKey}`);
    return res.data;
  } catch (error) {
    console.error("Error loading movie:", error);
    throw new Response("Movie not found", { status: 404 });
  }
}
