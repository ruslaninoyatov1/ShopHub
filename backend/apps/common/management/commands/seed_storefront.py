from decimal import Decimal

from django.core.management.base import BaseCommand
from django.core.management.color import no_style
from django.db import connection, transaction
from django.utils.text import slugify

from apps.categories.models import Category
from apps.products.models import Brand, Product, ProductSpecification


CATEGORIES = [
    {"id": 1, "name": "Telefonlar", "slug": "telefonlar", "sort_order": 1},
    {"id": 2, "name": "Noutbuklar", "slug": "laptoplar", "sort_order": 2},
    {"id": 3, "name": "Uy uchun", "slug": "uy-uchun", "sort_order": 3},
    {"id": 4, "name": "Moda", "slug": "moda", "sort_order": 4},
    {"id": 5, "name": "Kitoblar", "slug": "kitoblar", "sort_order": 5},
]

PRODUCTS = [
    {
        "id": 101,
        "slug": "iphone-15-pro-max",
        "name": "iPhone 15 Pro Max",
        "brand": "Apple",
        "category": "telefonlar",
        "price": Decimal("17990000"),
        "old_price": Decimal("19490000"),
        "stock": 14,
        "short_description": "Titan korpus, kuchli chip va professional kamera imkoniyatlari.",
        "description": "Yangi avlod iPhone yuqori unumdorlik, sifatli material va silliq iOS tajribasini bitta flagman qurilmada jamlaydi.",
        "rating_avg": Decimal("4.90"),
        "review_count": 124,
        "is_featured": True,
        "specifications": [
            ("Ekran", "6.7 dyuym Super Retina XDR"),
            ("Protsessor", "A17 Pro"),
            ("Kamera", "48 MP + 12 MP + 12 MP"),
            ("Xotira", "256 GB"),
        ],
    },
    {
        "id": 102,
        "slug": "macbook-air-m3",
        "name": "MacBook Air M3",
        "brand": "Apple",
        "category": "laptoplar",
        "price": Decimal("18490000"),
        "old_price": None,
        "stock": 8,
        "short_description": "Yengil korpus, jim ishlash va uzoq batareya quvvati.",
        "description": "Ish, dizayn va kundalik vazifalar uchun muvozanatli, tezkor va nafis noutbuk.",
        "rating_avg": Decimal("4.80"),
        "review_count": 48,
        "is_featured": True,
        "specifications": [
            ("Chip", "Apple M3"),
            ("Operativ xotira", "16 GB"),
            ("SSD", "512 GB"),
            ("Batareya", "18 soatgacha"),
        ],
    },
    {
        "id": 103,
        "slug": "sony-wh-1000xm5",
        "name": "Sony WH-1000XM5",
        "brand": "Sony",
        "category": "uy-uchun",
        "price": Decimal("4590000"),
        "old_price": Decimal("5190000"),
        "stock": 21,
        "short_description": "Shovqinni kuchli kamaytiruvchi va tiniq ovoz beruvchi quloqchin.",
        "description": "Musiqa, ish va safar payti qulay foydalanish uchun yuqori darajadagi simsiz quloqchin.",
        "rating_avg": Decimal("4.70"),
        "review_count": 77,
        "is_featured": True,
        "specifications": [
            ("Turi", "Simsiz"),
            ("Shovqinni kamaytirish", "Faol ANC"),
            ("Batareya", "30 soat"),
            ("Ulanish", "Bluetooth 5.2"),
        ],
    },
    {
        "id": 104,
        "slug": "samsung-odyssey-g6",
        "name": "Samsung Odyssey G6",
        "brand": "Samsung",
        "category": "uy-uchun",
        "price": Decimal("6390000"),
        "old_price": Decimal("6990000"),
        "stock": 6,
        "short_description": "240Hz chastotali, o'yin uchun tezkor va ravon monitor.",
        "description": "O'yin va media tajribasini kuchaytiradigan keng ekranli va yuqori yangilanish tezligiga ega model.",
        "rating_avg": Decimal("4.60"),
        "review_count": 33,
        "is_featured": False,
        "specifications": [
            ("Diagonal", "27 dyuym"),
            ("Yangilanish tezligi", "240 Hz"),
            ("Panel", "QHD"),
            ("Javob vaqti", "1 ms"),
        ],
    },
    {
        "id": 105,
        "slug": "uniqlo-overshirt",
        "name": "Uniqlo Overshirt",
        "brand": "Uniqlo",
        "category": "moda",
        "price": Decimal("690000"),
        "old_price": Decimal("790000"),
        "stock": 27,
        "short_description": "Toza siluetli va kundalik kiyimlar bilan mos tushadigan ustki ko'ylak.",
        "description": "Bahor va kuz fasllari uchun qulay, qatlamlab kiyishga mos bo'lgan zamonaviy model.",
        "rating_avg": Decimal("4.50"),
        "review_count": 19,
        "is_featured": False,
        "specifications": [
            ("Material", "Paxta aralashmasi"),
            ("Bichim", "Erkin"),
            ("Rang", "Och bej"),
        ],
    },
    {
        "id": 106,
        "slug": "kindle-paperwhite",
        "name": "Kindle Paperwhite",
        "brand": "Amazon",
        "category": "kitoblar",
        "price": Decimal("2490000"),
        "old_price": None,
        "stock": 11,
        "short_description": "Ko'zni charchatmaydigan ekran va juda uzoq batareya zaxirasi.",
        "description": "Ko'p o'qiydiganlar uchun ixcham, yengil va kundalik foydalanishga qulay elektron kitob o'quvchisi.",
        "rating_avg": Decimal("4.80"),
        "review_count": 65,
        "is_featured": False,
        "specifications": [
            ("Ekran", "6.8 dyuym"),
            ("Yoritish", "Iliq yorug'lik"),
            ("Batareya", "10 haftagacha"),
        ],
    },
    {
        "id": 107,
        "slug": "dyson-v15-detect",
        "name": "Dyson V15 Detect",
        "brand": "Dyson",
        "category": "uy-uchun",
        "price": Decimal("8990000"),
        "old_price": Decimal("9590000"),
        "stock": 4,
        "short_description": "Aqlli sensorlar bilan jihozlangan, kuchli va qulay changyutgich.",
        "description": "Uy tozaligini osonlashtiradigan, yengil boshqariladigan va yuqori quvvat beruvchi yuqori toifa model.",
        "rating_avg": Decimal("4.90"),
        "review_count": 28,
        "is_featured": True,
        "specifications": [
            ("Quvvat", "230 AW"),
            ("Ishlash vaqti", "60 daqiqa"),
            ("Filtr", "HEPA"),
        ],
    },
    {
        "id": 108,
        "slug": "galaxy-s24-ultra",
        "name": "Galaxy S24 Ultra",
        "brand": "Samsung",
        "category": "telefonlar",
        "price": Decimal("16490000"),
        "old_price": Decimal("17990000"),
        "stock": 13,
        "short_description": "Katta ekran, kuchli kamera va zamonaviy imkoniyatlarga ega flagman.",
        "description": "Foto, video va kundalik ishlarni tez bajarish uchun yaratilgan kuchli Android smartfon.",
        "rating_avg": Decimal("4.80"),
        "review_count": 101,
        "is_featured": True,
        "specifications": [
            ("Ekran", "6.8 dyuym Dynamic AMOLED"),
            ("Kamera", "200 MP asosiy kamera"),
            ("Xotira", "12 GB / 256 GB"),
            ("Batareya", "5000 mA/soat"),
        ],
    },
]


