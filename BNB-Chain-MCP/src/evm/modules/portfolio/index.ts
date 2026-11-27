// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/**
 * @author Nich
 * @website x.com/nichxbt
 * @github github.com/Sperax
 * @license MIT
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { registerPortfolioTools } from "./tools.js"
import { registerPortfolioPrompts } from "./prompts.js"

export function registerPortfolio(server: McpServer) {
  registerPortfolioTools(server)
  registerPortfolioPrompts(server)
}
