(function () {
  "use strict";

  // Complete English -> Korean (한국어) dictionary for all pages of Woojin Automotive India
  const KO = {
    "Woojin Automotive India | Tier-1 Automotive Components Manufacturer": "우진 오토모티브 인디아 | 글로벌 1차 협력사 자동차 부품 제조기업",
    "About Woojin Automotive India | Company History": "회사 소개 및 연혁 | 우진 오토모티브 인디아",
    "Certifications | Woojin Automotive India": "인증 현황 | 우진 오토모티브 인디아",
    "Awards & Appreciations | Woojin Automotive India": "수상 및 인증 감사 | 우진 오토모티브 인디아",
    "Contact Woojin Automotive India | Enquiries": "문의하기 | 우진 오토모티브 인디아",
    "Corporate Social Responsibility (CSR) | Woojin Automotive India": "사회공헌 | 우진 오토모티브 인디아",
    "Electric Vehicle Components | Woojin Automotive India": "전기차 부품 | 우진 오토모티브 인디아",
    "Environment | Woojin Automotive India": "환경경영 | 우진 오토모티브 인디아",
    "Exhaust Gas Temperature Sensors | Woojin Automotive India": "배기가스 온도 센서 | 우진 오토모티브 인디아",
    "Gallery | Woojin Automotive India": "갤러리 | 우진 오토모티브 인디아",
    "Automotive Glow System | Woojin Automotive India": "자동차 글로우 시스템 | 우진 오토모티브 인디아",
    "Glow Control Unit (GRU) | Woojin Automotive India": "글로우 컨트롤 유닛 | 우진 오토모티브 인디아",
    "Automotive Oxygen Sensors | Woojin Automotive India": "자동차 산소 센서 | 우진 오토모티브 인디아",
    "Piston Assembly & Piston Pin | Woojin Automotive India": "피스톤 어셈블리 및 피스톤 핀 | 우진 오토모티브 인디아",
    "Quality | Woojin Automotive India": "품질경영 | 우진 오토모티브 인디아",
    "Safety & Health | Woojin Automotive India": "안전보건경영 | 우진 오토모티브 인디아",
    "Automotive Spark Plugs | Woojin Automotive India": "자동차 스파크 플러그 | 우진 오토모티브 인디아",
    "Vision & Strategy | Woojin Automotive India": "비전 및 전략 | 우진 오토모티브 인디아",
    "Home": "홈",
    "About us": "회사소개",
    "Overview": "개요",
    "History": "연혁",
    "Vision & Strategy": "비전 및 전략",
    "Customers": "주요 고객사",
    "Network": "글로벌 네트워크",
    "Award & Appreciations": "수상 및 인증",
    "Awards & Appreciations": "수상 및 인증",
    "Products": "제품소개",
    "OUR PRODUCTS": "주요 제품",
    "Automotive Components": "자동차 부품",
    "Powertrain": "파워트레인",
    "Components": "부품",
    "Powertrain Components": "파워트레인 부품",
    "Spark Plug": "스파크 플러그",
    "Glow system": "글로우 시스템",
    "Glow System": "글로우 시스템",
    "Exhaust Gas Temp Sensor": "배기가스 온도 센서",
    "Oxygen Sensor": "산소 센서",
    "Oxygen Sensors": "산소 센서",
    "Piston Assembly & Pin": "피스톤 어셈블리 & 핀",
    "Electric Vehicle": "전기차",
    "Electric Vehicle Components": "전기차 부품",
    "Power Relay Assembly (PRA)": "파워 릴레이 어셈블리",
    "High Voltage Relay": "고전압 릴레이",
    "Thermal Pad": "열전도 패드",
    "Gap Filler": "갭 필러",
    "Motor Temperature Sensor": "구동 모터 온도 센서",
    "Hydrogen Vehicle": "수소차",
    "Hydrogen Vehicle Components": "수소차 부품",
    "Hydrogen Detection Sensor": "수소 누출 감지 센서",
    "Hydrogen Pressure Sensor": "수소 압력 센서",
    "Coolant Heater": "냉각수 히터",
    "Sustainability": "지속가능경영",
    "Quality": "품질경영",
    "Environment": "보호하고",
    "Safety & Health": "안전보건",
    "CSR": "사회공헌",
    "Contact Us": "문의하기",
    "IATF Certified": "국제품질인증 기업",
    "IATF 16949": "국제자동차품질표준 16949",
    "English": "English",
    "한국어": "한국어",
    "Global Technology. Local Manufacturing. Trusted Quality.": "글로벌 기술력. 인도 현지 생산. 신뢰할 수 있는 품질.",
    "20 Years": "20년",
    "of Growing with": "인도 자동차 산업과 함께",
    "India’s Automotive Industry.": "성장해 온 신뢰의 발자취.",
    "India's Automotive Industry.": "인도 자동차 산업과 함께",
    "No. S-65, 5th Cross Road, SIPCOT Industrial Park, Pillaipakkam, Vengadu Village, Sriperumbudur Taluk, Kanchipuram District": "인도 타밀나두주 칸치푸람 스리페룸부두르 벵가두 필라이파캄 시프코트 산업단지 제5교차로 에스-65",
    "Our Location": "오시는 길",
    "Copyright ©": "저작권 ©",
    "Woojin Automotive India Pvt Ltd. All Rights Reserved.": "우진 오토모티브 인디아 유한회사. 모든 권리 보유.",
    "IATF 16949 Certified Manufacturer": "국제자동차품질표준 16949 인증 제조기업",
    "20 Years of Growing with": "인도 자동차 산업과 함께 성장한 20년,",
    "Building a Future of Trust.": "더 큰 신뢰의 미래를 만들어 갑니다.",
    "Rooted in India, Driven by Quality, Growing Together. Corporate Introduction For 20 years, Woojin Automotive India has grown alongside India's automotive industry. Combining global technology with local manufacturing expertise, we deliver high-quality automotive components and reliable supply solutions. Through continuous improvement and strong customer partnerships, we are committed to building a better future together": "인도에 뿌리를 두고 품질로 나아가며 함께 성장합니다. 지난 20년간 우진 오토모티브 인디아는 인도 자동차 산업과 함께 발전해 왔습니다. 글로벌 기술력과 현지 제조 역량을 결합하여 고품질 자동차 부품과 안정적인 공급 솔루션을 제공하며, 지속적인 혁신과 견고한 고객 파트너십을 통해 더 나은 미래를 함께 만들어 가겠습니다.",
    "Woojin Automotive India": "우진 오토모티브 인디아",
    "Engineering Quality. Building Trust.": "품질 기술력. 신뢰 구축.",
    "60 Years of Korean Expertise,": "60년 한국의 기술력으로,",
    "Growing Together in India's Automotive Industry.": "인도 자동차 산업과 함께 성장합니다.",
    "Explore Our": "우진의",
    "Precision ignition technology for efficient combustion and reliable engine performance.": "효율적인 연소와 안정적인 엔진 성능을 위한 정밀 점화 기술.",
    "Reliable diesel engine starting technology for stable combustion and reduced emissions.": "안정적인 연소와 배기가스 저감을 실현하는 디젤 엔진 시동 기술.",
    "Advanced oxygen sensing for optimal engine performance and reduced emissions.": "최적의 엔진 성능과 배기가스 저감을 위한 첨단 산소 감지 기술.",
    "Exhaust Gas Temperature Sensor": "배기가스 온도 센서",
    "Advanced temperature monitoring for optimal engine performance and emission control..": "최적의 엔진 성능과 배출가스 제어를 위한 고정밀 온도 모니터링.",
    "Piston Assembly": "피스톤 어셈블리",
    "Engineered for efficient power transmission and lasting engine performance.": "효율적인 동력 전달과 뛰어난 내구성을 위해 설계된 정밀 부품.",
    "OUR CORE DIVISIONS": "핵심 사업 부문",
    "Woojin is a company specializing in": "우진은",
    "automotive components.": "자동차 부품 전문 기업입니다.",
    "Engineering for Performance": "고성능 파워트레인 엔지니어링",
    "Reliable Combustion": "안정적 연소 기술",
    "Powering Sustainable Future": "지속가능한 미래 모빌리티 동력",
    "Clean Energy Mobility": "클린 에너지 모빌리티",
    "Zero Emission Innovation": "무공해 친환경 혁신",
    "Green Hydrogen Tech": "그린 수소 모빌리티 기술",
    "Corporate Blueprint": "기업 청사진",
    "Vision & Strategic Management": "비전 및 전략 경영",
    "To become a globally trusted automotive technology partner through innovation, quality, digital transformation and operational excellence.": "기술 혁신, 품질 경쟁력, 디지털 전환 및 운영 탁월성을 바탕으로 글로벌 시장에서 신뢰받는 자동차 기술 파트너로 도약합니다.",
    "Our Vision": "우리의 비전",
    "Global-Oriented": "글로벌 지향",
    "Global manufacturing and automotive components development.": "글로벌 제조 역량 및 자동차 부품 기술 개발",
    "Customer-Oriented": "고객 중심",
    "Building long-term trust with OEM partners across India.": "인도 전역 완성차 파트너사와의 장기적 신뢰 구축",
    "Productivity-Oriented": "생산성 지향",
    "Data-driven operations and world-class manufacturing efficiency.": "데이터 기반 운영 및 세계 최고 수준의 제조 효율성",
    "Our Strategies": "핵심 전략",
    "Digital Process": "디지털 프로세스",
    "Standardization / Automation": "표준화 / 자동화",
    "5S Implementation": "5대 현장정리 활동 정착",
    "System Level-Up": "시스템 고도화",
    "Quality Competitiveness": "품질 경쟁력 강화",
    "Supply Chain Management": "공급망 관리 최적화",
    "Benchmark Best Practices": "글로벌 우수 사례 벤치마킹",
    "Our Core Values": "핵심 가치",
    "Creating Value for Society Through Continuous Growth, Innovation and Excellence.": "지속적인 성장과 혁신, 탁월함을 통해 사회적 가치를 창출합니다.",
    "Corporate": "기업 가치",
    "Customer": "고객 가치",
    "Performance": "성과 창출",
    "Customer Focus": "고객 중심",
    "Durability": "내구성",
    "Competitiveness": "경쟁력",
    "Management": "경영 혁신",
    "Development": "기술 개발",
    "Operations": "운영 효율",
    "Practices": "현장 실천",
    "Eliminate Waste (Muda)": "낭비 제거",
    "Our Customers": "주요 고객사",
    "Key Customers in India": "인도 내 주요 고객사",
    "Trusted by Leading Global": "글로벌 선도",
    "OEMs": "완성차 제조사가 신뢰하는 파트너",
    "Woojin Automotive India supplies engine and ignition components for major customers in India.": "우진 오토모티브 인디아는 인도 내 주요 완성차 업체에 엔진 및 점화 부품을 공급하고 있습니다.",
    "Hyundai Motor India": "현대자동차 인도법인",
    "Chennai": "첸나이",
    "Pune": "푸네",
    "Kia India": "기아 인도법인",
    "Anantapur (AP)": "아난타푸르 (안드라프라데시)",
    "Anantapur": "아난타푸르",
    "Hyundai Mobis India": "현대모비스 인도법인",
    "Automotive Business": "자동차 부품 사업 비중",
    "Customer Plant (OEM)": "고객사 공장",
    "Location (Plant / City)": "위치 (공장 / 도시)",
    "Major Customer Distribution": "주요 고객사별 공급 비중",
    "Direct Tier-1 supply share across key OEM partners.": "주요 완성차 파트너사 대상 1차 협력사 직접 공급 비율입니다.",
    "Hyundai Motor India (HMI): 71.9%": "현대자동차 인도법인: 71.9%",
    "Kia India (KIN): 23.5%": "기아 인도법인: 23.5%",
    "Hyundai MOBIS: 4.6%": "현대모비스: 4.6%",
    "Hyundai Motor India (71.9%)": "현대자동차 인도법인 (71.9%)",
    "Kia India (23.5%)": "기아 인도법인 (23.5%)",
    "Hyundai MOBIS (4.6%)": "현대모비스 (4.6%)",
    "(HMIL)": "(현대자동차 인도법인)",
    "(KIN / Mobis)": "(기아 / 현대모비스)",
    "Chat with Woojin Automotive India": "우진 오토모티브 인디아 상담",
    "Welcome to": "우진 오토모티브 인디아에",
    "Woojin Automotive India!": "오신 것을 환영합니다!",
    "How can we help you with our automotive components?": "자동차 부품에 대해 무엇이든 문의해 주세요.",
    "Type your message...": "메시지를 입력하세요...",
    "Send via WhatsApp": "왓츠앱으로 전송",
    "Established 2006": "2006년 설립",
    "Overview & Corporate History": "기업 개요 및 연혁",
    "Established in 2006, Woojin Automotive India Pvt. Ltd. has grown alongside India's automotive industry for 20 years. We specialize in engine-related sensors and ignition components, while expanding into electric vehicle (EV) components. With global technology and local manufacturing expertise, we are committed to delivering high-quality products, reliable supply, and long-term customer trust.": "2006년에 설립된 우진 오토모티브 인디아 유한회사는 지난 20년간 인도 자동차 산업과 함께 성장해 왔습니다. 엔진용 센서 및 점화 부품을 전문으로 생산하며 전기차 및 친환경 부품 분야로 사업 영역을 확장하고 있습니다. 글로벌 기술력과 현지 제조 역량을 바탕으로 고품질 제품, 안정적인 공급, 장기적인 고객 신뢰를 실현하고 있습니다.",
    "Company Overview": "회사 개요",
    "Built on Quality, Driven by Innovation": "품질에 기반하고 혁신으로 나아가는 기업",
    "Strategic Manufacturing Base": "전략적 생산 거점",
    "Located in SIPCOT Industrial Park, Pillaipakkam, Tamil Nadu, Woojin Automotive India operates a local manufacturing facility to ensure reliable production and supply.": "타밀나두주 필라이파캄 시프코트 산업단지에 위치한 현지 생산 공장을 운영하여 안정적인 제조 및 적기 공급 체계를 갖추고 있습니다.",
    "Automotive Component Expertise": "자동차 부품 전문 기술력",
    "Specializing in engine-related sensors, ignition components, and automotive parts, we deliver consistent quality through global technology and local manufacturing expertise.": "엔진 관련 센서, 점화 부품 및 핵심 자동차 부품을 전문으로 생산하며 글로벌 기술과 현지 생산 노하우로 균일한 고품질 제품을 제공합니다.",
    "EV & Future Mobility": "전기차 및 미래 모빌리티",
    "Expanding into electric vehicle (EV) components, including silicone potting materials and thermal management solutions, to support the future of sustainable mobility.": "실리콘 포팅재 및 열관리 솔루션을 포함한 전기차 부품으로 사업을 확장하며 지속가능한 미래 모빌리티 시대를 선도합니다.",
    "Global Network": "글로벌 네트워크",
    "Manufacturing bases in India and strong global partnerships for advanced automotive components.": "인도 내 생산·물류 거점과 한국 핵심 파트너사들과의 강력한 글로벌 협력 네트워크를 구축하고 있습니다.",
    "India Locations": "인도 내 사업장 및 물류 거점",
    "INDIA": "인도",
    "Manufacturing Plant and India Headquarters": "인도 생산 공장 및 본사",
    "Andhra Pradesh": "안드라프라데시",
    "Elias W/H (Warehouse)": "엘리아스 물류창고",
    "GLOVIS W/H (Warehouse)": "글로비스 물류창고",
    "Global Connections": "글로벌 협력 파트너 (한국)",
    "KOREA": "대한민국",
    "Piston rings, cylinder liners, and engine components manufacturing.": "피스톤 링, 실린더 라이너 및 엔진 부품 제조",
    "Piston rings and cylinder liners.": "피스톤 링 및 실린더 라이너 제조",
    "A 20-Year Journey": "20년의 성장 여정",
    "of Growth and Trust": "신뢰와 도약의 역사",
    "Celebrating 20 years of growth in India's automotive industry.": "인도 자동차 산업과 함께한 우진의 20년 발자취입니다.",
    "Foundation Phase": "기반 구축기",
    "Dec 2006": "2006년 12월",
    "Established Woojin Automotive India Pvt. Ltd.": "우진 오토모티브 인디아 유한회사 설립",
    "Sep 2007": "2007년 9월",
    "Started factory construction.": "현지 공장 착공",
    "Mar 2008": "2008년 3월",
    "Completed factory construction.": "현지 공장 준공",
    "Dec 2009": "2009년 12월",
    "Began supplying Epsilon engine oxygen sensors to Hyundai Motor India.": "현대자동차 인도법인 입실론 엔진 산소 센서 공급 개시",
    "Growth Phase": "성장 도약기",
    "Aug 2013": "2013년 8월",
    "Started supplying Kappa engine piston pins to Hyundai.": "현대자동차 카파 엔진 피스톤 핀 공급 개시",
    "Sep 2013": "2013년 9월",
    "Began supplying U2 engine EURO 4/5 glow plugs.": "유투 엔진 유로 4/5 글로우 플러그 공급 개시",
    "Nov 2013": "2013년 11월",
    "Expanded piston pin supply to Epsilon engines.": "입실론 엔진으로 피스톤 핀 공급 확대",
    "Expansion & Quality Excellence Phase": "사업 확장 및 품질 고도화기",
    "Jun 2017": "2017년 6월",
    "Began supplying Kappa 1.2L plated piston assemblies to Hyundai.": "현대자동차 카파 1.2리터 도금 피스톤 어셈블리 공급 개시",
    "Sep 2018": "2018년 9월",
    "Began supplying Epsilon 1.0L engine spark plugs to Hyundai.": "현대자동차 입실론 1.0리터 엔진 스파크 플러그 공급 개시",
    "Aug - Nov 2019": "2019년 8월~11월",
    "Obtained IATF 16949 and ISO 45001 certifications.": "국제자동차품질표준 16949 및 안전보건표준 45001 인증 취득",
    "Dec 2020": "2020년 12월",
    "Achieved KRW 20 billion in sales.": "연 매출 200억 원 달성",
    "Dec 2022": "2022년 12월",
    "Achieved KRW 30 billion in sales.": "연 매출 300억 원 달성",
    "New Era & Future Growth Phase": "신성장 및 미래 도약기",
    "Dec 2023": "2023년 12월",
    "Achieved KRW 40 billion in sales.": "연 매출 400억 원 달성",
    "Nov 2024": "2024년 11월",
    "Expanded product supply to Hyundai Pune.": "현대자동차 푸네 공장 공급 확대",
    "Jun 2025": "2025년 6월",
    "Established a local warehouse in Pune to support HMI operations.": "현대자동차 인도법인 지원을 위한 푸네 현지 물류창고 설립",
    "Apr 2026": "2026년 4월",
    "Relocated to a company-owned factory in SIPCOT Pillaipakkam.": "시프코트 필라이파캄 자가 신축 공장으로 이전",
    "Relocated the factory.": "공장 이전 완료",
    "OVERVIEW": "기업 개요",
    "CEO Message": "대표이사 인사말",
    "Woojin has been continuing to develop our manufacturing competitiveness and sales growth to keep up with": "우진은 자동차 부품 전문 기업으로서 자동차 산업의 글로벌화 흐름에 발맞추어",
    "the globalization of the automotive industry as a company specializing in automotive parts.": "제조 경쟁력과 매출 성장을 지속적으로 발전시켜 왔습니다.",
    "We are fulfilling our social responsibilities under the management philosophy of “Serve to society through growth": "우리는 ‘기업의 성장을 통해 사회에 공헌한다’는 경영이념 아래 사회적 책임을 다하고 있으며,",
    "of company”. We have been trying to make efforts to be a “With Attractive Woojin” to proceed to a new 100-year company": "항상 배우고 실천하며 변화를 두려워하지 않는 열정적인 태도로",
    "with always trying to learn, practicing what we knows and having an passionate attitude to work but not afraid of change.": "새로운 100년 기업을 향해 나아가는 ‘매력적인 우진’이 되고자 노력하고 있습니다.",
    "Woojin will grow into a data-based manufacturing industry of technological innovation without fear of failure amid": "우진은 급변하는 환경 속에서도 실패를 두려워하지 않는 기술 혁신을 통해",
    "rapid environmental changes.": "데이터 기반의 제조 기업으로 성장해 나갈 것입니다.",
    "As the automobile industry changes, we are spurring the development of eco-friendly products such as electric and": "자동차 산업의 패러다임 변화에 따라 전기차 및 대체 연료 부품 등 친환경 제품 개발에 박차를 가하여",
    "alternative fuel products to provide the best quality and technology and we will do our best to become a company that": "최고의 품질과 기술을 제공하고,",
    "opens a new future.": "새로운 미래를 여는 기업이 되도록 최선을 다하겠습니다.",
    "Woojin Industry CEO": "우진공업 대표이사",
    "President Ryu Si-Hyuck": "류시혁 사장",
    "Global Compliance": "글로벌 표준 준수",
    "Quality Certifications & Standards": "품질 인증 및 국제 표준",
    "Our unwavering dedication to world-class tier-1 manufacturing excellence is backed by internationally recognized quality, environmental, and safety accreditations.": "세계 최고 수준의 1차 협력사 제조 역량을 향한 우진의 변함없는 노력은 국제적으로 공인된 품질·환경·안전 인증을 통해 입증되고 있습니다.",
    "Accredited Excellence": "공인된 품질 우수성",
    "Our International Accreditations": "보유 국제 인증 현황",
    "Automotive Quality System": "자동차 품질경영시스템",
    "IATF 16949:2016": "국제자동차품질표준 16949:2016",
    "Specifies the quality management system requirements for automotive production and service part organizations, ensuring total defect prevention and supply chain reliability.": "자동차 생산 및 서비스 부품 조직을 위한 품질경영시스템 표준으로, 철저한 불량 예방과 공급망 신뢰성을 보장합니다.",
    "Defect Escape Zero Protocol": "불량 유출 제로 프로토콜",
    "Strict Process Control": "엄격한 공정 관리",
    "OEM Tier-1 Standard Compliance": "완성차 1차 협력사 표준 완벽 준수",
    "Environmental Management": "환경경영시스템",
    "ISO 14001:2015": "국제환경경영표준 14001:2015",
    "Demonstrates our corporate responsibility toward environmental protection by minimizing ecological footprints, managing waste efficiently, and optimizing resource use.": "환경 발자국 최소화, 효율적인 폐기물 관리 및 자원 최적화를 통해 환경 보호에 대한 기업의 책임을 실천합니다.",
    "Sustainable Manufacturing": "지속가능한 친환경 제조",
    "Green Energy Integration": "친환경 에너지 도입",
    "Low-Cost Eco Logistics": "고효율 친환경 물류",
    "Occupational Health & Safety": "안전보건경영시스템",
    "ISO 45001:2018": "국제안전보건표준 45001:2018",
    "Provides a robust framework to protect our 33+ permanent personnel and visitors, fostering a secure, hazard-free workplace environment across our entire facility.": "전 임직원과 방문객을 보호하기 위한 체계적인 안전보건 관리 시스템을 구축하여 사업장 내 무재해·안전 작업 환경을 조성합니다.",
    "Workplace Hazard Prevention": "작업장 유해·위험 요인 예방",
    "Employee Safety Training": "임직원 안전 교육 실시",
    "Ergonomic Plant Standards": "인간공학적 사업장 표준",
    "Commitment to Zero Defects": "무결점 품질을 향한 약속",
    "Every component leaving our SIPCOT Industrial Park plant passes rigorous testing procedures to meet the exact standards demanded by Hyundai Motor India and Kia India.": "시프코트 산업단지 공장에서 출하되는 모든 부품은 현대자동차 인도법인 및 기아 인도법인이 요구하는 엄격한 기준을 충족하기 위해 정밀 검증을 거칩니다.",
    "100% Quality Inspected": "100% 전수 품질 검사",
    "High-Precision Testing": "고정밀 시험 평가",
    "Global OEM Approved": "글로벌 완성차 품질 승인",
    "Recognition & Standards": "수상 및 공인 표준",
    "Excellence & Recognition": "탁월성과 대외 신뢰",
    "Quality Accreditations & OEM Milestones": "국제 품질 인증 및 완성차 주요 성과",
    "Twenty years of reliable Tier-1 automotive manufacturing in India, backed by international quality accreditations and long-term OEM customer trust.": "국제 품질 인증과 오랜 완성차 고객사의 신뢰를 바탕으로 20년간 인도 내 안정적인 1차 협력사 자동차 부품 제조 역량을 이어왔습니다.",
    "Global Automotive Quality": "글로벌 자동차 품질 표준",
    "Certified automotive quality management system recognizing defect prevention, strict process control, and consistent Tier-1 supply reliability.": "불량 예방, 엄격한 공정 관리 및 일관된 1차 협력사 공급 신뢰성을 인정받은 자동차 품질경영시스템 인증입니다.",
    "Zero-Defect Quality Culture": "무결점 품질 문화 정착",
    "Continuous Process Audits": "상시 공정 감사 체계",
    "Global OEM Standard Compliance": "글로벌 완성차 표준 준수",
    "Tier-1 OEM Partnership": "1차 협력사 핵심 파트너십",
    "20 Years in India": "인도 진출 20년",
    "Trusted partner to Hyundai Motor India (Chennai & Pune), Kia India, and Hyundai Mobis India for powertrain, sensor, and EV components.": "현대자동차 인도법인(첸나이·푸네), 기아 인도법인 및 현대모비스 인도법인의 파워트레인·센서·전기차 부품 신뢰 파트너입니다.",
    "On-Time Supply Performance": "적기 납품 성과",
    "Multi-Plant Warehouse Support": "복수 거점 물류창고 지원",
    "Long-Term Customer Trust": "장기적 고객 신뢰 구축",
    "EHS & Sustainability Recognition": "환경·안전보건 및 지속가능성 인증",
    "ISO 14001 & ISO 45001": "국제표준 14001 및 45001",
    "Accredited for responsible environmental management and workplace safety excellence across our SIPCOT Industrial Park manufacturing plant.": "시프코트 산업단지 공장의 책임 있는 환경경영과 우수한 작업장 안전관리 수준을 국제적으로 공인받았습니다.",
    "Eco-Friendly Operations": "친환경 사업장 운영",
    "Safe Workplace Standards": "안전 작업장 표준",
    "Sustainable Growth Commitment": "지속가능한 성장 의지",
    "Committed to World-Class Recognition": "세계적 수준의 품질 신뢰를 이어갑니다",
    "Explore our verified international certifications that support our quality and customer appreciation standards.": "우진의 품질 경쟁력과 고객 만족의 기반이 되는 공인 국제 인증 현황을 확인해 보세요.",
    "View All Certifications": "전체 인증서 보기",
    "Key OEM Customers": "주요 완성차 고객사",
    "Contact Our Team": "담당팀 문의하기",
    "AUTOMOTIVE POWERTRAIN": "자동차 파워트레인",
    "POWERTRAIN COMPONENTS": "파워트레인 부품",
    "Advanced powertrain components and sealing solutions.": "고성능 파워트레인 부품 및 정밀 실링 솔루션",
    "Select a component to view its details.": "부품을 선택하시면 상세 정보를 확인하실 수 있습니다.",
    "Powertrain Overview": "파워트레인 제품 개요",
    "Piston": "피스톤",
    "Piston Pin": "피스톤 핀",
    "Piston &": "피스톤 &",
    "Piston & Piston Pin": "피스톤 & 피스톤 핀",
    "Piston Assembly,": "피스톤 어셈블리,",
    "Precision components for reliable engine performance, applying advanced materials and manufacturing technology.": "첨단 소재와 정밀 제조 기술을 적용하여 안정적인 엔진 성능을 구현하는 핵심 동력 부품입니다.",
    "Explore Specifications": "제품 사양 보기",
    "View Key Benefits": "핵심 장점 보기",
    "High-Strength Alloy": "고강도 합금 소재",
    "OEM Precision Tolerance": "완성차 정밀 공차 준수",
    "Click hotspots or cards to inspect components": "포인트 또는 카드를 클릭하여 각 부품을 확인하세요",
    "01 / CORE": "01 / 핵심 부품",
    "02 / LINK": "02 / 연결 부품",
    "Transmits combustion force to the connecting rod, enabling efficient and durable engine operation.": "연소 압력을 커넥팅 로드로 전달하여 효율적이고 내구성 높은 엔진 구동을 구현합니다.",
    "Connects the piston to the connecting rod, allowing smooth movement and reliable force transmission.": "피스톤과 커넥팅 로드를 연결하여 원활한 작동과 안정적인 동력 전달을 지원합니다.",
    "Piston and piston pin are core engine components that convert combustion pressure into mechanical force and ensure smooth, reliable operation of the engine.": "피스톤과 피스톤 핀은 연소 압력을 기계적 동력으로 변환하여 엔진의 부드럽고 안정적인 작동을 보장하는 핵심 부품입니다.",
    "Key Benefits": "핵심 장점",
    "High Durability": "뛰어난 내구성",
    "High Precision": "초정밀 가공",
    "Surface Coating": "특수 표면 코팅",
    "High Strength & Wear Resistance": "고강도 및 내마모성",
    "Precision Dimension": "정밀 치수 관리",
    "Need detailed product information? Contact our team for confirmed specifications and technical support.": "상세한 제품 사양 및 기술 지원이 필요하시면 우진 담당팀으로 문의해 주세요.",
    "SPARK PLUG": "스파크 플러그",
    "The spark plug is a key component of the internal combustion engine that plays a role in generating flames so that the combustible mixture in the cylinder can be burned in optimal condition.": "스파크 플러그는 내연기관의 핵심 부품으로, 실린더 내 혼합기를 최적의 상태에서 연소시킬 수 있도록 불꽃을 발생시키는 역할을 합니다.",
    "ENGINEERING EXCELLENCE": "엔지니어링 우수성",
    "Advanced Spark Plug Variants": "고성능 스파크 플러그 라인업",
    "Iridium Plugs": "이리듐 플러그",
    "Flagship Model": "주력 모델",
    "This plug has excellent durability, because an iridium alloy chip made from extra-fine new material, is used for the central electrodes and a platinum alloy chip is used for the external electrodes. It also has a high ignitability and helps reduce discharge voltage.": "초미세 신소재로 제작된 이리듐 합금 칩을 중심 전극에, 백금 합금 칩을 접지 전극에 적용하여 내구성이 매우 우수하며 점화성이 높고 방전 전압을 낮추는 데 도움을 줍니다.",
    "Platinum Plugs": "백금 플러그",
    "High Performance": "고성능",
    "This plug excels in durability because a platinum alloy is used for the leading edge of the central electrodes and the external electrodes. In addition, because the central electrodes are thin, the ignitability, starting performance, and acceleration performance are improved.": "중심 전극과 접지 전극 선단에 백금 합금을 적용하여 내구성이 뛰어나며, 중심 전극이 가늘어 점화성, 시동성 및 가속 성능이 향상됩니다.",
    "SPE Iridium Plugs": "특수 이리듐 플러그",
    "Long Life": "초장수명",
    "For further improvement of the ignitability of the conventional iridium plugs, an angular Pt chip is welded to the leading edge of the external electrodes to reduce the size of the covering of the central electrodes, which thereby curbs the flame damping ability and wear of the external electrode. As a result, both high ignitability and long operating life have been realized.": "기존 이리듐 플러그의 점화성을 한층 개선하기 위해 접지 전극 선단에 각형 백금 칩을 용접하여 중심 전극 차폐를 줄였으며, 이를 통해 화염 소염 작용과 접지 전극 마모를 억제하여 높은 점화성과 긴 수명을 동시에 구현했습니다.",
    "Gasoline Engines": "가솔린 엔진용",
    "Service Life": "긴 교체 주기",
    "Enhanced Acceleration": "가속 성능 향상",
    "Improved": "향상된",
    "Fast light off": "빠른 조기 착화",
    "Faster": "더 빠른 응답",
    "Easier": "원활한 시동",
    "Cleaner": "친환경 배기",
    "Lower": "낮은 방전 전압",
    "Long": "장수명 설계",
    "Stable": "안정적 연소",
    "DIESEL POWERTRAIN SYSTEM": "디젤 파워트레인 시스템",
    "GLOW SYSTEM": "글로우 시스템",
    "Glow System is installed in the combustion chamber of a diesel engine to assist in cold start, and recently operates during idling after start, thus reducing emissions by assisting in stable combustion.": "글로우 시스템은 디젤 엔진 연소실에 장착되어 냉간 시동을 보조하며, 시동 후 공회전 구간에서도 작동하여 안정적인 연소와 배출가스 저감에 기여합니다.",
    "Glow Plugs & Control Units": "글로우 플러그 및 제어 유닛",
    "Ceramic Type Glow System": "세라믹 타입 글로우 시스템",
    "Advanced Ceramic": "첨단 세라믹 소재",
    "Ceramic Glow System are manufactured using ceramic heaters, which are composed of \"insulated ceramics\" and \"conducting ceramics\" with the best high-temperature shock resistance, and silicon nitride has good thermal conductivity and high heat resistance temperature. So compared to metal Glow System , it plays a role in stable engine start and idle stability.": "세라믹 글로우 시스템은 내열충격성이 뛰어난 절연 세라믹과 도전 세라믹으로 구성된 세라믹 히터를 사용하며, 질화규소의 우수한 열전도성과 고내열성을 통해 금속 타입 대비 안정적인 시동성과 공회전 안정성을 제공합니다.",
    "High Thermal Conductivity": "우수한 열전도율",
    "Metal Type Glow System": "메탈 타입 글로우 시스템",
    "Durable Alloy": "고내구성 합금",
    "Metal Glow System are manufactured using a metal heater, in which the heating coil and regulating coil are located in a heat-resistant alloy tube, filled with special, highly insulated powders, making it difficult to directly expose the coil to combustion gas and open circuit due to vibration. It also prevents short circuits caused by carbon because carbon is not attached to the coil.": "메탈 글로우 시스템은 내열 합금 튜브 내부에 발열 코일과 제어 코일을 내장하고 특수 고절연 분말을 충진하여 연소 가스에 코일이 직접 노출되거나 진동으로 단선되는 것을 방지하며, 카본 부착으로 인한 단락도 효과적으로 차단합니다.",
    "Vibration & Carbon Resistant": "내진동 및 카본 단락 방지",
    "Glow Control Unit (GCU)": "글로우 컨트롤 유닛",
    "Smart Control": "스마트 제어",
    "GCU is the part that is mounted in the engine room of a diesel engine vehicle. By controlling temperature of the glow plug, it warms the engine and improves cold start-up mobility.": "글로우 컨트롤 유닛은 디젤 차량 엔진룸에 장착되어 글로우 플러그 온도를 정밀 제어함으로써 엔진 예열 및 냉간 시동 성능을 향상시키는 부품입니다.",
    "CAN communication between vehicle side ECU": "차량 전자제어장치와의 고속 통신 지원",
    "Diagnostic Fault Function": "고장 진단 기능 탑재",
    "Applicable for ceramic glow plug": "세라믹 글로우 플러그 대응",
    "Control for each cylinder": "실린더별 독립 정밀 제어",
    "Cylinder Level Control": "실린더 단위 정밀 제어",
    "Glow Relay Unit (GRU)": "글로우 릴레이 유닛",
    "Power Management": "전력 제어 관리",
    "GRU is the part that is mounted in the engine room of a diesel engine vehicle. By controlling temperature of the glow plug, it warms the engine and improves cold start-up mobility.": "글로우 릴레이 유닛은 디젤 차량 엔진룸에 장착되어 글로우 플러그의 온도를 제어함으로써 엔진을 예열하고 냉간 시동성을 개선하는 부품입니다.",
    "LIN communication between vehicle side ECU": "차량 전자제어장치와의 보조 통신 지원",
    "Applicable for metal glow plug": "메탈 글로우 플러그 대응",
    "LIN Communication": "차량 보조 통신 지원",
    "DIESEL POWERTRAIN ELECTRONICS": "디젤 파워트레인 전장부품",
    "GLOW CONTROL UNIT (GCU)": "글로우 컨트롤 유닛",
    "Advanced Control Features": "첨단 제어 기능",
    "Glow Control Unit": "글로우 컨트롤 유닛",
    "Smart ECU Control": "스마트 전자제어",
    "Glow Control Unit Overview": "글로우 컨트롤 유닛 개요",
    "GCU is the part that is mounted in the engine room of a diesel engine vehicle. By controlling temperature of the glow plug, it warms the engine and improves cold start-up mobility. Designed for high reliability, it ensures precise thermal regulation under extreme driving conditions.": "글로우 컨트롤 유닛은 디젤 차량 엔진룸에 장착되어 글로우 플러그의 온도를 제어함으로써 엔진을 예열하고 냉간 시동성을 개선하는 부품입니다. 높은 신뢰성을 바탕으로 극한의 주행 환경에서도 정밀한 열 제어를 보장합니다.",
    "Cylinder Level Precision Control": "실린더별 정밀 제어",
    "Diesel Engines": "디젤 엔진용",
    "Glow Plug": "글로우 플러그",
    "Control Unit": "제어 유닛",
    "EMISSION CONTROL & A/F REGULATION": "배출가스 저감 및 공연비 제어",
    "OXYGEN SENSOR": "산소 센서",
    "The oxygen sensor measures the oxygen concentration in the exhaust gas discharged from the vehicle, delivers the results to the ECU, improves air-fuel ratio (A/F) control, and exhaust gas purification rate to minimize the emission of harmful gases.": "산소 센서는 차량 배기가스 내 산소 농도를 측정하여 전자제어장치에 전달함으로써 공연비 제어 정밀도와 배기가스 정화율을 높이고 유해가스 배출을 최소화합니다.",
    "Advanced Oxygen Sensor Variants": "고정밀 산소 센서 라인업",
    "Zirconia Oxygen Sensor": "지르코니아 산소 센서",
    "Standard Feedback": "표준 피드백 제어",
    "The zirconia oxygen sensor feeds back the RICH and LEAN of the fuel to the ECU using the characteristic of generating voltage according to the difference in oxygen concentration.": "지르코니아 산소 센서는 산소 농도 차이에 따라 전압을 발생시키는 특성을 이용해 연료의 농후·희박 상태를 전자제어장치에 피드백합니다.",
    "Precision in A/F 10~Air atmosphere": "공연비 10~대기 영역 정밀 감지",
    "Wide Range Oxygen Sensor": "광역 산소 센서",
    "Precision A/F Control & Lean Burn": "정밀 공연비 및 희박 연소 제어",
    "The wide range oxygen sensor enables precise engine control of RICH and LEAN for the theoretical air-fuel ratio, and control lean burn control is also possible.": "광역 산소 센서는 이론 공연비 기준의 농후·희박 구간에서 정밀한 엔진 제어를 가능하게 하며, 희박 연소 제어도 지원합니다.",
    "Wide Engine Coverage": "광범위한 엔진 대응",
    "Improved heat resistance": "향상된 내열 성능",
    "Improved water splash resistance": "향상된 내수(물 튀김) 저항성",
    "Reduced power consumption": "소비 전력 절감",
    "Exhaust Gas": "배기가스",
    "Temp. Sensor": "온도 센서",
    "Temperature": "온도",
    "Sensor": "센서",
    "High Heat": "고내열",
    "Resistance": "내구성",
    "Engine Efficiency": "엔진 효율",
    "Emissions": "배기가스 저감",
    "A high heat-resistant and highly durable temperature sensor that can be installed on exhaust pipes or catalyst casings, ensuring reliable operation even in harsh conditions such as high temperatures and vibrations.": "배기관 또는 촉매 케이싱에 장착되는 고내열·고내구 온도 센서로, 고온 및 진동 등 가혹한 환경에서도 안정적인 작동을 보장합니다.",
    "Measures exhaust gas temperatures up to 900°C to support engine efficiency, emission control, and component protection.": "최대 섭씨 900도의 배기가스 온도를 정밀 측정하여 엔진 효율 향상, 배출가스 제어 및 주요 부품 보호를 지원합니다.",
    "High Heat Resistance & Durability": "고내열성 및 고내구성",
    "Light-duty to heavy-duty vehicles": "경형~대형 상용차 대응",
    "Passenger & light-duty vehicles": "승용 및 소형 상용차 대응",
    "PRODUCTS": "제품 라인업",
    "Key components for EV battery and high-voltage system, ensuring safety, thermal management and reliable performance.": "전기차 배터리 및 고전압 시스템의 안전성, 열관리 및 신뢰성 있는 성능을 보장하는 핵심 부품입니다.",
    "Electric Pre-charge Relay & HV Main Relay": "프리차지 릴레이 & 고전압 메인 릴레이",
    "Electric Pre-charge Relay": "전기 프리차지 릴레이",
    "Electronic Pre-charge Relay": "전자 프리차지 릴레이",
    "PRA": "파워 릴레이 어셈블리",
    "(Power Relay Assy)": "(파워 릴레이 어셈블리)",
    "PRA (Power Relay Assy)": "파워 릴레이 어셈블리",
    "PAD": "배터리 열관리 패드",
    "PAD / PAD Pads": "배터리 절연 및 열관리 패드",
    "(Cell Liner, Clamp Assy, Insulation, Mica, IB Sheet, Multiple Sheet)": "(셀 라이너, 클램프 어셈블리, 절연재, 마이카, 내부절연 시트, 멀티플 시트)",
    "Urethane": "우레탄",
    "Thermal Adhesive": "방열 접착제",
    "Urethane Thermal Adhesive": "우레탄 방열 접착제",
    "Urethane Adhesive": "우레탄 접착제",
    "Driving Motor": "구동 모터",
    "Driving Motor Temp. Sensor": "구동 모터 온도 센서",
    "Drive Motor Temperature Sensor": "구동 모터 온도 센서",
    "EV Components Line-up": "전기차 부품 라인업",
    "EV Component Portfolio": "전기차 부품 포트폴리오",
    "EV Component Category": "전기차 부품 분류",
    "EV Parts Directory": "전기차 부품 디렉토리",
    "Product Overview": "제품 개요",
    "Components for Electric Vehicle Applications": "전기차 적용 핵심 부품",
    "Explore Woojin Automotive India's electric vehicle component portfolio, including temperature sensing, thermal interface materials, high-voltage relays and power relay assemblies. Select a component from the list to explore its overview.": "온도 센서, 열계면 소재, 고전압 릴레이 및 파워 릴레이 어셈블리를 포함한 우진 오토모티브 인디아의 전기차 부품 포트폴리오를 확인하세요. 목록에서 부품을 선택하면 개요를 볼 수 있습니다.",
    "Electric vehicles use a range of electrical, sensing, thermal-interface and power-switching components. This overview presents the EV-related product names listed in the Woojin Automotive India company profile. Use the component directory to navigate directly to each section.": "전기차에는 다양한 전장, 센싱, 열계면 및 전력 스위칭 부품이 사용됩니다. 우진 오토모티브 인디아의 전기차 관련 주요 제품군을 아래 디렉토리에서 확인하실 수 있습니다.",
    "High-voltage relays that safely control battery connection and main power in EV systems.": "전기차 시스템에서 배터리 연결 및 주 전원을 안전하게 제어하는 고전압 릴레이입니다.",
    "High-Voltage Relay": "고전압 릴레이",
    "High-Voltage Main Relay": "고전압 메인 릴레이",
    "Pre-charge Relay": "프리차지 릴레이",
    "Integrated relay assembly for high-voltage power distribution and system protection.": "고전압 전력 분배 및 시스템 보호를 위한 통합 릴레이 어셈블리입니다.",
    "Power Relay Assembly": "파워 릴레이 어셈블리",
    "Insulation and thermal management pads for battery pack (Cell liner, Clamp Assy, Insulation, Mica, IB Sheet, Multiple Sheet).": "배터리 팩용 절연 및 열관리 패드 제품군입니다(셀 라이너, 클램프 어셈블리, 절연 시트, 마이카, 내부절연 시트, 멀티플 시트).",
    "Thermal Interface Material": "열계면 소재",
    "High-adhesion thermal adhesive for fixing and heat transfer of EV battery components.": "전기차 배터리 부품의 고정 및 열전달을 위한 고접착 방열 접착제입니다.",
    "Thermal interface material that fills gaps to improve heat dissipation and battery performance.": "부품 간 틈새를 메워 방열 성능과 배터리 효율을 높이는 열계면 소재입니다.",
    "Temperature sensor that monitors the driving motor temperature to ensure safe and efficient operation.": "구동 모터의 온도를 실시간으로 감지하여 안전하고 효율적인 작동을 보장하는 센서입니다.",
    "Temperature Sensing": "온도 센싱",
    "Looking for EV Component Information?": "전기차 부품에 대한 상세 정보가 필요하신가요?",
    "Contact Woojin Automotive India for confirmed product specifications, technical documentation and application-related enquiries.": "확정 제품 사양, 기술 자료 및 적용 문의는 우진 오토모티브 인디아로 연락해 주세요.",
    "Applications": "적용 분야",
    "CELL INR": "셀 이너",
    "CLAMP ASSY": "클램프 어셈블리",
    "COVER ASSY INSULATION": "절연 커버 어셈블리",
    "COVER ASSY MICA": "마이카 커버 어셈블리",
    "MULTIFLE SHEET": "멀티플 시트",
    "TB SHEET": "티비 시트",
    "CTAS-T": "시타스-티",
    "DIWWAAAS": "디와스",
    "EV Component 01": "전기차 부품 01",
    "EV Component 02": "전기차 부품 02",
    "EV Component 03": "전기차 부품 03",
    "EV Component 04": "전기차 부품 04",
    "EV Component 05": "전기차 부품 05",
    "EV Component 06": "전기차 부품 06",
    "The drive motor temperature sensor is listed in Woojin Automotive India's EV component portfolio. Temperature sensing is relevant to monitoring the thermal condition of electric motor systems.": "구동 모터 온도 센서는 우진 오토모티브 인디아의 전기차 부품 포트폴리오에 포함된 핵심 제품으로, 전기 모터 시스템의 열적 상태를 모니터링합니다.",
    "Associated by name with drive motor temperature sensing.": "구동 모터 온도 감지용 센서",
    "Sensor selection depends on the application and system requirements.": "적용 시스템 요구사항에 맞춘 센서 사양 적용",
    "Temperature information can support monitoring of motor operating conditions.": "모터 운전 상태 모니터링을 위한 온도 데이터 제공",
    "Gap Filler is included in the company's EV component list. In engineering applications, gap-filling materials are used to occupy spaces between surfaces where a suitable interface material is required.": "갭 필러는 표면 간 간극을 메워 열전달 및 인터페이스 성능이 요구되는 부위에 적용되는 전기차 부품입니다.",
    "Included in the company's EV product list.": "당사 전기차 부품 라인업 포함 제품",
    "Gap-filling materials may be selected according to the surfaces being joined.": "접합 면의 구조 및 요구 특성에 맞춘 소재 선택",
    "Application method can vary with material formulation and component design.": "소재 배합 및 부품 설계에 따른 다양한 도포 방식 적용",
    "Urethane Thermal Adhesive is identified in Woojin Automotive India's EV product overview. The product name identifies a urethane-based adhesive associated with thermal applications.": "우레탄 방열 접착제는 방열 및 고정 용도에 적용되는 우레탄 기반 접착 소재입니다.",
    "The product name identifies a urethane adhesive material.": "우레탄 기반 방열 접착 소재",
    "Adhesives are selected according to the materials and application involved.": "적용 소재 및 환경 조건에 따른 최적 접착제 선정",
    "Surface preparation and application conditions can affect bonding.": "표면 처리 및 작업 조건을 고려한 안정적 접착 구현",
    "Curing requirements depend on the particular formulation.": "소재 배합에 따른 맞춤형 경화 조건 적용",
    "The Electronic Pre-charge Relay is listed as an EV component in the company profile. Pre-charge relays are associated with controlled energisation sequences in electrical systems that require a pre-charge stage.": "전자 프리차지 릴레이는 초기 전원 인가 시 돌입 전류를 제어하는 프리차지 단계에 사용되는 핵심 전기차 전장 부품입니다.",
    "Identified by its name as an electronic pre-charge relay.": "고전압 시스템 보호용 전자 프리차지 릴레이",
    "Pre-charge arrangements are used in certain electrical system designs.": "전기차 고전압 회로의 프리차지 시퀀스 적용",
    "Confirm the rated voltage, current, contact arrangement and other specifications from the official product documentation.": "정격 전압·전류 및 접점 구성은 공식 제품 사양서를 통해 확인하실 수 있습니다.",
    "The High-Voltage Main Relay appears in the company's EV component list. Main relays are used in electrical systems to connect or disconnect a power circuit according to the system's control requirements.": "고전압 메인 릴레이는 시스템 제어 신호에 따라 고전압 전력 회로를 안전하게 연결·차단하는 역할을 합니다.",
    "Its name identifies a main relay intended for a high-voltage application.": "고전압 회로 개폐용 메인 릴레이",
    "Relay operation depends on the electrical system design.": "차량 전기 시스템 설계에 맞춘 릴레이 작동 제어",
    "Voltage, current and switching ratings must be verified from technical documents.": "전압·전류 및 스위칭 정격은 기술 문서를 통해 확인됩니다.",
    "PRA, expanded in the company profile as Power Relay Assy, is included in the EV component portfolio. A power relay assembly is a grouped component intended for a particular electrical switching application.": "파워 릴레이 어셈블리는 고전압 전력 스위칭 및 배터리 보호 기능을 통합한 어셈블리 모듈입니다.",
    "The listed product name is Power Relay Assy.": "정식 제품명: 파워 릴레이 어셈블리",
    "The abbreviation and product name follow the company profile. Detailed assembly drawings are not provided in the profile.": "차량별 세부 어셈블리 사양은 기술 문의 시 제공됩니다.",
    "An assembly brings together components for a defined application.": "복수의 전력 제어 부품을 통합 모듈화",
    "The company profile also lists PAD / PAD Pads and names six associated items. These names are reproduced below as they appear in the supplied product overview. Their individual specifications and functions are not detailed in that document.": "배터리 팩 절연 및 열관리를 위한 패드 제품군(6종 세부 품목 포함)을 공급하고 있습니다.",
    "Listed as a product in the company EV portfolio.": "당사 전기차 부품 포트폴리오 포함 제품",
    "Listed as a high-voltage EV component.": "고전압 전기차 시스템 적용 부품",
    "Listed in the company's EV component portfolio.": "전기차 부품 포트폴리오 등록 제품",
    "Identified in the company profile as an EV component.": "전기차 핵심 부품",
    "Names are retained from the supplied company profile. Please confirm spelling and technical descriptions with the product team.": "세부 기술 사양 및 품목 정보는 제품 담당팀을 통해 확인해 주시기 바랍니다.",
    "General product context only. Specific properties and intended uses are not detailed in the company profile.": "상세 물성 및 적용 사양은 제품 기술 문서를 참조하시기 바랍니다.",
    "Exact specifications should be confirmed with the product datasheet.": "정확한 사양은 제품 데이터시트를 확인해 주세요.",
    "Exact thermal, mechanical and electrical properties require product documentation.": "열적·기계적·전기적 특성은 별도 기술 자료로 제공됩니다.",
    "Detailed safety and performance data should be obtained from the manufacturer.": "안전 및 성능 데이터는 당사 기술팀을 통해 제공받으실 수 있습니다.",
    "Control logic and installation details depend on the intended application.": "제어 로직 및 장착 사양은 적용 차량에 따라 상이합니다.",
    "Electrical interfaces and installation depend on the system design.": "전기적 인터페이스 및 장착 구조는 시스템 설계에 따릅니다.",
    "Integration details depend on the relevant vehicle design.": "차량 설계에 따른 맞춤 통합 적용",
    "Intended product application should be confirmed from its datasheet.": "적용 용도는 제품 데이터시트를 기준으로 확인해 주세요.",
    "Its exact internal configuration is not described in the profile.": "내부 세부 구성은 기술 문의 시 별도 안내됩니다.",
    "Material properties are important when assessing a specific application.": "적용 환경에 따른 소재 물성 검토 가능",
    "No electrical ratings or vehicle-specific application details are supplied in the company profile.": "세부 전기 정격 및 차종별 사양은 담당팀 문의를 통해 제공됩니다.",
    "PRA is the abbreviation used in the company profile.": "고전압 배터리 전원 제어용 파워 릴레이 어셈블리입니다.",
    "Ratings and operating limits must match the intended application.": "적용 시스템의 정격 및 한계 조건에 맞춘 사양 선정",
    "Relay choice depends on the electrical circuit and system requirements.": "전기 회로 및 시스템 요구조건에 따른 릴레이 선정",
    "The company profile lists the product name; detailed performance specifications are not provided there.": "세부 성능 사양은 당사 기술팀을 통해 확인하실 수 있습니다.",
    "The precise bonding purpose, curing conditions and performance ratings are not specified in the supplied profile.": "세부 접착 조건 및 경화 사양은 기술 자료를 통해 제공됩니다.",
    "Thermal performance and bonding specifications need manufacturer confirmation.": "방열 성능 및 접착 사양은 당사 확인이 필요합니다.",
    "Vehicle integration requires compatible electrical and control interfaces.": "차량 탑재를 위한 호환 전기·제어 인터페이스 지원",
    "Hydrogen Vehicle Components Line-up": "수소차 부품 라인업",
    "Key components for hydrogen mobility, ensuring safety, precise control and efficient thermal management.": "수소 모빌리티의 안전성, 정밀 제어 및 효율적인 열관리를 구현하는 핵심 부품입니다.",
    "Hydrogen Pressure Sensor (for Low Pressure)": "수소 압력 센서 (저압용)",
    "(for Low Pressure)": "(저압용)",
    "Sensor that detects hydrogen leakage in the vehicle system to ensure safety.": "차량 시스템 내 수소 누출을 신속하게 감지하여 안전을 확보하는 센서입니다.",
    "Sensor that accurately measures hydrogen pressure in the low-pressure line for stable system control.": "저압 라인의 수소 압력을 정밀 측정하여 안정적인 연료전지 시스템 제어를 지원합니다.",
    "Coolant (COD) Heater": "냉각수 히터",
    "Electric heater that raises the coolant temperature for optimal performance of the fuel cell system.": "연료전지 시스템의 최적 성능 유지를 위해 냉각수 온도를 가열하는 전기 히터입니다.",
    "H₂": "수소",
    "✓ Accurate Sensing": "✓ 고정밀 센싱",
    "✓ Compact": "✓ 컴팩트 설계",
    "✓ Compact Design": "✓ 컴팩트 디자인",
    "✓ Custom Design": "✓ 맞춤형 설계",
    "✓ Durability": "✓ 고내구성",
    "✓ EV Battery Use": "✓ 전기차 배터리 적용",
    "✓ EV Safety": "✓ 전기차 안전 확보",
    "✓ Electrical Insulation": "✓ 전기 절연 성능",
    "✓ Fast Response": "✓ 빠른 응답 속도",
    "✓ High Durability": "✓ 뛰어난 내구성",
    "✓ High Heating Efficiency": "✓ 고효율 가열 성능",
    "✓ High Reliability": "✓ 높은 신뢰성",
    "✓ High Sensitivity": "✓ 고감도 감지",
    "✓ High Thermal Conductivity": "✓ 고열전도성",
    "✓ High Voltage": "✓ 고전압 대응",
    "✓ Integrated Assy": "✓ 통합 어셈블리",
    "✓ Long Life": "✓ 장수명",
    "✓ Long-term Reliability": "✓ 장기 신뢰성",
    "✓ Low Outgassing": "✓ 저가스 방출",
    "✓ Precise Pressure Sensing": "✓ 정밀 압력 측정",
    "✓ Stable Control": "✓ 안정적 제어",
    "✓ Strong Adhesion": "✓ 강력한 접착력",
    "✓ Thermal Conductivity": "✓ 우수한 열전도",
    "✓ Thermal Stability": "✓ 열적 안정성",
    "Quality Is at the": "품질은 우리가 하는",
    "Heart of": "모든 일의",
    "Everything We Do": "핵심입니다",
    "Quality is more than a final inspection. It is a commitment to consistency, reliability and continuous improvement at every stage of our work. We focus on responsible processes and careful attention to detail to deliver products that meet applicable requirements and customer expectations.": "품질은 단순한 최종 검사가 아닙니다. 모든 업무 단계에서 일관성, 신뢰성 및 지속적인 개선을 추구하는 우리의 약속입니다. 책임 있는 공정 관리와 세심한 주의를 통해 고객 요구사항과 기대를 충족하는 제품을 공급합니다.",
    "Explore Our Quality Approach": "품질경영 방식 살펴보기",
    "Commitment to Excellence": "탁월함을 향한 약속",
    "Building Confidence Through Consistent Quality": "일관된 품질을 통한 고객 신뢰 구축",
    "At Woojin India, quality is an essential part of responsible manufacturing and customer satisfaction. A reliable product begins with a clear understanding of requirements and continues through careful process control, appropriate inspection and ongoing evaluation.": "우진 오토모티브 인디아에서 품질은 책임 있는 제조와 고객 만족의 근간입니다. 신뢰할 수 있는 제품은 요구사항의 명확한 이해에서 시작해 철저한 공정 관리, 적정 검사 및 지속적 평가로 완성됩니다.",
    "Our quality approach focuses on identifying potential issues early, maintaining consistency throughout production and encouraging a culture where every activity contributes to the finished product. We recognise that dependable results require attention to materials, processes, workmanship and customer feedback.": "잠재적 문제를 조기에 식별하고 생산 전 과정의 일관성을 유지하며, 모든 구성원이 완제품 품질에 기여하는 문화를 조성하고 있습니다. 원자재, 공정, 작업 숙련도 및 고객 피드백에 대한 세심한 관리로 신뢰할 수 있는 결과를 만들어 갑니다.",
    "Our Quality Philosophy": "품질 철학",
    "Quality Is a Continuous Responsibility": "품질은 끊임없는 책임입니다",
    "A dependable quality approach involves more than checking the finished product. It requires clear requirements, controlled activities, suitable verification and a systematic response to issues.": "신뢰할 수 있는 품질 관리에는 완제품 검사 이상의 노력이 필요합니다. 명확한 기준 설정, 통제된 공정 활동, 적절한 검증, 그리고 문제에 대한 체계적인 대응이 요구됩니다.",
    "We believe that reliable quality is built through everyday decisions, disciplined processes and a willingness to improve. By giving attention to requirements, consistency, verification and customer feedback, we aim to strengthen trust and support dependable long-term business relationships.": "매일의 의사결정과 원칙을 준수하는 공정, 그리고 끊임없는 개선 의지가 모여 신뢰할 수 있는 품질을 만듭니다. 이를 통해 고객과의 견고하고 장기적인 파트너십을 이어가고 있습니다.",
    "By focusing on prevention rather than relying only on final inspection, we aim to support dependable operations and build long-term confidence with our customers and business partners.": "최종 검사에만 의존하기보다 사전 예방에 집중함으로써 안정적인 운영을 유지하고 고객 및 비즈니스 파트너와 장기적인 신뢰를 구축합니다.",
    "Quality Considered at Every Stage": "전 공정을 아우르는 품질 관리",
    "A structured quality mindset brings together people, processes and products. These core principles help guide our approach to reliable manufacturing, consistent output and customer satisfaction.": "체계적인 품질 마인드는 사람, 공정, 제품을 하나로 연결합니다. 다음 핵심 원칙은 안정적인 제조와 균일한 품질, 고객 만족의 지침이 됩니다.",
    "Consistency": "일관성",
    "Consistent processes support consistent products. Appropriate operating procedures, process checks and monitoring help identify variations and maintain stable production activities.": "일관된 공정이 균일한 제품을 만듭니다. 표준 작업 절차와 공정 점검·모니터링을 통해 산포를 조기에 발견하고 안정적인 생산을 유지합니다.",
    "Prevention": "사전 예방",
    "Identifying the causes of defects and process deviations helps reduce recurrence. Structured investigation and corrective actions support more reliable operations over time.": "불량 및 공정 이상의 근본 원인을 규명하여 재발을 방지합니다. 체계적인 원인 분석과 시정 조치를 통해 더욱 안정적인 운영을 실현합니다.",
    "Accountability & Culture": "책임감과 품질 문화",
    "Quality depends on people at every stage. Awareness, suitable training, clear responsibilities and teamwork help build a culture of accountability and attention to detail.": "품질은 모든 단계의 구성원에게 달려 있습니다. 올바른 인식, 직무 교육, 명확한 책임과 팀워크로 디테일에 강한 품질 문화를 만듭니다.",
    "Continuous Improvement": "지속적 개선",
    "Continuous improvement means regularly evaluating how work is performed, learning from experience and taking practical steps to strengthen quality.": "업무 수행 방식을 주기적으로 점검하고 경험에서 배우며 품질을 한 단계 더 높이는 실질적인 개선 활동을 이어갑니다.",
    "Our Core Principles": "핵심 원칙",
    "The Foundations of Our Quality Approach": "품질경영의 4대 기반",
    "Quality by Design": "설계 단계의 품질 확보",
    "Focus on applicable product requirements and customer expectations.": "적용 가능한 제품 요구사항 및 고객 기대 수준에 집중합니다.",
    "Process Control": "공정 관리",
    "Emphasis on process consistency and defect prevention.": "공정 일관성 유지와 불량 사전 예방을 최우선으로 합니다.",
    "People and Responsibility": "구성원과 책임 의식",
    "Support safety awareness, employee wellbeing and continuous learning.": "안전 의식, 임직원 복지 및 지속적인 학습 문화를 지원합니다.",
    "Learning From Experience": "경험을 통한 학습과 개선",
    "Commitment to learning, corrective action and continuous improvement.": "지속적인 학습, 시정 조치 및 품질 개선을 실천합니다.",
    "Our Quality Process": "품질 관리 프로세스",
    "A process-focused approach to product consistency and reliability.": "제품의 일관성과 신뢰성을 확보하기 위한 공정 중심 접근 방식입니다.",
    "Understand Requirements": "요구사항 파악",
    "Identify applicable specifications, customer requirements and acceptance criteria before production activities begin.": "생산 착수 전 제품 사양, 고객 요구사항 및 합부 판정 기준을 명확히 식별합니다.",
    "Monitor Production Activities": "생산 활동 모니터링",
    "Follow defined procedures and use appropriate process checks to help maintain consistency and identify deviations at an early stage.": "표준 작업 절차를 준수하고 공정 점검을 통해 일관성을 유지하며 이상 징후를 조기에 포착합니다.",
    "Inspect and Verify": "검사 및 검증",
    "Suitable inspection and verification activities help assess whether products and processes meet their defined requirements before relevant release or delivery decisions are made.": "제품 출하 및 납품 전 규정된 요구사항 충족 여부를 철저히 검사하고 검증합니다.",
    "Review and Take Action": "검토 및 시정 조치",
    "Review relevant quality information and process observations to identify patterns, variations and areas that may require attention.": "품질 데이터와 공정 관찰 결과를 검토하여 개선이 필요한 영역을 파악하고 신속히 조치합니다.",
    "Inspection and Verification": "검사 및 검증 체계",
    "Carry out suitable checks and verification activities according to the applicable product requirements and inspection criteria.": "제품 요구사항 및 검사 기준에 따른 체계적인 시험·검증 활동을 수행합니다.",
    "Root Cause Analysis": "근본 원인 분석",
    "Investigate the underlying reasons for issues instead of addressing only their immediate symptoms.": "단기적 현상 대응이 아닌 문제의 근본 원인을 심층 규명합니다.",
    "Corrective Action": "시정 및 예방 조치",
    "Develop appropriate actions to address identified causes and help prevent similar issues from recurring.": "규명된 원인에 대한 적절한 시정 조치를 수립하여 동일 문제의 재발을 방지합니다.",
    "Performance Review": "성과 검토",
    "Reviewing performance, learning from feedback and evaluating improvement opportunities help strengthen processes, address recurring issues and support better future outcomes.": "품질 성과 검토, 피드백 학습 및 개선 기회 평가를 통해 공정을 강화하고 더 나은 미래 성과를 창출합니다.",
    "Our Focus Areas": "중점 추진 영역",
    "Prevention and Problem Solving": "사전 예방 및 문제 해결",
    "Improving Today for Better Outcomes Tomorrow": "더 나은 내일을 위한 오늘의 개선",
    "Training and Awareness": "교육 및 품질 의식 제고",
    "Encourage awareness, knowledge sharing and practical learning to support stronger quality practices over time.": "품질 인식 제고, 지식 공유 및 실무 학습을 장려하여 지속 가능한 품질 역량을 강화합니다.",
    "Process Optimization": "공정 최적화",
    "Enhance Customer Satisfaction": "고객 만족도 향상",
    "Looking for a Quality-Focused Business Partner?": "품질을 최우선으로 하는 비즈니스 파트너를 찾고 계신가요?",
    "Connect with Woojin India to learn more about our company, our products and our approach to quality. Our team can help direct your enquiry to the appropriate department.": "우진 오토모티브 인디아의 기업 정보, 제품 및 품질경영 체계에 대해 자세히 알아보세요. 담당 부서로 신속하게 연결해 드립니다.",
    "Protecting Our": "우리의 환경을",
    "for a Sustainable Future": "지속가능한 미래를 만듭니다",
    "Protecting the environment is a shared responsibility that requires awareness, thoughtful decisions and consistent action. Industrial activities depend on resources such as energy, water and materials. Using these resources responsibly is an important consideration in building more sustainable operations.": "환경 보호는 올바른 인식과 신중한 결정, 꾸준한 실천이 필요한 공동의 책임입니다. 에너지, 용수, 원자재 등 자원을 책임감 있게 사용하는 것은 지속가능한 기업 운영의 핵심입니다.",
    "Explore Our Approach": "환경경영 방식 보기",
    "Environmental Stewardship": "환경 책임 경영",
    "Building a More Environmentally Responsible Future": "더욱 환경 친화적인 미래 구축",
    "At Woojin India, environmental sustainability can be supported through everyday workplace practices, employee awareness and the ongoing evaluation of opportunities to reduce avoidable environmental impacts.": "우진 오토모티브 인디아는 일상적인 현장 실천, 임직원 환경 의식 함양, 불필요한 환경 영향 저감 노력으로 환경 지속가능성을 실천하고 있습니다.",
    "Environmental responsibility is an important part of sustainable industrial development. By promoting resource awareness, responsible operational practices and continuous improvement, we aim to support a cleaner environment for future generations.": "환경 책임은 지속가능한 산업 발전의 필수 요소입니다. 자원 절약 의식과 책임 있는 현장 운영, 지속적 개선을 통해 미래 세대를 위한 깨끗한 환경 조성에 기여하고자 합니다.",
    "Our Environmental Approach": "환경경영 접근 방식",
    "Environmental Awareness": "환경 의식",
    "Environmental responsibility requires continuous awareness and practical action. By considering resource use, waste prevention and responsible operating practices, we aim to encourage a sustainability-focused mindset and identify meaningful opportunities for improvement.": "환경 책임은 지속적인 관심과 실질적 행동을 필요로 합니다. 자원 사용, 폐기물 예방 및 친환경 운영 관행을 점검하여 의미 있는 개선 과제를 발굴합니다.",
    "Sustainable operations involve understanding resource consumption, preventing avoidable waste and encouraging environmentally responsible behaviour throughout the workplace.": "지속가능한 운영은 자원 소비 현황을 파악하고 불필요한 폐기물을 예방하며, 사업장 전반에 친환경 행동 문화를 정착시키는 데서 시작합니다.",
    "Environmental awareness begins with everyday decisions and responsible practices.": "환경 의식은 매일의 작은 선택과 책임 있는 실천에서 시작됩니다.",
    "Key Areas of Environmental Responsibility": "환경 책임의 주요 영역",
    "An environmentally conscious approach involves understanding the potential effects of operational activities, avoiding unnecessary waste and identifying practical opportunities to improve resource efficiency. It also includes awareness of applicable environmental requirements and responsible handling of materials and waste.": "친환경 경영은 사업 활동이 미치는 영향을 이해하고 불필요한 낭비를 줄이며 자원 효율을 높이는 실질적 기회를 찾는 과정입니다.",
    "Resource Conservation": "자원 보존",
    "Responsible resource use begins with understanding how materials, water and other resources are used. Avoiding unnecessary consumption and improving everyday practices can help support more efficient operations.": "원자재, 용수 등 자원의 사용 현황을 정확히 파악하고 불필요한 소비를 줄여 더욱 효율적인 생산 운영을 지원합니다.",
    "Waste Management": "폐기물 관리",
    "Responsible waste practices include avoiding unnecessary waste, segregating materials where appropriate and ensuring that waste is handled through suitable processes in accordance with applicable requirements.": "불필요한 폐기물 발생을 억제하고 적절한 분리배출과 적법한 처리 절차를 준수하여 책임 있는 폐기물 관리를 실천합니다.",
    "Energy Awareness": "에너지 절감 의식",
    "Energy awareness encourages the sensible use of electricity and operating equipment. Identifying avoidable consumption and encouraging efficient working habits can contribute to responsible energy management.": "전력과 생산 설비의 합리적인 사용을 장려하고 불필요한 소비를 줄여 책임 있는 에너지 관리를 실현합니다.",
    "Pollution Prevention": "오염 예방",
    "Awareness of potential sources of pollution helps encourage careful material handling, orderly workplaces and appropriate operational controls designed to avoid preventable environmental impacts.": "잠재적 오염원을 사전에 인지하여 원자재를 신중히 취급하고 정돈된 작업장과 적절한 관리 체계를 유지합니다.",
    "Our Commitment": "우리의 실천 약속",
    "Making Environmental Responsibility Part of Our Work": "업무 전반에 환경 책임을 내재화합니다",
    "Use Resources Wisely": "자원의 현명한 사용",
    "Encourage awareness of electricity, water and material consumption, and avoid unnecessary resource use wherever practical.": "전력, 용수 및 자재 소비에 대한 인식을 높이고 불필요한 자원 사용을 최소화합니다.",
    "Reduce Avoidable Waste": "불필요한 폐기물 저감",
    "Promote careful material use, suitable segregation and responsible handling to help prevent unnecessary waste.": "철저한 자재 관리와 올바른 분리배출을 통해 불필요한 폐기물 발생을 예방합니다.",
    "Encourage Responsible Operations": "책임 있는 현장 운영 장려",
    "Promote appropriate working practices, careful material handling and awareness of applicable environmental procedures.": "올바른 작업 수칙과 신중한 자재 취급, 환경 관련 절차 준수를 장려합니다.",
    "Everyday Sustainability": "일상 속 지속가능성",
    "A Practical Approach to Environmental Improvement": "환경 개선을 위한 실질적 접근",
    "Environmental improvement is an ongoing process. Understanding operational activities and reviewing everyday practices helps identify where responsible changes may make a difference.": "환경 개선은 지속적인 과정입니다. 현장 활동을 이해하고 일상 업무를 점검함으로써 실질적 변화를 이끌어 낼 수 있습니다.",
    "Understand Environmental Aspects": "환경 측면 파악",
    "Identify activities that involve resource consumption, material use and waste generation, and consider their potential environmental effects.": "자원 소비, 자재 사용 및 폐기물 발생 활동을 식별하고 잠재적 환경 영향을 평가합니다.",
    "Build Environmental Awareness": "환경 의식 함양",
    "Encourage employees to understand environmental responsibilities and contribute ideas for improving everyday practices.": "임직원이 환경 책임을 이해하고 일상 업무 개선 아이디어를 적극 제안하도록 장려합니다.",
    "Monitor Opportunities for Improvement": "개선 기회 모니터링",
    "Consider operational feedback and improvement opportunities to support more responsible resource management over time.": "현장 피드백과 개선 과제를 지속적으로 점검하여 책임 있는 자원 관리를 발전시킵니다.",
    "Small Actions Can Support Meaningful Improvements": "작은 실천이 의미 있는 변화를 만듭니다",
    "Environmental responsibility is strengthened by consistent habits, awareness and the willingness to improve existing practices.": "환경 책임은 꾸준한 습관과 올바른 인식, 기존 관행을 개선하려는 의지에서 더욱 단단해집니다.",
    "Resource": "자원 절약",
    "Reduce, reuse and use materials thoughtfully.": "절감, 재사용 및 사려 깊은 자원 활용을 실천합니다.",
    "Waste": "폐기물 저감",
    "Promote waste awareness, segregation and appropriate handling practices.": "폐기물 인식 제고, 분리배출 및 적정 처리 관행을 장려합니다.",
    "Awareness": "환경 인식",
    "Responsible environmental behaviour grows when people understand how their everyday activities affect resource use and waste. Awareness helps make environmental responsibility part of workplace culture.": "일상 활동이 자원과 환경에 미치는 영향을 이해할 때 책임 있는 환경 문화가 자리 잡습니다.",
    "Review and Improve": "점검 및 개선",
    "Regularly reviewing operational practices can reveal opportunities to use resources more efficiently, reduce unnecessary waste and strengthen environmental performance over time.": "운영 관행을 정기적으로 검토하여 자원 효율을 높이고 환경 성과를 지속적으로 강화합니다.",
    "Think Green. Act Responsibly.": "친환경 사고, 책임 있는 실천.",
    "Together Towards a More Sustainable Future": "더욱 지속가능한 미래를 향해 함께 나아갑니다",
    "Learn more about Woojin India, our products and our approach to responsible industrial operations. Contact our team for further company information and relevant enquiries.": "우진 오토모티브 인디아의 제품과 책임 있는 산업 운영 방식에 대해 더 자세히 알아보세요. 관련 문의는 당사 담당팀으로 연락해 주시기 바랍니다.",
    "People Before Everything": "모든 것보다 사람이 우선입니다",
    "Safety, Health and Wellbeing Matter": "안전, 보건, 그리고 건강이 최우선입니다",
    "A safe and healthy workplace supports people, responsible operations and long-term business sustainability. Awareness, hazard prevention and responsible working practices are important parts of building a workplace where people can perform their responsibilities with confidence.": "안전하고 건강한 작업장은 임직원과 책임 있는 운영, 그리고 기업의 장기적 지속가능성을 지탱합니다. 위험 예방 의식과 안전한 작업 수칙을 통해 구성원이 안심하고 업무에 집중할 수 있는 환경을 만듭니다.",
    "Explore Our Safety Approach": "안전보건경영 살펴보기",
    "Workplace Safety & Health": "사업장 안전보건",
    "Creating a Safer and Healthier Workplace": "더 안전하고 건강한 일터 만들기",
    "Effective workplace safety combines prevention, awareness, suitable protective measures and a shared responsibility for the wellbeing of everyone at work.": "효과적인 사업장 안전은 사전 예방, 위험 인식, 적절한 보호 조치, 그리고 모두의 안전을 위한 공동의 책임 의식이 조화를 이룰 때 실현됩니다.",
    "Workplace safety and occupational health are important considerations in responsible industrial operations. A safe working environment depends on identifying potential hazards, understanding workplace risks and encouraging appropriate preventive measures.": "사업장 안전과 산업 보건은 책임 있는 제조 운영의 핵심입니다. 유해 요인을 사전에 파악하고 위험성을 평가하며 적절한 예방 조치를 실천하는 것이 안전한 일터의 기반입니다.",
    "Our Safety Philosophy": "안전보건 철학",
    "Awareness, prevention and responsibility are essential to workplace safety.": "인식, 예방, 그리고 책임 의식은 작업장 안전의 필수 요소입니다.",
    "A strong safety culture depends on awareness, accountability and participation. Encouraging people to recognise hazards, follow appropriate procedures and report unsafe conditions helps make safety an integral consideration in everyday workplace activities.": "강력한 안전 문화는 인식, 책임감, 참여에서 비롯됩니다. 유해 요인을 인지하고 절차를 준수하며 위험 상황을 즉시 보고하는 문화를 장려하여 일상 업무 속에 안전을 정착시킵니다.",
    "Workplace safety improves when potential risks are addressed proactively and people are encouraged to participate in identifying opportunities for improvement.": "잠재 위험을 선제적으로 관리하고 구성원 모두가 개선 활동에 참여할 때 사업장 안전 수준은 한층 높아집니다.",
    "Key Areas of Workplace Safety & Health": "안전보건 중점 관리 영역",
    "Machinery, electrical equipment, material handling and routine operational activities can present different safety considerations. Awareness, suitable procedures, proper equipment use and timely reporting can help reduce avoidable risks.": "기계 설비, 전기 장치, 자재 취급 및 일상 작업 과정에는 다양한 안전 요소가 존재합니다. 안전 수칙 준수, 올바른 보호구 착용 및 신속한 보고로 사고 위험을 줄입니다.",
    "Hazard Identification": "유해·위험 요인 발굴",
    "Recognising potential hazards is an important first step in preventing workplace incidents. Awareness of equipment, work areas, materials and operating conditions can help identify situations requiring attention.": "잠재적 위험을 조기에 인지하는 것은 산업재해 예방의 첫걸음입니다. 설비, 작업 구역, 자재 및 운전 조건을 살피며 위험 요소를 사전에 파악합니다.",
    "Safe Operating Practices": "안전 작업 표준 준수",
    "Following applicable procedures, using equipment correctly and maintaining orderly work areas help reduce avoidable risks during routine manufacturing and material-handling activities.": "표준 작업 절차를 준수하고 설비를 올바르게 사용하며 작업장을 정돈하여 일상 작업 중 불필요한 위험을 예방합니다.",
    "Personal Protective Equipment": "개인 보호구 착용",
    "Appropriate personal protective equipment, selected for the identified hazards and relevant work requirements, can help reduce exposure to workplace risks when correctly used and maintained.": "작업 위험 요소에 적합한 개인 보호구를 지급하고 올바르게 착용·관리함으로써 유해 위험 노출을 최소화합니다.",
    "Emergency Preparedness": "비상 대응 태세",
    "Awareness of emergency procedures, evacuation arrangements, reporting channels and appropriate response responsibilities can help people respond more effectively when an emergency occurs.": "비상 대피 절차, 보고 체계 및 대응 역할을 숙지하여 비상 상황 발생 시 신속하고 효과적으로 대처할 수 있도록 합니다.",
    "Our Safety Priorities": "안전보건 핵심 우선과제",
    "Every Person Deserves a Safe Working Environment": "모든 구성원은 안전한 작업 환경에서 일할 권리가 있습니다",
    "Workplace Wellbeing": "임직원 건강과 복지",
    "Health and safety also extend beyond immediate physical hazards. Good housekeeping, ergonomic awareness, suitable work practices and attention to employee wellbeing can contribute to a healthier working environment.": "정리정돈, 인간공학적 작업 환경, 올바른 근무 수칙과 임직원 건강 관리를 통해 더욱 건강한 일터를 조성합니다.",
    "Safe Equipment Use": "안전한 설비 취급",
    "Following applicable operating instructions and reporting equipment concerns can help reduce risks during routine activities.": "설비 운전 지침을 준수하고 이상 징후를 즉시 보고하여 일상 작업 중 안전사고를 예방합니다.",
    "Good Housekeeping": "작업장 정리정돈",
    "Keeping work areas orderly and maintaining appropriate access routes can help reduce common workplace hazards.": "작업 구역을 깔끔하게 유지하고 안전한 통로를 확보하여 현장 내 기본적인 위험 요소를 제거합니다.",
    "Prevention and Protection": "예방 및 보호 프로세스",
    "A Structured Approach to Workplace Safety": "체계적인 사업장 안전 관리 절차",
    "Preventive safety practices help organisations identify risks, establish appropriate controls and learn from workplace observations. The following steps describe a general approach to safety management.": "예방 중심의 안전 활동은 위험을 사전에 파악하고 통제 수단을 마련하며 현장 관찰을 통해 지속적으로 개선하는 체계로 운영됩니다.",
    "Identify Hazards": "위험 요인 파악",
    "Consider the equipment, materials, tasks and workplace conditions that may present risks to employees or other people at the workplace.": "설비, 자재, 작업 내용 및 현장 환경에서 근로자에게 위험을 초래할 수 있는 요소를 파악합니다.",
    "Assess and Control Risks": "위험성 평가 및 통제",
    "Evaluate identified risks and consider appropriate preventive controls, safe procedures and protective measures suited to the task.": "식별된 위험의 수준을 평가하고 작업에 적합한 예방 대책과 안전 절차, 보호 조치를 적용합니다.",
    "Communicate and Prepare": "소통 및 대비",
    "Ensure that relevant safety information, reporting arrangements and emergency instructions are communicated to the people who need them.": "안전 정보, 보고 체계 및 비상 대응 지침을 모든 관련 인원에게 명확히 공유합니다.",
    "Strengthening Safety Through Everyday Actions": "일상 속 실천으로 완성하는 안전 문화",
    "Learn from reported hazards, incidents and workplace observations. Review preventive actions and identify opportunities to strengthen safety practices.": "보고된 아차사고와 현장 점검 결과를 바탕으로 예방 대책을 점검하고 안전 관행을 지속적으로 강화합니다.",
    "Hazard": "위험 인식",
    "Encourage hazard awareness and preventive thinking in daily work.": "일상 업무 속에서 위험을 예측하고 예방하는 사고를 장려합니다.",
    "Safety": "안전 수칙",
    "Relevant safety instructions, role-appropriate training and open reporting of unsafe conditions can strengthen safety awareness and encourage responsible behaviour throughout the workplace.": "직무 맞춤형 안전 교육과 위험 상황의 개방적 보고 문화를 통해 안전 의식을 높입니다.",
    "Occupational Health": "산업 보건",
    "Health awareness includes attention to ergonomic practices, workplace conditions, appropriate hygiene and potential occupational exposures. Suitable preventive measures can help support employee wellbeing.": "인간공학적 작업 환경, 위생 관리 및 유해 인자 예방 조치를 통해 임직원의 건강을 보호합니다.",
    "Employee Participation": "임직원 참여",
    "Encouraging hazard reporting, safety suggestions and shared responsibility helps strengthen workplace safety awareness.": "위험 신고와 안전 개선 제안, 공동 책임 의식을 장려하여 모두가 함께 만드는 안전 문화를 정착시킵니다.",
    "Promote suitable protective equipment and responsible work practices.": "적합한 보호구 착용과 책임 있는 안전 작업 관행을 실천합니다.",
    "Get In Touch": "문의하기",
    "Moving Forward": "지속적인 안전 혁신",
    "Learn more about Woojin India and our approach to responsible workplace practices. Contact our team for company information and relevant enquiries.": "우진 오토모티브 인디아의 책임 있는 사업장 안전보건 활동에 대해 더 자세히 알아보세요. 관련 문의는 담당팀으로 연락 바랍니다.",
    "Responsibility Beyond Business": "기업의 경계를 넘어선 사회적 책임",
    "Corporate Social Responsibility (CSR)": "기업의 사회적 책임",
    "Contributing to Education, Healthcare and Community Development": "교육, 의료 및 지역사회 발전에 기여합니다",
    "Responsible business is about creating value while recognising our role in society. Corporate Social Responsibility encourages organisations to consider communities, environmental care, ethical conduct and the wellbeing of people in their business decisions.": "책임 있는 경영은 사회 속에서의 역할을 인식하고 함께 가치를 창출하는 것입니다. 우진은 지역사회, 환경 보호, 윤리 경영 및 사람들의 복지를 경영 의사결정의 중요한 축으로 삼고 있습니다.",
    "Explore Our CSR Approach": "사회공헌 활동 살펴보기",
    "Our CSR": "우진의 사회공헌",
    "Corporate Social": "지역사회와 함께하는",
    "Responsibility": "사회적 책임 실천",
    "Reporting Period": "활동 보고 기간",
    "FY 2022–FY 2025": "2022회계연도 ~ 2025회계연도",
    "Community": "지역사회 나눔",
    "Education & Medical Camp": "교육 지원 및 의료 캠프",
    "Our Initiatives": "주요 사회공헌 프로그램",
    "THINAINILAVAASIGAL TRUST": "티나이닐라바시갈 트러스트",
    "FY 2022–23": "2022–23 회계연도",
    "Education": "교육 지원",
    "Supported education initiatives for the community.": "지역사회를 위한 교육 지원 활동을 펼쳤습니다.",
    "THAI ULLAM TRUST": "타이 울람 트러스트",
    "FY 2023–24": "2023–24 회계연도",
    "Education Support": "교육 지원",
    "Promoted education and community welfare activities.": "지역사회 교육 및 복지 증진 활동을 지원했습니다.",
    "MAGIZHVEER HEALTH & EDUCATIONAL TRUST": "마기즈비어 보건·교육 트러스트",
    "FY 2024–25": "2024–25 회계연도",
    "FY 2025–26": "2025–26 회계연도",
    "Supported education and community medical camps.": "교육 지원 및 지역사회 무료 의료 캠프를 후원했습니다.",
    "R.M.D Pain and Palliative Care Trust": "알엠디 통증 및 완화의료 트러스트",
    "Healthcare": "의료 지원",
    "Medical Support": "의료 복지",
    "Provided healthcare support to people in need.": "도움이 필요한 지역 주민들에게 의료 서비스를 지원했습니다.",
    "CSR Activity": "사회공헌 활동 현장",
    "Woojin Automotive India — CSR Activities": "우진 오토모티브 인디아 — 사회공헌 활동",
    "A visual collection of our Corporate Social Responsibility activities and initiatives.": "우진 오토모티브 인디아의 다양한 사회공헌 활동 모습을 사진으로 만나보세요.",
    "05 PHOTOGRAPHS": "사진 5장",
    "Select any image to view it in detail.": "이미지를 클릭하면 크게 보실 수 있습니다.",
    "CSR Activity 01": "사회공헌 활동 01",
    "CSR Activity 02": "사회공헌 활동 02",
    "CSR Activity 03": "사회공헌 활동 03",
    "CSR Activity 04": "사회공헌 활동 04",
    "CSR Activity 05": "사회공헌 활동 05",
    "Connect With Our Team": "담당팀에 연락하기",
    "Contact Woojin India": "우진 오토모티브 인디아 문의",
    "Reach out to our corporate headquarters and manufacturing facility for tier-1 supply inquiries, technical support, and business partnerships.": "1차 협력사 부품 공급 문의, 기술 지원 및 비즈니스 파트너십을 위해 인도 본사 및 생산 공장으로 연락해 주세요.",
    "Corporate Plant Address": "본사 및 공장 주소",
    "Woojin Automotive India Pvt Ltd, SIPCOT Industrial Park, Pillaipakkam, Vengadu Village, Sriperumbudur Taluk, Kanchipuram District, Tamil Nadu – 602 105, India.": "인도 타밀나두주 602 105 칸치푸람 스리페룸부두르 벵가두 필라이파캄 시프코트 산업단지 우진 오토모티브 인디아 유한회사",
    "Email Us": "이메일 문의",
    "Commercial Query:": "영업 및 납품 문의:",
    "General Query:": "일반 및 채용 문의:",
    "Call Us": "전화 문의",
    "Mon - Fri: 9:00 AM - 6:00 PM": "월 - 금: 오전 9:00 ~ 오후 6:00 (인도 표준시)",
    "Send Us a Message": "메시지 보내기",
    "Fill out the form below and our team will get back to you promptly.": "아래 양식을 작성해 주시면 담당팀이 신속하게 답변드리겠습니다.",
    "Your Name": "성함",
    "Your Email": "이메일 주소",
    "Select Inquiry Type": "문의 유형 선택",
    "Commercial Query": "영업 및 제품 문의",
    "General Query": "일반 문의",
    "Write your message here...": "문의 내용을 입력해 주세요...",
    "Send Message": "메시지 전송",
    "OUR VISUAL JOURNEY": "우진의 시각적 여정",
    "Our Gallery &": "우진 갤러리 &",
    "Manufacturing Excellence": "제조 경쟁력 현장",
    "Explore our manufacturing environment, precision automotive components, advanced engineering, and commitment to quality through our gallery.": "우진의 제조 현장, 정밀 자동차 부품, 첨단 엔지니어링 및 품질에 대한 헌신을 갤러리를 통해 확인하세요.",
    "Explore Gallery": "갤러리 둘러보기",
    "Engineering Excellence": "엔지니어링 탁월성",
    "Precision. Quality. Innovation.": "정밀함. 품질. 혁신.",
    "INSIDE WOOJIN": "우진 현장 소개",
    "Our Gallery": "우진 갤러리",
    "in Focus": "포커스",
    "A closer look at our facilities, automotive components, manufacturing processes, and quality standards.": "당사의 생산 시설, 자동차 부품, 제조 공정 및 품질 기준을 가까이에서 살펴보세요.",
    "All Images": "전체 이미지",
    "Manufacturing": "제조 공정",
    "Facilities": "생산 시설",
    "Quality & Engineering": "품질 & 엔지니어링",
    "MANUFACTURING": "제조 공정",
    "COMPONENTS": "자동차 부품",
    "FACILITIES": "생산 시설",
    "QUALITY & ENGINEERING": "품질 & 엔지니어링",
    "Advanced Manufacturing": "첨단 제조 공정",
    "Industrial Facilities": "산업 생산 시설",
    "Quality Inspection": "정밀 품질 검사",
    "Production Operations": "생산 라인 운영",
    "Precision Engineering": "정밀 엔지니어링",
    "Factory Infrastructure": "공장 인프라",
    "Engineering Development": "엔지니어링 연구 개발",
    "Industrial Equipment": "첨단 생산 설비",
    "Mechanical Assemblies": "기계 어셈블리",
    "Manufacturing Workspace": "제조 작업 현장",
    "Technical Excellence": "기술적 탁월성",
    "Product Enquiries": "제품 문의",
    "Support": "기술 지원",
    "Office": "사무동",
    "Battery Pack & HV Hub": "배터리 팩 및 고전압 허브",
    "Front Drive Motor Hub": "전륜 구동 모터 허브",
    "Cell Liner": "셀 라이너",
    "Gap Filler - Tube 1": "갭 필러 - 튜브 1",
    "Urethane Thermal Adhesive - Part A": "우레탄 방열 접착제 - 주제",
    "Woojin Industry Co., Ltd.": "우진공업 주식회사",
    "DONGSUH FEDERAL MOGUL Co., Ltd.": "동서페더럴모굴 주식회사",
    "Yoosung Enterprise Co., Ltd.": "유성기업 주식회사",
    "Dae Han Lee Yon Inc.": "대한이연 주식회사",
    "WOOJIN AUTOMOTIVE INDIA": "우진 오토모티브 인디아",
    "in India": "인도 내",
    "Jun 2007": "2007년 6월",
    "Contact Woojin Automotive India": "우진 오토모티브 인디아 문의",
    "Activities": "활동",
    "Gallery": "갤러리",
    "Responsible": "책임감 있는",
    "Future": "미래",
    "Encourage responsible use of energy, water and other resources.": "에너지, 용수 및 기타 자원의 책임 있는 사용을 장려합니다.",
    "Identify practical opportunities for environmental improvement.": "환경 개선을 위한 실질적인 기회를 발굴합니다.",
    "Responsible Practices": "책임 있는 현장 실천",
    "Review relevant operational observations and identify practical opportunities to reduce avoidable resource use and waste.": "현장 운영 현황을 검토하여 불필요한 자원 사용 및 폐기물을 줄일 수 있는 실질적인 개선 방안을 도출합니다.",
    "Evaluate improvement opportunities, encourage employee participation and review whether implemented actions are helping achieve their intended objectives.": "개선 기회를 평가하고 임직원 참여를 장려하며, 시행된 조치가 목표 달성에 기여하고 있는지 점검합니다.",
    "Component Overview": "부품 개요",
    "Assembly details and specifications should be confirmed with Woojin.": "상세 조립 정보 및 사양은 우진 담당팀을 통해 확인해 주시기 바랍니다.",
    "High": "고성능",
    "WOOJIN GALLERY": "우진 갤러리",
    "Clean Mobility": "클린 모빌리티",
    "Optimized Combustion Chamber": "연소실 최적화",
    "Advanced Alloy Material": "첨단 합금 소재",
    "& Reliability": "& 신뢰성",
    "Glow": "글로우",
    "Oxygen": "산소",
    "Process": "공정",
    "Continuous": "지속적",
    "Improvement": "개선",
    "Assurance": "보증",
    "Understanding customer requirements is the starting point for quality. Clear specifications, effective communication and feedback help align our work with customer needs and expectations.": "고객 요구사항의 이해는 품질의 출발점입니다. 명확한 사양, 원활한 소통과 피드백을 통해 고객의 기대에 부응합니다.",
    "Evaluate identified issues, consider root causes, implement appropriate corrective actions and review opportunities for improvement.": "식별된 문제를 평가하고 근본 원인을 분석하여 적절한 시정 조치를 시행하며 지속적인 개선 기회를 검토합니다.",
    "Learning and Development": "학습과 역량 개발",
    "Come First": "최우선입니다",
    "Reviewing incidents, near misses and safety observations can help identify causes and improve preventive practices.": "사고, 아차사고 및 현장 안전 관찰 결과를 검토하여 원인을 규명하고 예방 활동을 강화합니다.",
    "Standard Series": "표준 시리즈",
    "Driven by sustainable business growth, technological innovation, operational excellence and a commitment to zero-defect manufacturing.": "지속가능한 성장, 기술 혁신, 운영 탁월성 및 무결점 제조 원칙을 바탕으로 나아갑니다.",
    "Our Management": "경영 이념",
    "Philosophy": "철학",
    "Productivity": "생산성",
    "Transform the Way We Work": "일하는 방식의 혁신",
    "Improve Logistics Efficiency": "물류 효율성 향상",
    "Cost-Effective": "비용 효율화",
    "Strengthening": "경쟁력 강화",
    "Monitoring (Real-time)": "실시간 모니터링",
    "More Accurate": "더욱 정밀한 제어"
  };

  // Fix duplicate/ambiguous short words safely: note "Components" is "부품", "Powertrain" is "파워트레인", etc.
  // Special handling for inline phrases in modal titles & default whatsapp text
  function translateString(str, lang) {
    if (!str || lang !== "KOR") return str;
    const trimmed = str.replace(/\s+/g, " ").trim();
    if (Object.prototype.hasOwnProperty.call(KO, trimmed)) {
      return KO[trimmed];
    }
    return str;
  }

  function getInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get("lang") || "").toUpperCase();
      if (q === "KO" || q === "KOR") return "KOR";
      if (q === "EN" || q === "ENG") return "ENG";
      const stored = (localStorage.getItem("wj_lang") || "").toUpperCase();
      if (stored === "KOR" || stored === "KO") return "KOR";
    } catch (e) {}
    return "ENG";
  }

  const origTextNodes = new WeakMap();
  const origAttrs = new WeakMap();
  const trackedNodes = new Set();
  const trackedAttrEls = new Set();
  let origDocTitle = null;
  let currentLang = "ENG";

  const ATTRS_TO_TRANSLATE = ["placeholder", "title", "data-wjcsr-title"];

  function shouldSkipNode(node) {
    if (!node || !node.parentElement) return true;
    const tag = node.parentElement.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "TEXTAREA") return true;
    if (node.parentElement.closest(".wj-language-dropdown, .wj-lang-code")) return true;
    return false;
  }

  function scanAndCache(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (shouldSkipNode(node)) continue;
      if (!origTextNodes.has(node)) {
        const raw = node.nodeValue;
        const norm = raw.replace(/\s+/g, " ").trim();
        if (norm && /[a-zA-Z0-9\u2082]/.test(norm)) {
          origTextNodes.set(node, raw);
          trackedNodes.add(node);
        }
      }
    }

    const els = root.querySelectorAll ? root.querySelectorAll("[placeholder], [title], [data-wjcsr-title]") : [];
    els.forEach((el) => {
      if (el.closest(".wj-language")) return;
      if (!origAttrs.has(el)) {
        const map = {};
        ATTRS_TO_TRANSLATE.forEach((attr) => {
          if (el.hasAttribute(attr)) {
            map[attr] = el.getAttribute(attr);
          }
        });
        origAttrs.set(el, map);
        trackedAttrEls.add(el);
      }
    });
  }

  function syncInternalLinks(lang) {
    const suffix = lang === "KOR" ? "ko" : "en";
    document.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) return;
      const parts = href.split("#");
      const baseAndQuery = parts[0];
      const hash = parts.length > 1 ? "#" + parts.slice(1).join("#") : "";
      const [file, query] = baseAndQuery.split("?");
      if (!file.endsWith(".html")) return;
      const sp = new URLSearchParams(query || "");
      sp.set("lang", suffix);
      a.setAttribute("href", file + "?" + sp.toString() + hash);
    });
  }

  function updateLanguageUI(lang) {
    document.documentElement.lang = lang === "KOR" ? "ko" : "en";
    const triggerCode = document.querySelector(".wj-language-trigger .wj-lang-code");
    if (triggerCode) {
      triggerCode.textContent = lang === "KOR" ? "한국어" : "ENG";
    }

    document.querySelectorAll(".wj-language-option").forEach((opt) => {
      const isKorOpt = (opt.dataset.lang || "").toUpperCase() === "KOR" || opt.textContent.includes("한국어");
      const match = (lang === "KOR" && isKorOpt) || (lang === "ENG" && !isKorOpt);
      opt.classList.toggle("active", match);
      opt.querySelector(".fa-check")?.remove();
      if (match) {
        const check = document.createElement("i");
        check.className = "fa-solid fa-check";
        check.setAttribute("aria-hidden", "true");
        opt.appendChild(check);
      }
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === "KOR" ? "KOR" : "ENG";
    try {
      localStorage.setItem("wj_lang", currentLang);
    } catch (e) {}

    if (origDocTitle === null) {
      origDocTitle = document.title;
    }

    scanAndCache(document.body);

    // Document title
    document.title = currentLang === "KOR" ? translateString(origDocTitle, "KOR") : origDocTitle;

    // Text nodes
    trackedNodes.forEach((node) => {
      if (!node.isConnected) return;
      const orig = origTextNodes.get(node);
      if (orig === undefined) return;
      if (currentLang === "ENG") {
        if (node.nodeValue !== orig) node.nodeValue = orig;
      } else {
        const leading = (orig.match(/^\s*/) || [""])[0];
        const trailing = (orig.match(/\s*$/) || [""])[0];
        const norm = orig.replace(/\s+/g, " ").trim();
        if (Object.prototype.hasOwnProperty.call(KO, norm)) {
          node.nodeValue = leading + KO[norm] + trailing;
        }
      }
    });

    // Attributes
    trackedAttrEls.forEach((el) => {
      if (!el.isConnected) return;
      const map = origAttrs.get(el);
      if (!map) return;
      ATTRS_TO_TRANSLATE.forEach((attr) => {
        if (!(attr in map)) return;
        const origVal = map[attr];
        if (currentLang === "ENG") {
          el.setAttribute(attr, origVal);
        } else {
          const norm = origVal.replace(/\s+/g, " ").trim();
          if (Object.prototype.hasOwnProperty.call(KO, norm)) {
            el.setAttribute(attr, KO[norm]);
          }
        }
      });
    });

    updateLanguageUI(currentLang);
    syncInternalLinks(currentLang);

    // Re-trigger connector line recalculation on map pages if layout shifted
    setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 30);
  }

  function wrapPreviewFunctions() {
    ["openWjPreview", "openWjRefPreview", "openWjGnPreview"].forEach((fnName) => {
      const origFn = window[fnName];
      if (typeof origFn === "function" && !origFn.__wjWrapped) {
        const wrapped = function (imageSrc, titleText) {
          const translated = currentLang === "KOR" ? translateString(titleText, "KOR") : titleText;
          return origFn.call(this, imageSrc, translated);
        };
        wrapped.__wjWrapped = true;
        window[fnName] = wrapped;
      }
    });

    if (typeof window.sendMessage === "function" && !window.sendMessage.__wjWrapped) {
      const origSend = window.sendMessage;
      window.sendMessage = function () {
        const input = document.getElementById("userMessage");
        if (input && !input.value.trim() && currentLang === "KOR") {
          const phoneNumber = "918754543936";
          const msg = "안녕하세요! 우진 오토모티브 인디아 자동차 부품에 대해 문의드립니다.";
          window.open("https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
          if (typeof window.togglePopup === "function") window.togglePopup();
          return;
        }
        return origSend.apply(this, arguments);
      };
      window.sendMessage.__wjWrapped = true;
    }
  }

  function initLanguageSwitcher() {
    const languageBox = document.querySelector(".wj-language");
    const languageTrigger = document.querySelector(".wj-language-trigger");
    if (!languageBox || !languageTrigger) return;

    const languageOptions = languageBox.querySelectorAll(".wj-language-option");

    function setMenuOpen(isOpen) {
      languageBox.classList.toggle("active", isOpen);
      languageTrigger.setAttribute("aria-expanded", String(isOpen));
    }

    languageTrigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      setMenuOpen(!languageBox.classList.contains("active"));
    });

    languageOptions.forEach((option) => {
      option.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const code =
          (option.dataset.lang || "").toUpperCase() ||
          (option.textContent.includes("한국어") ? "KOR" : "ENG");
        applyLanguage(code);
        setMenuOpen(false);
      });
    });

    document.addEventListener("click", (e) => {
      if (!languageBox.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && languageBox.classList.contains("active")) {
        setMenuOpen(false);
        languageTrigger.focus();
      }
    });
  }

  window.WoojinI18n = {
    apply: applyLanguage,
    getLang: () => currentLang,
    translate: (txt) => translateString(txt, currentLang),
    dict: KO
  };

  let initialized = false;
  function boot() {
    if (!initialized) {
      initialized = true;
      initLanguageSwitcher();
    }
    wrapPreviewFunctions();
    applyLanguage(getInitialLang());
  }

  if (document.body) {
    boot();
  }

  document.addEventListener("DOMContentLoaded", () => {
    boot();
    setTimeout(() => {
      wrapPreviewFunctions();
      if (currentLang === "KOR") applyLanguage("KOR");
    }, 150);
  });
})();
