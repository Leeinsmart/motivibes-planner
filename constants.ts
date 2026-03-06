
import { FinancialData, TicketData, SponsorshipData } from './types';

// Exchange rate assumption: 1 EUR = 35 TWD
// Timeline Update (Version 3 - Stress Test):
// 2027 Launch Event: Move-in 10 days + Move-out 4 days.
// Impact: Significantly higher Venue Rental & Production Costs.

export const INITIAL_DATA = [
  {
    "year": 2026,
    "yearLabel": "2026 (談判與定案)",
    "revenues": {
      "feTicketSales": {
        "id": "rev_ticket",
        "name": "賽事門票",
        "value": 0,
        "description": "無賽事"
      },
      "feSponsorship": {
        "id": "rev_sponsor",
        "name": "前期贊助",
        "value": 0,
        "description": "鎖定意向書 (LOI)，現金於 2027 入帳"
      },
      "annualConcert": {
        "id": "rev_concert",
        "name": "發布會",
        "value": 0,
        "description": "移至 2027 年 2 月舉辦"
      },
      "academy": {
        "id": "rev_academy",
        "name": "俱樂部會員",
        "value": 0,
        "description": "會員招募延後"
      },
      "vvipTrip": {
        "id": "rev_vvip",
        "name": "數位變現",
        "value": 0,
        "description": "籌備期無流量"
      },
      "merchandise": {
        "id": "rev_merch",
        "name": "周邊產品",
        "value": 0,
        "description": ""
      },
      "techSummit": {
        "id": "rev_summit",
        "name": "科技高峰會",
        "value": 0,
        "description": ""
      },
      "eVillage": {
        "id": "rev_village",
        "name": "E-Village",
        "value": 0,
        "description": ""
      }
    },
    "cogs": {
      "feLicense": {
        "id": "cog_fe_license",
        "name": "FE 場勘與設計費",
        "value": 8000000,
        "description": "官方場勘 (Site Visit) 與賽道可行性設計費"
      },
      "domeRent": {
        "id": "cog_dome_rent",
        "name": "場租",
        "value": 0,
        "description": ""
      },
      "concertCost": {
        "id": "cog_concert",
        "name": "製作費",
        "value": 0,
        "description": ""
      },
      "eventOps": {
        "id": "cog_fe_ops",
        "name": "賽事營運",
        "value": 0,
        "description": ""
      },
      "academyOps": {
        "id": "cog_academy",
        "name": "營運成本",
        "value": 0,
        "description": ""
      },
      "vvipOps": {
        "id": "cog_vvip",
        "name": "系統建置",
        "value": 500000,
        "description": "官網與 App 架構規劃"
      },
      "merchandiseCost": {
        "id": "cog_merch",
        "name": "商品成本",
        "value": 0,
        "description": ""
      }
    },
    "opex": {
      "marketing": {
        "id": "exp_mkt",
        "name": "前期公關 (Lobbying)",
        "value": 5000000,
        "description": "政府關係經營 (12月確定城市)"
      },
      "salaries": {
        "id": "exp_sal",
        "name": "核心團隊薪資",
        "value": 12000000,
        "description": "創始團隊與顧問"
      },
      "adminAndLegal": {
        "id": "exp_admin",
        "name": "行政與法務",
        "value": 8000000,
        "description": "公司設立與合約談判"
      },
      "financialCosts": {
        "id": "exp_fin",
        "name": "財務支出",
        "value": 200000,
        "description": "開辦費"
      }
    }
  },
  {
    "year": 2027,
    "yearLabel": "2027 (發布與籌備)",
    "revenues": {
      "feTicketSales": {
        "id": "rev_ticket",
        "name": "賽事早鳥票",
        "value": 30000000,
        "description": "2028 賽事預售 (1萬張)"
      },
      "feSponsorship": {
        "id": "rev_sponsor",
        "name": "發布會贊助",
        "value": 40000000,
        "description": "含演唱會冠名與聯名贊助"
      },
      "annualConcert": {
        "id": "rev_concert",
        "name": "2月大巨蛋發布會",
        "value": 177640000,
        "description": "門票收入 (完全對齊 Concert Detail)"
      },
      "academy": {
        "id": "rev_academy",
        "name": "學院與會員",
        "value": 15000000,
        "description": "Club Motivibes 創始會員啟動"
      },
      "vvipTrip": {
        "id": "rev_vvip",
        "name": "數位與數據",
        "value": 2000000,
        "description": "發布會數據變現"
      },
      "merchandise": {
        "id": "rev_merch",
        "name": "周邊產品",
        "value": 49134000,
        "description": "完全對齊 Concert Detail (手燈/盲盒)"
      },
      "techSummit": {
        "id": "rev_summit",
        "name": "科技高峰會",
        "value": 0,
        "description": ""
      },
      "eVillage": {
        "id": "rev_village",
        "name": "E-Village",
        "value": 0,
        "description": "包含在發布會中"
      }
    },
    "cogs": {
      "feLicense": {
        "id": "cog_fe_license",
        "name": "FIA 認證與規費",
        "value": 20000000,
        "description": "給 FIA 的技術規費 (非商業權利金)，含賽道模擬審查"
      },
      "domeRent": {
        "id": "cog_dome_rent",
        "name": "大巨蛋場租 (長租期)",
        "value": 37024000,
        "description": "含14天工期租金 + 10% 票房抽成"
      },
      "concertCost": {
        "id": "cog_concert",
        "name": "發布會製作費",
        "value": 116039380,
        "description": "含藝人/製作/稅金/系統費/預備金"
      },
      "eventOps": {
        "id": "cog_fe_ops",
        "name": "賽道細部設計",
        "value": 5300000,
        "description": "含交通計畫與官方紀錄 (Ops)"
      },
      "academyOps": {
        "id": "cog_academy",
        "name": "會員權益成本",
        "value": 3000000,
        "description": "會員禮包"
      },
      "vvipOps": {
        "id": "cog_vvip",
        "name": "行銷活動",
        "value": 2000000,
        "description": "Roadshow"
      },
      "merchandiseCost": {
        "id": "cog_merch",
        "name": "庫存成本",
        "value": 12540000,
        "description": "完全對齊 Concert Detail COGS"
      }
    },
    "opex": {
      "marketing": {
        "id": "exp_mkt",
        "name": "發布行銷",
        "value": 25000000,
        "description": "含演唱會行銷 (5M) + 品牌造勢 (20M)"
      },
      "salaries": {
        "id": "exp_sal",
        "name": "人事薪資 (擴編)",
        "value": 25000000,
        "description": "工程與行銷團隊到位"
      },
      "adminAndLegal": {
        "id": "exp_admin",
        "name": "行政與法務",
        "value": 9000000,
        "description": ""
      },
      "financialCosts": {
        "id": "exp_fin",
        "name": "財務成本",
        "value": 1500000,
        "description": ""
      }
    }
  },
  {
    "year": 2028,
    "yearLabel": "2028 (賽事元年)",
    "revenues": {
      "feTicketSales": {
        "id": "rev_ticket",
        "name": "FE 麗寶賽事門票",
        "value": 132858160,
        "description": "正賽銷售 (扣除早鳥後餘額)"
      },
      "feSponsorship": {
        "id": "rev_sponsor",
        "name": "賽事贊助收入",
        "value": 208000000,
        "description": "Title(80) + Plat(60) + Gold(48) + Silver(20)"
      },
      "annualConcert": {
        "id": "rev_concert",
        "name": "週五開幕演唱會",
        "value": 177640000,
        "description": "依據 2027 藍本 (不含其他營收)"
      },
      "academy": {
        "id": "rev_academy",
        "name": "賽車學院收入",
        "value": 20000000,
        "description": "駕訓與體驗課程"
      },
      "vvipTrip": {
        "id": "rev_vvip",
        "name": "VVIP 旅程規劃",
        "value": 15000000,
        "description": "海外觀賽團"
      },
      "merchandise": {
        "id": "rev_merch",
        "name": "現場與線上銷售",
        "value": 75134000,
        "description": "修正: 賽事現場(26M) + 演唱會周邊(49M)"
      },
      "techSummit": {
        "id": "rev_summit",
        "name": "綠能科技高峰會",
        "value": 10000000,
        "description": "B2B 售票與攤位"
      },
      "eVillage": {
        "id": "rev_village",
        "name": "E-Village 門票",
        "value": 10000000,
        "description": "麗寶樂園腹地嘉年華票"
      }
    },
    "cogs": {
      "feLicense": {
        "id": "cog_fe_license",
        "name": "FE 商業授權金",
        "value": 112000000,
        "description": "Target: 3.2M EUR (1.12億) @ 35 (權利金本體)"
      },
      "domeRent": {
        "id": "cog_dome_rent",
        "name": "大巨蛋場租(週五)",
        "value": 37024000,
        "description": "依據 2027 藍本 (長工期+抽成)"
      },
      "concertCost": {
        "id": "cog_concert",
        "name": "演唱會製作費",
        "value": 116039380,
        "description": "依據 2027 藍本 (含高規格藝人)"
      },
      "eventOps": {
        "id": "cog_fe_ops",
        "name": "賽事營運與建設",
        "value": 168720000,
        "description": "含賽道優化、電力、後勤、工讀生人力"
      },
      "academyOps": {
        "id": "cog_academy",
        "name": "學院營運",
        "value": 8000000,
        "description": ""
      },
      "vvipOps": {
        "id": "cog_vvip",
        "name": "VVIP 餐飲與服務",
        "value": 10000000,
        "description": "Paddock Club 頂級外燴"
      },
      "merchandiseCost": {
        "id": "cog_merch",
        "name": "商品製作成本",
        "value": 21500000,
        "description": "修正: 賽事(9M) + 演唱會(12.5M)"
      }
    },
    "opex": {
      "marketing": {
        "id": "exp_mkt",
        "name": "年度行銷費用",
        "value": 45000000,
        "description": "雙城連動行銷 (台北+台中)"
      },
      "salaries": {
        "id": "exp_sal",
        "name": "人事薪資 (全編制)",
        "value": 35000000,
        "description": "公司正職編制 (35人)"
      },
      "adminAndLegal": {
        "id": "exp_admin",
        "name": "行政稅務與系統費",
        "value": 30000000,
        "description": "修正: 票收增加致使系統費(5%)增至約 2000萬"
      },
      "financialCosts": {
        "id": "exp_fin",
        "name": "財務成本",
        "value": 3000000,
        "description": "營運週轉金利息"
      }
    }
  },
  {
    "year": 2029,
    "yearLabel": "2029 (成長年)",
    "revenues": {
      "feTicketSales": {
        "id": "rev_ticket",
        "name": "FE 麗寶賽事門票",
        "value": 132858160,
        "description": "票價微調 + 3萬人滿座 (動態對齊明細)"
      },
      "feSponsorship": {
        "id": "rev_sponsor",
        "name": "賽事贊助收入",
        "value": 208000000,
        "description": "續約率 85% + 新增贊助 (動態對齊明細)"
      },
      "annualConcert": {
        "id": "rev_concert",
        "name": "週五開幕演唱會",
        "value": 177640000,
        "description": "依據 2027 藍本"
      },
      "academy": {
        "id": "rev_academy",
        "name": "賽車學院收入",
        "value": 25000000,
        "description": "企業包場增加"
      },
      "vvipTrip": {
        "id": "rev_vvip",
        "name": "VVIP 旅程規劃",
        "value": 18000000,
        "description": ""
      },
      "merchandise": {
        "id": "rev_merch",
        "name": "現場與線上銷售",
        "value": 75134000,
        "description": "雙引擎穩健成長"
      },
      "techSummit": {
        "id": "rev_summit",
        "name": "綠能科技高峰會",
        "value": 12000000,
        "description": ""
      },
      "eVillage": {
        "id": "rev_village",
        "name": "E-Village 門票",
        "value": 12000000,
        "description": ""
      }
    },
    "cogs": {
      "feLicense": {
        "id": "cog_fe_license",
        "name": "FE 商業授權金",
        "value": 119000000,
        "description": "Ramp-up: 3.4M EUR (1.19億)"
      },
      "domeRent": {
        "id": "cog_dome_rent",
        "name": "大巨蛋場租(週五)",
        "value": 37024000,
        "description": "依據 2027 藍本"
      },
      "concertCost": {
        "id": "cog_concert",
        "name": "演唱會製作費",
        "value": 116039380,
        "description": "依據 2027 藍本"
      },
      "eventOps": {
        "id": "cog_fe_ops",
        "name": "賽事營運與建設",
        "value": 177156000,
        "description": "通膨調整 (5%)"
      },
      "academyOps": {
        "id": "cog_academy",
        "name": "學院營運",
        "value": 9000000,
        "description": ""
      },
      "vvipOps": {
        "id": "cog_vvip",
        "name": "VVIP 餐飲與服務",
        "value": 12000000,
        "description": ""
      },
      "merchandiseCost": {
        "id": "cog_merch",
        "name": "商品製作成本",
        "value": 23000000,
        "description": ""
      }
    },
    "opex": {
      "marketing": {
        "id": "exp_mkt",
        "name": "年度行銷費用",
        "value": 48000000,
        "description": ""
      },
      "salaries": {
        "id": "exp_sal",
        "name": "人事薪資",
        "value": 38000000,
        "description": ""
      },
      "adminAndLegal": {
        "id": "exp_admin",
        "name": "行政稅務與系統費",
        "value": 32000000,
        "description": "對應營收成長之變動費率"
      },
      "financialCosts": {
        "id": "exp_fin",
        "name": "財務成本",
        "value": 2000000,
        "description": ""
      }
    }
  },
  {
    "year": 2030,
    "yearLabel": "2030 (成熟年)",
    "revenues": {
      "feTicketSales": {
        "id": "rev_ticket",
        "name": "FE 麗寶賽事門票",
        "value": 132858160,
        "description": "3萬人規模 + 票價優化 (動態對齊明細)"
      },
      "feSponsorship": {
        "id": "rev_sponsor",
        "name": "賽事贊助收入",
        "value": 208000000,
        "description": "品牌效應最大化 (動態對齊明細)"
      },
      "annualConcert": {
        "id": "rev_concert",
        "name": "週五開幕演唱會",
        "value": 177640000,
        "description": "依據 2027 藍本"
      },
      "academy": {
        "id": "rev_academy",
        "name": "賽車學院收入",
        "value": 30000000,
        "description": "完整生態系"
      },
      "vvipTrip": {
        "id": "rev_vvip",
        "name": "VVIP 旅程規劃",
        "value": 20000000,
        "description": ""
      },
      "merchandise": {
        "id": "rev_merch",
        "name": "周邊產品",
        "value": 75134000,
        "description": ""
      },
      "techSummit": {
        "id": "rev_summit",
        "name": "綠能科技高峰會",
        "value": 15000000,
        "description": ""
      },
      "eVillage": {
        "id": "rev_village",
        "name": "E-Village",
        "value": 15000000,
        "description": ""
      }
    },
    "cogs": {
      "feLicense": {
        "id": "cog_fe_license",
        "name": "FE 商業授權金",
        "value": 126000000,
        "description": "Capped: 3.6M EUR (1.26億) 封頂"
      },
      "domeRent": {
        "id": "cog_dome_rent",
        "name": "大巨蛋場租(週五)",
        "value": 37024000,
        "description": "依據 2027 藍本"
      },
      "concertCost": {
        "id": "cog_concert",
        "name": "演唱會製作費",
        "value": 116039380,
        "description": "依據 2027 藍本"
      },
      "eventOps": {
        "id": "cog_fe_ops",
        "name": "賽事營運與建設",
        "value": 177156000,
        "description": ""
      },
      "academyOps": {
        "id": "cog_academy",
        "name": "學院營運",
        "value": 10000000,
        "description": ""
      },
      "vvipOps": {
        "id": "cog_vvip",
        "name": "VVIP 餐飲與服務",
        "value": 14000000,
        "description": ""
      },
      "merchandiseCost": {
        "id": "cog_merch",
        "name": "商品製作成本",
        "value": 25000000,
        "description": ""
      }
    },
    "opex": {
      "marketing": {
        "id": "exp_mkt",
        "name": "年度行銷費用",
        "value": 50000000,
        "description": ""
      },
      "salaries": {
        "id": "exp_sal",
        "name": "人事薪資",
        "value": 40000000,
        "description": ""
      },
      "adminAndLegal": {
        "id": "exp_admin",
        "name": "行政稅務與系統費",
        "value": 35000000,
        "description": ""
      },
      "financialCosts": {
        "id": "exp_fin",
        "name": "財務成本",
        "value": 1000000,
        "description": ""
      }
    }
  }
];

