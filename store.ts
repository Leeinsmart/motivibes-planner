import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FinancialData, TicketData, SponsorshipData } from './types.js';
import { INITIAL_DATA, INITIAL_TICKET_DATA, INITIAL_SPONSORSHIP_DATA } from './constants.js';

export interface MasterItem {
    id: string;
    name: string;
    qty?: number;
    price?: number;
    cost?: number;
    category: string;
    note: string;
}

export interface TaxConfig {
    vatRate: number;              // 營業稅 (0.05)
    citRate: number;              // 營利事業所得稅 (0.20)
    entertainmentTaxRate: number; // 娛樂稅 (各縣市不同，預設 0.05)
    whtRate: number;              // 海外扣繳 (0.20)
    taxDeduction: number;         // 運產條例26-2抵減 (1.50)
}

export interface GlobalVariables {
    exchangeRateEurTwd: number; // 歐元匯率 (35)
    domeBoxOfficeCut: number;   // 大巨蛋票房抽成 (0.10)
    feLicenseTarget: number;    // FE授權金 (歐元)
    marketingInflation: number; // 行銷通膨率 (0.05)
}

interface AppState {
    taxConfig: TaxConfig;
    globalVars: GlobalVariables;
    financialData: FinancialData;
    ticketData: TicketData;
    sponsorshipData: SponsorshipData;

    // Master Data for Centralized Single Source of Truth
    raceMaster: {
        revenueItems: MasterItem[];
        expenseItems: MasterItem[];
    };
    concertMaster: {
        revenueItems: MasterItem[];
        expenseItems: MasterItem[];
    };

    isReadOnly: boolean;

    // Actions
    setIsReadOnly: (isReadOnly: boolean) => void;
    updateTaxConfig: (config: Partial<TaxConfig>) => void;
    updateGlobalVars: (vars: Partial<GlobalVariables>) => void;
    updateRaceItem: (type: 'revenue' | 'expense', id: string, updates: Partial<MasterItem>) => void;
    updateConcertItem: (type: 'revenue' | 'expense', id: string, updates: Partial<MasterItem>) => void;
    updateTicketPrice: (year: number, ticketId: string, price: number) => void;
    updateTicketQuantity: (year: number, ticketId: string, quantity: number) => void;
    updateSponsorshipPrice: (year: number, sponsorId: string, price: number) => void;
    updateSponsorshipQuantity: (year: number, sponsorId: string, quantity: number) => void;
    recalculateFinancials: () => void;
    resetToDefault: () => void;
}

const DEFAULT_TAX_CONFIG: TaxConfig = {
    vatRate: 0.05,
    citRate: 0.20,
    entertainmentTaxRate: 0.05, // 假設平均
    whtRate: 0.20,
    taxDeduction: 1.50,
};

const DEFAULT_GLOBAL_VARS: GlobalVariables = {
    exchangeRateEurTwd: 35,
    domeBoxOfficeCut: 0.10,
    feLicenseTarget: 3200000,
    marketingInflation: 0.05,
};

