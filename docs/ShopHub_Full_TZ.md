# ShopHub Full TZ

## 1. Hujjat Pasporti

- Loyiha nomi: `ShopHub` (vaqtinchalik nom)
- Hujjat turi: Full Technical Specification / TZ
- Versiya: `1.0`
- Holat: `Implementation-ready draft`
- Sana: `2026-04-02`
- Til: `Uzbek`

## 2. Loyiha Tavsifi

### 2.1 Loyiha turi

Ko'p kategoriyali ecommerce platforma.

### 2.2 Loyiha maqsadi

Foydalanuvchilarga turli mahsulotlarni online ko'rish, qidirish, filtrlash, savatga qo'shish, buyurtma berish va shaxsiy kabinet orqali buyurtmalarini boshqarish imkonini beruvchi zamonaviy ecommerce tizim yaratish.

### 2.3 Biznes maqsadlari

- Mahsulotlarni katalog ko'rinishida tez va qulay taqdim etish
- Online buyurtma jarayonini maksimal oddiy qilish
- Admin uchun mahsulot, buyurtma va kontent boshqaruvini markazlashtirish
- Kelajakda payment, notification va multi-vendor kabi funksiyalarni qo'shishga tayyor baza qurish

### 2.4 Platforma natijasi

Yakuniy tizim quyidagi asosiy bloklarni o'z ichiga oladi:

- Public storefront
- User cabinet
- Admin panel
- REST API backend
- Media management
- Deployment-ready infratuzilma

## 3. Scope

### 3.1 MVP ichiga kiradi

- Authentication
- Home page
- Category va catalog
- Product list va product detail
- Search va filter
- Wishlist
- Cart
- Checkout
- Order system
- User profile
- Address management
- Review system
- Basic admin panel
- Banner management

### 3.2 MVP ichiga kirmaydi

- Click / Payme integratsiya
- Card payment gateway
- Cashback
- Referral system
- Promo code engine
- AI recommendation
- Multi-vendor
- Seller panel
- Return / refund automation
- Chat support
- Telegram / SMS notification production integratsiyasi

### 3.3 Post-MVP reja

- Click / Payme
- Telegram notification
- SMS notification
- Promo code
- Advanced analytics
- Seller panel
- Multi-vendor arxitekturasi

## 4. User Rollar va Permissionlar

### 4.1 Guest

- Home page ko'radi
- Catalog va product detail ko'radi
- Search va filter ishlatadi
- Wishlist / cart uchun local holatda ishlashi mumkin
- Checkoutdan oldin login yoki guest checkout qarori biznesga bog'liq

### 4.2 Registered User

- Profil boshqaradi
- Cart ishlatadi
- Buyurtma beradi
- Wishlist ishlatadi
- Bir nechta address saqlaydi
- Order history ko'radi
- Xarid qilgan mahsulotiga review qoldiradi

### 4.3 Admin

- Userlar ro'yxatini ko'radi
- Category va brandlarni boshqaradi
- Product va stockni boshqaradi
- Buyurtmalar statusini boshqaradi
- Banner va promo bloklarni boshqaradi
- Reviewlarni moderatsiya qiladi
- Dashboard statistikalarini ko'radi

## 5. Texnologik Stack

### 5.1 Backend

- Python
- Django
- Django REST Framework
- PostgreSQL
- Redis
- Celery
- JWT Authentication
- Pillow
- Django Admin
- Gunicorn

### 5.2 Frontend

- React
- Vite
- React Router DOM
- Axios
- Redux Toolkit yoki Zustand
- Tailwind CSS
- React Hook Form
- Zod yoki Yup
- Swiper.js
- Chart library admin uchun

### 5.3 Deploy va infra

- Docker
- Nginx
- Gunicorn
- VPS yoki cloud server
- Media va static servislar

## 6. Yuqori Darajadagi Arxitektura

### 6.1 Backend app lar

- `accounts`
- `categories`
- `products`
- `cart`
- `orders`
- `payments`
- `wishlist`
- `reviews`
- `banners`
- `notifications`
- `common`

