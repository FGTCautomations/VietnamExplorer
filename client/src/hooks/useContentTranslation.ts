import { useTranslation } from "@/lib/translationSystem";

// Content translations for database content (destinations, attractions, restaurants)
const contentTranslations = {
  // Destination names
  destinations: {
    "Ho Chi Minh City": {
      vi: "Thành phố Hồ Chí Minh",
      zh: "胡志明市",
      es: "Ciudad Ho Chi Minh",
      fr: "Hô-Chi-Minh-Ville"
    },
    "Hanoi": {
      vi: "Hà Nội",
      zh: "河内",
      es: "Hanói",
      fr: "Hanoï"
    },
    "Ha Long Bay": {
      vi: "Vịnh Hạ Long",
      zh: "下龙湾",
      es: "Bahía de Ha Long",
      fr: "Baie d'Ha Long"
    },
    "Hoi An": {
      vi: "Hội An",
      zh: "会安",
      es: "Hoi An",
      fr: "Hoi An"
    },
    "Sapa": {
      vi: "Sa Pa",
      zh: "萨帕",
      es: "Sapa",
      fr: "Sapa"
    },
    "Da Nang": {
      vi: "Đà Nẵng",
      zh: "岘港",
      es: "Da Nang",
      fr: "Da Nang"
    },
    "Hue": {
      vi: "Huế",
      zh: "顺化",
      es: "Hue",
      fr: "Hué"
    }
  },

  // Destination descriptions
  descriptions: {
    "Vietnam's largest city and economic hub, formerly known as Saigon": {
      vi: "Thành phố lớn nhất và trung tâm kinh tế của Việt Nam, trước đây được gọi là Sài Gòn",
      zh: "越南最大城市和经济中心，以前称为西贡",
      es: "La ciudad más grande y centro económico de Vietnam, anteriormente conocida como Saigón",
      fr: "La plus grande ville et centre économique du Vietnam, anciennement connue sous le nom de Saigon"
    },
    "Vietnam's charming capital with French colonial architecture and bustling streets": {
      vi: "Thủ đô quyến rủ của Việt Nam với kiến trúc thuộc địa Pháp và những con phố nhộn nhịp",
      zh: "越南迷人的首都，拥有法国殖民建筑和繁忙的街道",
      es: "La encantadora capital de Vietnam con arquitectura colonial francesa y calles bulliciosas",
      fr: "La charmante capitale du Vietnam avec son architecture coloniale française et ses rues animées"
    }
  },

  // Attraction names
  attractions: {
    "War Remnants Museum": {
      vi: "Bảo tàng Chứng tích Chiến tranh",
      zh: "战争遗迹博物馆",
      es: "Museo de los Vestigios de Guerra",
      fr: "Musée des Vestiges de la Guerre"
    },
    "Ben Thanh Market": {
      vi: "Chợ Bến Thành",
      zh: "滨城市场",
      es: "Mercado Ben Thanh",
      fr: "Marché Ben Thanh"
    },
    "Independence Palace": {
      vi: "Dinh Độc Lập",
      zh: "独立宫",
      es: "Palacio de la Independencia",
      fr: "Palais de l'Indépendance"
    },
    "Cu Chi Tunnels": {
      vi: "Địa đạo Củ Chi",
      zh: "古芝地道",
      es: "Túneles de Cu Chi",
      fr: "Tunnels de Cu Chi"
    },
    "Notre Dame Cathedral": {
      vi: "Nhà thờ Đức Bà",
      zh: "圣母大教堂",
      es: "Catedral de Notre Dame",
      fr: "Cathédrale Notre-Dame"
    },
    "Jade Emperor Pagoda": {
      vi: "Chùa Ngọc Hoàng",
      zh: "玉皇庙",
      es: "Pagoda del Emperador de Jade",
      fr: "Pagode de l'Empereur de Jade"
    }
  },

  // Attraction descriptions
  attractionDescriptions: {
    "Comprehensive museum documenting the Vietnam War with artifacts and exhibits": {
      vi: "Bảo tàng toàn diện tài liệu hóa Chiến tranh Việt Nam với hiện vật và triển lãm",
      zh: "全面记录越南战争的博物馆，有文物和展品",
      es: "Museo integral que documenta la Guerra de Vietnam con artefactos y exhibiciones",
      fr: "Musée complet documentant la guerre du Vietnam avec des artefacts et des expositions"
    },
    "Historic market offering local goods, food, and souvenirs": {
      vi: "Chợ lịch sử cung cấp hàng hóa địa phương, thực phẩm và quà lưu niệm",
      zh: "历史悠久的市场，提供当地商品、食品和纪念品",
      es: "Mercado histórico que ofrece productos locales, comida y recuerdos",
      fr: "Marché historique proposant des produits locaux, de la nourriture et des souvenirs"
    }
  },

  // Category translations
  categories: {
    "Museum": {
      vi: "Bảo tàng",
      zh: "博物馆",
      es: "Museo",
      fr: "Musée"
    },
    "Market": {
      vi: "Chợ",
      zh: "市场",
      es: "Mercado",
      fr: "Marché"
    },
    "Palace": {
      vi: "Cung điện",
      zh: "宫殿",
      es: "Palacio",
      fr: "Palais"
    },
    "Temple": {
      vi: "Đền",
      zh: "寺庙",
      es: "Templo",
      fr: "Temple"
    },
    "Pagoda": {
      vi: "Chùa",
      zh: "宝塔",
      es: "Pagoda",
      fr: "Pagode"
    },
    "Cathedral": {
      vi: "Nhà thờ",
      zh: "大教堂",
      es: "Catedral",
      fr: "Cathédrale"
    }
  },

  // Restaurant descriptions
  restaurantDescriptions: {
    "Authentic": {
      vi: "Đích thực",
      zh: "正宗",
      es: "Auténtico",
      fr: "Authentique"
    },
    "Vietnamese": {
      vi: "Việt Nam",
      zh: "越南菜",
      es: "Vietnamita",
      fr: "Vietnamien"
    },
    "rated by": {
      vi: "được đánh giá bởi",
      zh: "评分来自",
      es: "calificado por",
      fr: "noté par"
    },
    "Google users": {
      vi: "người dùng Google",
      zh: "Google用户",
      es: "usuarios de Google",
      fr: "utilisateurs Google"
    }
  }
};

