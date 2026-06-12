import { LlmAgent } from '@google/adk';
import { SYSTEM_PROMPT }
from './prompts/system.prompt.js';

import { inventoryTool }
from './tools/inventory.tool.js';

import { forecastTool }
from './tools/forecast.tool.js';

import { forecastStockoutTool }
from './tools/forecast-stockout.tool.js';

import { procurementTool }
from './tools/procurement.tool.js';

import { approveProcurementTool }
from './tools/approve-procurement.tool.js';

import { supplierTool }
from './tools/supplier.tool.js';

import { analyzeSupplierPerformanceTool }
from './tools/analyze-supplier-performance.tool.js';

import { riskTool }
from './tools/risk.tool.js';

import { reportTool }
from './tools/report.tool.js';

import { recommendProcurementPlanTool }
from './tools/recommend-procurement-plan.tool.js';

import { logAgentActionTool }
from './tools/log-agent-action.tool.js';


export const procurementAgent =
  new LlmAgent({
    name: "procurement-agent",

    model: "gemini-2.5-flash",

    instruction: SYSTEM_PROMPT,

    tools: [
      inventoryTool,
      forecastTool,
      procurementTool,
      supplierTool,
      riskTool,
      reportTool,
      logAgentActionTool,
      recommendProcurementPlanTool,
      analyzeSupplierPerformanceTool,
      approveProcurementTool,
      forecastStockoutTool
    ],
  });