### 6.2 API arxitekturasi

API `REST` formatida ishlaydi.

Asosiy prefix lar:

- `/api/auth/`
- `/api/users/`
- `/api/categories/`
- `/api/products/`
- `/api/cart/`
- `/api/orders/`
- `/api/wishlist/`
- `/api/reviews/`
- `/api/banners/`

### 6.3 Frontend arxitekturasi

- React SPA
- Public layout va private layout ajratiladi
- Admin panel alohida layout bilan ishlaydi
- API qatlamida `axios` instance va auth interceptor bo'ladi
- State management global savat, auth, wishlist, user info uchun ishlatiladi
- Reusable UI kit komponentlar asosida sahifalar yig'iladi

### 6.4 Infra komponentlari

- PostgreSQL: asosiy transactional data
- Redis: cache, Celery broker, rate limiting
- Celery: email queue, background jobs
- Nginx: reverse proxy, static/media serve
- Docker: local va production container orchestration uchun

## 7. Asosiy Biznes Qoidalar

- Har bir mahsulot `active/inactive` holatga ega bo'ladi
- Har bir category `active/inactive` bo'lishi mumkin
- `slug` lar unique bo'lishi kerak
- `email` unique bo'ladi
- `phone` berilsa unique bo'lishi tavsiya etiladi
- Stockdan ortiq mahsulot savatga qo'shib bo'lmaydi
- Variantli mahsulotda variant tanlash majburiy
- Review faqat xarid qilgan foydalanuvchi tomonidan yoziladi
- Bitta user bitta mahsulotga bitta review qoldira oladi
- Checkout vaqtida stock va narx qayta validatsiya qilinadi
- Order cancelled bo'lsa stock qaytariladi
- Admin route lar maxsus permission bilan himoyalanadi

## 8. Functional Modullar

### 8.1 Authentication moduli

#### Maqsad

Foydalanuvchini ro'yxatdan o'tkazish, tizimga kiritish va akkauntini boshqarish.

#### Funksiyalar

- Register
- Login
- Logout
- Token refresh
- Forgot password
- Reset password
- Profile edit
- Password change

#### Qoidalar

- Parol kamida `8` ta belgidan iborat bo'ladi
- Kuchli parol talabi: katta harf, kichik harf, raqam, kamida 1 maxsus belgi tavsiya etiladi
- Email unique
- Telefon field optional, lekin mavjud bo'lsa unique
- JWT access va refresh token ishlatiladi
- Logout refresh tokenni invalidatsiya qiladi

#### Muhim izoh

Telefon orqali full auth flow uchun SMS/OTP provider kerak bo'ladi. Agar SMS provider tayyor bo'lmasa, MVPda email-based auth primary variant sifatida olinadi.

### 8.2 Home Page moduli

#### Maqsad

Platformani birinchi kirishda ishonchli va konversiyaga yo'naltirilgan ko'rinishda taqdim etish.

#### Bo'limlar

- Header
- Top mini bar
- Search bar
- Categories menu
- Hero banner slider
- Popular categories
- Featured products
- Discount products
- Latest products
- Benefits section
- Promo section
- Footer

#### Dinamik kontent

Quyidagilar admin orqali o'zgaradi:

- Hero bannerlar
- Promo bloklar
- Featured mahsulotlar
- Home section tartibi

### 8.3 Category moduli

#### Funksiyalar

- Asosiy category yaratish
- Subcategory yaratish
- `slug`
- Ikonka yoki rasm
- `active/inactive`
- Sorting order

#### Qoidalar

- Category tree 2 yoki 3 darajagacha cheklanishi tavsiya etiladi
- Faqat `is_active=True` bo'lgan kategoriyalar public frontendda ko'rsatiladi

### 8.4 Brand moduli

#### Funksiyalar

- Brand yaratish
- Brand logo
- `slug`
- Active/inactive holati
- Catalog filterda brand bo'yicha qidirish

### 8.5 Product moduli

#### Asosiy maydonlar