export function useContentTranslation() {
  const { language } = useTranslation();

  const translateContent = (
    content: string, 
    category: 'destinations' | 'descriptions' | 'attractions' | 'attractionDescriptions' | 'categories' | 'restaurantDescriptions'
  ): string => {
    if (language === 'en' || !content) return content;
    
    const categoryTranslations = contentTranslations[category];
    if (categoryTranslations && categoryTranslations[content] && categoryTranslations[content][language]) {
      return categoryTranslations[content][language];
    }
    
    // For restaurant descriptions, try to translate parts of the text
    if (category === 'restaurantDescriptions') {
      let translatedContent = content;
      
      // Replace "Authentic" at the beginning
      if (content.startsWith('Authentic ')) {
        const authenticTrans = contentTranslations.restaurantDescriptions['Authentic'][language];
        if (authenticTrans) {
          translatedContent = translatedContent.replace('Authentic ', authenticTrans + ' ');
        }
      }
      
      // Replace "Vietnamese" cuisine type
      translatedContent = translatedContent.replace(' Vietnamese', ' ' + (contentTranslations.restaurantDescriptions['Vietnamese'][language] || 'Vietnamese'));
      
      // Replace "rated by X Google users"
      const ratedByMatch = translatedContent.match(/rated by (\d+) Google users/);
      if (ratedByMatch) {
        const count = ratedByMatch[1];
        const ratedByTrans = contentTranslations.restaurantDescriptions['rated by'][language];
        const googleUsersTrans = contentTranslations.restaurantDescriptions['Google users'][language];
        if (ratedByTrans && googleUsersTrans) {
          translatedContent = translatedContent.replace(
            `rated by ${count} Google users`,
            `${ratedByTrans} ${count} ${googleUsersTrans}`
          );
        }
      }
      
      return translatedContent;
    }
    
    return content; // Return original if no translation found
  };

  return { translateContent };
}