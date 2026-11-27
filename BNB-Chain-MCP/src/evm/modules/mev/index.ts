// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * @author Nich
 * @website x.com/nichxbt
 * @github github.com/Sperax
 * @license MIT
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { registerMEVTools } from "./tools.js"
import { registerMEVPrompts } from "./prompts.js"

export function registerMEV(server: McpServer) {
  registerMEVTools(server)
  registerMEVPrompts(server)
}
