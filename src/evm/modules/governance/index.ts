// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { registerGovernanceTools } from "./tools.js"
import { registerGovernancePrompts } from "./prompts.js"

export function registerGovernance(server: McpServer) {
  registerGovernanceTools(server)
  registerGovernancePrompts(server)
}
