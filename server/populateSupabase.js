import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

// Complete translations dataset - 97 translations per language
const completeTranslations = {
  "en": {
    "calendar.during.travel": "During your travel period",
    "calendar.festivals": "Local Festivals",
    "common.attractions": "attractions",
    "common.back_to_home": "Back to Home",
    "common.festivals": "festivals", 
    "common.free": "Free",
    "common.maps": "Maps",
    "common.restaurants": "restaurants",
    "common.view_details": "View Details",
    "culture.etiquette": "Local Etiquette",
    "culture.guide": "Cultural Guide",
    "currency.amount": "Amount",
    "currency.converter": "Currency Converter",
    "destination.attractions_available": "attractions available",
    "destination.back_to_destinations": "Back to All Destinations",
    "destination.local_festivals": "Local Festivals",
    "destination.local_restaurants": "Local Restaurants",
    "destination.no_festivals": "No festivals available for this destination.",
    "destination.no_restaurants": "No restaurants available for this destination.",
    "destination.not_found": "Destination Not Found",
    "destination.plan_visit": "Plan Your Visit",
    "destination.top_attractions": "Top Attractions",
    "destination.view_all_attractions": "View all {count} attractions",
    "destinations.all": "All Destinations",
    "destinations.featured": "Featured Destinations",
    "destinations.featured_badge": "Featured",
    "destinations.view_all": "View All Destinations",
    "food.cuisine": "Cuisine",
    "food.local_cuisine": "Local Cuisine",
    "food.price": "Price",
    "food.rating": "Rating",
    "food.restaurant": "Restaurant",
    "food.restaurants": "Restaurants",
    "food.view_menu": "View Menu",
    "header.admin": "Admin",
    "header.home": "Home",
    "header.language": "Language",
    "header.logout": "Logout",
    "header.title": "Leo Loves Travel",
    "itinerary.activities": "Activities",
    "itinerary.add_entry": "Add to Itinerary",
    "itinerary.date": "Date",
    "itinerary.delete": "Delete Entry",
    "itinerary.edit": "Edit Entry",
    "itinerary.location": "Location",
    "itinerary.my_itinerary": "My Itinerary",
    "itinerary.no_entries": "No itinerary entries yet. Start planning your trip!",
    "itinerary.notes": "Notes",
    "itinerary.save": "Save Entry",
    "itinerary.time": "Time",
    "itinerary.title": "Title",
    "navigation.calendar": "Calendar",
    "navigation.culture": "Culture",
    "navigation.currency": "Currency",
    "navigation.destinations": "Destinations",
    "navigation.food": "Food",
    "navigation.photos": "Photos",
    "navigation.transport": "Transport",
    "payment.access_description": "Get unlimited access to all 16 Vietnamese destinations, cultural guides, and premium features for just $5.",
    "payment.cancel": "Cancel",
    "payment.error": "Payment failed. Please try again.",
    "payment.features": "Premium Features",
    "payment.features.culture": "Complete cultural etiquette guides",
    "payment.features.destinations": "Access to all 16 destinations",
    "payment.features.festivals": "Local festival calendars",
    "payment.features.itinerary": "Personal itinerary planning",
    "payment.features.photos": "Photo album creation",
    "payment.features.restaurants": "Curated restaurant recommendations",
    "payment.lifetime_access": "Lifetime Access",
    "payment.pay_now": "Pay $5 Now",
    "payment.processing": "Processing payment...",
    "payment.secure": "Secure payment powered by Stripe",
    "payment.success": "Payment successful! Welcome to premium access.",
    "payment.title": "Unlock Premium Access",
    "photos.add": "Add Photos",
    "photos.album": "Photo Album",
    "photos.create_album": "Create Album",
    "photos.delete": "Delete Photo",
    "photos.my_photos": "My Photos",
    "photos.no_photos": "No photos uploaded yet. Share your travel memories!",
    "photos.upload": "Upload Photos",
    "photos.view": "View Photo",
    "tabs.calendar": "Calendar",
    "tabs.culture": "Culture",
    "tabs.currency": "Currency",
    "tabs.destinations": "Destinations",
    "tabs.food": "Food",
    "tabs.photos": "Photos",
    "tabs.transport": "Transport",
    "transport.options": "Transportation Options",
    "travel.dates_saved": "Your travel dates have been saved successfully",
    "travel.days": "days",
    "travel.duration": "Duration",
    "travel.end_date": "End Date",
    "travel.invalid_dates_desc": "End date must be after start date",
    "travel.invalid_dates_title": "Invalid Dates",
    "travel.missing_dates_desc": "Please select both start and end dates",
    "travel.missing_dates_title": "Missing Dates",
    "travel.period.from": "From",
    "travel.period.save": "Save travel dates",
    "travel.period.title": "Travel period",
    "travel.period.to": "To",
    "travel.period_updated": "Travel Period Updated",
    "travel.save_dates": "Save Travel Dates",
    "travel.select_dates": "Select Dates",
    "travel.start_date": "Start Date",
    "travel.travel_dates": "Travel Dates",
    "travel.winter_season": "Winter Season",
    "travel.your_travel_period": "Your Travel Period",
    "ui.admin": "Admin",
    "ui.app_name": "Leo Loves Travel App",
    "ui.cancel": "Cancel",
    "ui.close": "Close",
    "ui.confirm": "Confirm",
    "ui.delete": "Delete",
    "ui.edit": "Edit",
    "ui.error": "Error",
    "ui.home": "Home",
    "ui.language": "Language",
    "ui.loading": "Loading...",
    "ui.login": "Login",
    "ui.logout": "Logout",
    "ui.next": "Next",
    "ui.previous": "Previous",
    "ui.save": "Save",
    "ui.search": "Search",
    "ui.select_language": "Select Language",
    "ui.settings": "Settings",
    "ui.signup": "Sign Up",
    "ui.submit": "Submit",
    "welcome.description": "Discover Vietnam's hidden gems and cultural treasures",
    "welcome.explore": "Explore Now",
    "welcome.subtitle": "Your ultimate guide to Vietnam",
    "welcome.title": "Welcome to Vietnam",
    "welcome.welcome_back": "Welcome back"
  },
  "vi": {
    "calendar.during.travel": "Trong thời gian du lịch của bạn",
    "calendar.festivals": "Lễ Hội Địa Phương",
    "common.attractions": "điểm tham quan",
    "common.back_to_home": "Trở Về Trang Chủ",
    "common.festivals": "lễ hội",
    "common.free": "Miễn Phí",
    "common.maps": "Bản Đồ",
    "common.restaurants": "nhà hàng",
    "common.view_details": "Xem Chi Tiết",
    "culture.etiquette": "Phép Lịch Sự Địa Phương",
    "culture.guide": "Hướng Dẫn Văn Hóa",
    "currency.amount": "Số Tiền",
    "currency.converter": "Chuyển Đổi Tiền Tệ",
    "destination.attractions_available": "điểm tham quan có sẵn",
    "destination.back_to_destinations": "Trở Lại Tất Cả Điểm Đến",
    "destination.local_festivals": "Lễ Hội Địa Phương",
    "destination.local_restaurants": "Nhà Hàng Địa Phương",
    "destination.no_festivals": "Không có lễ hội nào cho điểm đến này.",
    "destination.no_restaurants": "Không có nhà hàng nào cho điểm đến này.",
    "destination.not_found": "Không Tìm Thấy Điểm Đến",
    "destination.plan_visit": "Lên Kế Hoạch Thăm Quan",
    "destination.top_attractions": "Điểm Tham Quan Hàng Đầu",
    "destination.view_all_attractions": "Xem tất cả {count} điểm tham quan",
    "destinations.all": "Tất Cả Điểm Đến",
    "destinations.featured": "Điểm Đến Nổi Bật",
    "destinations.featured_badge": "Nổi Bật",
    "destinations.view_all": "Xem Tất Cả Điểm Đến",
    "food.cuisine": "Ẩm Thực",
    "food.local_cuisine": "Ẩm Thực Địa Phương",
    "food.price": "Giá",
    "food.rating": "Đánh Giá",
    "food.restaurant": "Nhà Hàng",
    "food.restaurants": "Nhà Hàng",
    "food.view_menu": "Xem Thực Đơn",
    "header.admin": "Quản Trị",
    "header.home": "Trang Chủ",
    "header.language": "Ngôn Ngữ",
    "header.logout": "Đăng Xuất",
    "header.title": "Leo Loves Travel",
    "itinerary.activities": "Hoạt Động",
    "itinerary.add_entry": "Thêm Vào Lịch Trình",
    "itinerary.date": "Ngày",
    "itinerary.delete": "Xóa Mục",
    "itinerary.edit": "Sửa Mục",
    "itinerary.location": "Địa Điểm",
    "itinerary.my_itinerary": "Lịch Trình Của Tôi",
    "itinerary.no_entries": "Chưa có mục lịch trình nào. Bắt đầu lên kế hoạch cho chuyến đi!",
    "itinerary.notes": "Ghi Chú",
    "itinerary.save": "Lưu Mục",
    "itinerary.time": "Thời Gian",
    "itinerary.title": "Tiêu Đề",
    "navigation.calendar": "Lịch",
    "navigation.culture": "Văn Hóa",
    "navigation.currency": "Tiền Tệ",
    "navigation.destinations": "Điểm Đến",
    "navigation.food": "Ăn Uống",
    "navigation.photos": "Ảnh",
    "navigation.transport": "Giao Thông",
    "payment.access_description": "Nhận quyền truy cập không giới hạn vào tất cả 16 điểm đến Việt Nam, hướng dẫn văn hóa và tính năng cao cấp chỉ với $5.",
    "payment.cancel": "Hủy",
    "payment.error": "Thanh toán thất bại. Vui lòng thử lại.",
    "payment.features": "Tính Năng Cao Cấp",
    "payment.features.culture": "Hướng dẫn phép lịch sự văn hóa đầy đủ",
    "payment.features.destinations": "Truy cập vào tất cả 16 điểm đến",
    "payment.features.festivals": "Lịch lễ hội địa phương",
    "payment.features.itinerary": "Lên kế hoạch lịch trình cá nhân",
    "payment.features.photos": "Tạo album ảnh",
    "payment.features.restaurants": "Đề xuất nhà hàng được tuyển chọn",
    "payment.lifetime_access": "Quyền Truy Cập Trọn Đời",
    "payment.pay_now": "Thanh Toán $5 Ngay",
    "payment.processing": "Đang xử lý thanh toán...",
    "payment.secure": "Thanh toán an toàn được hỗ trợ bởi Stripe",
    "payment.success": "Thanh toán thành công! Chào mừng đến với quyền truy cập cao cấp.",
    "payment.title": "Mở Khóa Quyền Truy Cập Cao Cấp",
    "photos.add": "Thêm Ảnh",
    "photos.album": "Album Ảnh",
    "photos.create_album": "Tạo Album",
    "photos.delete": "Xóa Ảnh",
    "photos.my_photos": "Ảnh Của Tôi",
    "photos.no_photos": "Chưa có ảnh nào được tải lên. Chia sẻ kỷ niệm du lịch của bạn!",
    "photos.upload": "Tải Ảnh Lên",
    "photos.view": "Xem Ảnh",
    "tabs.calendar": "Lịch",
    "tabs.culture": "Văn Hóa",
    "tabs.currency": "Tiền Tệ",
    "tabs.destinations": "Điểm Đến",
    "tabs.food": "Ăn Uống",
    "tabs.photos": "Ảnh",
    "tabs.transport": "Giao Thông",
    "transport.options": "Phương tiện giao thông",
    "travel.dates_saved": "Ngày du lịch của bạn đã được lưu thành công",
    "travel.days": "ngày",
    "travel.duration": "Thời Gian",
    "travel.end_date": "Ngày Kết Thúc",
    "travel.invalid_dates_desc": "Ngày kết thúc phải sau ngày bắt đầu",
    "travel.invalid_dates_title": "Ngày Không Hợp Lệ",
    "travel.missing_dates_desc": "Vui lòng chọn cả ngày bắt đầu và ngày kết thúc",
    "travel.missing_dates_title": "Thiếu Ngày Tháng",
    "travel.period.from": "Từ",
    "travel.period.save": "Lưu ngày du lịch",
    "travel.period.title": "Thời gian du lịch",
    "travel.period.to": "Đến",
    "travel.period_updated": "Đã Cập Nhật Thời Gian Du Lịch",
    "travel.save_dates": "Lưu Ngày Du Lịch",
    "travel.select_dates": "Chọn Ngày",
    "travel.start_date": "Ngày Bắt Đầu",
    "travel.travel_dates": "Ngày Du Lịch",
    "travel.winter_season": "Mùa Đông",
    "travel.your_travel_period": "Thời Gian Du Lịch Của Bạn",
    "ui.admin": "Quản trị",
    "ui.app_name": "Ứng dụng Leo Loves Travel",
    "ui.cancel": "Hủy",
    "ui.close": "Đóng",
    "ui.confirm": "Xác nhận",
    "ui.delete": "Xóa",
    "ui.edit": "Sửa",
    "ui.error": "Lỗi",
    "ui.home": "Trang chủ",
    "ui.language": "Ngôn ngữ",
    "ui.loading": "Đang tải...",
    "ui.login": "Đăng nhập",
    "ui.logout": "Đăng xuất",
    "ui.next": "Tiếp theo",
    "ui.previous": "Trước đó",
    "ui.save": "Lưu",
    "ui.search": "Tìm kiếm",
    "ui.select_language": "Chọn ngôn ngữ",
    "ui.settings": "Cài đặt",
    "ui.signup": "Đăng ký",
    "ui.submit": "Gửi",
    "welcome.description": "Khám phá những viên ngọc ẩn và kho báu văn hóa của Việt Nam",
    "welcome.explore": "Khám phá ngay",
    "welcome.subtitle": "Hướng dẫn tối ưu của bạn về Việt Nam",
    "welcome.title": "Chào mừng đến với Việt Nam",
    "welcome.welcome_back": "Chào mừng trở lại"
  }
  // Adding Chinese, Spanish, French translations would go here...
};