export const INITIAL_TICKET_DATA = [
  {
    "year": 0,
    "tickets": []
  },
  {
    "year": 1,
    "tickets": [
      {
        "id": "l_vvip",
        "name": "VVIP-A Paddock Club",
        "price": 12800,
        "quantity": 600,
        "description": "頂級貴賓觀賽",
        "type": "Concert"
      },
      {
        "id": "l_vip_bund",
        "name": "VIP Bundle (秒殺區)",
        "price": 8800,
        "quantity": 3000,
        "description": "含彩排+門票 (限量)",
        "type": "Concert"
      },
      {
        "id": "l_vip_flr",
        "name": "VIP 平面搖滾特區",
        "price": 6800,
        "quantity": 2000,
        "description": "平面特區 (僅觀賽)",
        "type": "Concert"
      },
      {
        "id": "l_ga1",
        "name": "GA-1 看台前排",
        "price": 5800,
        "quantity": 10000,
        "description": "L2 視野王者",
        "type": "Concert"
      },
      {
        "id": "l_ga2",
        "name": "GA-2 看台後排",
        "price": 4200,
        "quantity": 10000,
        "description": "L2/L3 大眾區",
        "type": "Concert"
      },
      {
        "id": "l_ga3",
        "name": "GA-3 看台",
        "price": 2800,
        "quantity": 8000,
        "description": "L4 學生區",
        "type": "Concert"
      },
      {
        "id": "l_l5",
        "name": "Entry L5 看台",
        "price": 1800,
        "quantity": 4200,
        "description": "親民推廣票",
        "type": "Concert"
      },
      {
        "id": "p_early",
        "name": "FE Super Early Bird",
        "price": 3000,
        "quantity": 10000,
        "description": "2028 賽事預售 (Q4)",
        "type": "Race"
      }
    ]
  },
  {
    "year": 2,
    "tickets": [
      {
        "id": "r_paddock",
        "name": "Paddock Club (Race)",
        "price": 160000,
        "quantity": 500,
        "description": "頂級款待 (週六)",
        "type": "Race"
      },
      {
        "id": "r_vip",
        "name": "VIP Lounge (Race)",
        "price": 48000,
        "quantity": 1000,
        "description": "企業包廂 (週六)",
        "type": "Race"
      },
      {
        "id": "r_grand_a",
        "name": "Grandstand A (Race)",
        "price": 5800,
        "quantity": 8000,
        "description": "主看台 (週六)",
        "type": "Race"
      },
      {
        "id": "r_grand_b",
        "name": "Grandstand B (Race)",
        "price": 2800,
        "quantity": 7000,
        "description": "副看台 (餘票)",
        "type": "Race"
      },
      {
        "id": "r_ga",
        "name": "General Admission",
        "price": 1500,
        "quantity": 3500,
        "description": "草地/站票 (餘票)",
        "type": "Race"
      },
      {
        "id": "c_vvip",
        "name": "VVIP Box (Dome)",
        "price": 12800,
        "quantity": 600,
        "description": "大巨蛋 VVIP",
        "type": "Concert"
      },
      {
        "id": "c_vip_bund",
        "name": "VIP Bundle (Dome)",
        "price": 8800,
        "quantity": 3000,
        "description": "大巨蛋 VIP 套票",
        "type": "Concert"
      },
      {
        "id": "c_vip_flr",
        "name": "VIP Floor (Dome)",
        "price": 6800,
        "quantity": 2000,
        "description": "大巨蛋平面",
        "type": "Concert"
      },
      {
        "id": "c_ga1",
        "name": "L2 Front (Dome)",
        "price": 5800,
        "quantity": 10000,
        "description": "L2 前排",
        "type": "Concert"
      },
      {
        "id": "c_ga2",
        "name": "L2/L3 Rear (Dome)",
        "price": 4200,
        "quantity": 10000,
        "description": "L2/L3 後排",
        "type": "Concert"
      },
      {
        "id": "c_ga3",
        "name": "L4 Upper (Dome)",
        "price": 2800,
        "quantity": 8000,
        "description": "L4 看台",
        "type": "Concert"
      },
      {
        "id": "c_l5",
        "name": "L5 Entry (Dome)",
        "price": 1800,
        "quantity": 4200,
        "description": "L5 親民票",
        "type": "Concert"
      }
    ]
  },
  {
    "year": 3,
    "tickets": [
      {
        "id": "r_paddock",
        "name": "Paddock Club",
        "price": 165000,
        "quantity": 550,
        "description": "漲價 3%",
        "type": "Race"
      },
      {
        "id": "r_vip",
        "name": "VIP Lounge",
        "price": 50000,
        "quantity": 1100,
        "description": "",
        "type": "Race"
      },
      {
        "id": "r_grand_a",
        "name": "Grandstand A",
        "price": 6000,
        "quantity": 8500,
        "description": "",
        "type": "Race"
      },
      {
        "id": "r_grand_b",
        "name": "Grandstand B",
        "price": 3000,
        "quantity": 12500,
        "description": "",
        "type": "Race"
      },
      {
        "id": "r_ga",
        "name": "General Admission",
        "price": 1600,
        "quantity": 9000,
        "description": "",
        "type": "Race"
      },
      {
        "id": "c_vvip",
        "name": "VVIP Box (Dome)",
        "price": 12800,
        "quantity": 600,
        "description": "",
        "type": "Concert"
      },
      {
        "id": "c_vip_bund",
        "name": "VIP Bundle",
        "price": 8800,
        "quantity": 3000,
        "description": "",
        "type": "Concert"
      },
      {
        "id": "c_vip_flr",
        "name": "VIP Floor",
        "price": 6800,
        "quantity": 2000,
        "description": "",
        "type": "Concert"
      },
      {
        "id": "c_ga1",
        "name": "L2 Front",
        "price": 5800,
        "quantity": 10000,
        "description": "",
        "type": "Concert"
      },
      {
        "id": "c_ga2",
        "name": "L2/L3 Rear",
        "price": 4200,
        "quantity": 10000,
        "description": "",
        "type": "Concert"
      },
      {
        "id": "c_ga3",
        "name": "L4 Upper",
        "price": 2800,
        "quantity": 8000,
        "description": "",
        "type": "Concert"
      },
      {
        "id": "c_l5",
        "name": "L5 Entry",
        "price": 1800,
        "quantity": 4200,
        "description": "",
        "type": "Concert"
      }
    ]
  },
  {
    "year": 4,
    "tickets": [
      {
        "id": "r_paddock",
        "name": "Paddock Club",
        "price": 170000,
        "quantity": 600,
        "description": "",
        "type": "Race"
      },
      {
        "id": "r_vip",
        "name": "VIP Lounge",
        "price": 52000,
        "quantity": 1200,
        "description": "",
        "type": "Race"
      },
      {
        "id": "r_grand_a",
        "name": "Grandstand A",
        "price": 6200,
        "quantity": 9000,
        "description": "",
        "type": "Race"
      },
      {
        "id": "r_grand_b",
        "name": "Grandstand B",
        "price": 3200,
        "quantity": 13000,
        "description": "",
        "type": "Race"
      },
      {
        "id": "r_ga",
        "name": "General Admission",
        "price": 1800,
        "quantity": 9500,
        "description": "",
        "type": "Race"
      },
      {
        "id": "c_vvip",
        "name": "VVIP Box (Dome)",
        "price": 12800,
        "quantity": 600,
        "description": "",
        "type": "Concert"
      },
      {
        "id": "c_vip_bund",
        "name": "VIP Bundle",
        "price": 8800,
        "quantity": 3000,
        "description": "",
        "type": "Concert"
      },
      {
        "id": "c_vip_flr",
        "name": "VIP Floor",
        "price": 6800,
        "quantity": 2000,
        "description": "",
        "type": "Concert"
      },
      {
        "id": "c_ga1",
        "name": "L2 Front",
        "price": 5800,
        "quantity": 10000,
        "description": "",
        "type": "Concert"
      },
      {
        "id": "c_ga2",
        "name": "L2/L3 Rear",
        "price": 4200,
        "quantity": 10000,
        "description": "",
        "type": "Concert"
      },
      {
        "id": "c_ga3",
        "name": "L4 Upper",
        "price": 2800,
        "quantity": 8000,
        "description": "",
        "type": "Concert"
      },
      {
        "id": "c_l5",
        "name": "L5 Entry",
        "price": 1800,
        "quantity": 4200,
        "description": "",
        "type": "Concert"
      }
    ]
  }
];

