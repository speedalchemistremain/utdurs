// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/**
 * @author Nich
 * @website x.com/nichxbt
 * @github github.com/Sperax
 * @license MIT
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { registerDeploymentTools } from "./tools.js"
import { registerDeploymentPrompts } from "./prompts.js"

export function registerDeployment(server: McpServer) {
  registerDeploymentTools(server)
  registerDeploymentPrompts(server)
}
