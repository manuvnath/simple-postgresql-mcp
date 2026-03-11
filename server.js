import { createServer } from "@modelcontextprotocol/server-postgres";
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error("DATABASE_URL env variable is required");
  process.exit(1);
}

// Mount the MCP server at /mcp
const mcpServer = createServer({ connectionString: DATABASE_URL });
app.use("/mcp", mcpServer);

app.get("/", (req, res) => res.send("Postgres MCP Server running"));

app.listen(PORT, () => {
  console.log(`MCP server listening on port ${PORT}`);
});