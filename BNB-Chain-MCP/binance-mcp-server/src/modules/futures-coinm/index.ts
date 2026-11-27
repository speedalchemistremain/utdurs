// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * @author Nich
 * @website x.com/nichxbt
 * @github github.com/Sperax
 * @license MIT
 */
// src/modules/futures-coinm/index.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerBinanceFuturesCOINMTools } from "../../tools/binance-futures-coinm/index.js";

export function registerFuturesCOINM(server: McpServer) {
    registerBinanceFuturesCOINMTools(server);
}
