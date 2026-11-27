// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"

import { registerBridgeTools } from "./tools.js"
import { registerBridgePrompts } from "./prompts.js"

export function registerBridge(server: McpServer) {
  registerBridgeTools(server)
  registerBridgePrompts(server)
}
