import express from "express";
import { errorInterceptor } from "../infrastructure/interceptors";
import { router } from "./routes";
import cors from "cors";

import { AppConfig } from "../shared/config/environment";

// Create express app
const app = express();

// apply CORS middleware
app.use(cors());

// apply json parser middleware
app.use(express.json());

// apply routes
app.use(router);

// apply error interceptor
app.use(errorInterceptor);

// Start the server
app.listen(AppConfig.PORT, () => {
  console.log(`[patterns | Server started on port ${AppConfig.PORT}]`);
});

export default app;
