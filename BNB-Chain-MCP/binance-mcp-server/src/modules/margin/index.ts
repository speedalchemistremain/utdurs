// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/**
 * @author Nich
 * @website x.com/nichxbt
 * @github github.com/Sperax
 * @license MIT
 */
// src/modules/margin/index.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerBinanceMarginTools } from "../../tools/binance-margin/index.js";

export function registerMargin(server: McpServer) {
    registerBinanceMarginTools(server);
}
