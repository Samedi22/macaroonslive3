new WOW({
    animateClass: 'animate__animated',
}).init();

$('#burger').on('click', function () {
    $('#menu').addClass('open');
});

$('#menu').on('click', '*', function () {
    $('#menu').removeClass('open');
});

let phoneInput = $('#phone');
Inputmask({mask: "99-999-9999"}).mask(phoneInput[0]);

$('#order-form').on('reset', function (e) {
    e.preventDefault();

    const form = $(this);

    form.find('input').val('');

    $('.error-input').hide();
    form.find('input').css('border-color', '');

    phoneInput.val('');
    Inputmask({mask: "99-999-9999"}).mask(phoneInput[0]);
});

$('#create-order').click(function () {
    const orderWant = $('#order-want');
    const nameInput = $('#name');
    let hasError = false;

    $('.error-input').hide();

    orderWant.css('border-color', '');
    nameInput.css('border-color', '');
    phoneInput.css('border-color', '');

    if (!orderWant.val().trim()) {
        orderWant.next().show();
        hasError = true;
        orderWant.css('border-color', 'red');
    }

    if (!nameInput.val().trim()) {
        nameInput.next().show();
        hasError = true;
        nameInput.css('border-color', 'red');
    }

    if (!phoneInput.val().trim()) {
        phoneInput.next().show();
        hasError = true;
        phoneInput.css('border-color', 'red');
    }

    const loader = $('.loader');

    if (!hasError) {
        loader.css('display', 'flex');

        $.ajax({
            method: "POST",
            url: "https://testologia.ru/checkout",
            dataType: "json",
            data: {
                product: orderWant.val(),
                name: nameInput.val(),
                phone: phoneInput.val()
            }
        })
            .done(function (msg) {
                if (Number(msg.success) === 1) {
                    $('#order > h2').hide();
                    $('#order > .order-text').hide();
                    $('.order-form-wrapper').hide();

                    $('#success-modal').fadeIn(500);

                    setTimeout(function () {
                        $('#success-modal').fadeOut(500, function () {
                            // Вся очистка полей, ошибок и масок — через reset
                            $('#order-form').trigger('reset');

                            $('#order > h2').fadeIn(500);
                            $('#order > .order-text').fadeIn(500);
                            $('.order-form-wrapper').fadeIn(500);
                        });
                    }, 3000);
                }
                else if (Number(msg.success) === 0) {
                    alert("Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ");
                }
            })
            .fail(function () {
                alert("Ошибка при отправке заказа!");
            })
            .always(function () {
                loader.hide();
            });
    }
});

$('.products-slider').slick({
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    dots: false,

    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        }
    ]
});

$('.products-prev').click(function () {
    $('.products-slider').slick('slickPrev');
});

$('.products-next').click(function () {
    $('.products-slider').slick('slickNext');
});

$('.product-image').magnificPopup({
    type: 'image',
});

$('.product-button .button').click(function () {
    const productName = $(this).closest('.product').find('.product-tittle').text().trim();

    $('#order-want').val(productName);

    $('html, body').animate({
        scrollTop: $('#order').offset().top
    }, 300);
});