- Nomi
- `slug`
- Qisqa tavsif
- To'liq tavsif
- Category
- Brand
- Narx
- Eski narx
- Chegirma foizi
- SKU
- Stock soni
- `active status`
- `featured status`
- `created_at`
- `updated_at`

#### Qo'shimcha entitylar

- Product images
- Product attributes
- Product variants
- Product specifications

#### Product variant misollar

- Rang
- Size
- Xotira
- Model
- Hajm

#### Product specification misollar

- Ekran
- Protsessor
- Kamera
- Batareya
- Xotira

#### Qoidalar

- `old_price > price` bo'lsa discount mavjud deb hisoblanadi
- `sku` unique bo'lishi kerak
- Image galleryda kamida 1 ta asosiy rasm bo'lishi kerak
- Agar variant mavjud bo'lsa stock variant kesimida yuritilishi tavsiya etiladi

### 8.6 Search moduli

#### Funksiyalar

- Nom bo'yicha qidiruv
- Category bo'yicha filter
- Brand bo'yicha filter
- Price range filter
- Sorting:
- arzonidan qimmatga
- qimmatidan arzonga
- eng mashhur
- eng yangi

#### Qo'shimcha talablar

- Debounced search input
- Search suggestion
- Search result page
- Query param orqali filter state saqlanishi

#### Tavsiya

Debounce `300-500ms`, minimum `2` belgi bilan suggestion chiqishi tavsiya etiladi.

### 8.7 Product Detail moduli

#### Bo'limlar

- Product image gallery
- Nomi
- Narx
- Eski narx
- Discount
- Stock status
- Qisqa tavsif
- Atributlar
- Variant tanlash
- Quantity tanlash
- Add to cart
- Add to wishlist
- Reviews
- Similar products

#### Harakatlar

- Variant tanlash
- Quantity tanlash
- Savatga qo'shish
- Wishlistga qo'shish

### 8.8 Wishlist moduli

#### Funksiyalar

- Wishlistga qo'shish
- Wishlistdan o'chirish
- Wishlist ro'yxatini ko'rish

#### Qoidalar

- Auth foydalanuvchi uchun serverda saqlanadi
- Guest foydalanuvchi uchun local storage fallback ishlatilishi mumkin
- Duplicate wishlist item yaratilmasligi kerak

### 8.9 Cart moduli

#### Funksiyalar

- Cartga mahsulot qo'shish
- Quantity o'zgartirish
- Productni o'chirish
- Umumiy summani hisoblash
- Discount hisoblash
- Shipping narxini hisoblash

#### Qoidalar

- Stockdan ortiq mahsulot qo'shib bo'lmaydi
- Variant mavjud bo'lsa variant majburiy
- `price_at_time` saqlanadi
- Bir xil product + bir xil variant bir savatda bitta item sifatida birlashtiriladi

#### Muhim checkout qoidasi

Cartga qo'shilgan paytdagi narx snapshot sifatida saqlanadi, lekin checkout vaqtida backend joriy narx va stockni qayta tekshiradi. Narx o'zgargan bo'lsa cart yangilanadi va foydalanuvchiga aniq xabar beriladi.

### 8.10 Checkout moduli

#### Forma maydonlari

- Ism
- Familya
- Telefon
- Email
- Viloyat
- Tuman
- Manzil
- Qo'shimcha izoh
- To'lov usuli

#### To'lov usullari

- Cash on Delivery
- Click keyinchalik
- Payme keyinchalik
- Card payment keyinchalik

#### Checkout logikasi

- Cart bo'sh bo'lmasligi kerak
- Foydalanuvchi ma'lumotlari valid bo'lishi kerak
- Order yaratiladi
- Order item lar yaratiladi
- Stock kamayadi
- Cart tozalanadi

#### Shipping

MVPda shipping hisoblashning birinchi versiyasi sifatida fixed delivery fee yoki `free shipping threshold` ishlatish tavsiya etiladi. Bu qiymatlar admin sozlamalari orqali boshqarilsa yaxshi bo'ladi.

