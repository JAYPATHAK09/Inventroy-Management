
export interface SKUData {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  avgDailySales: number;
  leadTimeDays: number;
  safetyStock: number;
  reorderLevel: number;
  vendor: string;
  lastOrderedQuantity: number;
  lastReceivedQuantity: number;
}

export interface InventoryAnalysis {
  stockoutRisks: SKUAnalysis[];
  overstockRisks: SKUAnalysis[];
  recommendations: {
    skuId: string;
    skuName: string;
    suggestedQuantity: number;
    daysToStockout: number;
  }[];
  vendorPerformance: {
    vendorName: string;
    fillRate: number;
    rating: 'Poor' | 'Average' | 'Good' | 'Excellent';
  }[];
  processImprovements: string[];
  summary: {
    healthStatus: 'Healthy' | 'Moderate Risk' | 'Critical';
    shortSummary: string;
  };
}

export interface SKUAnalysis {
  skuId: string;
  skuName: string;
  reason: string;
  severity: 'low' | 'medium' | 'high';
}
