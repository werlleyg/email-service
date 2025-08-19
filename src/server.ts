import express, { Request, Response } from "express";

// Create express app
const app = express();

// apply json parser middleware
app.use(express.json());

// Send mail endpoint
app.post("/send", async (req: Request, res: Response) => {
  const body = req.body as unknown as { to: string; message: string };
  const to = (body.to as string) ?? "-";
  const message = (body.message as string) ?? "-";

  // Check if to is valid email
  if (!to || !to.includes("@"))
    return res.status(400).json({ error: "Invalid email address" });

  const resultId = await sendMail(to, message);

  res.status(200).json({ id: resultId });
});

// Send mail with provider
async function sendMail(to: string, message: string): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Mail sent to: ${to} with message: ${message}`);
      resolve("unique-id-12345"); // Simulating a unique ID for the sent mail
    }, 1000);
  });
}

// Start the server
app.listen(3000, () => {
  console.log(`[patterns | Server started on port 3000]`);
});

export default app;