### 8.11 Order moduli

#### Order maydonlari

- Order raqami
- User
- Total amount
- Delivery price
- Final amount
- Status
- Payment status
- Payment method
- Address
- Note
- `created_at`

#### Order statuslar

- `pending`
- `confirmed`
- `processing`
- `shipped`
- `delivered`
- `cancelled`

#### Payment status lar

- `unpaid`
- `paid`
- `failed`

#### User imkoniyatlari

- Buyurtmalar ro'yxatini ko'rish
- Order detailni ko'rish
- Statusni kuzatish
- Cancel qilingan buyurtmalar tarixini ko'rish

#### Admin imkoniyatlari

- Statusni o'zgartirish
- Buyurtma tafsilotini ko'rish
- Mijoz ma'lumotlarini ko'rish

#### Qoidalar

- `order_number` unique bo'ladi
- Order item lar product snapshot bilan saqlanadi
- `cancelled` ga o'tganda stock qaytariladi
- `delivered` bo'lgan order review eligibility beradi

### 8.12 Review moduli

#### Funksiyalar

- `1` dan `5` gacha rating
- Text comment
- Admin moderatsiyasi

#### Qoidalar

- Faqat xarid qilgan user review yozadi
- Bitta user bitta mahsulotga bir marta review yozadi
- Admin reviewni o'chira oladi
- `is_approved` flag bilan public ko'rsatish boshqariladi

### 8.13 User Profile moduli

#### Bo'limlar

- Profil ma'lumotlari
- Parolni almashtirish
- Buyurtmalar tarixi
- Manzillar
- Wishlist
- Notificationlar

### 8.14 Address moduli

#### Funksiyalar

- Yangi manzil qo'shish
- Asosiy manzil belgilash
- Tahrirlash
- O'chirish

#### Qoidalar

- Har bir userda bir nechta address bo'lishi mumkin
- Faqat bitta `is_default=True` address bo'lishi kerak

### 8.15 Admin Panel moduli

#### Dashboard

- Umumiy buyurtmalar soni
- Umumiy foydalanuvchilar
- Tushum
- Eng ko'p sotilgan mahsulotlar
- Recent orders

#### Users

- Ro'yxat
- Qidiruv
- Filter
- Ban / unblock

#### Categories

- Create
- Update
- Delete
- Active/inactive

#### Products

- Create
- Update
- Delete
- Stock boshqarish
- Rasm yuklash
- Featured qilish

#### Orders

- Barcha buyurtmalar
- Status bo'yicha filter
- Order detail
- Status update

#### Banners

- Home banner create/update/delete

#### Reviews

- Reviewlar ro'yxati
- Delete
- Moderation

## 9. Backend Data Model

### 9.1 User

- `id`
- `first_name`
- `last_name`
- `email`
- `phone`
- `password`
- `is_active`
- `is_staff`
- `created_at`

### 9.2 UserProfile

- `user`
- `avatar`
- `birth_date` optional
- `gender` optional

### 9.3 Address

- `user`
- `region`
- `district`
- `address_line`
- `landmark`
- `postal_code` optional
- `is_default`

### 9.4 Category

- `name`
- `slug`
- `parent`
- `image`
- `icon`
- `is_active`
- `sort_order`

### 9.5 Brand

- `name`
- `slug`
- `logo`
- `is_active`

### 9.6 Product

- `category`
- `brand`
- `name`
- `slug`
- `short_description`
- `description`
- `price`
- `old_price`
- `sku`
- `stock`
- `is_active`
- `is_featured`
- `rating_avg`
- `review_count`

### 9.7 ProductImage

- `product`
- `image`
- `is_main`
- `sort_order`

### 9.8 ProductVariant

- `product`
- `name`
- `value`
- `extra_price`
- `stock`

### 9.9 Cart

- `user`
- `created_at`
- `updated_at`

### 9.10 CartItem

- `cart`
- `product`
- `variant`
- `quantity`
- `price_at_time`

### 9.11 Order

