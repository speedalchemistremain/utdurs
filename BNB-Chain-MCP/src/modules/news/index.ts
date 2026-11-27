// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/**
 * @author Nich
 * @website x.com/nichxbt
 * @github github.com/Sperax
 * @license MIT
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"

import { registerNewsPrompts } from "./prompts.js"
import { registerNewsTools } from "./tools.js"

export function registerNews(server: McpServer) {
  registerNewsTools(server)
  registerNewsPrompts(server)
}