class Command(BaseCommand):
    help = "Seeds demo categories, brands and products so the storefront can work end-to-end."

    @transaction.atomic
    def handle(self, *args, **options):
        category_map = {}
        for item in CATEGORIES:
            category = Category.objects.filter(slug=item["slug"]).first()
            if category:
                category.name = item["name"]
                category.sort_order = item["sort_order"]
                category.is_active = True
                category.save(update_fields=["name", "sort_order", "is_active", "updated_at"])
            else:
                category = Category.objects.create(
                    id=item["id"],
                    name=item["name"],
                    slug=item["slug"],
                    sort_order=item["sort_order"],
                    is_active=True,
                )
            category_map[item["slug"]] = category

        brand_map = {}
        for name in sorted({item["brand"] for item in PRODUCTS}):
            slug = slugify(name)
            brand, _ = Brand.objects.update_or_create(
                slug=slug,
                defaults={"name": name, "is_active": True},
            )
            brand_map[name] = brand

        for item in PRODUCTS:
            defaults = {
                "name": item["name"],
                "category": category_map[item["category"]],
                "brand": brand_map[item["brand"]],
                "price": item["price"],
                "old_price": item["old_price"],
                "sku": item["slug"].upper().replace("-", "")[:20],
                "stock": item["stock"],
                "short_description": item["short_description"],
                "description": item["description"],
                "is_active": True,
                "is_featured": item["is_featured"],
                "rating_avg": item["rating_avg"],
                "review_count": item["review_count"],
            }

            product = Product.objects.filter(slug=item["slug"]).first()
            if product:
                for field, value in defaults.items():
                    setattr(product, field, value)
                product.save()
            else:
                product = Product.objects.create(id=item["id"], slug=item["slug"], **defaults)

            product.specifications.all().delete()
            ProductSpecification.objects.bulk_create(
                [
                    ProductSpecification(
                        product=product,
                        key=key,
                        value=value,
                        sort_order=index,
                    )
                    for index, (key, value) in enumerate(item["specifications"], start=1)
                ]
            )

        self._reset_sequences([Category, Brand, Product, ProductSpecification])
        self.stdout.write(self.style.SUCCESS("Demo storefront ma'lumotlari yaratildi."))

    def _reset_sequences(self, models):
        statements = connection.ops.sequence_reset_sql(no_style(), models)
        if not statements:
            return
        with connection.cursor() as cursor:
            for statement in statements:
                cursor.execute(statement)