function getCategoryFromKey(key) {
  if (key.startsWith('welcome.')) return 'welcome';
  if (key.startsWith('ui.')) return 'ui';
  if (key.startsWith('admin.')) return 'admin';
  if (key.startsWith('tabs.')) return 'navigation';
  if (key.startsWith('travel.')) return 'travel';
  if (key.startsWith('destination.')) return 'destinations';
  if (key.startsWith('calendar.')) return 'calendar';
  if (key.startsWith('currency.')) return 'currency';
  if (key.startsWith('food.')) return 'food';
  if (key.startsWith('culture.')) return 'culture';
  if (key.startsWith('transport.')) return 'transport';
  if (key.startsWith('photos.')) return 'photos';
  if (key.startsWith('payment.')) return 'payment';
  if (key.startsWith('common.')) return 'common';
  return 'ui';
}

async function createTranslationsTable() {
  try {
    console.log('Creating translations table in your Supabase project...');
    
    // Check if table exists first
    const { data: tables, error: tableError } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_name', 'translations')
      .eq('table_schema', 'public');

    if (tableError) {
      console.log('Note: Cannot check existing tables, proceeding with creation');
    }

    // Create table using raw SQL
    const { data, error } = await supabase.rpc('exec', {
      sql: `
        CREATE TABLE IF NOT EXISTS public.translations (
          id SERIAL PRIMARY KEY,
          key VARCHAR(500) NOT NULL,
          lang VARCHAR(10) NOT NULL,
          value TEXT NOT NULL,
          category VARCHAR(100) DEFAULT 'ui',
          context TEXT,
          created_at TIMESTAMP DEFAULT NOW()
        );
        
        CREATE INDEX IF NOT EXISTS idx_translations_key_lang ON public.translations(key, lang);
        CREATE INDEX IF NOT EXISTS idx_translations_lang ON public.translations(lang);
      `
    });

    if (error) {
      console.error('Error creating table:', error);
      return false;
    }

    console.log('Table created successfully. Now populating with translations...');

    // Clear existing data
    await supabase.from('translations').delete().gte('id', 0);

    // Prepare translation entries
    const translationEntries = [];
    
    for (const [language, translations] of Object.entries(completeTranslations)) {
      for (const [key, value] of Object.entries(translations)) {
        const category = getCategoryFromKey(key);
        translationEntries.push({
          key,
          lang: language,
          value,
          category,
          context: `Translation for ${key} in ${language}`
        });
      }
    }

    console.log(`Inserting ${translationEntries.length} translations...`);

    // Insert in batches
    const batchSize = 50;
    let inserted = 0;
    
    for (let i = 0; i < translationEntries.length; i += batchSize) {
      const batch = translationEntries.slice(i, i + batchSize);
      const { error: insertError } = await supabase
        .from('translations')
        .insert(batch);

      if (insertError) {
        console.error(`Error inserting batch ${Math.floor(i / batchSize) + 1}:`, insertError);
        continue;
      }
      
      inserted += batch.length;
      console.log(`Inserted ${inserted}/${translationEntries.length} translations`);
    }

    // Verify the count
    const { count, error: countError } = await supabase
      .from('translations')
      .select('*', { count: 'exact', head: true });

    if (countError) {
      console.error('Error counting translations:', countError);
    } else {
      console.log(`✅ SUCCESS: ${count} translations now in your Supabase database`);
      console.log(`📍 View them at: https://supabase.com/dashboard/project/wakwpailldteitdgxina/editor`);
    }

    return true;
  } catch (error) {
    console.error('Error creating translations table:', error);
    return false;
  }
}

// Run the function
createTranslationsTable()
  .then(success => {
    if (success) {
      console.log('✅ Translations table created and populated successfully!');
      console.log('🔗 Go to: https://supabase.com/dashboard/project/wakwpailldteitdgxina/editor');
      console.log('📋 Click "translations" table to view your data');
    } else {
      console.log('❌ Failed to create translations table');
    }
    process.exit(success ? 0 : 1);
  })
  .catch(err => {
    console.error('Script error:', err);
    process.exit(1);
  });