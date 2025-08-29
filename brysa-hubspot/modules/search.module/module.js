<script id="rendered-js">
    ;(function (window) {
      'use strict';

      var openCtrl = document.getElementById('navbarSearch'),
          closeCtrl = document.getElementById('btn-search-close'),
          searchContainer = document.querySelector('.search'),
          inputSearch = searchContainer.querySelector('.search__input');

      function init() {
        initEvents();
      }

      function initEvents() {
        openCtrl.addEventListener('click', function (e) {
          e.preventDefault(); // Prevent the default behavior
          openSearch();
        });
        closeCtrl.addEventListener('click', function (e) {
          e.preventDefault(); // Prevent default behavior
          closeSearch();
        });
        document.addEventListener('keyup', function (ev) {
          // Escape key.
          if (ev.key === 'Escape' || ev.keyCode === 27) {
            closeSearch();
          }
        });
      }

      function openSearch() {
        searchContainer.classList.add('search--open');
        if (inputSearch) {
          inputSearch.focus();
        }
      }

      function closeSearch() {
        searchContainer.classList.remove('search--open');
        if (inputSearch) {
          inputSearch.blur();
          inputSearch.value = '';
        }
      }

      init();
    })(window);

    //# sourceURL=pen.js
  </script>
