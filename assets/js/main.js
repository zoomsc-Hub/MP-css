$(document).ready(function () {
  // Открытие меню
  $('.logo-nav__btn').on('click', function () {
    $(this).toggleClass('active');
    $('.navbar__list').toggleClass('is-open');
  });

  // Авто-сброс при изменении размера окна
  $(window).on('resize', function () {
    // 768px — стандартный breakpoint для большинства мобильных
    if ($(window).width() > 768) {
      $('.navbar__list').removeClass('is-open');
      $('.logo-nav__btn').removeClass('active');
    }
  });
});