/* ==========================================================================
   PRODUCTS.JS — Dữ liệu sản phẩm tập trung & hàm tiện ích
   ========================================================================== */

window.ManhCoder = window.ManhCoder || {};

(function (app) {
    app.BANNERS = [
        { src: "assets/images/banners/banner-1.jpg", alt: "Khuyến mãi iPhone chính hãng Manh Coder 1" },
        { src: "assets/images/banners/banner-2.jpg", alt: "Khuyến mãi iPhone chính hãng Manh Coder 2" },
        { src: "assets/images/banners/banner-3.jpg", alt: "Khuyến mãi iPhone chính hãng Manh Coder 3" },
        { src: "assets/images/banners/banner-4.jpg", alt: "Khuyến mãi iPhone chính hãng Manh Coder 4" },
        { src: "assets/images/banners/banner-5.jpg", alt: "Khuyến mãi iPhone chính hãng Manh Coder 5" },
        { src: "assets/images/banners/banner-6.jpg", alt: "Khuyến mãi iPhone chính hãng Manh Coder 6" }
    ];

    app.CATEGORIES = [
        { id: "all", name: "Tất cả sản phẩm" },
        { id: "iphone-11", name: "iPhone 11" },
        { id: "iphone-13", name: "iPhone 13" },
        { id: "iphone-14", name: "iPhone 14+" }
    ];

    const SPECS_11 = {
        "Màn hình": '6.1 inch, IPS LCD, 828 x 1792 Pixels',
        "Chip xử lý (CPU)": "Apple A13 Bionic 6 nhân",
        "Chip đồ họa (GPU)": "Apple GPU 4 nhân",
        "RAM": "4 GB",
        "Bộ nhớ trong": "64GB / 128GB / 256GB",
        "SIM": "1 Nano SIM & 1 eSIM",
        "Chất liệu": "Khung nhôm & Mặt lưng kính cường lực",
        "Kích thước": "Dài 150.9 mm - Ngang 75.7 mm - Dày 8.3 mm",
        "Khối lượng": "194 g",
        "Xuất xứ": "Mỹ"
    };

    const SPECS_13 = {
        "Màn hình": '6.1 inch, OLED, Super Retina XDR, 2532 x 1170 Pixels',
        "Camera sau": "12.0 MP + 12.0 MP",
        "Camera Selfie": "12.0 MP",
        "RAM": "4 GB",
        "Bộ nhớ trong": "128 GB / 256 GB / 512 GB",
        "Chip xử lý (CPU)": "Apple A15 Bionic",
        "Chip đồ họa (GPU)": "Apple GPU 5 nhân",
        "Dung lượng pin": "3225 mAh",
        "Thẻ SIM": "1 Nano SIM & 1 eSIM",
        "Hệ điều hành": "iOS 15",
        "Xuất xứ": "Mỹ",
        "Thời gian ra mắt": "2022"
    };

    const SPECS_14 = {
        "Màn hình": '6.1 inch, OLED, Super Retina XDR, 2532 x 1170 Pixels',
        "Camera sau": "12.0 MP + 12.0 MP",
        "Camera Selfie": "12.0 MP",
        "RAM": "6 GB",
        "Bộ nhớ trong": "128 GB / 256 GB / 512 GB",
        "Chip xử lý (CPU)": "Apple A15 Bionic",
        "Chip đồ họa (GPU)": "Apple GPU 5 nhân",
        "Dung lượng pin": "3279 mAh",
        "Thẻ SIM": "1 Nano SIM & 1 eSIM",
        "Hệ điều hành": "iOS 16",
        "Xuất xứ": "Mỹ",
        "Thời gian ra mắt": "09/2022"
    };

    app.PRODUCTS = [
        // iPhone 11 Series (8 sản phẩm)
        {
            id: "ip11-64-mint",
            category: "iphone-11",
            categoryLabel: "iPhone 11",
            name: "iPhone 11 Chính Hãng Apple RAM 4GB 64GB Xanh Bạc Hà Giá Siêu Rẻ",
            image: "assets/images/products/iphone-11.jpg",
            oldPrice: 23000000,
            newPrice: 11990000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.9,
            sold: 1420,
            isNewest: false,
            tag: "Yêu thích",
            storages: [
                { label: "64GB", priceDelta: 0 },
                { label: "128GB", priceDelta: 1500000 },
                { label: "256GB", priceDelta: 3200000 }
            ],
            specs: SPECS_11
        },
        {
            id: "ip11-128-mint",
            category: "iphone-11",
            categoryLabel: "iPhone 11",
            name: "iPhone 11 Chính Hãng VN/A RAM 4GB 128GB Fullbox Bảo Hành 12 Tháng",
            image: "assets/images/products/iphone-11.jpg",
            oldPrice: 24500000,
            newPrice: 13490000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.8,
            sold: 980,
            isNewest: false,
            tag: "Chính hãng",
            storages: [
                { label: "128GB", priceDelta: 0 },
                { label: "256GB", priceDelta: 1700000 }
            ],
            specs: SPECS_11
        },
        {
            id: "ip11-256-mint",
            category: "iphone-11",
            categoryLabel: "iPhone 11",
            name: "iPhone 11 Chính Hãng Apple RAM 4GB 256GB Chip A13 Bionic",
            image: "assets/images/products/iphone-11.jpg",
            oldPrice: 26000000,
            newPrice: 14990000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.9,
            sold: 640,
            isNewest: false,
            tag: "Giảm sốc",
            storages: [
                { label: "64GB", priceDelta: -3000000 },
                { label: "256GB", priceDelta: 0 }
            ],
            specs: SPECS_11
        },
        {
            id: "ip11-64-promo",
            category: "iphone-11",
            categoryLabel: "iPhone 11",
            name: "iPhone 11 64GB Chính Hãng Apple Màn Hình 6.1 inch Siêu Mượt",
            image: "assets/images/products/iphone-11.jpg",
            oldPrice: 22500000,
            newPrice: 11490000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.7,
            sold: 1150,
            isNewest: false,
            tag: "Bán chạy",
            storages: [
                { label: "64GB", priceDelta: 0 },
                { label: "128GB", priceDelta: 1500000 }
            ],
            specs: SPECS_11
        },
        {
            id: "ip11-128-green",
            category: "iphone-11",
            categoryLabel: "iPhone 11",
            name: "iPhone 11 128GB Bản Quốc Tế Mỹ LL/A Pin Trâu Camera Kép 12MP",
            image: "assets/images/products/iphone-11.jpg",
            oldPrice: 23900000,
            newPrice: 12990000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.8,
            sold: 820,
            isNewest: false,
            tag: "Yêu thích",
            storages: [
                { label: "64GB", priceDelta: -1000000 },
                { label: "128GB", priceDelta: 0 }
            ],
            specs: SPECS_11
        },
        {
            id: "ip11-64-combo",
            category: "iphone-11",
            categoryLabel: "iPhone 11",
            name: "iPhone 11 64GB Tặng Kèm Sạc Nhanh 20W & Ốp Lưng Chính Hãng",
            image: "assets/images/products/iphone-11.jpg",
            oldPrice: 23000000,
            newPrice: 12190000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.9,
            sold: 730,
            isNewest: false,
            tag: "Quà tặng",
            storages: [
                { label: "64GB", priceDelta: 0 },
                { label: "128GB", priceDelta: 1400000 }
            ],
            specs: SPECS_11
        },
        {
            id: "ip11-128-deal",
            category: "iphone-11",
            categoryLabel: "iPhone 11",
            name: "iPhone 11 Chính Hãng Apple 128GB Khung Nhôm Kính Cường Lực",
            image: "assets/images/products/iphone-11.jpg",
            oldPrice: 24000000,
            newPrice: 13290000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.8,
            sold: 510,
            isNewest: false,
            tag: "Chính hãng",
            storages: [
                { label: "128GB", priceDelta: 0 },
                { label: "256GB", priceDelta: 1800000 }
            ],
            specs: SPECS_11
        },
        {
            id: "ip11-64-flash",
            category: "iphone-11",
            categoryLabel: "iPhone 11",
            name: "iPhone 11 64GB Flash Sale Chính Hãng Apple Hỗ Trợ 2 SIM",
            image: "assets/images/products/iphone-11.jpg",
            oldPrice: 23000000,
            newPrice: 11790000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.9,
            sold: 1680,
            isNewest: false,
            tag: "Flash Sale",
            storages: [
                { label: "64GB", priceDelta: 0 },
                { label: "128GB", priceDelta: 1500000 }
            ],
            specs: SPECS_11
        },

        // iPhone 13 Series (8 sản phẩm)
        {
            id: "ip13-128-std",
            category: "iphone-13",
            categoryLabel: "iPhone 13",
            name: "iPhone 13 Chính Hãng Apple RAM 4GB 128GB Màn Hình OLED Super Retina XDR",
            image: "assets/images/products/iphone-13.webp",
            oldPrice: 25000000,
            newPrice: 22990000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.9,
            sold: 1290,
            isNewest: true,
            tag: "Bán chạy",
            storages: [
                { label: "128GB", priceDelta: 0 },
                { label: "256GB", priceDelta: 2200000 },
                { label: "512GB", priceDelta: 4800000 }
            ],
            specs: SPECS_13
        },
        {
            id: "ip13-256-std",
            category: "iphone-13",
            categoryLabel: "iPhone 13",
            name: "iPhone 13 Chính Hãng Apple 256GB Chip A15 Bionic Siêu Mạnh",
            image: "assets/images/products/iphone-13.webp",
            oldPrice: 27900000,
            newPrice: 24990000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.9,
            sold: 890,
            isNewest: true,
            tag: "Yêu thích",
            storages: [
                { label: "128GB", priceDelta: -2000000 },
                { label: "256GB", priceDelta: 0 }
            ],
            specs: SPECS_13
        },
        {
            id: "ip13-128-vna",
            category: "iphone-13",
            categoryLabel: "iPhone 13",
            name: "iPhone 13 128GB Chính Hãng VN/A Camera Kép 12MP Quay Phim Điện Ảnh",
            image: "assets/images/products/iphone-13.webp",
            oldPrice: 24990000,
            newPrice: 21490000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.8,
            sold: 1120,
            isNewest: true,
            tag: "Giảm sốc",
            storages: [
                { label: "128GB", priceDelta: 0 },
                { label: "256GB", priceDelta: 2500000 }
            ],
            specs: SPECS_13
        },
        {
            id: "ip13-512-std",
            category: "iphone-13",
            categoryLabel: "iPhone 13",
            name: "iPhone 13 512GB Bản Cao Cấp Chính Hãng Apple Lưu Trữ Thoải Mái",
            image: "assets/images/products/iphone-13.webp",
            oldPrice: 30500000,
            newPrice: 26990000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 5.0,
            sold: 340,
            isNewest: true,
            tag: "Cao cấp",
            storages: [
                { label: "256GB", priceDelta: -2000000 },
                { label: "512GB", priceDelta: 0 }
            ],
            specs: SPECS_13
        },
        {
            id: "ip13-128-lla",
            category: "iphone-13",
            categoryLabel: "iPhone 13",
            name: "iPhone 13 128GB Bản Mỹ LL/A Pin 3225mAh Sạc Nhanh MagSafe",
            image: "assets/images/products/iphone-13.webp",
            oldPrice: 25000000,
            newPrice: 21990000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.8,
            sold: 760,
            isNewest: false,
            tag: "Chính hãng",
            storages: [
                { label: "128GB", priceDelta: 0 },
                { label: "256GB", priceDelta: 2100000 }
            ],
            specs: SPECS_13
        },
        {
            id: "ip13-256-combo",
            category: "iphone-13",
            categoryLabel: "iPhone 13",
            name: "iPhone 13 256GB Fullbox Nguyên Seal Bảo Hành 1 Đổi 1 Trong 30 Ngày",
            image: "assets/images/products/iphone-13.webp",
            oldPrice: 28000000,
            newPrice: 24490000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.9,
            sold: 615,
            isNewest: true,
            tag: "Yêu thích",
            storages: [
                { label: "128GB", priceDelta: -2500000 },
                { label: "256GB", priceDelta: 0 }
            ],
            specs: SPECS_13
        },
        {
            id: "ip13-128-flash",
            category: "iphone-13",
            categoryLabel: "iPhone 13",
            name: "iPhone 13 128GB Giá Siêu Rẻ Hỗ Trợ Trả Góp 0% Chính Hãng Apple",
            image: "assets/images/products/iphone-13.webp",
            oldPrice: 25000000,
            newPrice: 20990000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.9,
            sold: 1540,
            isNewest: false,
            tag: "Flash Sale",
            storages: [
                { label: "128GB", priceDelta: 0 },
                { label: "256GB", priceDelta: 2300000 }
            ],
            specs: SPECS_13
        },
        {
            id: "ip13-128-gift",
            category: "iphone-13",
            categoryLabel: "iPhone 13",
            name: "iPhone 13 128GB Chính Hãng Apple Tặng Cường Lực & Củ Sạc 20W",
            image: "assets/images/products/iphone-13.webp",
            oldPrice: 25500000,
            newPrice: 22490000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.8,
            sold: 480,
            isNewest: true,
            tag: "Quà tặng",
            storages: [
                { label: "128GB", priceDelta: 0 },
                { label: "256GB", priceDelta: 2000000 }
            ],
            specs: SPECS_13
        },

        // iPhone 14+ Series (8 sản phẩm)
        {
            id: "ip14-128-plus",
            category: "iphone-14",
            categoryLabel: "iPhone 14+",
            name: "iPhone 14+ Chính Hãng Apple RAM 6GB 128GB Giá Siêu Rẻ",
            image: "assets/images/products/iphone-14-plus.webp",
            oldPrice: 35000000,
            newPrice: 25990000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 5.0,
            sold: 1380,
            isNewest: true,
            tag: "Mới nhất",
            storages: [
                { label: "128GB", priceDelta: 0 },
                { label: "256GB", priceDelta: 2800000 },
                { label: "512GB", priceDelta: 5500000 }
            ],
            specs: SPECS_14
        },
        {
            id: "ip14-256-plus",
            category: "iphone-14",
            categoryLabel: "iPhone 14+",
            name: "iPhone 14+ 256GB Chính Hãng Apple RAM 6GB Chip A15 GPU 5 Nhân",
            image: "assets/images/products/iphone-14-plus.webp",
            oldPrice: 37500000,
            newPrice: 28490000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.9,
            sold: 790,
            isNewest: true,
            tag: "Yêu thích",
            storages: [
                { label: "128GB", priceDelta: -2500000 },
                { label: "256GB", priceDelta: 0 }
            ],
            specs: SPECS_14
        },
        {
            id: "ip14-128-vna",
            category: "iphone-14",
            categoryLabel: "iPhone 14+",
            name: "iPhone 14+ 128GB Chính Hãng VN/A Màn Hình OLED Super Retina XDR",
            image: "assets/images/products/iphone-14-plus.webp",
            oldPrice: 34500000,
            newPrice: 24990000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.9,
            sold: 950,
            isNewest: true,
            tag: "Bán chạy",
            storages: [
                { label: "128GB", priceDelta: 0 },
                { label: "256GB", priceDelta: 2600000 }
            ],
            specs: SPECS_14
        },
        {
            id: "ip14-512-plus",
            category: "iphone-14",
            categoryLabel: "iPhone 14+",
            name: "iPhone 14+ 512GB Chính Hãng Apple RAM 6GB iOS 16 Pin Cực Trâu",
            image: "assets/images/products/iphone-14-plus.webp",
            oldPrice: 41000000,
            newPrice: 31490000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 5.0,
            sold: 270,
            isNewest: true,
            tag: "Cao cấp",
            storages: [
                { label: "256GB", priceDelta: -3000000 },
                { label: "512GB", priceDelta: 0 }
            ],
            specs: SPECS_14
        },
        {
            id: "ip14-128-lla",
            category: "iphone-14",
            categoryLabel: "iPhone 14+",
            name: "iPhone 14+ 128GB Bản Quốc Tế Mỹ LL/A Camera 12MP Chụp Đêm Cực Nét",
            image: "assets/images/products/iphone-14-plus.webp",
            oldPrice: 35000000,
            newPrice: 25490000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.8,
            sold: 620,
            isNewest: true,
            tag: "Chính hãng",
            storages: [
                { label: "128GB", priceDelta: 0 },
                { label: "256GB", priceDelta: 2700000 }
            ],
            specs: SPECS_14
        },
        {
            id: "ip14-256-flash",
            category: "iphone-14",
            categoryLabel: "iPhone 14+",
            name: "iPhone 14+ 256GB Flash Sale Chính Hãng Apple Giảm Sốc Hôm Nay",
            image: "assets/images/products/iphone-14-plus.webp",
            oldPrice: 37000000,
            newPrice: 27990000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.9,
            sold: 840,
            isNewest: true,
            tag: "Flash Sale",
            storages: [
                { label: "128GB", priceDelta: -2000000 },
                { label: "256GB", priceDelta: 0 }
            ],
            specs: SPECS_14
        },
        {
            id: "ip14-128-gift",
            category: "iphone-14",
            categoryLabel: "iPhone 14+",
            name: "iPhone 14+ 128GB Fullbox Nguyên Seal Tặng Combo Phụ Kiện Cao Cấp",
            image: "assets/images/products/iphone-14-plus.webp",
            oldPrice: 35500000,
            newPrice: 26290000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.9,
            sold: 530,
            isNewest: true,
            tag: "Quà tặng",
            storages: [
                { label: "128GB", priceDelta: 0 },
                { label: "256GB", priceDelta: 2600000 }
            ],
            specs: SPECS_14
        },
        {
            id: "ip14-128-deal",
            category: "iphone-14",
            categoryLabel: "iPhone 14+",
            name: "iPhone 14+ 128GB Chính Hãng Apple Bảo Hành 12 Tháng Toàn Quốc",
            image: "assets/images/products/iphone-14-plus.webp",
            oldPrice: 34900000,
            newPrice: 25790000,
            brand: "Apple",
            origin: "Mỹ",
            rating: 4.8,
            sold: 490,
            isNewest: true,
            tag: "Mới nhất",
            storages: [
                { label: "128GB", priceDelta: 0 },
                { label: "256GB", priceDelta: 2700000 }
            ],
            specs: SPECS_14
        }
    ];

    app.formatVND = function (amount) {
        return Number(amount).toLocaleString("vi-VN") + "₫";
    };

    app.getDiscountPercent = function (oldPrice, newPrice) {
        if (!oldPrice || oldPrice <= newPrice) return 0;
        return Math.round(((oldPrice - newPrice) / oldPrice) * 100);
    };

    app.getProductById = function (id) {
        return app.PRODUCTS.find(function (item) {
            return item.id === id;
        }) || app.PRODUCTS[0];
    };
})(window.ManhCoder);