- `user`
- `order_number`
- `total_amount`
- `shipping_amount`
- `discount_amount`
- `final_amount`
- `payment_method`
- `payment_status`
- `status`
- `full_name`
- `phone`
- `region`
- `district`
- `address_line`
- `note`

### 9.12 OrderItem

- `order`
- `product`
- `product_name`
- `product_price`
- `quantity`
- `subtotal`
- `variant_snapshot`

### 9.13 Wishlist

- `user`
- `product`

### 9.14 Review

- `user`
- `product`
- `rating`
- `comment`
- `is_approved`

### 9.15 Banner

- `title`
- `subtitle`
- `image`
- `button_text`
- `button_link`
- `is_active`
- `order`

### 9.16 Tavsiya etiladigan kengaytma

Agar variantlar kombinatsiyasi murakkab bo'lsa, keyingi iteratsiyada quyidagi normallashtirilgan model tavsiya etiladi:

- `ProductAttribute`
- `ProductAttributeValue`
- `ProductVariant`
- `ProductVariantValue`

Bu yechim `rang + size`, `xotira + rang` kabi kombinatsiyalar uchun ancha to'g'ri ishlaydi.

## 10. API Standartlari

### 10.1 Response formati

Tavsiya etiladigan umumiy format:

```json
{
  "success": true,
  "message": "OK",
  "data": {}
}
```

Xatolik formati:

```json
{
  "success": false,
  "message": "Validation error",
  "errors": {
    "email": ["This field must be unique."]
  }
}
```

### 10.2 Pagination

DRF pagination `count`, `next`, `previous`, `results` formatida bo'ladi.

### 10.3 Filter query param misollari

- `?search=iphone`
- `?category=telefonlar`
- `?brand=apple`
- `?min_price=1000000&max_price=5000000`
- `?ordering=price`
- `?ordering=-price`
- `?ordering=-created_at`

### 10.4 Authentication

- Access token qisqa muddatli
- Refresh token uzoqroq muddatli
- Refresh token blacklist tavsiya etiladi
- Admin API lar faqat admin permission bilan ishlaydi

## 11. Asosiy API Endpointlar

### 11.1 Auth API

- `POST /api/auth/register/`
- `POST /api/auth/login/`
- `POST /api/auth/logout/`
- `POST /api/auth/refresh/`
- `POST /api/auth/forgot-password/`
- `POST /api/auth/reset-password/`

### 11.2 User API

- `GET /api/users/me/`
- `PATCH /api/users/me/`
- `GET /api/users/addresses/`
- `POST /api/users/addresses/`
- `PATCH /api/users/addresses/{id}/`
- `DELETE /api/users/addresses/{id}/`

### 11.3 Category API

- `GET /api/categories/`
- `GET /api/categories/{slug}/`

### 11.4 Product API

- `GET /api/products/`
- `GET /api/products/{slug}/`
- `GET /api/products/featured/`
- `GET /api/products/new/`
- `GET /api/products/discount/`

### 11.5 Cart API

- `GET /api/cart/`
- `POST /api/cart/add/`
- `PATCH /api/cart/item/{id}/`
- `DELETE /api/cart/item/{id}/`

### 11.6 Wishlist API

- `GET /api/wishlist/`
- `POST /api/wishlist/toggle/`

### 11.7 Order API

- `POST /api/orders/create/`
- `GET /api/orders/`
- `GET /api/orders/{id}/`

### 11.8 Review API

- `GET /api/products/{id}/reviews/`
- `POST /api/products/{id}/reviews/`

### 11.9 Banner API

- `GET /api/banners/`

## 12. Frontend Tuzilmasi

### 12.1 Public page lar

- Home page
- Catalog page
- Product detail page
- Cart page
- Checkout page
- Login page
- Register page
- Forgot password page
- Reset password page

### 12.2 Profile page lar

- Profile info
- My orders
- Wishlist
- Addresses
- Settings

### 12.3 Admin page lar

- Admin login
- Dashboard
- Products
- Categories
- Orders
- Users
- Banners
- Reviews

