export type ThemeConfig = {
  projectName: string;
  displayName: string;
  domain: string;
  designTemplateId?: string;
  designTemplateName?: string;
  style: string;
  styleDescription?: string;
  colors: Record<string, string>;
  radius: string;
  density: string;
  vector: string;
  vectorFamily?: string;
  illustration?: {
    title: string;
    motifs: string[];
  };
  sidebarVariant: string;
  cardStyle: string;
  layout?: Record<string, string>;
};

export const themeConfig: ThemeConfig = {
  "projectName": "barcode-management-system",
  "displayName": "Barcode Management",
  "domain": "inventory-barcode",
  "designTemplateId": "inventory-process-board",
  "designTemplateName": "Barcode Management Process Board",
  "style": "inventory-major-project",
  "styleDescription": "Barcode Management layout with inventory-dashboard visuals and domain-specific controls.",
  "colors": {
    "primary": "#334155",
    "accent": "#ea580c",
    "background": "#f8fafc",
    "surface": "#ffffff",
    "muted": "#ffedd5",
    "text": "#111827"
  },
  "radius": "10px",
  "density": "comfortable",
  "vector": "inventory-dashboard",
  "vectorFamily": "inventory-barcode",
  "illustration": {
    "title": "Barcode Management visual",
    "motifs": [
      "Barcode Stock Items",
      "Barcode Suppliers",
      "Barcode Stock Movements",
      "Barcode Purchase Orders"
    ]
  },
  "sidebarVariant": "process-board",
  "cardStyle": "insight-panel",
  "layout": {
    "variant": "process-board"
  }
};
