const garmentData = window.__garmentData || {};

function selectGarment(id, name, info, el) {
  document.querySelectorAll('.garment-card').forEach(function (c) { c.classList.remove('selected'); });
  el.classList.add('selected');
  document.getElementById('garmentId').value = id;
  document.getElementById('selectedName').textContent = name;
  document.getElementById('selectedInfo').textContent = info;
  document.getElementById('selectedPreview').style.display = 'block';
}

function filterCat(cat, btn) {
  document.querySelectorAll('.cat-tab').forEach(function (t) { t.classList.remove('active'); });
  btn.classList.add('active');
  document.querySelectorAll('.garment-card').forEach(function (card) {
    card.style.display = (cat === 'all' || card.dataset.type === cat) ? '' : 'none';
  });
}

function previewImage(e) {
  var file = e.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function (ev) {
    document.getElementById('previewImg').src = ev.target.result;
    document.getElementById('previewBox').style.display = 'block';
    document.getElementById('uploadContent').style.display = 'none';
    document.getElementById('uploadZone').classList.add('upload-zone--ready');
  };
  reader.readAsDataURL(file);
}

document.addEventListener('DOMContentLoaded', function () {
  var form = document.querySelector('form[method="POST"]');
  if (form) {
    form.addEventListener('submit', function () {
      document.getElementById('submitBtn').style.display = 'none';
      document.getElementById('loadingBox').style.display = 'block';
    });
  }
});