### 12.4 Global komponentlar

- Header
- Footer
- ProductCard
- ProductGrid
- CategoryCard
- SearchInput
- FilterSidebar
- Pagination
- LoadingSpinner
- Skeleton
- EmptyState
- Modal
- Drawer
- Toast
- Breadcrumb

### 12.5 Reusable UI komponentlar

- Button
- Input
- Textarea
- Select
- Checkbox
- Radio
- Badge
- Tabs
- Accordion
- Card

## 13. Frontend UX Talablar

- Add to cart bo'lganda toast chiqishi kerak
- Loading skeletonlar bo'lishi kerak
- Empty state sahifalar bo'lishi kerak
- Form validation errorlari aniq va foydali bo'lishi kerak
- Mobile experience birinchi o'rinda bo'ladi
- Checkout maksimal oddiy bo'lishi kerak
- Sticky elementlar mobil qurilmada foydali nuqtalarda ishlatiladi
- Catalog va search state URL query parametrlar bilan saqlanadi

## 14. Dizayn Yo'nalishi

### 14.1 Mood

- Modern
- Clean
- Premium
- Minimal
- Ecommerce friendly
- Mobile-first

Uzumga yaqin ishonchli va qulay hissiyot beradi, lekin to'liq copy bo'lmaydi.

### 14.2 Color palette

- Primary: `#6D28D9`
- Primary hover / accent: `#7C3AED`
- Secondary / discount: `#F59E0B`
- Main text: `#111827`
- Secondary text: `#374151`
- Muted text: `#6B7280`
- Border: `#E5E7EB`
- Light background: `#F9FAFB`
- White: `#FFFFFF`
- Success: `#10B981`
- Error: `#EF4444`
- Info: `#3B82F6`
- Warning: `#F59E0B`

### 14.3 Typography

- Primary font: `Inter`
- Fallback: `Manrope`, `Poppins`

### 14.4 Font scale

- H1: `40px / 700`
- H2: `32px / 700`
- H3: `24px / 600`
- H4: `20px / 600`
- Body large: `18px / 400`
- Body normal: `16px / 400`
- Small text: `14px / 400`
- Caption: `12px / 400`

### 14.5 UI style guide

- Card radius: `16px`
- Input radius: `12px`
- Button radius: `12px`
- Modal radius: `20px`
- Input height: `48px`
- Shadow: yengil, og'ir emas

### 14.6 Responsive

- Desktop: `1280px` container
- Desktop grid: `4-5` product card
- Tablet: `2-3` product card
- Mobile: `1-2` product card
- Mobileda hamburger menu
- Kerakli joylarda sticky cart CTA

## 15. Security Talablar

### 15.1 Backend

- Password hashing
- JWT secure auth
- Permission-based access control
- Rate limiting
- Input validation
- SQL injection himoyasi
- XSS himoyasi
- Admin route himoyasi
- Auditga qulay loglar

### 15.2 Frontend

- Protected routes
- Client-side validation
- Sanitization
- Token saqlashda xavfsiz yondashuv

### 15.3 Token storage tavsiyasi

Refresh tokenni `HttpOnly` cookie da, access tokenni qisqa muddatli saqlash tavsiya etiladi. Bu yechim oddiy `localStorage` yondashuviga nisbatan xavfsizroq.

## 16. Performance Talablar

- Product list pagination bilan ishlaydi
- Image optimization bo'ladi
- Lazy loading ishlatiladi
- API response tez ishlashi kerak
- Reusable frontend komponentlar ishlatiladi
- Redis asosida cache keyingi iteratsiyada qo'shilishi mumkin

## 17. SEO Talablar

- Clean URL
- Slug-based routing
- Meta title
- Meta description
- Product detail SEO fields
- Sitemap keyinchalik
- Open Graph meta keyinchalik

## 18. Admin Panel Dizayn Talablar

- Clean light theme
- Left sidebar
- Top navbar
- Statistik cardlar
- Tablelar
- Filter va search
- Create / edit formalar
- Brend ranglari bilan uyg'un minimal dizayn

