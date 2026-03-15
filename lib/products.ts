export interface Product {
  id: string;
  name: string;
  nameEn: string;
  price: number;
  category: string; // 产品线 key
  categoryEn: string; // 产品线英文名
  tags: string[];
  imageUrl: string;
  size: string[];
}

const categoryColors: Record<string, string> = {
  report: "#1b5e20",
  upgrade: "#2e7d32",
  tools: "#33691e",
  special: "#558b2f",
  other: "#6b8e4a",
};

export function getPlaceholderImage(product: Product): string {
  const color = categoryColors[product.category] || categoryColors.other;
  return `https://placehold.co/400x400/${color.replace("#", "")}/white?text=${encodeURIComponent(product.name.slice(0, 2))}`;
}

export const products: Product[] = [
  // 产品线一：分级报告服务
  {
    id: "R1",
    name: "ESG 基础报告（免费版）",
    nameEn: "ESG Basic Snapshot Report",
    price: 0,
    category: "report",
    categoryEn: "ESG Reporting",
    tags: ["基础报告", "免费版", "ESG 概览"],
    imageUrl: "",
    size: ["企业级"],
  },
  {
    id: "R2",
    name: "ESG 深度报告（月度版）",
    nameEn: "ESG In-depth Monthly Report",
    price: 2999,
    category: "report",
    categoryEn: "ESG Reporting",
    tags: ["深度报告", "订阅服务", "月度追踪"],
    imageUrl: "",
    size: ["单企业"],
  },
  // 产品线二：ESG 提升方案
  {
    id: "U1",
    name: "ESG 认知课",
    nameEn: "ESG Awareness Course",
    price: 1200,
    category: "upgrade",
    categoryEn: "ESG Upgrade Solutions",
    tags: ["入门级", "培训课程", "员工教育"],
    imageUrl: "",
    size: ["线上班"],
  },
  {
    id: "U2",
    name: "ESG 技能实操课",
    nameEn: "ESG Skills Practical Training",
    price: 1400,
    category: "upgrade",
    categoryEn: "ESG Upgrade Solutions",
    tags: ["技能提升", "案例实训", "中级"],
    imageUrl: "",
    size: ["线上班"],
  },
  {
    id: "U3",
    name: "ESG 证书备考课",
    nameEn: "ESG Certification Prep Course",
    price: 1600,
    category: "upgrade",
    categoryEn: "ESG Upgrade Solutions",
    tags: ["证书备考", "考前强化"],
    imageUrl: "",
    size: ["线上班"],
  },
  {
    id: "U4",
    name: "E 环境模块提升方案",
    nameEn: "E Environmental Module Upgrade Plan",
    price: 28000,
    category: "upgrade",
    categoryEn: "ESG Upgrade Solutions",
    tags: ["环境管理", "减排路线", "短板提升"],
    imageUrl: "",
    size: ["项目制"],
  },
  {
    id: "U5",
    name: "S 社会模块提升方案",
    nameEn: "S Social Module Upgrade Plan",
    price: 30000,
    category: "upgrade",
    categoryEn: "ESG Upgrade Solutions",
    tags: ["员工管理", "供应链责任", "社会贡献"],
    imageUrl: "",
    size: ["项目制"],
  },
  {
    id: "U6",
    name: "G 治理模块提升方案",
    nameEn: "G Governance Module Upgrade Plan",
    price: 32000,
    category: "upgrade",
    categoryEn: "ESG Upgrade Solutions",
    tags: ["公司治理", "信息披露", "风险控制"],
    imageUrl: "",
    size: ["项目制"],
  },
  {
    id: "U7",
    name: "ESG 提升方案（标杆定制版）",
    nameEn: "ESG Benchmark Custom Upgrade Plan",
    price: 18000,
    category: "upgrade",
    categoryEn: "ESG Upgrade Solutions",
    tags: ["标杆对标", "定制咨询", "综合提升"],
    imageUrl: "",
    size: ["综合项目"],
  },
  // 产品线三：ESG 工具与模板
  {
    id: "T1",
    name: "碳排放动态核算模型",
    nameEn: "Dynamic Carbon Emission Model",
    price: 8800,
    category: "tools",
    categoryEn: "ESG Tools & Templates",
    tags: ["碳排放", "碳中和", "数据模型"],
    imageUrl: "",
    size: ["单企业授权"],
  },
  {
    id: "T2",
    name: "ESG 管理制度文书库",
    nameEn: "ESG Governance Policy Templates Library",
    price: 8800,
    category: "tools",
    categoryEn: "ESG Tools & Templates",
    tags: ["制度建设", "模板库", "治理文书"],
    imageUrl: "",
    size: ["企业版"],
  },
  // 产品线四：专项服务
  {
    id: "S1",
    name: "绿色金融服务",
    nameEn: "Green Finance Advisory",
    price: 0,
    category: "special",
    categoryEn: "Special ESG Services",
    tags: ["绿色金融", "投融资", "5% 净利润分成"],
    imageUrl: "",
    size: ["项目制"],
  },
  {
    id: "S2",
    name: "绿色债券服务",
    nameEn: "Green Bond Issuance Advisory",
    price: 0,
    category: "special",
    categoryEn: "Special ESG Services",
    tags: ["绿色债券", "发行支持", "5% 净利润分成"],
    imageUrl: "",
    size: ["项目制"],
  },
  {
    id: "S3",
    name: "税务规划服务",
    nameEn: "ESG Tax Planning Service",
    price: 0,
    category: "special",
    categoryEn: "Special ESG Services",
    tags: ["税务规划", "节税方案", "5% 净利润分成"],
    imageUrl: "",
    size: ["项目制"],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getCategories(): { key: string; labelZh: string; labelEn: string }[] {
  const set = new Map<string, { labelZh: string; labelEn: string }>();
  products.forEach((p) => {
    if (!set.has(p.category)) {
      const labels: Record<string, string> = {
        report: "分级报告服务",
        upgrade: "ESG 提升方案",
        tools: "ESG 工具与模板",
        special: "专项服务",
        other: "其他",
      };
      set.set(p.category, { labelZh: labels[p.category] || p.category, labelEn: p.categoryEn });
    }
  });
  return Array.from(set.entries()).map(([key, v]) => ({ key, labelZh: v.labelZh, labelEn: v.labelEn }));
}
