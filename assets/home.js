/* home.js — 海報輪替與場景選集同步（首頁與 apps/livefishpaper/ 共用）
   無 JS 時：海報維持靜態，縮圖與說明連結直接使用各自寫好的 href。
   圖片路徑由本檔的 script src 推導，因此兩種頁面深度都能正確載入。 */
(function () {
  'use strict';

  var scriptEl = document.currentScript || document.querySelector('script[src*="home.js"]');
  var scriptSrc = scriptEl ? scriptEl.getAttribute('src') || scriptEl.src || '' : '';
  var IMAGE_BASE = /assets\/home\.js/.test(scriptSrc)
    ? scriptSrc.replace(/assets\/home\.js.*$/, '') + 'assets/livefishpaper/'
    : 'assets/livefishpaper/';

  var SCENES = [
    {
      slug: 'koi-garden',
      name: '錦鯉花園',
      desc: '紅橋橫跨庭園的池塘。輕點水面，漣漪就從指尖散開。'
    },
    {
      slug: 'sky-citadel',
      name: '浮空城',
      desc: '懸浮巨岩上的石磚城塞，風車、飛空艇與瀑布雲海在腳邊流動。'
    },
    {
      slug: 'river-castle',
      name: '山橍川畔',
      desc: '川畔觀景大廳與玻璃壁爐，窗外日式城堡、遊船與櫻花一同入夜。'
    },
    {
      slug: 'highway-scraper',
      name: '公路摩天輪',
      desc: '暮色落下，車燈沿公路流動，彩色摩天輪在遠方亮起。'
    },
    {
      slug: 'binjiang-runway',
      name: '濱江飛機巷',
      desc: '濱江紅白柵欄邊望向松山機場跑道，四款客機輪流起降。'
    },
    {
      slug: 'gassho-village',
      name: '冬日合掌村',
      desc: '山谷裡的積木小屋覆著雪。點一下路人，他會回過頭來揮手。'
    }
  ];

  var TOTAL = SCENES.length;

  var posters = document.querySelector('.posters');
  if (!posters) {
    return;
  }

  var picLeft = posters.querySelector('.pic.l');
  var picMid = posters.querySelector('.pic.mid');
  var picRight = posters.querySelector('.pic.r');
  var metaIndex = document.querySelector('.poster-index');
  var metaName = document.querySelector('.poster-name');
  var descText = document.getElementById('scene-desc');
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('.thumb[data-scene]'));

  // 縮圖使用純 hash 連結時（作品頁）才把場景同步到網址；首頁縮圖仍導向作品頁。
  var hashMode = thumbs.length > 0 && (thumbs[0].getAttribute('href') || '').charAt(0) === '#';

  var index = 0;

  function pad(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function wrap(value) {
    return ((value % TOTAL) + TOTAL) % TOTAL;
  }

  function paint(pic, scene, label) {
    if (!pic) {
      return;
    }
    var img = pic.querySelector('img');
    if (img) {
      var src = IMAGE_BASE + scene.slug + '.jpg';
      if (img.getAttribute('src') !== src) {
        img.setAttribute('src', src);
      }
    }
    pic.setAttribute('aria-label', label);
  }

  function midLabel(scene) {
    var href = picMid ? picMid.getAttribute('href') || '' : '';
    return href.charAt(0) === '#' ? '查看下方六款場景選集' : '前往' + scene.name + '作品頁';
  }

  function hashSlug() {
    return window.location.hash.replace(/^#/, '');
  }

  function syncHash() {
    var target = '#' + SCENES[index].slug;
    if (window.location.hash === target) {
      return;
    }
    try {
      window.history.replaceState(null, '', target);
    } catch (error) {
      // 部分環境（例如 file://）不允許改寫網址，維持現狀即可。
    }
  }

  function indexOfSlug(slug) {
    for (var i = 0; i < TOTAL; i++) {
      if (SCENES[i].slug === slug) {
        return i;
      }
    }
    return -1;
  }

  function render() {
    var current = SCENES[index];
    var prev = SCENES[wrap(index - 1)];
    var next = SCENES[wrap(index + 1)];

    paint(picLeft, prev, '上一個場景：' + prev.name);
    paint(picMid, current, midLabel(current));
    paint(picRight, next, '下一個場景：' + next.name);

    if (metaIndex) {
      metaIndex.textContent = pad(index + 1) + ' / ' + pad(TOTAL);
    }
    if (metaName) {
      metaName.textContent = current.name;
    }
    if (descText) {
      descText.textContent = current.desc;
    }
    thumbs.forEach(function (thumb) {
      var active = thumb.getAttribute('data-scene') === current.slug;
      if (active) {
        thumb.setAttribute('aria-current', 'true');
      } else {
        thumb.removeAttribute('aria-current');
      }
    });
    if (hashMode) {
      syncHash();
    }
  }

  function step(delta) {
    if (!delta) {
      return;
    }
    index = wrap(index + delta);
    render();
  }

  Array.prototype.slice
    .call(posters.querySelectorAll('[data-step]'))
    .concat(Array.prototype.slice.call(document.querySelectorAll('.poster-caption [data-step]')))
    .forEach(function (control) {
      control.addEventListener('click', function (event) {
        event.preventDefault();
        step(Number(control.getAttribute('data-step')));
      });
    });

  posters.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    }
  });

  thumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      var found = indexOfSlug(thumb.getAttribute('data-scene'));
      if (found < 0) {
        return;
      }
      event.preventDefault();
      index = found;
      render();
    });
  });

  if (hashMode) {
    var initial = indexOfSlug(hashSlug());
    if (initial >= 0) {
      index = initial;
    }
    window.addEventListener('hashchange', function () {
      var found = indexOfSlug(hashSlug());
      if (found >= 0 && found !== index) {
        index = found;
        render();
      }
    });
  }

  render();
})();