export const useStore = create<AppState>()(
    persist(
        (set, get) => ({
            taxConfig: DEFAULT_TAX_CONFIG,
            globalVars: DEFAULT_GLOBAL_VARS,
            financialData: JSON.parse(JSON.stringify(INITIAL_DATA)), // Deep copy initial data
            ticketData: JSON.parse(JSON.stringify(INITIAL_TICKET_DATA)),
            sponsorshipData: JSON.parse(JSON.stringify(INITIAL_SPONSORSHIP_DATA)),
            isReadOnly: false,

            raceMaster: {
                revenueItems: [
                    { id: 't_paddock', name: 'Paddock Club (頂級款待)', qty: 60, price: 65000, category: 'Tickets', note: '含 Pit Walk、車手餐敘、專屬露台' },
                    { id: 't_vip', name: 'VIP 貴賓席 (企業包廂)', qty: 200, price: 38000, category: 'Tickets', note: '專屬包廂、精緻餐飲、獨立入場通道' },
                    { id: 't_grand_a', name: 'Grandstand A (主看台)', qty: 6000, price: 6500, category: 'Tickets', note: '起跑線/維修區直擊，賽事氣氛核心' },
                    { id: 't_grand_b', name: 'Grandstand B (副看台)', qty: 7000, price: 4800, category: 'Tickets', note: '位於第一彎 (T1)，觀看超車激戰' },
                    { id: 't_grand_c', name: 'Grandstand C (技術彎)', qty: 11000, price: 3600, category: 'Tickets', note: '分佈在 T11-T13，票量最大之基石' },
                    { id: 't_ga', name: 'GA 嘉年華 (草地)', qty: 6600, price: 1480, category: 'Tickets', note: '入門狂歡：降價拉人氣，鎖定家庭客與學生' },
                    { id: 's_title', name: 'Title Sponsor (冠名)', qty: 1, price: 80000000, category: 'Sponsorship', note: 'Motivibes Taiwan E-Prix' },
                    { id: 's_plat', name: 'Platinum Partner', qty: 4, price: 15000000, category: 'Sponsorship', note: '官方計時/電信/物流/銀行' },
                    { id: 's_gold', name: 'Gold Partner', qty: 6, price: 8000000, category: 'Sponsorship', note: '汽車品牌/科技業' },
                    { id: 's_silver', name: 'Silver Supplier', qty: 10, price: 2000000, category: 'Sponsorship', note: '在地供應商' },
                    { id: 'r_fnb', name: 'F&B 餐飲攤位租金', qty: 50, price: 100000, category: 'Merch', note: '美食市集招商' },
                    { id: 'r_merch', name: 'FE 官方商品 (直營)', qty: 1, price: 20000000, category: 'Merch', note: '車隊服飾/模型' },
                    { id: 'r_sim', name: 'Sim Racing 模擬器體驗', qty: 2000, price: 500, category: 'Merch', note: '付費體驗' },
                ],
                expenseItems: [
                    { id: 'e_license', name: 'FE Host City License', cost: 140000000, category: 'License', note: '目標 3.2M EUR (約 1.12 億 TWD)' },
                    { id: 'e_barrier', name: '賽道護欄租賃 (Overlay)', cost: 18000000, category: 'Track Ops', note: 'Tecpro & Concrete Blocks' },
                    { id: 'e_fence', name: 'Debris Fencing (Overlay)', cost: 10000000, category: 'Track Ops', note: 'FIA 認證防護網' },
                    { id: 'e_civil', name: '賽道土木優化 (Overlay)', cost: 10000000, category: 'Track Ops', note: '路緣石/維修區鋪面' },
                    { id: 'e_temp_box', name: 'Pit Building 擴建 (Overlay)', cost: 12000000, category: 'Track Ops', note: '車庫與媒體中心內裝' },
                    { id: 'e_grandstand', name: '臨時看台架設 (Grandstands)', cost: 21000 * 3000, category: 'Track Ops', note: '扣除固定席，需外搭2.1萬席鷹架 ($3k/席)' },
                    { id: 'e_power', name: '綠能電力系統 (Generators)', cost: 12000000, category: 'Track Ops', note: '生物燃料發電機 (獨立項目)' },
                    { id: 'e_hotel', name: '官方差旅住宿 (Official Hotels)', cost: 1000 * 6000, category: 'Logistics', note: '1000晚每晚6000的五星飯店' },
                    { id: 'e_shuttle', name: '交通接駁車隊 (Shuttle)', cost: 3000000, category: 'Logistics', note: '飯店至賽道專屬巴士' },
                    { id: 'e_cat_vip', name: 'Paddock餐飲與活動成本', cost: 60 * 12000, category: 'Hospitality', note: '車手餐敘/頂級餐飲 ($12k/人)' },
                    { id: 'e_cat_box', name: 'VIP 貴賓席餐飲', cost: 200 * 5000, category: 'Hospitality', note: '精緻餐飲服務 ($5k/人)' },
                    { id: 'e_vip_dec', name: '貴賓區裝潢佈置', cost: 3000000, category: 'Hospitality', note: '傢俱租賃與花藝' },
                    { id: 'e_marshal', name: '專業賽道官員 (Marshals)', cost: 6000000, category: 'Staff', note: 'FIA 認證裁判與救援隊 (機票/津貼)' },
                    { id: 'e_security', name: '維安與交通管制 (Security)', cost: 5000000, category: 'Staff', note: '外聘保全公司與義交' },
                    { id: 'e_temp_staff', name: '工讀生與現場人力 (Event Staff)', cost: 3000000, category: 'Staff', note: '驗票/引導/清潔 (400人 x 3天)' },
                    { id: 'e_logistics', name: '本地物流與吊車', cost: 4000000, category: 'Ops', note: '機場-賽道卡車 (Local Trucking)' },
                    { id: 'e_clean', name: '賽後清潔與廢棄物 (Cleaning)', cost: 2000000, category: 'Ops', note: '賽後復原' },
                    { id: 'e_mkt_race', name: '賽事行銷與廣告', cost: 8000000, category: 'Marketing', note: '戶外看板/數位投放' },
                    { id: 'e_pr_event', name: 'City Takeover 活動', cost: 2000000, category: 'Marketing', note: '賽前路演 (Roadshow)' },
                ]
            },
            concertMaster: {
                revenueItems: [
                    { id: 't_vvip', name: 'VVIP-A Paddock Club', qty: 600, price: 12800, category: 'Tickets', note: '頂級貴賓觀賽 (4.3%)' },
                    { id: 't_vip_bund', name: 'VIP Bundle 套票 (秒殺區)', qty: 3000, price: 8800, category: 'Tickets', note: '含彩排+平面座位 (14.9%)' },
                    { id: 't_vip_flr', name: 'VIP 平面搖滾特區', qty: 2000, price: 6800, category: 'Tickets', note: '僅觀賽 (7.7%)' },
                    { id: 't_ga1', name: 'GA-1 看台前排 (視野王者)', qty: 10000, price: 5800, category: 'Tickets', note: 'L2 前排 (32.6%)' },
                    { id: 't_ga2', name: 'GA-2 看台後排 (大眾區)', qty: 10000, price: 4200, category: 'Tickets', note: 'L2/L3 後排 (23.6%)' },
                    { id: 't_ga3', name: 'GA-3 看台 (學生區)', qty: 8000, price: 2800, category: 'Tickets', note: 'L4 看台 (12.6%)' },
                    { id: 't_l5', name: 'Entry L5 看台 (親民票)', qty: 4200, price: 1800, category: 'Tickets', note: 'L5 看台 (4.3%)' },
                    { id: 'm_stick', name: '中控應援手燈 (Light Stick)', qty: 8000, price: 1280, cost: 350, category: 'Merch', note: '現金流之王 (Cash Cow)' },
                    { id: 'm_easy', name: '公仔悠遊卡 (EasyCard)', qty: 5000, price: 1280, cost: 300, category: 'Merch', note: '萌獸公仔造型' },
                    { id: 'm_blind', name: '盲包小卡 (Blind Pack)', qty: 20000, price: 250, cost: 15, category: 'Merch', note: '暴利冠軍 (94% Margin)' },
                    { id: 'm_tee', name: '賽車短 T (Oversized)', qty: 6000, price: 1280, cost: 320, category: 'Merch', note: '潮流版型' },
                    { id: 'm_jacket', name: '防風外套 (Team Manager)', qty: 1000, price: 3680, cost: 1200, category: 'Merch', note: '車隊經理款' },
                    { id: 'm_cap', name: '復古老帽 (Vintage Cap)', qty: 3000, price: 980, cost: 250, category: 'Merch', note: '水洗棉材質' },
                    { id: 'm_tag', name: '異形名牌 (含刻字)', qty: 3000, price: 450, cost: 80, category: 'Merch', note: '隱形冠軍 (連帶銷售)' },
                    { id: 'm_key_r', name: '機車鑰匙圈 (軟膠)', qty: 6000, price: 380, cost: 60, category: 'Merch', note: '高毛利小物' },
                    { id: 'm_key_w', name: '汽車鑰匙扣 (編織)', qty: 3000, price: 580, cost: 100, category: 'Merch', note: '' },
                    { id: 'm_towel', name: '運動毛巾 (限定版)', qty: 5000, price: 580, cost: 120, category: 'Merch', note: '' },
                    { id: 'm_helm', name: '限量安全帽 (3/4罩)', qty: 800, price: 3680, cost: 1500, category: 'Merch', note: '品牌門面 (Brand Builder)' },
                    { id: 'm_bag', name: '環保袋 & 貼紙組', qty: 9000, price: 220, cost: 40, category: 'Merch', note: '湊單神器' },
                    { id: 's_title', name: '演唱會冠名 (Title)', qty: 1, price: 12000000, category: 'Sponsorship', note: '獨立於賽事之冠名' },
                    { id: 's_co', name: '聯名贊助 (Co-Sponsor)', qty: 8, price: 3500000, category: 'Sponsorship', note: '指定合作夥伴' },
                ],
                expenseItems: [
                    { id: 'e_artist_h', name: 'Headliner 唱酬 (Fee Only)', cost: 38000000, category: 'Talent', note: '3800萬 (韓流天團等級)' },
                    { id: 'e_artist_l', name: '暖場嘉賓 (Support)', cost: 2000000, category: 'Talent', note: '本土藝人' },
                    { id: 'e_prod_stage', name: '舞台與硬體 (Stage/AV)', cost: 20000000, category: 'Production', note: '含燈光音響視訊' },
                    { id: 'e_flight_biz', name: '藝人商務艙機票 (20人)', cost: 20 * 40000, category: 'Logistics', note: '台北-首爾 (推估 $4萬/人)' },
                    { id: 'e_flight_eco', name: '團隊經濟艙機票 (30人)', cost: 30 * 15000, category: 'Logistics', note: '台北-首爾 (推估 $1.5萬/人)' },
                    { id: 'e_accom', name: '全團住宿 (50人 x 3晚)', cost: (20 * 10000 * 3) + (30 * 4000 * 3), category: 'Logistics', note: '五星級 + 商務旅館' },
                    { id: 'e_hospitality', name: '安保交通餐飲 (Hospitality)', cost: 700000, category: 'Logistics', note: '三天落地接待預算' },
                    { id: 'e_venue_rent', name: '活動日保底租金', cost: 2100000, category: 'Venue', note: '08-24時' },
                    { id: 'e_venue_setup', name: '進撤場租金 (14天)', cost: 11760000, category: 'Venue', note: '壓力測試工期' },
                    { id: 'e_venue_ac', name: '空調與水電 (Utilities)', cost: 4500000, category: 'Venue', note: '含彩排日' },
                    { id: 'e_venue_prot', name: '草皮保護與復原', cost: 3000000, category: 'Venue', note: '鋪設與清潔' },
                    { id: 'e_ops_staff', name: '人力與維安 (Staff)', cost: 3500000, category: 'Operations', note: '工讀生+保全' },
                    { id: 'e_traffic_plan', name: '交通維護計畫撰寫費 (Traffic Plan)', cost: 600000, category: 'Operations', note: '市政府審查必備' },
                    { id: 'e_traffic_exec', name: '交維執行與設施 (Traffic Execution)', cost: 400000, category: 'Operations', note: '義交/腳管人員+路牌製作' },
                    { id: 'e_doc', name: '官方影像紀錄和快剪 (Official Documentation)', cost: 800000, category: 'Operations', note: '全程攝錄影+快剪' },
                    { id: 'e_mkt', name: '行銷與公關 (Marketing)', cost: 5000000, category: 'Marketing', note: '含廣告投放' },
                    { id: 'e_car_freight', name: '賽車運費', cost: 4500000, category: 'Logistics', note: '賽車與零組件海空運' },
                    { id: 'e_merch_prod', name: '商品製作成本', cost: 0, category: 'Merch', note: '依銷量動態計算' },
                    { id: 'e_artist_comm', name: '藝人經紀公司分潤 (7%)', cost: 0, category: 'Talent', note: '商品銷售額之 7%' },
                    { id: 'e_must', name: '公播權利金 (MUST)', cost: 2000000, category: 'Admin', note: '概估' },
                ]
            },

            setIsReadOnly: (isReadOnly) => set({ isReadOnly }),

            updateTaxConfig: (config) => set((state) => {
                const newState = { taxConfig: { ...state.taxConfig, ...config } };
                return newState;
            }),

            updateGlobalVars: (vars) => set((state) => {
                const newState = { globalVars: { ...state.globalVars, ...vars } };
                get().recalculateFinancials();
                return newState;
            }),

            updateRaceItem: (type, id, updates) => set((state) => {
                const key = type === 'revenue' ? 'revenueItems' : 'expenseItems';
                const items = state.raceMaster[key].map(item => item.id === id ? { ...item, ...updates } : item);
                const newState = { raceMaster: { ...state.raceMaster, [key]: items } };
                get().recalculateFinancials();
                return newState;
            }),

            updateConcertItem: (type, id, updates) => set((state) => {
                const key = type === 'revenue' ? 'revenueItems' : 'expenseItems';
                const items = state.concertMaster[key].map(item => item.id === id ? { ...item, ...updates } : item);
                const newState = { concertMaster: { ...state.concertMaster, [key]: items } };
                get().recalculateFinancials();
                return newState;
            }),

            updateTicketPrice: (year, ticketId, price) => set((state) => {
                const newData = [...state.ticketData];
                const yearStrategy = newData.find(s => s.year === year);
                if (yearStrategy) {
                    const ticket = yearStrategy.tickets.find(t => t.id === ticketId);
                    if (ticket) ticket.price = price;
                }
                return { ticketData: newData };
            }),

            updateTicketQuantity: (year, ticketId, quantity) => set((state) => {
                const newData = [...state.ticketData];
                const yearStrategy = newData.find(s => s.year === year);
                if (yearStrategy) {
                    const ticket = yearStrategy.tickets.find(t => t.id === ticketId);
                    if (ticket) ticket.quantity = quantity;
                }
                return { ticketData: newData };
            }),

            updateSponsorshipPrice: (year, sponsorId, price) => set((state) => {
                const newData = [...state.sponsorshipData];
                const yearStrategy = newData.find(s => s.year === year);
                if (yearStrategy) {
                    const tier = yearStrategy.tiers.find(t => t.id === sponsorId);
                    if (tier) tier.price = price;
                }
                return { sponsorshipData: newData };
            }),

            updateSponsorshipQuantity: (year, sponsorId, quantity) => set((state) => {
                const newData = [...state.sponsorshipData];
                const yearStrategy = newData.find(s => s.year === year);
                if (yearStrategy) {
                    const tier = yearStrategy.tiers.find(t => t.id === sponsorId);
                    if (tier) tier.quantity = quantity;
                }
                return { sponsorshipData: newData };
            }),

            recalculateFinancials: () => set((state) => {
                const { taxConfig, globalVars, financialData, raceMaster, concertMaster } = state;
                const newFinancialData = [...financialData];

                // Single Source of Truth Logic:
                // 1. Calculate Base Totals from Master Tables
                const raceRevBase = raceMaster.revenueItems.reduce((sum, i) => sum + (i.price! * i.qty!), 0);
                const raceTicketOnlyBase = raceMaster.revenueItems.filter(i => i.category === 'Tickets').reduce((sum, i) => sum + (i.price! * i.qty!), 0);
                // Non-VIP for Early Bird calculation
                const raceNonVIPTicketBase = raceMaster.revenueItems.filter(i => i.category === 'Tickets' && i.id !== 't_paddock' && i.id !== 't_vip').reduce((sum, i) => sum + (i.price! * i.qty!), 0);
                const raceEbDiscountBase = Math.floor(raceNonVIPTicketBase * 0.05 * 0.10); // 5% sold eb * 10% discount

                const raceSponsorBase = raceMaster.revenueItems.filter(i => i.category === 'Sponsorship').reduce((sum, i) => sum + (i.price! * i.qty!), 0);
                const raceOnSiteBase = raceMaster.revenueItems.filter(i => i.category === 'Merch').reduce((sum, i) => sum + (i.price! * i.qty!), 0);
                const raceExpenseBase = raceMaster.expenseItems.reduce((sum, i) => sum + (i.cost!), 0) - 140000000; // Subtract base license if factored into year-by-year logic separately

                const concertRevBase = concertMaster.revenueItems.reduce((sum, i) => sum + (i.price! * i.qty!), 0);
                const concertTicketBase = concertMaster.revenueItems.filter(i => i.category === 'Tickets').reduce((sum, i) => sum + (i.price! * i.qty!), 0);
                const concertSponsorBase = concertMaster.revenueItems.filter(i => i.category === 'Sponsorship').reduce((sum, i) => sum + (i.price! * i.qty!), 0);
                const concertMerchBase = concertMaster.revenueItems.filter(i => i.category === 'Merch').reduce((sum, i) => sum + (i.price! * i.qty!), 0);

                // New logic: Merchandise Production Cost + Agency Commission
                const concertMerchProductionCost = concertMaster.revenueItems.filter(i => i.category === 'Merch').reduce((sum, i) => sum + (i.cost! * i.qty!), 0);
                const concertArtistCommission = Math.round(concertMerchBase * 0.07);

                // Update dynamic items in master for display
                const merchProdItem = concertMaster.expenseItems.find(i => i.id === 'e_merch_prod');
                if (merchProdItem) merchProdItem.cost = concertMerchProductionCost;

                const commItem = concertMaster.expenseItems.find(i => i.id === 'e_artist_comm');
                if (commItem) commItem.cost = concertArtistCommission;

                const concertExpenseBase = concertMaster.expenseItems.reduce((sum, i) => sum + (i.cost!), 0);

                // Update yearData (specifically 2027/2028)
                newFinancialData.forEach((yearData) => {
                    const year = yearData.year;

                    if (year === 2027) {
                        yearData.revenues.annualConcert.value = concertTicketBase;
                        yearData.revenues.feSponsorship.value = concertSponsorBase;
                        yearData.revenues.merchandise.value = concertMerchBase;
                        yearData.cogs.concertCost.value = concertExpenseBase;
                    }

                    if (year >= 2028) {
                        const infl = 1 + globalVars.marketingInflation;
                        yearData.revenues.feTicketSales.value = raceTicketOnlyBase - raceEbDiscountBase;
                        yearData.revenues.feSponsorship.value = raceSponsorBase;
                        yearData.revenues.merchandise.value = raceOnSiteBase + concertMerchBase;

                        // License dynamic
                        const rampUpMultiplier = year === 2028 ? 1 : year === 2029 ? 1.0625 : 1.125;
                        yearData.cogs.feLicense.value = Math.round(globalVars.feLicenseTarget * rampUpMultiplier * globalVars.exchangeRateEurTwd);

                        // Ops dynamic
                        yearData.cogs.eventOps.value = Math.round(raceExpenseBase * (year === 2028 ? 1 : 1.05));
                        yearData.cogs.concertCost.value = concertExpenseBase;
                    }
                });

                return { financialData: newFinancialData };
            }),

            resetToDefault: () => {
                const initialStore = (useStore.getState() as any); // Access initial values if needed, but we define them here
                set({
                    taxConfig: DEFAULT_TAX_CONFIG,
                    globalVars: DEFAULT_GLOBAL_VARS,
                    financialData: JSON.parse(JSON.stringify(INITIAL_DATA)),
                    ticketData: JSON.parse(JSON.stringify(INITIAL_TICKET_DATA)),
                    sponsorshipData: JSON.parse(JSON.stringify(INITIAL_SPONSORSHIP_DATA)),
                    raceMaster: {
                        revenueItems: [
                            { id: 't_paddock', name: 'Paddock Club (頂級款待)', qty: 60, price: 65000, category: 'Tickets', note: '含 Pit Walk、車手餐敘、專屬露台' },
                            { id: 't_vip', name: 'VIP 貴賓席 (企業包廂)', qty: 200, price: 38000, category: 'Tickets', note: '專屬包廂、精緻餐飲、獨立入場通道' },
                            { id: 't_grand_a', name: 'Grandstand A (主看台)', qty: 6000, price: 6500, category: 'Tickets', note: '起跑線/維修區直擊，賽事氣氛核心' },
                            { id: 't_grand_b', name: 'Grandstand B (副看台)', qty: 7000, price: 4800, category: 'Tickets', note: '位於第一彎 (T1)，觀看超車激戰' },
                            { id: 't_grand_c', name: 'Grandstand C (技術彎)', qty: 11000, price: 3600, category: 'Tickets', note: '分佈在 T11-T13，票量最大之基石' },
                            { id: 't_ga', name: 'GA 嘉年華 (草地)', qty: 6600, price: 1480, category: 'Tickets', note: '入門狂歡：降價拉人氣，鎖定家庭客與學生' },
                            { id: 's_title', name: 'Title Sponsor (冠名)', qty: 1, price: 80000000, category: 'Sponsorship', note: 'Motivibes Taiwan E-Prix' },
                            { id: 's_plat', name: 'Platinum Partner', qty: 4, price: 15000000, category: 'Sponsorship', note: '官方計時/電信/物流/銀行' },
                            { id: 's_gold', name: 'Gold Partner', qty: 6, price: 8000000, category: 'Sponsorship', note: '汽車品牌/科技業' },
                            { id: 's_silver', name: 'Silver Supplier', qty: 10, price: 2000000, category: 'Sponsorship', note: '在地供應商' },
                            { id: 'r_fnb', name: 'F&B 餐飲攤位租金', qty: 50, price: 100000, category: 'Merch', note: '美食市集招商' },
                            { id: 'r_merch', name: 'FE 官方商品 (直營)', qty: 1, price: 20000000, category: 'Merch', note: '車隊服飾/模型' },
                            { id: 'r_sim', name: 'Sim Racing 模擬器體驗', qty: 2000, price: 500, category: 'Merch', note: '付費體驗' },
                        ],
                        expenseItems: [
                            { id: 'e_license', name: 'FE Host City License', cost: 140000000, category: 'License', note: '目標 3.2M EUR (約 1.12 億 TWD)' },
                            { id: 'e_barrier', name: '賽道護欄租賃 (Overlay)', cost: 18000000, category: 'Track Ops', note: 'Tecpro & Concrete Blocks' },
                            { id: 'e_fence', name: 'Debris Fencing (Overlay)', cost: 10000000, category: 'Track Ops', note: 'FIA 認證防護網' },
                            { id: 'e_civil', name: '賽道土木優化 (Overlay)', cost: 10000000, category: 'Track Ops', note: '路緣石/維修區鋪面' },
                            { id: 'e_temp_box', name: 'Pit Building 擴建 (Overlay)', cost: 12000000, category: 'Track Ops', note: '車庫與媒體中心內裝' },
                            { id: 'e_grandstand', name: '臨時看台架設 (Grandstands)', cost: 21000 * 3000, category: 'Track Ops', note: '扣除固定席，需外搭2.1萬席鷹架 ($3k/席)' },
                            { id: 'e_power', name: '綠能電力系統 (Generators)', cost: 12000000, category: 'Track Ops', note: '生物燃料發電機 (獨立項目)' },
                            { id: 'e_hotel', name: '官方差旅住宿 (Official Hotels)', cost: 1000 * 6000, category: 'Logistics', note: '1000晚每晚6000的五星飯店' },
                            { id: 'e_shuttle', name: '交通接駁車隊 (Shuttle)', cost: 3000000, category: 'Logistics', note: '飯店至賽道專屬巴士' },
                            { id: 'e_cat_vip', name: 'Paddock餐飲與活動成本', cost: 60 * 12000, category: 'Hospitality', note: '車手餐敘/頂級餐飲 ($12k/人)' },
                            { id: 'e_cat_box', name: 'VIP 貴賓席餐飲', cost: 200 * 5000, category: 'Hospitality', note: '精緻餐飲服務 ($5k/人)' },
                            { id: 'e_vip_dec', name: '貴賓區裝潢佈置', cost: 3000000, category: 'Hospitality', note: '傢俱租賃與花藝' },
                            { id: 'e_marshal', name: '專業賽道官員 (Marshals)', cost: 6000000, category: 'Staff', note: 'FIA 認證裁判與救援隊 (機票/津貼)' },
                            { id: 'e_security', name: '維安與交通管制 (Security)', cost: 5000000, category: 'Staff', note: '外聘保全公司與義交' },
                            { id: 'e_temp_staff', name: '工讀生與現場人力 (Event Staff)', cost: 3000000, category: 'Staff', note: '驗票/引導/清潔 (400人 x 3天)' },
                            { id: 'e_logistics', name: '本地物流與吊車', cost: 4000000, category: 'Ops', note: '機場-賽道卡車 (Local Trucking)' },
                            { id: 'e_clean', name: '賽後清潔與廢棄物 (Cleaning)', cost: 2000000, category: 'Ops', note: '賽後復原' },
                            { id: 'e_mkt_race', name: '賽事行銷與廣告', cost: 8000000, category: 'Marketing', note: '戶外看板/數位投放' },
                            { id: 'e_pr_event', name: 'City Takeover 活動', cost: 2000000, category: 'Marketing', note: '賽前路演 (Roadshow)' },
                        ]
                    },
                    concertMaster: {
                        revenueItems: [
                            { id: 't_vvip', name: 'VVIP-A Paddock Club', qty: 600, price: 12800, category: 'Tickets', note: '頂級貴賓觀賽 (4.3%)' },
                            { id: 't_vip_bund', name: 'VIP Bundle 套票 (秒殺區)', qty: 3000, price: 8800, category: 'Tickets', note: '含彩排+平面座位 (14.9%)' },
                            { id: 't_vip_flr', name: 'VIP 平面搖滾特區', qty: 2000, price: 6800, category: 'Tickets', note: '僅觀賽 (7.7%)' },
                            { id: 't_ga1', name: 'GA-1 看台前排 (視野王者)', qty: 10000, price: 5800, category: 'Tickets', note: 'L2 前排 (32.6%)' },
                            { id: 't_ga2', name: 'GA-2 看台後排 (大眾區)', qty: 10000, price: 4200, category: 'Tickets', note: 'L2/L3 後排 (23.6%)' },
                            { id: 't_ga3', name: 'GA-3 看台 (學生區)', qty: 8000, price: 2800, category: 'Tickets', note: 'L4 看台 (12.6%)' },
                            { id: 't_l5', name: 'Entry L5 看台 (親民票)', qty: 4200, price: 1800, category: 'Tickets', note: 'L5 看台 (4.3%)' },
                            { id: 'm_stick', name: '中控應援手燈 (Light Stick)', qty: 8000, price: 1280, cost: 350, category: 'Merch', note: '現金流之王 (Cash Cow)' },
                            { id: 'm_easy', name: '公仔悠遊卡 (EasyCard)', qty: 5000, price: 1280, cost: 300, category: 'Merch', note: '萌獸公仔造型' },
                            { id: 'm_blind', name: '盲包小卡 (Blind Pack)', qty: 20000, price: 250, cost: 15, category: 'Merch', note: '暴利冠軍 (94% Margin)' },
                            { id: 'm_tee', name: '賽車短 T (Oversized)', qty: 6000, price: 1280, cost: 320, category: 'Merch', note: '潮流版型' },
                            { id: 'm_jacket', name: '防風外套 (Team Manager)', qty: 1000, price: 3680, cost: 1200, category: 'Merch', note: '車隊經理款' },
                            { id: 'm_cap', name: '復古老帽 (Vintage Cap)', qty: 3000, price: 980, cost: 250, category: 'Merch', note: '水洗棉材質' },
                            { id: 'm_tag', name: '異形名牌 (含刻字)', qty: 3000, price: 450, cost: 80, category: 'Merch', note: '隱形冠軍 (連帶銷售)' },
                            { id: 'm_key_r', name: '機車鑰匙圈 (軟膠)', qty: 6000, price: 380, cost: 60, category: 'Merch', note: '高毛利小物' },
                            { id: 'm_key_w', name: '汽車鑰匙扣 (編織)', qty: 3000, price: 580, cost: 100, category: 'Merch', note: '' },
                            { id: 'm_towel', name: '運動毛巾 (限定版)', qty: 5000, price: 580, cost: 120, category: 'Merch', note: '' },
                            { id: 'm_helm', name: '限量安全帽 (3/4罩)', qty: 800, price: 3680, cost: 1500, category: 'Merch', note: '品牌門面 (Brand Builder)' },
                            { id: 'm_bag', name: '環保袋 & 貼紙組', qty: 9000, price: 220, cost: 40, category: 'Merch', note: '湊單神器' },
                            { id: 's_title', name: '演唱會冠名 (Title)', qty: 1, price: 12000000, category: 'Sponsorship', note: '獨立於賽事之冠名' },
                            { id: 's_co', name: '聯名贊助 (Co-Sponsor)', qty: 8, price: 3500000, category: 'Sponsorship', note: '指定合作夥伴' },
                        ],
                        expenseItems: [
                            { id: 'e_artist_h', name: 'Headliner 唱酬 (Fee Only)', cost: 38000000, category: 'Talent', note: '3800萬 (韓流天團等級)' },
                            { id: 'e_artist_l', name: '暖場嘉賓 (Support)', cost: 2000000, category: 'Talent', note: '本土藝人' },
                            { id: 'e_prod_stage', name: '舞台與硬體 (Stage/AV)', cost: 20000000, category: 'Production', note: '含燈光音響視訊' },
                            { id: 'e_flight_biz', name: '藝人商務艙機票 (20人)', cost: 20 * 40000, category: 'Logistics', note: '台北-首爾 (推估 $4萬/人)' },
                            { id: 'e_flight_eco', name: '團隊經濟艙機票 (30人)', cost: 30 * 15000, category: 'Logistics', note: '台北-首爾 (推估 $1.5萬/人)' },
                            { id: 'e_accom', name: '全團住宿 (50人 x 3晚)', cost: (20 * 10000 * 3) + (30 * 4000 * 3), category: 'Logistics', note: '五星級 + 商務旅館' },
                            { id: 'e_hospitality', name: '安保交通餐飲 (Hospitality)', cost: 700000, category: 'Logistics', note: '三天落地接待預算' },
                            { id: 'e_venue_rent', name: '活動日保底租金', cost: 2100000, category: 'Venue', note: '08-24時' },
                            { id: 'e_venue_setup', name: '進撤場租金 (14天)', cost: 11760000, category: 'Venue', note: '壓力測試工期' },
                            { id: 'e_venue_ac', name: '空調與水電 (Utilities)', cost: 4500000, category: 'Venue', note: '含彩排日' },
                            { id: 'e_venue_prot', name: '草皮保護與復原', cost: 3000000, category: 'Venue', note: '鋪設與清潔' },
                            { id: 'e_ops_staff', name: '人力與維安 (Staff)', cost: 3500000, category: 'Operations', note: '工讀生+保全' },
                            { id: 'e_traffic_plan', name: '交通維護計畫撰寫費 (Traffic Plan)', cost: 600000, category: 'Operations', note: '市政府審查必備' },
                            { id: 'e_traffic_exec', name: '交維執行與設施 (Traffic Execution)', cost: 400000, category: 'Operations', note: '義交/腳管人員+路牌製作' },
                            { id: 'e_doc', name: '官方影像紀錄和快剪 (Official Documentation)', cost: 800000, category: 'Operations', note: '全程攝錄影+快剪' },
                            { id: 'e_mkt', name: '行銷與公關 (Marketing)', cost: 5000000, category: 'Marketing', note: '含廣告投放' },
                            { id: 'e_car_freight', name: '賽車運費', cost: 4500000, category: 'Logistics', note: '賽車與零組件海空運' },
                            { id: 'e_merch_prod', name: '商品製作成本', cost: 0, category: 'Merch', note: '依銷量動態計算' },
                            { id: 'e_artist_comm', name: '藝人經紀公司分潤 (7%)', cost: 0, category: 'Talent', note: '商品銷售額之 7%' },
                            { id: 'e_must', name: '公播權利金 (MUST)', cost: 2000000, category: 'Admin', note: '概估' },
                        ]
                    }
                });
                get().recalculateFinancials();
            },

        }),
        {
            name: 'motivibes-dashboard-storage-v7',
        }
    )
);
