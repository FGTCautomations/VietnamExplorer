-- Comprehensive translation seeding for Supabase
-- This file contains all translation keys from the Leo Loves Travel app

-- Navigation translations
INSERT INTO translations (key, language, value, category) VALUES 
('nav.destinations', 'en', 'Destinations', 'navigation'),
('nav.destinations', 'vi', 'Điểm đến', 'navigation'),
('nav.destinations', 'zh', '目的地', 'navigation'),
('nav.destinations', 'es', 'Destinos', 'navigation'),
('nav.destinations', 'fr', 'Destinations', 'navigation'),
('nav.food', 'en', 'Food', 'navigation'),
('nav.food', 'vi', 'Ẩm thực', 'navigation'),
('nav.food', 'zh', '美食', 'navigation'),
('nav.food', 'es', 'Comida', 'navigation'),
('nav.food', 'fr', 'Nourriture', 'navigation'),
('nav.photos', 'en', 'Photos', 'navigation'),
('nav.photos', 'vi', 'Hình ảnh', 'navigation'),
('nav.photos', 'zh', '照片', 'navigation'),
('nav.photos', 'es', 'Fotos', 'navigation'),
('nav.photos', 'fr', 'Photos', 'navigation'),
('nav.transport', 'en', 'Transport', 'navigation'),
('nav.transport', 'vi', 'Giao thông', 'navigation'),
('nav.transport', 'zh', '交通', 'navigation'),
('nav.transport', 'es', 'Transporte', 'navigation'),
('nav.transport', 'fr', 'Transport', 'navigation'),
('nav.currency', 'en', 'Currency', 'navigation'),
('nav.currency', 'vi', 'Tiền tệ', 'navigation'),
('nav.currency', 'zh', '货币', 'navigation'),
('nav.currency', 'es', 'Moneda', 'navigation'),
('nav.currency', 'fr', 'Devise', 'navigation'),
('nav.culture', 'en', 'Culture', 'navigation'),
('nav.culture', 'vi', 'Văn hóa', 'navigation'),
('nav.culture', 'zh', '文化', 'navigation'),
('nav.culture', 'es', 'Cultura', 'navigation'),
('nav.culture', 'fr', 'Culture', 'navigation'),
('nav.itinerary', 'en', 'Itinerary', 'navigation'),
('nav.itinerary', 'vi', 'Lịch trình', 'navigation'),
('nav.itinerary', 'zh', '行程', 'navigation'),
('nav.itinerary', 'es', 'Itinerario', 'navigation'),
('nav.itinerary', 'fr', 'Itinéraire', 'navigation'),
('nav.admin', 'en', 'Admin', 'navigation'),
('nav.admin', 'vi', 'Quản trị', 'navigation'),
('nav.admin', 'zh', '管理', 'navigation'),
('nav.admin', 'es', 'Admin', 'navigation'),
('nav.admin', 'fr', 'Admin', 'navigation');

-- Common button translations
INSERT INTO translations (key, language, value, category) VALUES 
('button.login', 'en', 'Login', 'buttons'),
('button.login', 'vi', 'Đăng nhập', 'buttons'),
('button.login', 'zh', '登录', 'buttons'),
('button.login', 'es', 'Iniciar sesión', 'buttons'),
('button.login', 'fr', 'Se connecter', 'buttons'),
('button.logout', 'en', 'Logout', 'buttons'),
('button.logout', 'vi', 'Đăng xuất', 'buttons'),
('button.logout', 'zh', '退出', 'buttons'),
('button.logout', 'es', 'Cerrar sesión', 'buttons'),
('button.logout', 'fr', 'Se déconnecter', 'buttons'),
('button.signup', 'en', 'Sign Up', 'buttons'),
('button.signup', 'vi', 'Đăng ký', 'buttons'),
('button.signup', 'zh', '注册', 'buttons'),
('button.signup', 'es', 'Registrarse', 'buttons'),
('button.signup', 'fr', 'S''inscrire', 'buttons'),
('button.save', 'en', 'Save', 'buttons'),
('button.save', 'vi', 'Lưu', 'buttons'),
('button.save', 'zh', '保存', 'buttons'),
('button.save', 'es', 'Guardar', 'buttons'),
('button.save', 'fr', 'Sauvegarder', 'buttons'),
('button.cancel', 'en', 'Cancel', 'buttons'),
('button.cancel', 'vi', 'Hủy', 'buttons'),
('button.cancel', 'zh', '取消', 'buttons'),
('button.cancel', 'es', 'Cancelar', 'buttons'),
('button.cancel', 'fr', 'Annuler', 'buttons');

