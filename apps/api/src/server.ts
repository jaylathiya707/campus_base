import { createApp } from "./app.js";

const port = Number(process.env.API_PORT ?? 4000);
const { httpServer } = createApp();

httpServer.listen(port, () => {
  console.log(`CampusBase API listening on http://localhost:${port}`);
});
