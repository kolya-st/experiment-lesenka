(function ($) {
  "use s"
  // body...

  // Burger + jquery-3.6.0.min
  const menuToggle = document.querySelector('#menu-togle');
  const mobileNavContainer = document.querySelector('#wrapper-mobile');

  menuToggle.onclick = function () {
    menuToggle.classList.toggle('menu-icon-active');
    mobileNavContainer.classList.toggle('mobile-nav--active');
  }


  // Popap
  $('.offer__btn').click(function (e) {
    e.preventDefault();
    var popap = $(this).attr("href");
    $(popap).addClass('show');
    $(popap + ' .popap-body__close').click(function () {
      $(popap).removeClass('show');
    })
  })

  // Slider
  $(function () {
    $('.multiple').slick({
      infinite: false,
      slidesToShow: 3,
      slidesToScroll: 1,
      responsive: [{
        breakpoint: 768,
        settings: { slidesToShow: 2 }
      }, {
        breakpoint: 576,
        settings: { slidesToShow: 1, dots: true }
      }]
    });
  });

  // Slider - 2
  $(function () {
    $('.praim').slick({
      infinite: false,
      slidesToShow: 1,
      slidesToScroll: 1,
      dots: true,
    });
  });



})(jQuery);