# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [5.7.3](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.2...v5.7.3) (2027-01-01)

### Documentation

* list the shape and image mode values, and what replaced hideBackgroundDots ([83b25a0](https://github.com/Liquid-JS/qr-code-styling/commit/83b25a03a78ae95941dac35b88033b029cd7749b))

### Bug Fixes

* keep the remaining regular expressions linear ([e2ff802](https://github.com/Liquid-JS/qr-code-styling/commit/e2ff802a8fb8f07fce877dfa75f7b884f0f09cd5))
* tell SVG images and lengths apart in linear time ([4d84db0](https://github.com/Liquid-JS/qr-code-styling/commit/4d84db06895fd09af65ba16bbb1404cb5648472f))

## [5.7.2](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.1...v5.7.2) (2026-12-18)

### Bug Fixes

* draw an image given as a Blob on Node ([59c515c](https://github.com/Liquid-JS/qr-code-styling/commit/59c515cde4066aac36efec672a33d6cd0c61d173))

## [5.7.1](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0...v5.7.1) (2026-12-18)

### Bug Fixes

* draw an SVG image given as a Buffer on Node as SVG ([1138f9b](https://github.com/Liquid-JS/qr-code-styling/commit/1138f9bc5e0d0568ece14f2e74aa6c51b81f9522))
* keep an SVG image's text beyond ASCII, and one starting with a byte order mark ([eca2f82](https://github.com/Liquid-JS/qr-code-styling/commit/eca2f8223bca5299e29c6f170045584eb2c7a505))

## [5.7.0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.6.1...v5.7.0) (2026-12-17)

### Build System

* format the markdown with remark-hugo-lint ([d3eeaa3](https://github.com/Liquid-JS/qr-code-styling/commit/d3eeaa3431d5eeb5f12afb426e8750e2db3a1286))
* leave the generated changelogs out of lint:md ([b027371](https://github.com/Liquid-JS/qr-code-styling/commit/b027371354a9c6bab96b3f4f7ae5ca4cde32b3ec))

### Documentation

* add context7.json for coding assistants ([b0df8cd](https://github.com/Liquid-JS/qr-code-styling/commit/b0df8cdcdbda826cc0bfd9e8cfd9da4dda263f41))
* describe the library by what it draws, with examples, a banner and a social preview ([51b9ada](https://github.com/Liquid-JS/qr-code-styling/commit/51b9ada0c28d8a00a5be714aee84f12f96ff8b18))
* fit the README's examples in one row on npm, and keep the border picture off its code ([c39958f](https://github.com/Liquid-JS/qr-code-styling/commit/c39958f322fd93a02dce762c48e15eb525e8fcbe))
* list every plugin and kanji in the API reference, with a sitemap ([e246ec5](https://github.com/Liquid-JS/qr-code-styling/commit/e246ec539a020fd33bd5a21456d676e60026f757))
* point to the guides on qrky.to ([3ea26f9](https://github.com/Liquid-JS/qr-code-styling/commit/3ea26f9cb75a1bc36e35e3bde3afb300916231d3))
* redraw the banner and social preview with the wider mask gap and the larger squares ([f689cc8](https://github.com/Liquid-JS/qr-code-styling/commit/f689cc8e51ec88e291f10537238759015dfd42b0))
* redraw the image mask example with a wider gap and the larger square ([c3ae2e9](https://github.com/Liquid-JS/qr-code-styling/commit/c3ae2e9abaaf98b1553b10e0e80dbe6a2854a33c))

### Performance Improvements

* scale raster downloads and canvas drawings down about 1.4 times as fast ([6971c4d](https://github.com/Liquid-JS/qr-code-styling/commit/6971c4d00056e83ab03c4fe4ce88903c82a2555b))

### Features

* combine paths to reduce rendering load ([a6ada01](https://github.com/Liquid-JS/qr-code-styling/commit/a6ada015bea837caf58bc9cf85f64e2ec09e0255))
* draw a code on a canvas of your own, the recommended way to show it on a page ([cf4c72a](https://github.com/Liquid-JS/qr-code-styling/commit/cf4c72a2e4c79ba042dbf62dc4ead421a6931611))
* draw a code's SVG on a canvas too, e.g. one already made ([c4859c9](https://github.com/Liquid-JS/qr-code-styling/commit/c4859c9d392ad51f9d75bc85287cb9385b2f1c71))
* draw on a canvas as qrky.to did, and let downloads scale with a function of your own ([3478665](https://github.com/Liquid-JS/qr-code-styling/commit/34786659a157b21c409dbab0c3e915b925190fdc))
* image mask plugin ([e9cecc4](https://github.com/Liquid-JS/qr-code-styling/commit/e9cecc446d26f3fc9c32ab28fcf335b6ae3b7d9b))
* let drawOnCanvas scale with a function of your own, e.g. in a worker ([129ed44](https://github.com/Liquid-JS/qr-code-styling/commit/129ed44c24e7d9acf1862ef4b371609c9b6b7560))
* let drawOnCanvas scale with the browser unless given a resize function ([df3cc19](https://github.com/Liquid-JS/qr-code-styling/commit/df3cc1926b741e027536d9b2833271b027b71418))
* plugin mask hook ([3eaf81e](https://github.com/Liquid-JS/qr-code-styling/commit/3eaf81e87bb87bd965e40df759c271352f61b5bd))

### Bug Fixes

* apply crossOrigin when loading an image in the browser ([a343bb6](https://github.com/Liquid-JS/qr-code-styling/commit/a343bb658cb50200dc6ce1ad12bdaf9799e9bfa4))
* corners ([b23554f](https://github.com/Liquid-JS/qr-code-styling/commit/b23554f929b9bbf234b3ed638ed33fc631e29203))
* deps ([cc6a912](https://github.com/Liquid-JS/qr-code-styling/commit/cc6a912d53086a8d6d073003fe209dd5bbcc8f39))
* draw text outside Latin-1 in raster downloads, and keep the code's proportions ([bcdcb67](https://github.com/Liquid-JS/qr-code-styling/commit/bcdcb674c608ab9406e75b89fec7f886d0eb4c44))
* drop internal tinysquare option ([caf8052](https://github.com/Liquid-JS/qr-code-styling/commit/caf805229dd30a098dab71c72f2ac618bc71dd3b))
* export the image mask's FillRule and Square types ([142ed48](https://github.com/Liquid-JS/qr-code-styling/commit/142ed48617b7c0b7556a944a21637870a83ad9fc))
* exports ([262ca91](https://github.com/Liquid-JS/qr-code-styling/commit/262ca913ada570d11cb6afdaaab80eae80317152))
* fit the largest square for the image mask's code where smaller ones cover the same spot ([0973d19](https://github.com/Liquid-JS/qr-code-styling/commit/0973d19fc211d2e818046a3a707bc03be24be8f0))
* keep an SVG logo's ids, classes and style rules to itself ([31e95c3](https://github.com/Liquid-JS/qr-code-styling/commit/31e95c3981fd0877cc3fcdb32c18d4bd822aa34a))
* keep an SVG mask image's ids, classes and style rules to itself ([ead98db](https://github.com/Liquid-JS/qr-code-styling/commit/ead98dbd1d89c9d809d351de307baec709ac9510))
* keep drawOnCanvas's edges and fine lines smooth when the browser scales ([28a8c90](https://github.com/Liquid-JS/qr-code-styling/commit/28a8c90f8d11a715413480594ff648b18f3b368f))
* keep scaled-down codes' edges from turning grey next to transparency ([6e81b93](https://github.com/Liquid-JS/qr-code-styling/commit/6e81b933ca6e80f5885b02101050274e3c858bf0))
* keep small drawOnCanvas codes' edges smooth ([cbc0a12](https://github.com/Liquid-JS/qr-code-styling/commit/cbc0a1241d381dd02751c3b0bfdf5d65ffe0b24f))
* lazy-load image libs on node ([4f0e058](https://github.com/Liquid-JS/qr-code-styling/commit/4f0e05811c6b15bd4d38ddab6e1a8a7271d3595b))
* partial options for groups that can be false ([007e337](https://github.com/Liquid-JS/qr-code-styling/commit/007e3373ea88bb52cf954c84325f0ed0388cbeb2))
* place an image mask's SVG image by its viewBox ([1993574](https://github.com/Liquid-JS/qr-code-styling/commit/1993574204fd61889513d951584f9e1d366289ce))
* transparent default fill colour in background mode ([9b9ca5a](https://github.com/Liquid-JS/qr-code-styling/commit/9b9ca5aaba8b300afe89d19774595f2ef389a129))

## [5.7.0-12](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0-11...v5.7.0-12) (2026-12-17)

### Documentation

-   fit the README's examples in one row on npm, and keep the border picture off its code ([c39958f](https://github.com/Liquid-JS/qr-code-styling/commit/c39958f322fd93a02dce762c48e15eb525e8fcbe))
-   redraw the banner and social preview with the wider mask gap and the larger squares ([f689cc8](https://github.com/Liquid-JS/qr-code-styling/commit/f689cc8e51ec88e291f10537238759015dfd42b0))
-   redraw the image mask example with a wider gap and the larger square ([c3ae2e9](https://github.com/Liquid-JS/qr-code-styling/commit/c3ae2e9abaaf98b1553b10e0e80dbe6a2854a33c))

### Bug Fixes

-   fit the largest square for the image mask's code where smaller ones cover the same spot ([0973d19](https://github.com/Liquid-JS/qr-code-styling/commit/0973d19fc211d2e818046a3a707bc03be24be8f0))

## [5.7.0-11](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0-10...v5.7.0-11) (2026-12-17)

### Bug Fixes

-   keep small drawOnCanvas codes' edges smooth ([cbc0a12](https://github.com/Liquid-JS/qr-code-styling/commit/cbc0a1241d381dd02751c3b0bfdf5d65ffe0b24f))

## [5.7.0-10](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0-9...v5.7.0-10) (2026-12-17)

### Features

-   draw on a canvas as qrky.to did, and let downloads scale with a function of your own ([3478665](https://github.com/Liquid-JS/qr-code-styling/commit/34786659a157b21c409dbab0c3e915b925190fdc))

## [5.7.0-9](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0-8...v5.7.0-9) (2026-12-17)

### Bug Fixes

-   keep drawOnCanvas's edges and fine lines smooth when the browser scales ([28a8c90](https://github.com/Liquid-JS/qr-code-styling/commit/28a8c90f8d11a715413480594ff648b18f3b368f))

## [5.7.0-8](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0-7...v5.7.0-8) (2026-12-17)

### Features

-   let drawOnCanvas scale with the browser unless given a resize function ([df3cc19](https://github.com/Liquid-JS/qr-code-styling/commit/df3cc1926b741e027536d9b2833271b027b71418))

### Bug Fixes

-   keep scaled-down codes' edges from turning grey next to transparency ([6e81b93](https://github.com/Liquid-JS/qr-code-styling/commit/6e81b933ca6e80f5885b02101050274e3c858bf0))

## [5.7.0-7](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0-6...v5.7.0-7) (2026-12-17)

### Performance Improvements

-   scale raster downloads and canvas drawings down about 1.4 times as fast ([6971c4d](https://github.com/Liquid-JS/qr-code-styling/commit/6971c4d00056e83ab03c4fe4ce88903c82a2555b))

### Features

-   draw a code's SVG on a canvas too, e.g. one already made ([c4859c9](https://github.com/Liquid-JS/qr-code-styling/commit/c4859c9d392ad51f9d75bc85287cb9385b2f1c71))
-   let drawOnCanvas scale with a function of your own, e.g. in a worker ([129ed44](https://github.com/Liquid-JS/qr-code-styling/commit/129ed44c24e7d9acf1862ef4b371609c9b6b7560))

## [5.7.0-6](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0-5...v5.7.0-6) (2026-12-17)

### Documentation

-   describe the library by what it draws, with examples, a banner and a social preview ([51b9ada](https://github.com/Liquid-JS/qr-code-styling/commit/51b9ada0c28d8a00a5be714aee84f12f96ff8b18))
-   list every plugin and kanji in the API reference, with a sitemap ([e246ec5](https://github.com/Liquid-JS/qr-code-styling/commit/e246ec539a020fd33bd5a21456d676e60026f757))

### Features

-   draw a code on a canvas of your own, the recommended way to show it on a page ([cf4c72a](https://github.com/Liquid-JS/qr-code-styling/commit/cf4c72a2e4c79ba042dbf62dc4ead421a6931611))

### Bug Fixes

-   apply crossOrigin when loading an image in the browser ([a343bb6](https://github.com/Liquid-JS/qr-code-styling/commit/a343bb658cb50200dc6ce1ad12bdaf9799e9bfa4))
-   draw text outside Latin-1 in raster downloads, and keep the code's proportions ([bcdcb67](https://github.com/Liquid-JS/qr-code-styling/commit/bcdcb674c608ab9406e75b89fec7f886d0eb4c44))
-   export the image mask's FillRule and Square types ([142ed48](https://github.com/Liquid-JS/qr-code-styling/commit/142ed48617b7c0b7556a944a21637870a83ad9fc))
-   keep an SVG logo's ids, classes and style rules to itself ([31e95c3](https://github.com/Liquid-JS/qr-code-styling/commit/31e95c3981fd0877cc3fcdb32c18d4bd822aa34a))
-   keep an SVG mask image's ids, classes and style rules to itself ([ead98db](https://github.com/Liquid-JS/qr-code-styling/commit/ead98dbd1d89c9d809d351de307baec709ac9510))
-   place an image mask's SVG image by its viewBox ([1993574](https://github.com/Liquid-JS/qr-code-styling/commit/1993574204fd61889513d951584f9e1d366289ce))

## [5.7.0-5](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0-4...v5.7.0-5) (2026-12-11)

### Documentation

-   add context7.json for coding assistants ([b0df8cd](https://github.com/Liquid-JS/qr-code-styling/commit/b0df8cdcdbda826cc0bfd9e8cfd9da4dda263f41))
-   point to the guides on qrky.to ([3ea26f9](https://github.com/Liquid-JS/qr-code-styling/commit/3ea26f9cb75a1bc36e35e3bde3afb300916231d3))

## [5.7.0-4](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0-3...v5.7.0-4) (2026-11-24)

### Bug Fixes

-   drop internal tinysquare option ([caf8052](https://github.com/Liquid-JS/qr-code-styling/commit/caf805229dd30a098dab71c72f2ac618bc71dd3b))
-   partial options for groups that can be false ([007e337](https://github.com/Liquid-JS/qr-code-styling/commit/007e3373ea88bb52cf954c84325f0ed0388cbeb2))

## [5.7.0-3](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0-2...v5.7.0-3) (2026-11-17)

### Bug Fixes

-   lazy-load image libs on node ([4f0e058](https://github.com/Liquid-JS/qr-code-styling/commit/4f0e05811c6b15bd4d38ddab6e1a8a7271d3595b))

## [5.7.0-2](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0-1...v5.7.0-2) (2026-11-10)

### Bug Fixes

-   exports ([262ca91](https://github.com/Liquid-JS/qr-code-styling/commit/262ca913ada570d11cb6afdaaab80eae80317152))
-   transparent default fill colour in background mode ([9b9ca5a](https://github.com/Liquid-JS/qr-code-styling/commit/9b9ca5aaba8b300afe89d19774595f2ef389a129))

## [5.7.0-1](https://github.com/Liquid-JS/qr-code-styling/compare/v5.7.0-0...v5.7.0-1) (2026-10-29)

### Bug Fixes

-   corners ([b23554f](https://github.com/Liquid-JS/qr-code-styling/commit/b23554f929b9bbf234b3ed638ed33fc631e29203))

## [5.7.0-0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.6.1...v5.7.0-0) (2026-10-29)

### Features

-   combine paths to reduce rendering load ([a6ada01](https://github.com/Liquid-JS/qr-code-styling/commit/a6ada015bea837caf58bc9cf85f64e2ec09e0255))
-   image mask plugin ([e9cecc4](https://github.com/Liquid-JS/qr-code-styling/commit/e9cecc446d26f3fc9c32ab28fcf335b6ae3b7d9b))
-   plugin mask hook ([3eaf81e](https://github.com/Liquid-JS/qr-code-styling/commit/3eaf81e87bb87bd965e40df759c271352f61b5bd))

### Bug Fixes

-   deps ([cc6a912](https://github.com/Liquid-JS/qr-code-styling/commit/cc6a912d53086a8d6d073003fe209dd5bbcc8f39))

## [5.6.1](https://github.com/Liquid-JS/qr-code-styling/compare/v5.6.1-0...v5.6.1) (2026-09-30)

## [5.6.1-0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.6.0...v5.6.1-0) (2026-09-30)

### Bug Fixes

-   share fallback ([890d6b2](https://github.com/Liquid-JS/qr-code-styling/commit/890d6b24ad43eec7ea336a8109733bad1acf3de9))

## [5.6.0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.6.0-1...v5.6.0) (2026-09-30)

## [5.6.0-1](https://github.com/Liquid-JS/qr-code-styling/compare/v5.6.0-0...v5.6.0-1) (2026-09-30)

## [5.6.0-0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.5.1-3...v5.6.0-0) (2026-09-30)

### Features

-   allow sharing instead of downloading ([35d7015](https://github.com/Liquid-JS/qr-code-styling/commit/35d70154511b88ba94c55aa02cd8654dc3429023))

## [5.5.1-3](https://github.com/Liquid-JS/qr-code-styling/compare/v5.5.1-2...v5.5.1-3) (2026-09-30)

### Bug Fixes

-   download as blob ([4906580](https://github.com/Liquid-JS/qr-code-styling/commit/490658057befe7e5987a9805c5254421e6b164cf))

## [5.5.1-2](https://github.com/Liquid-JS/qr-code-styling/compare/v5.5.1-1...v5.5.1-2) (2026-09-30)

### Bug Fixes

-   simplify sizing ([adfce40](https://github.com/Liquid-JS/qr-code-styling/commit/adfce40474867626cd737cfc2c81c815086c4432))

## [5.5.1-1](https://github.com/Liquid-JS/qr-code-styling/compare/v5.5.1-0...v5.5.1-1) (2026-09-30)

### Bug Fixes

-   safari aa factor ([3ffdbd9](https://github.com/Liquid-JS/qr-code-styling/commit/3ffdbd9da2ad42865a00923780c16c4b9df69d54))

## [5.5.1-0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.5.0...v5.5.1-0) (2026-05-29)

### Bug Fixes

-   improve border dimensions ([46266e9](https://github.com/Liquid-JS/qr-code-styling/commit/46266e9904b499dd05b009501d1816034cb11369))

## [5.5.0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.5.0-3...v5.5.0) (2026-05-19)

### Features

-   circuit diagonals ([fcfcbdf](https://github.com/Liquid-JS/qr-code-styling/commit/fcfcbdfc1836577d4c6aa7329382ef229d77e369))

### Bug Fixes

-   wifi ssid ([d8da71a](https://github.com/Liquid-JS/qr-code-styling/commit/d8da71a273fd9e306ed8e816b80d4c91a19fd252))

## [5.5.0-3](https://github.com/Liquid-JS/qr-code-styling/compare/v5.5.0-2...v5.5.0-3) (2026-05-18)

### Bug Fixes

-   event plugin configuration ([23207aa](https://github.com/Liquid-JS/qr-code-styling/commit/23207aa522301db3374f58bb0943e9f8ae2bfea9))
-   omit invalid plugin values ([3550be0](https://github.com/Liquid-JS/qr-code-styling/commit/3550be0d007d0b98d3cd893d672f1096c05ba284))

## [5.5.0-2](https://github.com/Liquid-JS/qr-code-styling/compare/v5.5.0-1...v5.5.0-2) (2026-05-18)

### Bug Fixes

-   ical event ([917100d](https://github.com/Liquid-JS/qr-code-styling/commit/917100d0eee905951fcc0536933b228f12ba1979))
-   use auto mode with data plugins ([ef7834e](https://github.com/Liquid-JS/qr-code-styling/commit/ef7834e273d1545ce5414061877fdc5326622ae4))

## [5.5.0-1](https://github.com/Liquid-JS/qr-code-styling/compare/v5.5.0-0...v5.5.0-1) (2026-05-16)

### Bug Fixes

-   vcard ([4d93ab3](https://github.com/Liquid-JS/qr-code-styling/commit/4d93ab319a5e767f801e740ba32208136a3a2a3f))

## [5.5.0-0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.4.5...v5.5.0-0) (2026-05-16)

### Features

-   event plugin ([25557fa](https://github.com/Liquid-JS/qr-code-styling/commit/25557fac20aa821d71abc70eba3e8a70ee598f64))
-   plugin configure hook ([1e3fd68](https://github.com/Liquid-JS/qr-code-styling/commit/1e3fd68c7c53ce4d40bd18aa6c9de69fe5dc1637))
-   vcard plugin ([1e0cde8](https://github.com/Liquid-JS/qr-code-styling/commit/1e0cde8db8603d415a8227e8ef10bd5150029b6b))
-   wifi eap config ([f1b0bca](https://github.com/Liquid-JS/qr-code-styling/commit/f1b0bcafe6b603b1d11a03026ea8669ee775f620))
-   wifi plugin ([ab4adf5](https://github.com/Liquid-JS/qr-code-styling/commit/ab4adf5632775f69bcb3964245bd5f72485703f9))

### Bug Fixes

-   wifi plugin escape ([816e1d5](https://github.com/Liquid-JS/qr-code-styling/commit/816e1d5301f15c1ed3f01f20194c19a972de0d35))

## [5.4.5](https://github.com/Liquid-JS/qr-code-styling/compare/v5.4.4...v5.4.5) (2026-05-04)

## [5.4.4](https://github.com/Liquid-JS/qr-code-styling/compare/v5.4.3...v5.4.4) (2026-05-04)

### Bug Fixes

-   default color value ([fcc0510](https://github.com/Liquid-JS/qr-code-styling/commit/fcc0510871c7f95fb02f9fb15d65b1e199dbdafb))

## [5.4.3](https://github.com/Liquid-JS/qr-code-styling/compare/v5.4.2...v5.4.3) (2026-05-04)

### Bug Fixes

-   incompatible gradient options ([ebf4d52](https://github.com/Liquid-JS/qr-code-styling/commit/ebf4d52ed1399ea6a1a5faffa1b71a6d90031af3))

## [5.4.2](https://github.com/Liquid-JS/qr-code-styling/compare/v5.4.1...v5.4.2) (2026-05-04)

### Bug Fixes

-   circuit ([fbae9fa](https://github.com/Liquid-JS/qr-code-styling/commit/fbae9faade804604188cf98979836e94908e3f2d))

## [5.4.1](https://github.com/Liquid-JS/qr-code-styling/compare/v5.4.0...v5.4.1) (2026-05-04)

## [5.4.0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.3.1...v5.4.0) (2026-05-04)

### Features

-   border gradient ([6275970](https://github.com/Liquid-JS/qr-code-styling/commit/627597050e80865bce800888d117b91dc3a9e435))
-   border plugin gradient support ([398451b](https://github.com/Liquid-JS/qr-code-styling/commit/398451b836b9ac7d07a702d0ec350cf99fe9a497))
-   circuit & octagon shapes ([9a5fe53](https://github.com/Liquid-JS/qr-code-styling/commit/9a5fe53e13b765ad1883d936cfa43877a673715c))
-   in background image mode, draw alignment squares using the selected dot shape ([51c1cb3](https://github.com/Liquid-JS/qr-code-styling/commit/51c1cb38841ae890b5a7582c9d7fd351e16dde75))

## [5.3.1](https://github.com/Liquid-JS/qr-code-styling/compare/v5.3.0...v5.3.1) (2026-04-08)

### Features

-   soft dot type ([5592934](https://github.com/Liquid-JS/qr-code-styling/commit/559293485ceb6844447aa1e72c7bb7ecfb1f4ff7))

## [5.3.0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.2.0...v5.3.0) (2026-04-07)

### Features

-   blobs dot type ([d50c8cd](https://github.com/Liquid-JS/qr-code-styling/commit/d50c8cd03b6934aa54c3b75d071395b5362d5354))
-   improve image resizing ([301cf50](https://github.com/Liquid-JS/qr-code-styling/commit/301cf5045d04686a2c8a2826ed81afb6f610a730))

### Bug Fixes

-   square document ([53b6d29](https://github.com/Liquid-JS/qr-code-styling/commit/53b6d297e6b35a3fed4ac973f3c51058476d12d8))

## [5.2.0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.1.0...v5.2.0) (2026-02-10)

### Features

-   font-faces plugin ([a9322ee](https://github.com/Liquid-JS/qr-code-styling/commit/a9322ee619e8221f35637180ac799cf7be953e69))
-   use clip-path to improve compatiblity and reduce size ([56ed01b](https://github.com/Liquid-JS/qr-code-styling/commit/56ed01b0b6ba3e14e179fdb91769038f78d1bee7))

### Bug Fixes

-   regression in background image mode ([b3de321](https://github.com/Liquid-JS/qr-code-styling/commit/b3de321eae90847eadef68c7627164c74d761a14))

## [5.1.0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.0.3...v5.1.0) (2026-02-05)

### Features

-   add an option to keep the border proportional to QR code size ([efce6db](https://github.com/Liquid-JS/qr-code-styling/commit/efce6db9265ea906f1c15f463a3d45f8c0f32c89))

## [5.0.3](https://github.com/Liquid-JS/qr-code-styling/compare/v5.0.2...v5.0.3) (2026-01-23)

### Bug Fixes

-   border plugin ([ce732f6](https://github.com/Liquid-JS/qr-code-styling/commit/ce732f6c9b3f014a67c9b4689eda27622d0b9796))

## [5.0.2](https://github.com/Liquid-JS/qr-code-styling/compare/v5.0.1...v5.0.2) (2026-01-23)

### Bug Fixes

-   border options ([305a976](https://github.com/Liquid-JS/qr-code-styling/commit/305a976fa7fa4ab2551ba09b73782bcac3711c44))

## [5.0.1](https://github.com/Liquid-JS/qr-code-styling/compare/v5.0.0...v5.0.1) (2026-01-18)

### Bug Fixes

-   border fonts ([989624c](https://github.com/Liquid-JS/qr-code-styling/commit/989624c43cf44af0ed6102df04d138d4a67c5a22))

## [5.0.0](https://github.com/Liquid-JS/qr-code-styling/compare/v5.0.0-5...v5.0.0) (2026-01-16)

## [5.0.0-5](https://github.com/Liquid-JS/qr-code-styling/compare/v5.0.0-4...v5.0.0-5) (2025-11-03)

### Features

-   blocks dot type, better random ([cf2262c](https://github.com/Liquid-JS/qr-code-styling/commit/cf2262c2bf84acac80a6826617f7d830ed68b21c))

## [5.0.0-4](https://github.com/Liquid-JS/qr-code-styling/compare/v5.0.0-3...v5.0.0-4) (2025-10-20)

### Features

-   optimize border plugin ([cf19089](https://github.com/Liquid-JS/qr-code-styling/commit/cf190891e3c2069e03453d9abdb89e137586ce4e))

## [5.0.0-3](https://github.com/Liquid-JS/qr-code-styling/compare/v5.0.0-2...v5.0.0-3) (2025-10-18)

### Features

-   border plugin ([4e2a002](https://github.com/Liquid-JS/qr-code-styling/commit/4e2a002ed4582dc0e74758b1f538a38b7442e3d5))
-   plugins ([d325b22](https://github.com/Liquid-JS/qr-code-styling/commit/d325b227d9ee07bbc59cb37ad74ccf6f22e21098))

### Bug Fixes

-   remove unused square ([10b7119](https://github.com/Liquid-JS/qr-code-styling/commit/10b711986bd86ce0563aa5f375570468dad2dec8))

## [5.0.0-2](https://github.com/Liquid-JS/qr-code-styling/compare/v5.0.0-1...v5.0.0-2) (2025-10-03)

### Bug Fixes

-   pass options ot extension ([e28b708](https://github.com/Liquid-JS/qr-code-styling/commit/e28b70857e4aa402fae9bc1bf43d921d8dabe3d0))

## [5.0.0-1](https://github.com/Liquid-JS/qr-code-styling/compare/v5.0.0-0...v5.0.0-1) (2025-10-03)

### Features

-   further optimize rendering, add new figures ([cdeef83](https://github.com/Liquid-JS/qr-code-styling/commit/cdeef83b434f89b8317dae9b10a2dd0450b47eff))

## [5.0.0-0](https://github.com/Liquid-JS/qr-code-styling/compare/v4.1.0...v5.0.0-0) (2025-10-02)

### ⚠ BREAKING CHANGES

-   Convert figures from OOP to functional pattern to improve reuse and reduce code

-   optimise figure rendering ([0b324ea](https://github.com/Liquid-JS/qr-code-styling/commit/0b324ea098f4aa601cf581db281853c4e5a9f684))

## [4.1.0](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.8...v4.1.0) (2025-09-25)

### Features

-   allow dot types when drawing corners ([1f70d6e](https://github.com/Liquid-JS/qr-code-styling/commit/1f70d6e4672f349b2bb1c4cbd5aa2ad207951638))
-   **dots:** add 'wave' dot type (neighbor-aware crest; opposite-corner rounding) ([08f2f05](https://github.com/Liquid-JS/qr-code-styling/commit/08f2f05a3f710a2c4c9cd68a3d2a2defd8382eeb))

## [4.0.8](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.7...v4.0.8) (2025-09-02)

## [4.0.7](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.6...v4.0.7) (2025-01-09)

### Bug Fixes

-   eslint ([9701fb0](https://github.com/Liquid-JS/qr-code-styling/commit/9701fb0fe4e9faeb3cde0bf2e7f5e1b85320408e))

### [4.0.6](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.5...v4.0.6) (2024-12-16)

### [4.0.5](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.4...v4.0.5) (2024-12-03)

### [4.0.4](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.3...v4.0.4) (2024-12-02)

### [4.0.3](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.2...v4.0.3) (2024-11-05)

### Bug Fixes

-   rounded corner outline ([b38156f](https://github.com/Liquid-JS/qr-code-styling/commit/b38156f76b69dcdac4755db801933800cc48d116))

### [4.0.2](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.1...v4.0.2) (2024-11-05)

### Bug Fixes

-   svg color opacity support in AI ([13b66e5](https://github.com/Liquid-JS/qr-code-styling/commit/13b66e561bfefae29e3541ec2f836440067edc36))

### [4.0.1](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.0...v4.0.1) (2024-11-05)

## [4.0.0](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.0-5...v4.0.0) (2024-11-05)

### ⚠ BREAKING CHANGES

-   use `{ extension: 'png' }` instead of `'png'`

-   remove deprecated extension in download util ([4e52117](https://github.com/Liquid-JS/qr-code-styling/commit/4e52117544861585f80c1d39260bef1bda313ecf))

## [4.0.0-5](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.0-4...v4.0.0-5) (2024-11-04)

### Bug Fixes

-   overlay mode no margin ([eea63d6](https://github.com/Liquid-JS/qr-code-styling/commit/eea63d6292dc6906e7d23704e6994051dc862761))

## [4.0.0-4](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.0-3...v4.0.0-4) (2024-11-04)

### Bug Fixes

-   background image with margin ([f085562](https://github.com/Liquid-JS/qr-code-styling/commit/f085562aca6f3a028bf495cfe17c0a6b1313cb1b))

## [4.0.0-3](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.0-2...v4.0.0-3) (2024-10-18)

### Bug Fixes

-   add overlay image mode to align with `hideBackgroundDots: false` ([ca0cbac](https://github.com/Liquid-JS/qr-code-styling/commit/ca0cbac88cffa041b39e47697ce555830d5efd2d))

## [4.0.0-2](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.0-1...v4.0.0-2) (2024-10-18)

### Bug Fixes

-   export image mode ([c69d710](https://github.com/Liquid-JS/qr-code-styling/commit/c69d710b8b8aba934a0df720cdcc962f059d59ff))

## [4.0.0-1](https://github.com/Liquid-JS/qr-code-styling/compare/v4.0.0-0...v4.0.0-1) (2024-10-18)

### Bug Fixes

-   background order ([546e170](https://github.com/Liquid-JS/qr-code-styling/commit/546e170550146f9c7c4c84e07bc790f577905c73))

## [4.0.0-0](https://github.com/Liquid-JS/qr-code-styling/compare/v3.1.3...v4.0.0-0) (2024-10-18)

### ⚠ BREAKING CHANGES

-   requires `@liquid-js/qrcode-generator` for node support
-   replace `hideBackgroundDots` for `ImageMode`

### Features

-   background image ([3011efe](https://github.com/Liquid-JS/qr-code-styling/commit/3011efee1d9d90e8ea663f863a94837a4ee3772f))
-   switch to `@liquid-js/qrcode-generator` for smaller size and better type support ([7b1ce11](https://github.com/Liquid-JS/qr-code-styling/commit/7b1ce114c0d39abb6054b5fedfd1e5a6af350a56))

### [3.1.3](https://github.com/Liquid-JS/qr-code-styling/compare/v3.1.2...v3.1.3) (2024-09-15)

### [3.1.2](https://github.com/Liquid-JS/qr-code-styling/compare/v3.1.1...v3.1.2) (2024-08-11)

### Bug Fixes

-   force async when fetching image by url ([6790be0](https://github.com/Liquid-JS/qr-code-styling/commit/6790be0b87fdf026c43e1bdb8f1bab17c1836470))

### [3.1.1](https://github.com/Liquid-JS/qr-code-styling/compare/v3.1.0...v3.1.1) (2024-06-19)

## [3.1.0](https://github.com/Liquid-JS/qr-code-styling/compare/v3.0.2...v3.1.0) (2024-06-19)

### Features

-   make node dependencies optional to reduce install size for browser environments ([82e5489](https://github.com/Liquid-JS/qr-code-styling/commit/82e548928d52a5564aea8aaf79f491b517599b4e))

### [3.0.2](https://github.com/Liquid-JS/qr-code-styling/compare/v3.0.1...v3.0.2) (2024-06-13)

### Bug Fixes

-   duoble XML header ([e8779a7](https://github.com/Liquid-JS/qr-code-styling/commit/e8779a7edb2a0fba68ffbf0d15c47a065d3640c4))

### [3.0.1](https://github.com/Liquid-JS/qr-code-styling/compare/v3.0.0...v3.0.1) (2024-05-10)

### Bug Fixes

-   heart ([4973aeb](https://github.com/Liquid-JS/qr-code-styling/commit/4973aeb545003f85fec4bf1d910cb999a4070cbf))

## [3.0.0](https://github.com/Liquid-JS/qr-code-styling/compare/v3.0.0-4...v3.0.0) (2024-05-10)

## [3.0.0-4](https://github.com/Liquid-JS/qr-code-styling/compare/v3.0.0-3...v3.0.0-4) (2024-05-10)

### Features

-   format numbers in svg paths ([ccfeeb1](https://github.com/Liquid-JS/qr-code-styling/commit/ccfeeb142cc1d437ec5d5e8327bbec397369a599))

## [3.0.0-3](https://github.com/Liquid-JS/qr-code-styling/compare/v3.0.0-2...v3.0.0-3) (2024-05-09)

### ⚠ BREAKING CHANGES

-   make members private, hide non-public api

-   organise code, ts tests ([2cc0441](https://github.com/Liquid-JS/qr-code-styling/commit/2cc0441751f7abaf083f878d8b7b68b0f6685183))

## [3.0.0-2](https://github.com/Liquid-JS/qr-code-styling/compare/v3.0.0-1...v3.0.0-2) (2024-05-09)

### Bug Fixes

-   close paths ([f6f6adb](https://github.com/Liquid-JS/qr-code-styling/commit/f6f6adb8bdabc2d93d3b7ef4829458541c281103))

## [3.0.0-1](https://github.com/Liquid-JS/qr-code-styling/compare/v3.0.0-0...v3.0.0-1) (2024-05-09)

## [3.0.0-0](https://github.com/Liquid-JS/qr-code-styling/compare/v2.4.2...v3.0.0-0) (2024-05-09)

### ⚠ BREAKING CHANGES

-   use masking for colours instead of clipping

### Features

-   improve compatibility of generated SVG ([0ba0e8f](https://github.com/Liquid-JS/qr-code-styling/commit/0ba0e8f78759c3d069dd58ac9a0441d4e20dca85))

### [2.4.2](https://github.com/Liquid-JS/qr-code-styling/compare/v2.4.1...v2.4.2) (2024-05-08)

### [2.4.1](https://github.com/Liquid-JS/qr-code-styling/compare/v2.4.0...v2.4.1) (2024-04-30)

### Bug Fixes

-   esm imports ([bc0e3b5](https://github.com/Liquid-JS/qr-code-styling/commit/bc0e3b57c82bf880b8822f11d872c42ce3e75758))

## [2.4.0](https://github.com/Liquid-JS/qr-code-styling/compare/v2.3.0...v2.4.0) (2024-04-29)

### Features

-   add support for kanji mode ([d31d2d1](https://github.com/Liquid-JS/qr-code-styling/commit/d31d2d11e2f2e298cf9a220030720c416f36dabe))

## [2.3.0](https://github.com/Liquid-JS/qr-code-styling/compare/v2.2.3...v2.3.0) (2024-04-29)

### Features

-   unicode support ([e682699](https://github.com/Liquid-JS/qr-code-styling/commit/e6826993f46de8e6c5eccb5614b87cd6ce14fa0f))

### [2.2.3](https://github.com/Liquid-JS/qr-code-styling/compare/v2.2.2...v2.2.3) (2024-04-26)

### Bug Fixes

-   node DOM ([3e56858](https://github.com/Liquid-JS/qr-code-styling/commit/3e56858f38018e6d848f7d55c81c550f11db2222))

### [2.2.2](https://github.com/Liquid-JS/qr-code-styling/compare/v2.2.1...v2.2.2) (2024-04-26)

### [2.2.1](https://github.com/Liquid-JS/qr-code-styling/compare/v2.2.0...v2.2.1) (2024-04-26)

### Bug Fixes

-   heart shape ([9a51ca8](https://github.com/Liquid-JS/qr-code-styling/commit/9a51ca852b73fe859ceea704dcda54e669693177))

## [2.2.0](https://github.com/Liquid-JS/qr-code-styling/compare/v2.1.2...v2.2.0) (2024-04-26)

### Features

-   classy corners ([1236065](https://github.com/Liquid-JS/qr-code-styling/commit/123606598ae68d46504650a9450c4391525d7770))
-   new dot & corner types ([b38ab86](https://github.com/Liquid-JS/qr-code-styling/commit/b38ab8634ae1bf987017304cf29503d44196533a))
-   new styles ([0bc5e7d](https://github.com/Liquid-JS/qr-code-styling/commit/0bc5e7db95650864f4408459a7b0807e6ef78a74))

### Bug Fixes

-   deps ([0b508ed](https://github.com/Liquid-JS/qr-code-styling/commit/0b508ed329e4465d24dd9135704d9150aff7f7a3))

### [2.1.2](https://github.com/Liquid-JS/qr-code-styling/compare/v2.1.1...v2.1.2) (2024-04-25)

### [2.1.1](https://github.com/Liquid-JS/qr-code-styling/compare/v2.1.0...v2.1.1) (2024-04-25)

## [2.1.0](https://github.com/Liquid-JS/qr-code-styling/compare/v1.5.0...v2.1.0) (2024-04-25)

### Features

-   add viewbox ([d4267a5](https://github.com/Liquid-JS/qr-code-styling/commit/d4267a59cc1eebee0951bde50ca26930fdc2ee17))
-   allow passing image as blob / buffer ([3290166](https://github.com/Liquid-JS/qr-code-styling/commit/329016618cdf6de0506932b695954b21be57f7eb))
-   browser utils ([bbdfe79](https://github.com/Liquid-JS/qr-code-styling/commit/bbdfe79362a06d0101bc98fdb5b6455364f0dcbe))
-   clamp imageSize to 1 ([9e3dcb6](https://github.com/Liquid-JS/qr-code-styling/commit/9e3dcb61877c2d5bffa9217c2421ef6318ef43cc))
-   code margin ([dc5fbcf](https://github.com/Liquid-JS/qr-code-styling/commit/dc5fbcfa476ff7c74af7f055c3161e34db658a5e))
-   drop use of canvas ([4c13bcb](https://github.com/Liquid-JS/qr-code-styling/commit/4c13bcb87341c323475e84975453af9ca23c1fcf))
-   make background optional ([3732e00](https://github.com/Liquid-JS/qr-code-styling/commit/3732e00baa748bfaea7c1f9ed2327891e04d257f))
-   make image margin relative to dot size, avoid inconsistent margin around the code ([84c2cee](https://github.com/Liquid-JS/qr-code-styling/commit/84c2cee59c97248b9635a661b61de5f14970730c))
-   properly calculate image size ([7193b96](https://github.com/Liquid-JS/qr-code-styling/commit/7193b96ea3c1423c4368253e13d63f00790872fd))
-   upgrade dependencies ([22f916a](https://github.com/Liquid-JS/qr-code-styling/commit/22f916a5503adb056120f159d802f2f3660a961d))
-   use lighter dom implementation for node ([c88aac7](https://github.com/Liquid-JS/qr-code-styling/commit/c88aac7fa27c6f286d0ab1277d4a3bc90df81d7b))
-   use vite & rollup rather than webpack, fix exports ([097dae9](https://github.com/Liquid-JS/qr-code-styling/commit/097dae9219e1e34efa88b49d649837e02b0f8ec5))

### Bug Fixes

-   alignment ([3290458](https://github.com/Liquid-JS/qr-code-styling/commit/32904585463437817dd1e2db0b4e7d0ae0550568))
-   background margin ([531f3f6](https://github.com/Liquid-JS/qr-code-styling/commit/531f3f6db0c640c06d8f57415b9ed4f680ffcc5b))
-   browser ([8b17ee7](https://github.com/Liquid-JS/qr-code-styling/commit/8b17ee7e7f8fb57ac6c641ef3aca70c5b8d7f057))
-   correct ecc ([2791cbf](https://github.com/Liquid-JS/qr-code-styling/commit/2791cbf8e50ef3abc30d3a4bdc57019088bdcae9))
-   ecc ([c25eed2](https://github.com/Liquid-JS/qr-code-styling/commit/c25eed299bb0c468b51b242d9597fed36f5825c5))
-   ecc size ([ff502e6](https://github.com/Liquid-JS/qr-code-styling/commit/ff502e67d9761470cf2b39955ec944d33070a637))
-   exports ([8d2393b](https://github.com/Liquid-JS/qr-code-styling/commit/8d2393bfd63a70d541ca91ad7df7923198894afe))
-   fliped qr, releases hooks ([4c27ff7](https://github.com/Liquid-JS/qr-code-styling/commit/4c27ff79ca1036fd52f952d0528a91ffe3615ee5))
-   image size ([d114afe](https://github.com/Liquid-JS/qr-code-styling/commit/d114afe99022790262bcd5c90ddd266571a139e4))
-   lint ([155fa5a](https://github.com/Liquid-JS/qr-code-styling/commit/155fa5a1f58d701ece1fe6c811e454bf41e7782e))
-   render with aa ([c7f0a87](https://github.com/Liquid-JS/qr-code-styling/commit/c7f0a87ee618ac0bade4a4f54d0da9faeac96b83))
-   revert tsconfig ([4fa7609](https://github.com/Liquid-JS/qr-code-styling/commit/4fa76096fc834b9d1ef6f7d9829bae14e022edfd))
-   round size ([652c5c7](https://github.com/Liquid-JS/qr-code-styling/commit/652c5c729d4031ec16e7d21d3c89f1f92e740877))
-   sharp version ([c27917e](https://github.com/Liquid-JS/qr-code-styling/commit/c27917ebfcca7ccab2ea76ff14d2428785466e79))
-   this in node ([8207109](https://github.com/Liquid-JS/qr-code-styling/commit/82071098085a2c26dab64cdb686be22f541e6e50))
-   ts ([4c0e2c4](https://github.com/Liquid-JS/qr-code-styling/commit/4c0e2c4a3a9e551f43fdcfdda55561cc8caf2f6a))
