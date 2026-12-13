import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { makeServer } from "./tools.ts";

await makeServer(process.env.DOODLY_ORIGIN || "").connect(
  new StdioServerTransport(),
);
