$(document).ready(function() {

    // 1. FITUR LIHAT DETAIL MAKANAN
    $(".detail-btn").click(function() {
        let detail = $(this).siblings(".detail");
        let sedangBuka = detail.is(":visible");

        detail.stop(true, true).slideToggle(400);

        if (sedangBuka) {
            $(this).text("Lihat Detail");
        } else {
            $(this).text("Tutup Detail");
        }
    });


    // 2. FILTER KATEGORI TEMPAT KULINER
    $(".filter-btn").click(function() {
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        let kategori = $(this).attr("data-filter");

        if (kategori === "all") {
            $(".tempat-card").fadeIn(300);
        } else {
            $(".tempat-card").hide();
            $('.tempat-card[data-category*="' + kategori + '"]').fadeIn(300);
        }
    });


    // 3. NAVIGASI TAB PADA BAGIAN ABOUT
    $(".about-tab-btn").click(function() {
        $(".about-tab-btn").removeClass("active");
        $(this).addClass("active");

        let targetTab = $(this).attr("data-tab");

        $(".about-tab-panel").hide();
        $("#tab-" + targetTab).fadeIn(300);
    });


    // 4. NAVIGASI MENU SAAT DIKLIK
    $(".nav-menu a").click(function() {
        $(".nav-menu a").removeClass("active");
        $(this).addClass("active");
    });


    // 5. OTOMATIS UBAH MENU AKTIF SAAT HALAMAN DI-SCROLL
    $(window).on("scroll", function() {
        let posisiScroll = $(window).scrollTop() + 140;

        $("section[id]").each(function() {
            let idBagian = $(this).attr("id");

            if ($('.nav-menu a[href="#' + idBagian + '"]').length) {
                let atas = $(this).offset().top;
                let bawah = atas + $(this).outerHeight();

                if (posisiScroll >= atas && posisiScroll < bawah) {
                    $(".nav-menu a").removeClass("active");
                    $('.nav-menu a[href="#' + idBagian + '"]').addClass("active");
                }
            }
        });
    });

});