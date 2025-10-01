
export default async function handler(req, res) {
  const { query } = req.query;
  if (!query) {
    return res.status(400).json({ error: "Missing query" });
  }

  try {
    const response = await fetch(
      `https://stock.adobe.io/Rest/Media/1/Search/Files?locale=en_US&search_parameters[words]=${encodeURIComponent(query)}&result_columns[]=nb_downloads&result_columns[]=keywords&result_columns[]=title`,
      {
        headers: {
          "x-api-key": process.env.ADOBE_API_KEY,
          "Authorization": `Bearer ${process.env.ADOBE_ACCESS_TOKEN}`,
        },
      }
    );

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
