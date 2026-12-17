/* Marquis Manor — dashboard field UI: media pickers and repeaters. */
(function ($) {
  'use strict';
  var cfg = window.MM_ADMIN || {};

  function mediaUrl(value) {
    if (!value) return '';
    if (/^(https?:)?\/\//.test(value) || value.charAt(0) === '/') return value;
    return cfg.assets + value.replace(/^\/+/, '');
  }

  function setPreview($box, url, type) {
    var $p = $box.find('.mm-media-preview').empty();
    if (!url) return;
    $p.append(type === 'video' ? $('<video muted>').attr('src', url) : $('<img alt="">').attr('src', url));
  }

  $(document).on('click', '.mm-media-select', function (e) {
    e.preventDefault();
    var $box = $(this).closest('.mm-media');
    var type = $box.data('type');
    var frame = wp.media({ title: cfg.choose, button: { text: cfg.use }, library: { type: type === 'video' ? 'video' : 'image' }, multiple: false });
    frame.on('select', function () {
      var att = frame.state().get('selection').first().toJSON();
      $box.find('.mm-media-value').val(att.id);
      $box.find('.mm-media-path').text(att.filename || att.url);
      setPreview($box, att.url, type);
    });
    frame.open();
  });

  $(document).on('click', '.mm-media-reset', function (e) {
    e.preventDefault();
    var $box = $(this).closest('.mm-media');
    var def = $box.data('default') || '';
    $box.find('.mm-media-value').val(def);
    $box.find('.mm-media-path').text(def);
    setPreview($box, mediaUrl(def), $box.data('type'));
  });

  // Repeaters: keep input names indexed 0..n-1 in visual order.
  function reindex($rep) {
    var base = $rep.data('name');
    $rep.find('> .mm-rows > .mm-row').each(function (i) {
      var $row = $(this);
      $row.find('.mm-row-num').text('#' + (i + 1));
      $row.find('[name]').each(function () {
        var name = this.getAttribute('name');
        var rest = name.slice(base.length).replace(/^\[[^\]]*\]/, '[' + i + ']');
        this.setAttribute('name', base + rest);
      });
    });
    var count = $rep.find('> .mm-rows > .mm-row').length;
    $rep.find('> .mm-rows > .mm-row .mm-row-remove').prop('disabled', count <= (parseInt($rep.data('min'), 10) || 0));
  }

  $(document).on('click', '.mm-row-add', function (e) {
    e.preventDefault();
    var $rep = $(this).closest('.mm-repeater');
    var html = $rep.find('> .mm-row-template').html().replace(/<\\\/script>/g, '</script>');
    $rep.find('> .mm-rows').append(html);
    reindex($rep);
  });
  $(document).on('click', '.mm-row-remove', function (e) {
    e.preventDefault();
    var $rep = $(this).closest('.mm-repeater');
    $(this).closest('.mm-row').remove();
    reindex($rep);
  });
  $(document).on('click', '.mm-row-up, .mm-row-down', function (e) {
    e.preventDefault();
    var $row = $(this).closest('.mm-row');
    if ($(this).hasClass('mm-row-up')) $row.prev('.mm-row').before($row);
    else $row.next('.mm-row').after($row);
    reindex($(this).closest('.mm-repeater'));
  });

  $(function () {
    $('.mm-repeater').each(function () { reindex($(this)); });
  });
})(jQuery);
