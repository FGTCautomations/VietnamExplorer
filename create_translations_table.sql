-- Create translations table in Supabase
CREATE TABLE IF NOT EXISTS public.translations (
  id SERIAL PRIMARY KEY,
  key VARCHAR(500) NOT NULL,
  lang VARCHAR(10) NOT NULL,
  value TEXT NOT NULL,
  category VARCHAR(100) DEFAULT 'ui',
  context TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_translations_key_lang ON public.translations(key, lang);
CREATE INDEX IF NOT EXISTS idx_translations_lang ON public.translations(lang);
CREATE INDEX IF NOT EXISTS idx_translations_category ON public.translations(category);

-- Insert sample English translations
INSERT INTO public.translations (key, lang, value, category) VALUES
('welcome.title', 'en', 'Welcome to Vietnam', 'welcome'),
('welcome.subtitle', 'en', 'Your ultimate guide to Vietnam', 'welcome'),
('welcome.description', 'en', 'Discover Vietnam''s hidden gems and cultural treasures', 'welcome'),
('ui.loading', 'en', 'Loading...', 'ui'),
('ui.save', 'en', 'Save', 'ui'),
('ui.cancel', 'en', 'Cancel', 'ui'),
('tabs.destinations', 'en', 'Destinations', 'navigation'),
('tabs.food', 'en', 'Food', 'navigation'),
('tabs.culture', 'en', 'Culture', 'navigation'),
('travel.start_date', 'en', 'Start Date', 'travel');

-- Insert sample Vietnamese translations
INSERT INTO public.translations (key, lang, value, category) VALUES
('welcome.title', 'vi', 'Chào mừng đến với Việt Nam', 'welcome'),
('welcome.subtitle', 'vi', 'Hướng dẫn tối ưu của bạn về Việt Nam', 'welcome'),
('welcome.description', 'vi', 'Khám phá những viên ngọc ẩn và kho báu văn hóa của Việt Nam', 'welcome'),
('ui.loading', 'vi', 'Đang tải...', 'ui'),
('ui.save', 'vi', 'Lưu', 'ui'),
('ui.cancel', 'vi', 'Hủy', 'ui'),
('tabs.destinations', 'vi', 'Điểm Đến', 'navigation'),
('tabs.food', 'vi', 'Ăn Uống', 'navigation'),
('tabs.culture', 'vi', 'Văn Hóa', 'navigation'),
('travel.start_date', 'vi', 'Ngày Bắt Đầu', 'travel');

-- Insert sample Chinese translations
INSERT INTO public.translations (key, lang, value, category) VALUES
('welcome.title', 'zh', '欢迎来到越南', 'welcome'),
('welcome.subtitle', 'zh', '您的越南终极指南', 'welcome'),
('welcome.description', 'zh', '发现越南的隐藏瑰宝和文化宝藏', 'welcome'),
('ui.loading', 'zh', '加载中...', 'ui'),
('ui.save', 'zh', '保存', 'ui'),
('ui.cancel', 'zh', '取消', 'ui'),
('tabs.destinations', 'zh', '目的地', 'navigation'),
('tabs.food', 'zh', '美食', 'navigation'),
('tabs.culture', 'zh', '文化', 'navigation'),
('travel.start_date', 'zh', '开始日期', 'travel');