## 19. User Flow

### 19.1 Oddiy user flow

`Home -> Catalog -> Product Detail -> Add to Cart -> Cart -> Checkout -> Order Success -> Profile -> Orders`

### 19.2 Auth flow

`Register -> Login -> Profile`

### 19.3 Admin flow

`Admin Login -> Dashboard -> Products -> Orders -> Users -> Banners`

## 20. Tavsiya Etiladigan Qo'shimcha Texnik Qarorlar

### 20.1 Media

- Product image formatlari: `jpg`, `png`, `webp`
- Thumbnail generation tavsiya etiladi
- Main image va gallery image lar alohida boshqariladi

### 20.2 Logging

- API error log
- Order status change log
- Admin action log

### 20.3 Celery ishlatiladigan joylar

- Password reset email
- Email notification
- Future background jobs

### 20.4 Config

- `.env` orqali secret va environment config lar boshqariladi
- Dev, stage va prod konfiguratsiya ajratiladi

## 21. Test Talablar

### 21.1 Backend

- Model tests
- Serializer tests
- Permission tests
- API integration tests
- Order creation va stock update testlari

### 21.2 Frontend

- Form validation testlari
- Critical user flow smoke testlari
- Cart va checkout regression testlari

### 21.3 Manual QA scenario lar

- Register / login
- Add to cart
- Variant tanlash
- Checkout
- Order status update
- Review qoldirish
- Banner update

## 22. Acceptance Criteria

### 22.1 Public storefront

- Guest foydalanuvchi home page, catalog va product detailni to'g'ri ko'ra oladi
- Search va filter ishlaydi
- Mobile va desktop layout lar buzilmaydi

### 22.2 User cabinet

- User ro'yxatdan o'ta oladi va login qila oladi
- User cartga mahsulot qo'sha oladi va checkout qila oladi
- User order history, wishlist va addresses ni boshqara oladi

### 22.3 Order flow

- Checkoutda order, order item va stock logikasi to'g'ri ishlaydi
- Admin order statusini yangilay oladi
- Cancel qilingan order stockni qaytaradi

### 22.4 Admin

- Admin category, product, order, banner va reviewlarni boshqara oladi
- Dashboardda asosiy statistika ko'rinadi

## 23. Deliverable lar

- Django + DRF backend
- PostgreSQL schema
- React SPA frontend
- Responsive public pages
- User cabinet
- Basic admin panel
- Dockerized deploy structure
- Project documentation

## 24. Risk va Assumptionlar

- Telefon orqali auth uchun SMS provider alohida aniqlashtirilishi kerak
- Online payment integratsiyasi MVPga kirmaydi
- Shipping narxlash qoidasi biznes tomonidan alohida tasdiqlanishi kerak
- Murakkab variant kombinatsiyalari uchun data model kengayishi mumkin
- Notification infra keyingi bosqichda production darajada ulanadi

## 25. Team Uchun Vazifalar

### 25.1 Frontendchi

- React asosida SPA yaratish
- Barcha sahifalarni responsive qilish
- API bilan integratsiya
- Reusable component system qurish
- Loading, error, empty state larni qo'shish
- Auth, cart, checkout, profile flow larni ishlatish

### 25.2 Backendchi

- DRF bilan REST API yozish
- PostgreSQL schema qurish
- Auth tizimini yozish
- Cart / order logic yozish
- Admin panelni sozlash
- Media upload va validation yozish
- Permission va status flow larni ishlab chiqish

### 25.3 Designer

- Style guide
- Color palette
- Typography system
- Desktop va mobile variantlar
- Home, catalog, product detail, cart, checkout, auth, profile, admin dizaynlari

## 26. Yakuniy Xulosa

ShopHub MVP bosqichida zamonaviy, minimal, responsive va kengaytiriladigan ecommerce platforma sifatida ishlab chiqiladi. Arxitektura keyinchalik payment, notifications, promo code va multi-vendor imkoniyatlarini qo'shishga tayyor bo'lishi kerak.