-- Destinations tab translations
INSERT INTO translations (key, language, value, category) VALUES 
('destinations.search_placeholder', 'en', 'Search destinations...', 'destinations'),
('destinations.search_placeholder', 'vi', 'Tìm kiếm điểm đến...', 'destinations'),
('destinations.search_placeholder', 'zh', '搜索目的地...', 'destinations'),
('destinations.search_placeholder', 'es', 'Buscar destinos...', 'destinations'),
('destinations.search_placeholder', 'fr', 'Rechercher des destinations...', 'destinations'),
('destinations.featured', 'en', 'Featured Destinations', 'destinations'),
('destinations.featured', 'vi', 'Điểm Đến Nổi Bật', 'destinations'),
('destinations.featured', 'zh', '精选目的地', 'destinations'),
('destinations.featured', 'es', 'Destinos Destacados', 'destinations'),
('destinations.featured', 'fr', 'Destinations Vedettes', 'destinations'),
('destinations.all', 'en', 'All Destinations', 'destinations'),
('destinations.all', 'vi', 'Tất Cả Điểm Đến', 'destinations'),
('destinations.all', 'zh', '所有目的地', 'destinations'),
('destinations.all', 'es', 'Todos los Destinos', 'destinations'),
('destinations.all', 'fr', 'Toutes les Destinations', 'destinations');

-- Common terms
INSERT INTO translations (key, language, value, category) VALUES 
('common.attractions', 'en', 'attractions', 'common'),
('common.attractions', 'vi', 'điểm tham quan', 'common'),
('common.attractions', 'zh', '景点', 'common'),
('common.attractions', 'es', 'atracciones', 'common'),
('common.attractions', 'fr', 'attractions', 'common'),
('common.error', 'en', 'Error', 'common'),
('common.error', 'vi', 'Lỗi', 'common'),
('common.error', 'zh', '错误', 'common'),
('common.error', 'es', 'Error', 'common'),
('common.error', 'fr', 'Erreur', 'common');

-- Landing page
INSERT INTO translations (key, language, value, category) VALUES 
('landing.title', 'en', 'Discover Vietnam', 'landing'),
('landing.title', 'vi', 'Khám phá Việt Nam', 'landing'),
('landing.title', 'zh', '探索越南', 'landing'),
('landing.title', 'es', 'Descubre Vietnam', 'landing'),
('landing.title', 'fr', 'Découvrez le Vietnam', 'landing'),
('landing.subtitle', 'en', 'Your ultimate travel companion for exploring Vietnam', 'landing'),
('landing.subtitle', 'vi', 'Người bạn đồng hành lý tưởng để khám phá Việt Nam', 'landing'),
('landing.subtitle', 'zh', '您探索越南的终极旅行伴侣', 'landing'),
('landing.subtitle', 'es', 'Tu compañero de viaje definitivo para explorar Vietnam', 'landing'),
('landing.subtitle', 'fr', 'Votre compagnon de voyage ultime pour explorer le Vietnam', 'landing');

-- Language names
INSERT INTO translations (key, language, value, category) VALUES 
('language.english', 'en', 'English', 'language'),
('language.english', 'vi', 'Tiếng Anh', 'language'),
('language.english', 'zh', '英语', 'language'),
('language.english', 'es', 'Inglés', 'language'),
('language.english', 'fr', 'Anglais', 'language'),
('language.vietnamese', 'en', 'Vietnamese', 'language'),
('language.vietnamese', 'vi', 'Tiếng Việt', 'language'),
('language.vietnamese', 'zh', '越南语', 'language'),
('language.vietnamese', 'es', 'Vietnamita', 'language'),
('language.vietnamese', 'fr', 'Vietnamien', 'language'),
('language.chinese', 'en', 'Chinese', 'language'),
('language.chinese', 'vi', 'Tiếng Trung', 'language'),
('language.chinese', 'zh', '中文', 'language'),
('language.chinese', 'es', 'Chino', 'language'),
('language.chinese', 'fr', 'Chinois', 'language');

-- Travel period
INSERT INTO translations (key, language, value, category) VALUES 
('travel_period.title', 'en', 'Set Your Travel Period', 'travel_period'),
('travel_period.title', 'vi', 'Đặt thời gian du lịch', 'travel_period'),
('travel_period.title', 'zh', '设置旅行时间', 'travel_period'),
('travel_period.title', 'es', 'Establecer período de viaje', 'travel_period'),
('travel_period.title', 'fr', 'Définir votre période de voyage', 'travel_period'),
('travel_period.start_date', 'en', 'Start Date', 'travel_period'),
('travel_period.start_date', 'vi', 'Ngày bắt đầu', 'travel_period'),
('travel_period.start_date', 'zh', '开始日期', 'travel_period'),
('travel_period.start_date', 'es', 'Fecha de inicio', 'travel_period'),
('travel_period.start_date', 'fr', 'Date de début', 'travel_period'),
('travel_period.end_date', 'en', 'End Date', 'travel_period'),
('travel_period.end_date', 'vi', 'Ngày kết thúc', 'travel_period'),
('travel_period.end_date', 'zh', '结束日期', 'travel_period'),
('travel_period.end_date', 'es', 'Fecha de fin', 'travel_period'),
('travel_period.end_date', 'fr', 'Date de fin', 'travel_period');

ON CONFLICT (key, language) DO UPDATE SET 
value = EXCLUDED.value,
category = EXCLUDED.category,
updated_at = NOW();