export const INITIAL_SPONSORSHIP_DATA = [
  {
    "year": 0,
    "tiers": []
  },
  {
    "year": 1,
    "tiers": [
      {
        "id": "s_launch",
        "name": "Launch Partner (Feb)",
        "price": 10000000,
        "quantity": 3,
        "description": "2月發布會贊助",
        "category": "Gold"
      },
      {
        "id": "s_car",
        "name": "Official Car (Feb)",
        "price": 10000000,
        "quantity": 1,
        "description": "發布會車輛展示",
        "category": "Platinum"
      }
    ]
  },
  {
    "year": 2,
    "tiers": [
      {
        "id": "s_title",
        "name": "Title Sponsor (冠名)",
        "price": 80000000,
        "quantity": 1,
        "description": "最高等級冠名",
        "category": "Title"
      },
      {
        "id": "s_plat",
        "name": "Platinum Partner",
        "price": 15000000,
        "quantity": 4,
        "description": "官方計時/物流/電信",
        "category": "Platinum"
      },
      {
        "id": "s_gold",
        "name": "Gold Partner",
        "price": 8000000,
        "quantity": 6,
        "description": "單項權益贊助",
        "category": "Gold"
      },
      {
        "id": "s_silver",
        "name": "Silver (Supplier)",
        "price": 2000000,
        "quantity": 10,
        "description": "指定供應商",
        "category": "Silver"
      }
    ]
  },
  {
    "year": 3,
    "tiers": [
      {
        "id": "s_title",
        "name": "Title Sponsor",
        "price": 85000000,
        "quantity": 1,
        "description": "續約調漲",
        "category": "Title"
      },
      {
        "id": "s_plat",
        "name": "Platinum Partner",
        "price": 16000000,
        "quantity": 4,
        "description": "",
        "category": "Platinum"
      },
      {
        "id": "s_gold",
        "name": "Gold Partner",
        "price": 8500000,
        "quantity": 7,
        "description": "",
        "category": "Gold"
      },
      {
        "id": "s_silver",
        "name": "Silver (Supplier)",
        "price": 2200000,
        "quantity": 12,
        "description": "",
        "category": "Silver"
      }
    ]
  },
  {
    "year": 4,
    "tiers": [
      {
        "id": "s_title",
        "name": "Title Sponsor",
        "price": 90000000,
        "quantity": 1,
        "description": "",
        "category": "Title"
      },
      {
        "id": "s_plat",
        "name": "Platinum Partner",
        "price": 18000000,
        "quantity": 5,
        "description": "",
        "category": "Platinum"
      },
      {
        "id": "s_gold",
        "name": "Gold Partner",
        "price": 9000000,
        "quantity": 8,
        "description": "",
        "category": "Gold"
      },
      {
        "id": "s_silver",
        "name": "Silver (Supplier)",
        "price": 2500000,
        "quantity": 15,
        "description": "",
        "category": "Silver"
      }
    ]
  }
];
