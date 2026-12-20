/* Contact form.
   Static hosting cannot run PHP, so the form works in two modes:
   1) If the hidden "access_key" input holds a Web3Forms key (free, web3forms.com),
      the message is posted there and delivered to your inbox.
   2) If the key is empty, the visitor's mail app opens with the message pre-filled
      (mailto) so nothing is lost. */
$(document).ready(function () {
  var TO = 'visheshkhanna2345@gmail.com';
  $('#ajax-form').on('submit', function (e) {
    e.preventDefault();
    var $f = $(this), $r = $('#result');
    var name = $.trim($f.find('[name=name]').val());
    var email = $.trim($f.find('[name=email]').val());
    var message = $.trim($f.find('[name=message]').val());
    var key = $.trim($f.find('[name=access_key]').val());
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !message) {
      $r.html('<div class="alert alert-error">Please enter your name, a valid email and a message.</div>');
      return;
    }
    if (!key) {
      var subject = encodeURIComponent('Portfolio enquiry from ' + name);
      var body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
      window.location.href = 'mailto:' + TO + '?subject=' + subject + '&body=' + body;
      $r.html('<div class="alert alert-success">Opening your email app\u2026 if nothing opens, write to ' + TO + '.</div>');
      return;
    }
    $.ajax({
      type: 'POST', url: $f.attr('action'), data: $f.serialize(), dataType: 'json',
      success: function (res) {
        if (res && res.success) { $r.html('<div class="alert alert-success">Thanks! Your message has been sent.</div>'); $f[0].reset(); }
        else { $r.html('<div class="alert alert-error">Could not send. Please email ' + TO + ' directly.</div>'); }
      },
      error: function () { $r.html('<div class="alert alert-error">Could not send. Please email ' + TO + ' directly.</div>'); }
    });
  });
});
