jQuery(document).ready(function ($) {

  // Bucle para aplicar la lógica a CADA slider que encuentre
  $('.slider').each(function() {
    
    var $thisSlider = $(this); // El slider actual
    // Si este slider tiene un panel de información (p.ej. Secundaria), lo localizamos
    var $infoPanel = $thisSlider.next('.slide-info');
    
    // Auto-scroll inicia inmediatamente
    var autoScroll = setInterval(function () {
      moveRight();
    }, 3000);

    var slideCount = $thisSlider.find('ul li').length;
    var slideWidth = $thisSlider.find('ul li').width();
    var slideHeight = $thisSlider.find('ul li').height();
    var sliderUlWidth = slideCount * slideWidth;
    
    $thisSlider.css({ width: slideWidth, height: slideHeight });
    
    $thisSlider.find('ul').css({ width: sliderUlWidth, marginLeft: - slideWidth });
    
    $thisSlider.find('ul li:last-child').prependTo($thisSlider.find('ul'));

    function moveLeft() {
      $thisSlider.find('ul').animate({
        left: + slideWidth
      }, 200, function () {
        $thisSlider.find('ul li:last-child').prependTo($thisSlider.find('ul'));
        $thisSlider.find('ul').css('left', '');
        // actualizar info si aplica
        if($infoPanel && $infoPanel.length) updateInfo();
      });
    };

    function moveRight() {
      $thisSlider.find('ul').animate({
          left: - slideWidth
      }, 200, function () {
          $thisSlider.find('ul li:first-child').appendTo($thisSlider.find('ul'));
          $thisSlider.find('ul').css('left', '');
          // actualizar info si aplica
          if($infoPanel && $infoPanel.length) updateInfo();
      });
    };

    // Si hay un panel de info, definimos la función para actualizarlo
    function updateInfo(){
      // Por cómo se construye el slider, el slide visible está en la posición 1 (index 1)
      var $currentImg = $thisSlider.find('ul li').eq(1).find('img.slide-image');
      if(!$currentImg || !$currentImg.length) return;
      var title = $currentImg.data('title') || $currentImg.attr('alt') || '';
      var desc = $currentImg.data('desc') || $currentImg.attr('title') || '';
      $infoPanel.find('.info-title').text(title);
      $infoPanel.find('.info-desc').text(desc);
    }

    $thisSlider.find('a.control_prev').click(function (e) {
      e.preventDefault();
      clearInterval(autoScroll); // Detener auto-scroll al hacer clic
      moveLeft();
    });

    $thisSlider.find('a.control_next').click(function (e) {
      e.preventDefault();
      clearInterval(autoScroll); // Detener auto-scroll al hacer clic
      moveRight();
    });

    // Inicializar info al cargar
    if($infoPanel && $infoPanel.length) updateInfo();

  }); // Fin del bucle .each()

});
