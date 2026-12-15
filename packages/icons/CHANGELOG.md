# Change Log

## 5.6.6

### Patch Changes

- [#7241](https://github.com/scaleway/ultraviolet/pull/7241) [`8ed42ba`](https://github.com/scaleway/ultraviolet/commit/8ed42ba520683cde4e22b9c0b2d328371b56360a) Thanks [@jsulpis](https://github.com/jsulpis)! - new ProductIcons `httpCall`, `failoverLoadBalancer` and `repository`

- [#7260](https://github.com/scaleway/ultraviolet/pull/7260) [`33fed68`](https://github.com/scaleway/ultraviolet/commit/33fed68351aeda1d541ee547d8bc4beb900c70f4) Thanks [@lisalupi](https://github.com/lisalupi)! - New icons `BoltIcon`, `BoltOutlineIcon`, `CartIcon`, `CartOutlineIcon`, `ChartBar1Icon`, `ChartBar2Icon`, `ChartBar3Icon`, `CubeIcon`, `GlobeIcon`, and `SplitIcon`

## 5.6.5

### Patch Changes

- [#7194](https://github.com/scaleway/ultraviolet/pull/7194) [`3b7f83d`](https://github.com/scaleway/ultraviolet/commit/3b7f83dad690abe553631fd56f8217f151468ac3) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@scaleway/types` to `1.2.1`.
- Updated dependencies [[`3b7f83d`](https://github.com/scaleway/ultraviolet/commit/3b7f83dad690abe553631fd56f8217f151468ac3)]:
  - @ultraviolet/themes@3.3.3

## 5.6.4

### Patch Changes

- [#7138](https://github.com/scaleway/ultraviolet/pull/7138) [`ccb1fc3`](https://github.com/scaleway/ultraviolet/commit/ccb1fc3d7ab95f32de60813f64d7893ef70e76a1) Thanks [@lisalupi](https://github.com/lisalupi)! - New product icons: `AntiDdosProductIcon`, `MacMiniM5ProductIcon` and `MacMiniM6ProductIcon`
- Updated dependencies [[`c81278d`](https://github.com/scaleway/ultraviolet/commit/c81278dc3d5fae88879eef35f608ce6f9d33d956), [`f23f519`](https://github.com/scaleway/ultraviolet/commit/f23f51955bc1fd7837a9a70d8cbde075e358681b)]:
  - @ultraviolet/themes@3.3.1

## 5.6.3

### Patch Changes

- [#6988](https://github.com/scaleway/ultraviolet/pull/6988) [`769ca24`](https://github.com/scaleway/ultraviolet/commit/769ca2489b47b6d4c31b27314ddd73dce671c705) Thanks [@jsulpis](https://github.com/jsulpis)! - `StarIcon`: fix optical alignment

- [#6989](https://github.com/scaleway/ultraviolet/pull/6989) [`dce304d`](https://github.com/scaleway/ultraviolet/commit/dce304dd9d5a697630a7add17a0c777b72705a1b) Thanks [@lisalupi](https://github.com/lisalupi)! - Update components to be compatible with new provider `/v2/ThemeProvider` (@ultraviolet/themes)

- [#6974](https://github.com/scaleway/ultraviolet/pull/6974) [`eecc7a9`](https://github.com/scaleway/ultraviolet/commit/eecc7a9ce7922a5b7bd2a9fde1d7f803a66636f3) Thanks [@lisalupi](https://github.com/lisalupi)! - `Flags`: fix `GitlabRunnerLogo` by updating the icons generation files. It now keeps inner `height` and `width`. No visual impact for other components. Beware, this may break snapshots (`SwedenFlag`, `BaaiLogo`, `GitlabRUnnerLogo`, `NodeJsLogo` and `PowerBiLogo` svg content has been updated)
- Updated dependencies [[`dce304d`](https://github.com/scaleway/ultraviolet/commit/dce304dd9d5a697630a7add17a0c777b72705a1b)]:
  - @ultraviolet/themes@3.3.0

## 5.6.2

### Patch Changes

- [#6952](https://github.com/scaleway/ultraviolet/pull/6952) [`b5659d9`](https://github.com/scaleway/ultraviolet/commit/b5659d9289b317ea22a8e9691699e2c8abe3da87) Thanks [@jsulpis](https://github.com/jsulpis)! - use range instead of fixed version for ultraviolet dependencies

## 5.6.1

### Patch Changes

- Updated dependencies [[`6b4bd58`](https://github.com/scaleway/ultraviolet/commit/6b4bd58a8fdbace3d24fb2f56e4a29c33d43949c)]:
  - @ultraviolet/themes@3.2.0

## 5.6.0

### Minor Changes

- [#6815](https://github.com/scaleway/ultraviolet/pull/6815) [`95730d0`](https://github.com/scaleway/ultraviolet/commit/95730d0b40736ba12c2c4bbc1dcd615a9797a6e4) Thanks [@lisalupi](https://github.com/lisalupi)! - All components (`Icon`, `ProductIcon`, `CategoryIcon`, `Flag` and `Logo`):
  -  Remove default `title` ⚠️⚠️ **This change might break some tests** ⚠️⚠️
  -  New prop `accessibleLabel`;
  - `aria-hidden = true` by default;
  - Informative icons: when an icon has an `accessibleLabel` (or `aria-label`) set, `aria-hidden` switches to `false` and the svg has `role="img"`;
  - `Icon`: deprecate `aria-label` prop. Use `accessibleLabel` instead.

- [#6860](https://github.com/scaleway/ultraviolet/pull/6860) [`360a3c1`](https://github.com/scaleway/ultraviolet/commit/360a3c11353ceb1ce959b632fd544c1d2a9836d6) Thanks [@jsulpis](https://github.com/jsulpis)! - add private-network-interfaces, raise, set, wait product icons, and pause system icon

- [#6798](https://github.com/scaleway/ultraviolet/pull/6798) [`865d5b4`](https://github.com/scaleway/ultraviolet/commit/865d5b462e3a1307f6331598cc318862c9d2a106) Thanks [@lisalupi](https://github.com/lisalupi)! - `Flags`: update size

### Patch Changes

- [#6895](https://github.com/scaleway/ultraviolet/pull/6895) [`d45a4fd`](https://github.com/scaleway/ultraviolet/commit/d45a4fd3e90eecf1a909de99a7498c60ab0d833e) Thanks [@jsulpis](https://github.com/jsulpis)! - `Submit` now spreads all `Button` props, adding `accessibleLabel`, `tooltipLabel` and `tooltipDescription`.
  
  `Flag`: `accessibleLabel` is now a `string` (the flag's accessible name) instead of a boolean, and `className`/`aria-hidden` are now accepted via `SVGProps`.
- Updated dependencies [[`b07a846`](https://github.com/scaleway/ultraviolet/commit/b07a846dfa6b229e7ffee449aeed4f56e08ba533)]:
  - @ultraviolet/themes@3.1.12

## 5.5.2

### Patch Changes

- Updated dependencies [[`47ddb53`](https://github.com/scaleway/ultraviolet/commit/47ddb53c132d69b7608f4385a14d90b4a0a58144)]:
  - @ultraviolet/utils@1.1.0

## 5.5.1

### Patch Changes

- [#6808](https://github.com/scaleway/ultraviolet/pull/6808) [`faa7799`](https://github.com/scaleway/ultraviolet/commit/faa779966efa01f69b56c85e2e70a624cf50c881) Thanks [@lisalupi](https://github.com/lisalupi)! - Fix `FileProductIcon`

## 5.5.0

### Minor Changes

- [#6788](https://github.com/scaleway/ultraviolet/pull/6788) [`faff800`](https://github.com/scaleway/ultraviolet/commit/faff800c78ffcf9a98a78a0167cb06e74e373445) Thanks [@jsulpis](https://github.com/jsulpis)! - Add footer, header, json and ocr System Icons

- [#6788](https://github.com/scaleway/ultraviolet/pull/6788) [`faff800`](https://github.com/scaleway/ultraviolet/commit/faff800c78ffcf9a98a78a0167cb06e74e373445) Thanks [@jsulpis](https://github.com/jsulpis)! - Add ResourceExplorer Product Icon

### Patch Changes

- [#6787](https://github.com/scaleway/ultraviolet/pull/6787) [`f26d777`](https://github.com/scaleway/ultraviolet/commit/f26d777f7a07e02f4e8d0157094deb7f86030bd6) Thanks [@jsulpis](https://github.com/jsulpis)! - Update svgo config to make icons lighter

## 5.4.9

### Patch Changes

- [#6773](https://github.com/scaleway/ultraviolet/pull/6773) [`d45b34d`](https://github.com/scaleway/ultraviolet/commit/d45b34d5af1a7d4e2ce2fa3f7bb365e651346ab3) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@vanilla-extract/css` to `1.21.2`.

- Updated dependencies [[`d45b34d`](https://github.com/scaleway/ultraviolet/commit/d45b34d5af1a7d4e2ce2fa3f7bb365e651346ab3)]:
  - @ultraviolet/themes@3.1.11

## 5.4.8

### Patch Changes

- [#6759](https://github.com/scaleway/ultraviolet/pull/6759) [`5d6c646`](https://github.com/scaleway/ultraviolet/commit/5d6c646ce8baa67055fb35e7d4b3d532190f4705) Thanks [@lisalupi](https://github.com/lisalupi)! - New flag: `EuropeanUnionFlag`

- [#6750](https://github.com/scaleway/ultraviolet/pull/6750) [`2ee063f`](https://github.com/scaleway/ultraviolet/commit/2ee063fb3cdf8abbca4c43115c05716275553d34) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@vanilla-extract/css` to `1.21.2`.
  Updated dependency `@types/react` to `19.2.18`.
  Updated dependency `@types/react-dom` to `19.2.4`.
  Updated dependency `@vanilla-extract/vite-plugin` to `5.2.6`.
  Updated dependency `next` to `16.2.12`.
  Updated dependency `@playwright/test` to `1.62.1`.
  Updated dependency `@vitejs/plugin-react` to `6.0.5`.
  Updated dependency `globals` to `17.8.0`.
  Updated dependency `postcss` to `8.5.25`.
  Updated dependency `turbo` to `2.10.7`.
  Updated dependency `sass` to `1.102.0`.
  Updated dependency `react-router-dom` to `7.18.2`.

- [#6739](https://github.com/scaleway/ultraviolet/pull/6739) [`e113064`](https://github.com/scaleway/ultraviolet/commit/e113064267925c16269ffce186ccd9cb95dd4ce0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@vanilla-extract/css` to `1.21.2`.

- Updated dependencies [[`e5ea1e1`](https://github.com/scaleway/ultraviolet/commit/e5ea1e12afca98afd90f763380768e129d7fe873), [`e113064`](https://github.com/scaleway/ultraviolet/commit/e113064267925c16269ffce186ccd9cb95dd4ce0)]:
  - @ultraviolet/themes@3.1.10

## 5.4.7

### Patch Changes

- [#6678](https://github.com/scaleway/ultraviolet/pull/6678) [`194c485`](https://github.com/scaleway/ultraviolet/commit/194c48575723b469d92754263aec08e2e335370b) Thanks [@lisalupi](https://github.com/lisalupi)! - New `HsmBackendProductIcon`

- Updated dependencies [[`22be569`](https://github.com/scaleway/ultraviolet/commit/22be569544b7b812b4fd70f7046ace2c63de8d60), [`940f087`](https://github.com/scaleway/ultraviolet/commit/940f087f6ef64c120cbe63f2255b8c3b04af969d)]:
  - @ultraviolet/themes@3.1.9

## 5.4.6

### Patch Changes

- [#6651](https://github.com/scaleway/ultraviolet/pull/6651) [`13e10f5`](https://github.com/scaleway/ultraviolet/commit/13e10f589dad364aee60b761aec7faa1d74f8d79) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@vanilla-extract/css` to `1.21.1`.
  Updated dependency `@vanilla-extract/sprinkles` to `1.7.0`.
  Updated dependency `@vanilla-extract/vite-plugin` to `5.2.3`.
- Updated dependencies [[`13e10f5`](https://github.com/scaleway/ultraviolet/commit/13e10f589dad364aee60b761aec7faa1d74f8d79), [`17fa3c8`](https://github.com/scaleway/ultraviolet/commit/17fa3c8222bfd3b8abdb2c873cfcbbf7d7d3f7ff)]:
  - @ultraviolet/themes@3.1.8

## 5.4.5

### Patch Changes

- [#6615](https://github.com/scaleway/ultraviolet/pull/6615) [`2c7e8de`](https://github.com/scaleway/ultraviolet/commit/2c7e8de8d8a46343ae75f8c425ff05b56b1c5428) Thanks [@lisalupi](https://github.com/lisalupi)! - Add a `displayName` to every component

## 5.4.4

### Patch Changes

- Updated dependencies [[`3fd5403`](https://github.com/scaleway/ultraviolet/commit/3fd54035059af1776280b4ee59c7005829b53134)]:
  - @ultraviolet/utils@1.0.14

## 5.4.3

### Patch Changes

- [#6572](https://github.com/scaleway/ultraviolet/pull/6572) [`3461160`](https://github.com/scaleway/ultraviolet/commit/346116028d404460d39ec4026ec6bb9d1fbe9823) Thanks [@lisalupi](https://github.com/lisalupi)! - New icon `PasskeyIcon`

## 5.4.2

### Patch Changes

- Updated dependencies [[`980b1d8`](https://github.com/scaleway/ultraviolet/commit/980b1d8aa8f35ee2d65babe2695384c9c6b606a6)]:
  - @ultraviolet/utils@1.0.13

## 5.4.1

### Patch Changes

- [#6556](https://github.com/scaleway/ultraviolet/pull/6556) [`05be6b1`](https://github.com/scaleway/ultraviolet/commit/05be6b17852731a5e39371bad0b5044d0c793dbf) Thanks [@lisalupi](https://github.com/lisalupi)! - Fix `ExpandMoreIcon`

## 5.4.0

### Minor Changes

- [#6481](https://github.com/scaleway/ultraviolet/pull/6481) [`61dc908`](https://github.com/scaleway/ultraviolet/commit/61dc908de2cde74c79015b2b4860e7480926fe51) Thanks [@lisalupi](https://github.com/lisalupi)! - `Logos` now support dark versions. When no dark version is provided (i.e. `/assets/dark/NAME.svg` does not exist while `/assets/light/NAME.svg` does), the light version is displayed as a fallback. _Light_ assets are required, as components are indexed from `/assets/light/`.

### Patch Changes

- [#6487](https://github.com/scaleway/ultraviolet/pull/6487) [`8d278e6`](https://github.com/scaleway/ultraviolet/commit/8d278e6a6f13bfbd283cf02f041ab7e5375cb3a0) Thanks [@lisalupi](https://github.com/lisalupi)! - New flag: `UnitedKingdomFlag`

## 5.3.4

### Patch Changes

- [#6453](https://github.com/scaleway/ultraviolet/pull/6453) [`837450a`](https://github.com/scaleway/ultraviolet/commit/837450aaf083b2e03b07c50098c1ce752f909474) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `vite` to `8.0.13`.

- [#6430](https://github.com/scaleway/ultraviolet/pull/6430) [`511c90e`](https://github.com/scaleway/ultraviolet/commit/511c90e9bbaf366f6859133fe9457e348f2f522c) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `vite` to `8.0.12`.

- Updated dependencies [[`837450a`](https://github.com/scaleway/ultraviolet/commit/837450aaf083b2e03b07c50098c1ce752f909474), [`511c90e`](https://github.com/scaleway/ultraviolet/commit/511c90e9bbaf366f6859133fe9457e348f2f522c), [`9bf2366`](https://github.com/scaleway/ultraviolet/commit/9bf2366c947b97e30e1de0ca9d0becfb279e3b2a)]:
  - @ultraviolet/themes@3.1.7
  - @ultraviolet/utils@1.0.12

## 5.3.3

### Patch Changes

- [#6385](https://github.com/scaleway/ultraviolet/pull/6385) [`135502d`](https://github.com/scaleway/ultraviolet/commit/135502df01b9dc975c42339262a62e77be0a8bb9) Thanks [@lisalupi](https://github.com/lisalupi)! - New icons: `EmbeddingIcon` and `EmbeddingOutlineIcon`

- [#6418](https://github.com/scaleway/ultraviolet/pull/6418) [`4aaf605`](https://github.com/scaleway/ultraviolet/commit/4aaf6058a2ecbf082aacc5f548de61d318f725ea) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `vite` to `8.0.11`.

- [#6359](https://github.com/scaleway/ultraviolet/pull/6359) [`df71e8a`](https://github.com/scaleway/ultraviolet/commit/df71e8a71d1d8cbfed8e6ed025090c22d3b3cfe5) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@vanilla-extract/css` to `1.20.1`.
  Updated dependency `@vanilla-extract/vite-plugin` to `5.2.2`.

- [#6371](https://github.com/scaleway/ultraviolet/pull/6371) [`7017759`](https://github.com/scaleway/ultraviolet/commit/70177594df4a9eed580374b90db42ce6edfb9074) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `vite` to `8.0.10`.

- [#6419](https://github.com/scaleway/ultraviolet/pull/6419) [`add20f4`](https://github.com/scaleway/ultraviolet/commit/add20f4e08f43019eaed6992646f05d2fddc804c) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.2.13`.

- [#6356](https://github.com/scaleway/ultraviolet/pull/6356) [`75a6a3a`](https://github.com/scaleway/ultraviolet/commit/75a6a3a6193363bb2dc740095ebbe52bbb92c0b3) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `vite` to `8.0.9`.

- Updated dependencies [[`4aaf605`](https://github.com/scaleway/ultraviolet/commit/4aaf6058a2ecbf082aacc5f548de61d318f725ea), [`df71e8a`](https://github.com/scaleway/ultraviolet/commit/df71e8a71d1d8cbfed8e6ed025090c22d3b3cfe5), [`7017759`](https://github.com/scaleway/ultraviolet/commit/70177594df4a9eed580374b90db42ce6edfb9074), [`add20f4`](https://github.com/scaleway/ultraviolet/commit/add20f4e08f43019eaed6992646f05d2fddc804c), [`75a6a3a`](https://github.com/scaleway/ultraviolet/commit/75a6a3a6193363bb2dc740095ebbe52bbb92c0b3), [`aeb25db`](https://github.com/scaleway/ultraviolet/commit/aeb25db78ba7437c68378412d63f73fee6409acd)]:
  - @ultraviolet/utils@1.0.11
  - @ultraviolet/themes@3.1.6

## 5.3.2

### Patch Changes

- [#6325](https://github.com/scaleway/ultraviolet/pull/6325) [`f6656ba`](https://github.com/scaleway/ultraviolet/commit/f6656ba46a5b8cf2fc4f3c3c7fec6f041553799a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `react` to `19.2.5`.
  Updated dependency `react-dom` to `19.2.5`.

- [#6324](https://github.com/scaleway/ultraviolet/pull/6324) [`5faa8c2`](https://github.com/scaleway/ultraviolet/commit/5faa8c2e49771aa8c609b90c18312d8e7659d57f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `vite` to `8.0.8`.

- [#6279](https://github.com/scaleway/ultraviolet/pull/6279) [`1e4cc20`](https://github.com/scaleway/ultraviolet/commit/1e4cc208ea3605a249d7cc85cb7b242ca844aa0c) Thanks [@lisalupi](https://github.com/lisalupi)! - New icons:
  - Product icon: `ForkProductIcon`, `SwitchProductIcon` and `TrycatchProductIcon`
  - Icon: `CursorOutlineIcon`, `HandOutlineIcon`, `TicketOutlineIcon`, `CursorIcon`, `HandIcon` and `TicketIcon`
- Updated dependencies [[`4be825f`](https://github.com/scaleway/ultraviolet/commit/4be825f6a6d8b61ea649b50d77421d2cadf18c45), [`17c8f2e`](https://github.com/scaleway/ultraviolet/commit/17c8f2e5b5db6c3f4166433bd2c646d8bd4fffff), [`f6656ba`](https://github.com/scaleway/ultraviolet/commit/f6656ba46a5b8cf2fc4f3c3c7fec6f041553799a), [`5faa8c2`](https://github.com/scaleway/ultraviolet/commit/5faa8c2e49771aa8c609b90c18312d8e7659d57f), [`661a29e`](https://github.com/scaleway/ultraviolet/commit/661a29e439ccc5331b014bb9b2b45c6022b0a956)]:
  - @ultraviolet/utils@1.0.10
  - @ultraviolet/themes@3.1.5

## 5.3.1

### Patch Changes

- [#6303](https://github.com/scaleway/ultraviolet/pull/6303) [`19d643c`](https://github.com/scaleway/ultraviolet/commit/19d643cd65694a060e938255d4673d35b034db1f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `vite` to `8.0.5`.

- Updated dependencies [[`19d643c`](https://github.com/scaleway/ultraviolet/commit/19d643cd65694a060e938255d4673d35b034db1f)]:
  - @ultraviolet/themes@3.1.4
  - @ultraviolet/utils@1.0.9

## 5.3.0

### Minor Changes

- [#6230](https://github.com/scaleway/ultraviolet/pull/6230) [`a219be7`](https://github.com/scaleway/ultraviolet/commit/a219be7ad454d8aa22c5210dd80188f42fc1ce1b) Thanks [@lisalupi](https://github.com/lisalupi)! - Rename icon: `TagManager` -> `Annotations`

### Patch Changes

- [#6277](https://github.com/scaleway/ultraviolet/pull/6277) [`20fd88c`](https://github.com/scaleway/ultraviolet/commit/20fd88cb028973288d7405f1f267606fbd98148e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `vite` to `8.0.3`.

- Updated dependencies [[`2512e0a`](https://github.com/scaleway/ultraviolet/commit/2512e0a5e398e7c113a7ca34a74d07bc9d15110b), [`20fd88c`](https://github.com/scaleway/ultraviolet/commit/20fd88cb028973288d7405f1f267606fbd98148e)]:
  - @ultraviolet/utils@1.0.8
  - @ultraviolet/themes@3.1.3

## 5.2.1

### Patch Changes

- Updated dependencies [[`9d1cefa`](https://github.com/scaleway/ultraviolet/commit/9d1cefac6c5a415eddd6f60bad9673b02825c454)]:
  - @ultraviolet/utils@1.0.7

## 5.2.0

### Minor Changes

- [#6208](https://github.com/scaleway/ultraviolet/pull/6208) [`42c3f4f`](https://github.com/scaleway/ultraviolet/commit/42c3f4ffb0ee0644ddb0617cb38002e3a8d5313f) Thanks [@iManu](https://github.com/iManu)! - Add aria-hidden props for svg tag

## 5.1.6

### Patch Changes

- [#6199](https://github.com/scaleway/ultraviolet/pull/6199) [`dce6e86`](https://github.com/scaleway/ultraviolet/commit/dce6e8610dfa9dc03ff5d19f778abaa0cdbecf18) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `vite` to `8.0.0-beta.16`.

- [#6170](https://github.com/scaleway/ultraviolet/pull/6170) [`dfb3fb5`](https://github.com/scaleway/ultraviolet/commit/dfb3fb5100289f96c00d4c13fb136a0d47498e4d) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `vite` to `8.0.0-beta.16`.

- [#6202](https://github.com/scaleway/ultraviolet/pull/6202) [`480654c`](https://github.com/scaleway/ultraviolet/commit/480654c8398af482108e9d431939080cf72282ee) Thanks [@lisalupi](https://github.com/lisalupi)! - New icon `TagManagerProductIcon`

- Updated dependencies [[`dce6e86`](https://github.com/scaleway/ultraviolet/commit/dce6e8610dfa9dc03ff5d19f778abaa0cdbecf18), [`dfb3fb5`](https://github.com/scaleway/ultraviolet/commit/dfb3fb5100289f96c00d4c13fb136a0d47498e4d)]:
  - @ultraviolet/themes@3.1.2
  - @ultraviolet/utils@1.0.6

## 5.1.5

### Patch Changes

- [#6143](https://github.com/scaleway/ultraviolet/pull/6143) [`38f78e3`](https://github.com/scaleway/ultraviolet/commit/38f78e370928874dd5d4e42d67e9c4473a9cf22a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `vite` to `8.0.0-beta.15`.

- [#6157](https://github.com/scaleway/ultraviolet/pull/6157) [`57c2530`](https://github.com/scaleway/ultraviolet/commit/57c25302de9d8b9a7a40c49f68f0061a66e6f29f) Thanks [@lisalupi](https://github.com/lisalupi)! - New icons `VpsStoreServersProductIcon` and `DataOrchestratorProductIcon`

- Updated dependencies [[`38f78e3`](https://github.com/scaleway/ultraviolet/commit/38f78e370928874dd5d4e42d67e9c4473a9cf22a)]:
  - @ultraviolet/themes@3.1.1
  - @ultraviolet/utils@1.0.5

## 5.1.4

### Patch Changes

- [#6119](https://github.com/scaleway/ultraviolet/pull/6119) [`41ce87d`](https://github.com/scaleway/ultraviolet/commit/41ce87dc2359476b739ed75884dd83df1a19ef62) Thanks [@lisalupi](https://github.com/lisalupi)! - Two new icons : `InstanceTemplateProductIcon` and `ArtifactRegistryProductIcon`

## 5.1.3

### Patch Changes

- [#6070](https://github.com/scaleway/ultraviolet/pull/6070) [`da1a564`](https://github.com/scaleway/ultraviolet/commit/da1a5646dbc078e6ee12527cf2ce07f374dea1ff) Thanks [@lisalupi](https://github.com/lisalupi)! - New product icon `FileStorageProductIcon`

- [#6112](https://github.com/scaleway/ultraviolet/pull/6112) [`76d82e1`](https://github.com/scaleway/ultraviolet/commit/76d82e13d008ffdfbdab115e53f6da3e359ffa9b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.2.14`.

- [#6085](https://github.com/scaleway/ultraviolet/pull/6085) [`3b0c551`](https://github.com/scaleway/ultraviolet/commit/3b0c551b1092de318878a3c17f795a244e949569) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.2.13`.

- [#6087](https://github.com/scaleway/ultraviolet/pull/6087) [`81af8ef`](https://github.com/scaleway/ultraviolet/commit/81af8ef520ca38208a5b5f118957f2ff56b1db7f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.29.0`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.29.0`.
  Updated dependency `@babel/preset-env` to `7.29.0`.
- Updated dependencies [[`fcb3341`](https://github.com/scaleway/ultraviolet/commit/fcb33414be9c1994e367a2b288472f1ad6bfeeb1), [`76d82e1`](https://github.com/scaleway/ultraviolet/commit/76d82e13d008ffdfbdab115e53f6da3e359ffa9b), [`3b0c551`](https://github.com/scaleway/ultraviolet/commit/3b0c551b1092de318878a3c17f795a244e949569)]:
  - @ultraviolet/themes@3.1.0
  - @ultraviolet/utils@1.0.4

## 5.1.2

### Patch Changes

- [#6064](https://github.com/scaleway/ultraviolet/pull/6064) [`6de2594`](https://github.com/scaleway/ultraviolet/commit/6de2594c6254bb98f51a05e22b3c4b70504fe2e3) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `react` to `19.2.4`.
  Updated dependency `@types/react` to `19.2.10`.
  Updated dependency `react-dom` to `19.2.4`.
- Updated dependencies [[`6de2594`](https://github.com/scaleway/ultraviolet/commit/6de2594c6254bb98f51a05e22b3c4b70504fe2e3)]:
  - @ultraviolet/themes@3.0.6
  - @ultraviolet/utils@1.0.3

## 5.1.1

### Patch Changes

- [#6057](https://github.com/scaleway/ultraviolet/pull/6057) [`75c6cce`](https://github.com/scaleway/ultraviolet/commit/75c6ccec42acedc701defe36f82f48e0b8ecb679) Thanks [@lisalupi](https://github.com/lisalupi)! - New product icons `OriginsResourcesProductIcon`, `VpcPeeringProductIcon` and `RouteRulesProductIcon`

- Updated dependencies [[`9413c49`](https://github.com/scaleway/ultraviolet/commit/9413c495b7e614f4d6e73e421b0be7319ad35e22)]:
  - @ultraviolet/utils@1.0.2

## 5.1.0

### Minor Changes

- [#6019](https://github.com/scaleway/ultraviolet/pull/6019) [`ba37cc2`](https://github.com/scaleway/ultraviolet/commit/ba37cc2143d766db0d86c31dc3bae7c35d889e16) Thanks [@lisalupi](https://github.com/lisalupi)! - Fix all `Ray` icons so that they are centered

- [#6052](https://github.com/scaleway/ultraviolet/pull/6052) [`00b7be6`](https://github.com/scaleway/ultraviolet/commit/00b7be62fcb42d1639e90c6f7c81fbe588806c56) Thanks [@atissedrescaleway](https://github.com/atissedrescaleway)! - Emit static CSS + expose a styles entry to avoid icon size flashing on first paint

### Patch Changes

- [#6021](https://github.com/scaleway/ultraviolet/pull/6021) [`9461d8c`](https://github.com/scaleway/ultraviolet/commit/9461d8c764fe59a13450e8880b76a731718e1ca2) Thanks [@lisalupi](https://github.com/lisalupi)! - Add title to svg for accessibility

## 5.0.7

### Patch Changes

- [#6047](https://github.com/scaleway/ultraviolet/pull/6047) [`9999889`](https://github.com/scaleway/ultraviolet/commit/9999889888c8cec1fa304ff3b903523232401957) Thanks [@philibea](https://github.com/philibea)! - Added explicit width and height attributes to SVG elements in Icon components across the codebase. This ensures consistent sizing and improves rendering behavior by providing explicit dimensions for the SVG elements in Flags, Icon, Logo, and ProductIcon components.

- Updated dependencies [[`428a597`](https://github.com/scaleway/ultraviolet/commit/428a59713015f9b04bc2b324baef7fe28f57d49e)]:
  - @ultraviolet/themes@3.0.5

## 5.0.6

### Patch Changes

- [#6033](https://github.com/scaleway/ultraviolet/pull/6033) [`fb32c13`](https://github.com/scaleway/ultraviolet/commit/fb32c131a4b4b4643285dd0371342fed4c3dceaa) Thanks [@philibea](https://github.com/philibea)! - Fix require export based on .cjs files instead of .js

- [#5990](https://github.com/scaleway/ultraviolet/pull/5990) [`7c676d2`](https://github.com/scaleway/ultraviolet/commit/7c676d2023946b7315844d25d7617ac3120fb74a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.2.9`.

- Updated dependencies [[`fb32c13`](https://github.com/scaleway/ultraviolet/commit/fb32c131a4b4b4643285dd0371342fed4c3dceaa), [`7c676d2`](https://github.com/scaleway/ultraviolet/commit/7c676d2023946b7315844d25d7617ac3120fb74a)]:
  - @ultraviolet/themes@3.0.4
  - @ultraviolet/utils@1.0.1

## 5.0.5

### Patch Changes

- [#6008](https://github.com/scaleway/ultraviolet/pull/6008) [`ce69316`](https://github.com/scaleway/ultraviolet/commit/ce693160ffa3d471fd58235304b6826f33bf6640) Thanks [@lisalupi](https://github.com/lisalupi)! - New icons `ShieldCheckIcon`, `ShieldCheckOutlineIcon`, `ShieldIcon` and `ShieldOutlineIcon`

## 5.0.4

### Patch Changes

- Updated dependencies [[`3c88802`](https://github.com/scaleway/ultraviolet/commit/3c8880208839eae1a25cac5b341dd2882713dbbd)]:
  - @ultraviolet/themes@3.0.3

## 5.0.3

### Patch Changes

- [#5896](https://github.com/scaleway/ultraviolet/pull/5896) [`f72efaf`](https://github.com/scaleway/ultraviolet/commit/f72efafcac5143935efe7d62df823131e6e023f7) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `react` to `19.2.3`.
  Updated dependency `react-dom` to `19.2.3`.

- [#5921](https://github.com/scaleway/ultraviolet/pull/5921) [`5adc0e6`](https://github.com/scaleway/ultraviolet/commit/5adc0e6b1bc3e610fd21f03b320639dcc43b2df1) Thanks [@lisalupi](https://github.com/lisalupi)! - New logo `OpenaiLogo`, new icon `HomeIcon` and new category icon `NextServersProductIcon`

- [#5902](https://github.com/scaleway/ultraviolet/pull/5902) [`d509f5c`](https://github.com/scaleway/ultraviolet/commit/d509f5cc1b5469fdb368973544d8d0d6a38dfbc6) Thanks [@lisalupi](https://github.com/lisalupi)! - New logos `DatadogLogo`and `OpenTelemetryLogo`

- Updated dependencies [[`f72efaf`](https://github.com/scaleway/ultraviolet/commit/f72efafcac5143935efe7d62df823131e6e023f7)]:
  - @ultraviolet/themes@3.0.2

## 5.0.2

### Patch Changes

- [#5857](https://github.com/scaleway/ultraviolet/pull/5857) [`e173e1d`](https://github.com/scaleway/ultraviolet/commit/e173e1dcc89be8ff5ce30b5ac1e00ce5e8e84287) Thanks [@lisalupi](https://github.com/lisalupi)! - Use `cn` function to generate clean classnames

- [#5861](https://github.com/scaleway/ultraviolet/pull/5861) [`ec3805a`](https://github.com/scaleway/ultraviolet/commit/ec3805aff08299614dce412db7ab9fbaa6141f56) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `react` to `19.2.1`.
  Updated dependency `react-dom` to `19.2.1`.

- [#5890](https://github.com/scaleway/ultraviolet/pull/5890) [`44aa0e5`](https://github.com/scaleway/ultraviolet/commit/44aa0e5fc7f789c2c286c238dc2f528a69677581) Thanks [@philibea](https://github.com/philibea)! - tsconfig add isolated module

- Updated dependencies [[`e173e1d`](https://github.com/scaleway/ultraviolet/commit/e173e1dcc89be8ff5ce30b5ac1e00ce5e8e84287), [`ec3805a`](https://github.com/scaleway/ultraviolet/commit/ec3805aff08299614dce412db7ab9fbaa6141f56), [`44aa0e5`](https://github.com/scaleway/ultraviolet/commit/44aa0e5fc7f789c2c286c238dc2f528a69677581)]:
  - @ultraviolet/themes@3.0.1

## 5.0.1

### Patch Changes

- [#5830](https://github.com/scaleway/ultraviolet/pull/5830) [`9bcbc09`](https://github.com/scaleway/ultraviolet/commit/9bcbc092a10a604f4f5fe3bea29c2a0bb85e5f23) Thanks [@lisalupi](https://github.com/lisalupi)! - Add 20+ `Flags`

- [#5824](https://github.com/scaleway/ultraviolet/pull/5824) [`a0d8757`](https://github.com/scaleway/ultraviolet/commit/a0d87578627cab57138181861559e6db7ab97d13) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.2.7`.

- [#5837](https://github.com/scaleway/ultraviolet/pull/5837) [`7625641`](https://github.com/scaleway/ultraviolet/commit/76256412346cff9d655d153d1b48741bc099db6d) Thanks [@lisalupi](https://github.com/lisalupi)! - `Icon`:
  - new icons `DocPaperIcon` and `DocPaperOutlineIcon`
  - update `DocIcon` and `DocOutlineIcon`

## 5.0.0

### Major Changes

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - Release new beta version to compensate major released by error

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - Remove `Emotion` and update READMEs.

- [#5819](https://github.com/scaleway/ultraviolet/pull/5819) [`48cc201`](https://github.com/scaleway/ultraviolet/commit/48cc201bd9278802a16d57e13c556364c88274bd) Thanks [@lisalupi](https://github.com/lisalupi)! - Refactor all components to use `vanilla-extract` instead of `Emotion`

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - **BREAKING CHANGE**

  - `ClockOutlineIcon` has been renamed to `ClockIcon`
  - `ClockOutlineOutlineIcon` has been renamed to `ClockOutlineIcon`

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - Theme provider has been moved to `@ultraviolet/themes` package. `@ultraviolet/ui` imports it internally and export `ThemeProvider` and `useTheme` hook for convenience.

### Minor Changes

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - New system icons: `<AudioIcon />`, `<ImageIcon />`, `<ImageOutlineIcon />`, `<MusicIcon />`, `<MusicOutlineIcon />`, `<PaperclipIcon />`, `<VideoIcon />`, `<VideoOutlineIcon />

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - New component `Flags`

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - New product icon `<PasskeyProductIcon />`

### Patch Changes

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - `Logo`: new logo `ToucanTocoLogo`

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - ProductIcon: new icons `ComputeOptimizedInstances`, `DevelopmentInstances`, `GeneralPurposeInstances` and `MemoryOptimizedInstances`

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - New product icon : `MailboxProductIcon`

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - `Flags`: disabled flags

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - Add prop `style` to every component

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - remove cjs build

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - - `Logo`: new logo `RedHatLogo`

  - `Icon`: new icon `CloseCircleIcon`

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - New logos

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - Updated dependency `@types/react` to `19.2.6`.
  Updated dependency `@types/react-dom` to `19.2.3`.

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - New category icon: `UseCasesCategoryIcon`

- [#5816](https://github.com/scaleway/ultraviolet/pull/5816) [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3) Thanks [@lisalupi](https://github.com/lisalupi)! - Fix `<Icon />` component to set correct compound variant for neutral

- Updated dependencies [[`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3), [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3), [`48cc201`](https://github.com/scaleway/ultraviolet/commit/48cc201bd9278802a16d57e13c556364c88274bd), [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3), [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3), [`37ce3eb`](https://github.com/scaleway/ultraviolet/commit/37ce3ebe31043332cf38b789711ff88b87a6bce3)]:
  - @ultraviolet/themes@3.0.0

## 5.0.0-beta.13

### Patch Changes

- [#5795](https://github.com/scaleway/ultraviolet/pull/5795) [`7b8d1bd`](https://github.com/scaleway/ultraviolet/commit/7b8d1bd477f0cdd23e7d3a4ce57cf30bbc3fec9a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.2.6`.
  Updated dependency `@types/react-dom` to `19.2.3`.

## 5.0.0-beta.12

### Patch Changes

- [#5797](https://github.com/scaleway/ultraviolet/pull/5797) [`85d3468`](https://github.com/scaleway/ultraviolet/commit/85d3468dfce3a7532866cf63a017274e65661c80) Thanks [@lisalupi](https://github.com/lisalupi)! - - `Logo`: new logo `RedHatLogo`
  - `Icon`: new icon `CloseCircleIcon`

## 5.0.0-beta.11

### Major Changes

- [#5768](https://github.com/scaleway/ultraviolet/pull/5768) [`3f0c64c`](https://github.com/scaleway/ultraviolet/commit/3f0c64c1fcc5c80af9275671795c6eb3886ceda5) Thanks [@lisalupi](https://github.com/lisalupi)! - Remove `Emotion` and update READMEs.

### Patch Changes

- [#5787](https://github.com/scaleway/ultraviolet/pull/5787) [`c6eb5c7`](https://github.com/scaleway/ultraviolet/commit/c6eb5c7acd5b32f647306c35f9755c51e60ab33a) Thanks [@lisalupi](https://github.com/lisalupi)! - `Flags`: disabled flags

- [#5757](https://github.com/scaleway/ultraviolet/pull/5757) [`50851d4`](https://github.com/scaleway/ultraviolet/commit/50851d4cbf7123744e59d88c939f23d0fc575acd) Thanks [@philibea](https://github.com/philibea)! - remove cjs build

- Updated dependencies [[`50851d4`](https://github.com/scaleway/ultraviolet/commit/50851d4cbf7123744e59d88c939f23d0fc575acd)]:
  - @ultraviolet/themes@3.0.0-beta.4

## 5.0.0-beta.10

### Minor Changes

- [#5761](https://github.com/scaleway/ultraviolet/pull/5761) [`29df8eb`](https://github.com/scaleway/ultraviolet/commit/29df8ebd47e8d0cdbf8a3ca73f74bfe9afdd3983) Thanks [@lisalupi](https://github.com/lisalupi)! - New component `Flags`

### Patch Changes

- [#5759](https://github.com/scaleway/ultraviolet/pull/5759) [`ee2f3eb`](https://github.com/scaleway/ultraviolet/commit/ee2f3eb9bf0f16e95b57817e0c8a5e5eba1f6aa3) Thanks [@lisalupi](https://github.com/lisalupi)! - Add prop `style` to every component

## 5.0.0-beta.9

### Patch Changes

- Updated dependencies [[`2eea0ad`](https://github.com/scaleway/ultraviolet/commit/2eea0add9d9b3988e3edcbdd54c2b1367e6923d6)]:
  - @ultraviolet/themes@3.0.0-beta.3

## 5.0.0-beta.8

### Patch Changes

- [#5724](https://github.com/scaleway/ultraviolet/pull/5724) [`e2088f2`](https://github.com/scaleway/ultraviolet/commit/e2088f2f29499ba4c6737f638be657bb2b038d6b) Thanks [@lisalupi](https://github.com/lisalupi)! - ProductIcon: new icons `ComputeOptimizedInstances`, `DevelopmentInstances`, `GeneralPurposeInstances` and `MemoryOptimizedInstances`

## 5.0.0-beta.7

### Patch Changes

- [#5491](https://github.com/scaleway/ultraviolet/pull/5491) [`bf7256b`](https://github.com/scaleway/ultraviolet/commit/bf7256b5d2ef4b3b1346037bff5d86c2f47e4785) Thanks [@lisalupi](https://github.com/lisalupi)! - `Logo`: new logo `ToucanTocoLogo`

## 5.0.0-beta.6

### Major Changes

- [#5632](https://github.com/scaleway/ultraviolet/pull/5632) [`4d56ac4`](https://github.com/scaleway/ultraviolet/commit/4d56ac4f9b25449393fa3739a31097bcdfa40089) Thanks [@matthprost](https://github.com/matthprost)! - Theme provider has been moved to `@ultraviolet/themes` package. `@ultraviolet/ui` imports it internally and export `ThemeProvider` and `useTheme` hook for convenience.

### Patch Changes

- Updated dependencies [[`4d56ac4`](https://github.com/scaleway/ultraviolet/commit/4d56ac4f9b25449393fa3739a31097bcdfa40089)]:
  - @ultraviolet/themes@3.0.0-beta.2

## 5.0.0-beta.5

### Minor Changes

- [#5633](https://github.com/scaleway/ultraviolet/pull/5633) [`4fb8e97`](https://github.com/scaleway/ultraviolet/commit/4fb8e97474b1d8a33fa98f22cdddfdeed753e3f1) Thanks [@matthprost](https://github.com/matthprost)! - New system icons: `<AudioIcon />`, `<ImageIcon />`, `<ImageOutlineIcon />`, `<MusicIcon />`, `<MusicOutlineIcon />`, `<PaperclipIcon />`, `<VideoIcon />`, `<VideoOutlineIcon />

## 5.0.0-beta.4

### Patch Changes

- [#5617](https://github.com/scaleway/ultraviolet/pull/5617) [`776c6df`](https://github.com/scaleway/ultraviolet/commit/776c6df268e796d6ee741fce25d70e0991085f5e) Thanks [@lisalupi](https://github.com/lisalupi)! - New product icon : `MailboxProductIcon`

## 5.0.0-beta.3

### Major Changes

- [#5597](https://github.com/scaleway/ultraviolet/pull/5597) [`b19c4e5`](https://github.com/scaleway/ultraviolet/commit/b19c4e5c142fcbfd21b822c07baea90d34d8eee2) Thanks [@lisalupi](https://github.com/lisalupi)! - **BREAKING CHANGE**
  - `ClockOutlineIcon` has been renamed to `ClockIcon`
  - `ClockOutlineOutlineIcon` has been renamed to `ClockOutlineIcon`

### Patch Changes

- [#5607](https://github.com/scaleway/ultraviolet/pull/5607) [`1f78aa4`](https://github.com/scaleway/ultraviolet/commit/1f78aa437fe0d449f5a68f94291a4a1bb6387290) Thanks [@lisalupi](https://github.com/lisalupi)! - New logos

## 5.0.0-beta.2

### Patch Changes

- [#5595](https://github.com/scaleway/ultraviolet/pull/5595) [`568797d`](https://github.com/scaleway/ultraviolet/commit/568797dde5a4ca3cee9e56014d1e45dfff171b2c) Thanks [@matthprost](https://github.com/matthprost)! - Fix `<Icon />` component to set correct compound variant for neutral

## 5.0.0-beta.1

### Major Changes

- [`f7a0e49`](https://github.com/scaleway/ultraviolet/commit/f7a0e49c94677e5d9603263a5f183f57a1a19238) Thanks [@matthprost](https://github.com/matthprost)! - Release new beta version to compensate major released by error

### Patch Changes

- Updated dependencies [[`f7a0e49`](https://github.com/scaleway/ultraviolet/commit/f7a0e49c94677e5d9603263a5f183f57a1a19238)]:
  - @ultraviolet/themes@3.0.0-beta.1

## 4.1.0-beta.4

### Minor Changes

- [#5528](https://github.com/scaleway/ultraviolet/pull/5528) [`272422f`](https://github.com/scaleway/ultraviolet/commit/272422f803f5bcdeb6d05f84455f6904e2b901c5) Thanks [@matthprost](https://github.com/matthprost)! - New product icon `<PasskeyProductIcon />`

## 4.1.0-beta.3

### Minor Changes

- [`a6ca909`](https://github.com/scaleway/ultraviolet/commit/a6ca90992bc60e052e53fbe9317ca6ede96ebe4d) Thanks [@lisalupi](https://github.com/lisalupi)! - Refactor components `Icon`, `CategoryIcon`, `Logo` and `ProductIcon` to use vanilla-extract instead of Emotion

### Patch Changes

- Updated dependencies [[`4439df6`](https://github.com/scaleway/ultraviolet/commit/4439df607ffa1f7e6bb2a45bdbbedff6ae3c27b2)]:
  - @ultraviolet/themes@2.1.0-beta.1

## 4.1.1

### Patch Changes

- [#5539](https://github.com/scaleway/ultraviolet/pull/5539) [`63aa37e`](https://github.com/scaleway/ultraviolet/commit/63aa37ea0e76e027138c113e95570f0d196843c1) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.28.4`.
  Updated dependency `@babel/runtime` to `7.28.4`.
  Updated dependency `@babel/eslint-parser` to `7.28.4`.

## 4.1.0

### Minor Changes

- [#5551](https://github.com/scaleway/ultraviolet/pull/5551) [`b1057f8`](https://github.com/scaleway/ultraviolet/commit/b1057f8ad18cf62e105f990d2ebad59842b6ec67) Thanks [@matthprost](https://github.com/matthprost)! - New category icon `<UseCasesCategoryIcon />`

### Patch Changes

- [#5543](https://github.com/scaleway/ultraviolet/pull/5543) [`8267b84`](https://github.com/scaleway/ultraviolet/commit/8267b849315ca4affd86b671c5e4cf4042389e95) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.1.13`.

## 4.0.5

### Patch Changes

- Updated dependencies [[`4439df6`](https://github.com/scaleway/ultraviolet/commit/4439df607ffa1f7e6bb2a45bdbbedff6ae3c27b2)]:
  - @ultraviolet/themes@2.1.0

## 4.0.4

### Patch Changes

- [#5490](https://github.com/scaleway/ultraviolet/pull/5490) [`2779f6d`](https://github.com/scaleway/ultraviolet/commit/2779f6de81b6e4522cf304d94d09dcd4f2bcc6f7) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.1.12`.
  Updated dependency `@types/react-dom` to `19.1.9`.

- [#5499](https://github.com/scaleway/ultraviolet/pull/5499) [`0f049c0`](https://github.com/scaleway/ultraviolet/commit/0f049c044ba9208abf7a1a6a6ea0d911803ea542) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.28.3`.
  Updated dependency `@babel/runtime` to `7.28.3`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.28.3`.
  Updated dependency `@babel/preset-env` to `7.28.3`.

## 4.0.4-beta.2

### Patch Changes

- [#5490](https://github.com/scaleway/ultraviolet/pull/5490) [`2779f6d`](https://github.com/scaleway/ultraviolet/commit/2779f6de81b6e4522cf304d94d09dcd4f2bcc6f7) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.1.12`.
  Updated dependency `@types/react-dom` to `19.1.9`.

- [#5499](https://github.com/scaleway/ultraviolet/pull/5499) [`0f049c0`](https://github.com/scaleway/ultraviolet/commit/0f049c044ba9208abf7a1a6a6ea0d911803ea542) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.28.3`.
  Updated dependency `@babel/runtime` to `7.28.3`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.28.3`.
  Updated dependency `@babel/preset-env` to `7.28.3`.

## 4.0.4-beta.1

### Patch Changes

- [`15512aa`](https://github.com/scaleway/ultraviolet/commit/15512aaad1da3218ea3765261451d15fb05d6660) Thanks [@lisalupi](https://github.com/lisalupi)! - New category icon: `UseCasesCategoryIcon`

## 4.0.4-beta.0

### Patch Changes

- Updated dependencies [[`6f5f565`](https://github.com/scaleway/ultraviolet/commit/6f5f5650031f99808c710bfe069bdf7094ce336b)]:
  - @ultraviolet/themes@2.1.0-beta.0

## 4.0.3

### Patch Changes

- [#5414](https://github.com/scaleway/ultraviolet/pull/5414) [`c38483f`](https://github.com/scaleway/ultraviolet/commit/c38483f88c2ddc09c85e825553adb25be33c8e2f) Thanks [@lisalupi](https://github.com/lisalupi)! - - New productIcon: `ManagedKafkaProductIcon`
  - Fix script `icons:update` to correctly format generated files

## 4.0.2

### Patch Changes

- [#5404](https://github.com/scaleway/ultraviolet/pull/5404) [`35a6123`](https://github.com/scaleway/ultraviolet/commit/35a6123aff795d1dc829cd9ffde83d4a61cafe4d) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `react` to `19.1.1`.
  Updated dependency `react-dom` to `19.1.1`.

- [#5406](https://github.com/scaleway/ultraviolet/pull/5406) [`330fd6d`](https://github.com/scaleway/ultraviolet/commit/330fd6dbfd053c50e830152358565173b6d63ad0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.1.9`.
  Updated dependency `@types/react-dom` to `19.1.7`.

## 4.0.1

### Patch Changes

- [#5359](https://github.com/scaleway/ultraviolet/pull/5359) [`b28f612`](https://github.com/scaleway/ultraviolet/commit/b28f612a171e1e6d0beb63cc0e83211fe8369984) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.28.0`.
  Updated dependency `@babel/eslint-parser` to `7.28.0`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.28.0`.
  Updated dependency `@babel/preset-env` to `7.28.0`.

## 4.0.0

### Major Changes

- [#5380](https://github.com/scaleway/ultraviolet/pull/5380) [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7) Thanks [@matthprost](https://github.com/matthprost)! - ⚠️ BREAKING CHANGES

  - `GoldSupportProductIcon` => Replaced by `BusinessSupportProductIcon`
  - `PlatinumSupportProductIcon` => Replace by `EnterpriseSupportProductIcon`
  - `SilverSupportProductIcon` => Replaced by `AdvancedSupportProductIcon`

  New product icons:

  - `VpnConnectionProductIcon`
  - `VpnCustomerGatewayProductIcon`

  New system icon:

  - `ClichouseIcon`

- [#5380](https://github.com/scaleway/ultraviolet/pull/5380) [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7) Thanks [@matthprost](https://github.com/matthprost)! - Name changing in Category icons:

  - `ToolsServicesCategoryIcon` → `ManagementAndGovernanceCategoryIcon`
  - `IotCategoryIcon` → `DomainsAndWebHostingCategoryIcon`
  - `ServerlessCategoryIcon` → `ServerlessComputeCategoryIcon`
  - `ConsoleCategoryIcon` → `OrganizationDashboardCategoryIcon`
  - `ObservabilityCategoryIcon` → `MonitoringCategoryIcon`
  - `ManagedServicesCategoryIcon` → `DataAndAnalyticsCategoryIcon`
  - `ApplicationIntegrationCategoryIcon` → `IntegrationServicesCategoryIcon`
  - `EnvironmentalFootprintCategoryIcon` → `CostAndImpactManagerCategoryIcon`

- [#5380](https://github.com/scaleway/ultraviolet/pull/5380) [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7) Thanks [@matthprost](https://github.com/matthprost)! - **Beta 1 - Migration of Icons to @ultraviolet/icons with direct imports**

  - `Icon` component has been removed it was previously imported like `import { Icon } from '@ultraviolet/icons/legacy'`. Instead you should import the icon you need directly from `@ultraviolet/icons`.

    Before:

    ```tsx
    import { Icon } from "@ultraviolet/icons/legacy";
    <Icon name="drag" />;
    ```

    After:

    ```tsx
    import { DragIcon } from "@ultraviolet/icons";
    <DragIcon />;
    ```

  ### Icons removed

  - `DocumentDbProductIcon`: no replacement.
  - `AsteriskIcon`: use \* in ASCII instead.
  - `CrossCircleIcon` use `CloseCircleOutlineIcon` instead.
  - `CrossCircleOutlineIcon` use `CloseCircleOutlineIcon` instead.
  - `DragVariantIcon`: use `DragIcon` instead.

  ### System icons changes

  - prop `size` no longer support `string` and `number`. You shoud use the sizes supported by the component (`xmsall`, `small`, ect.). Example:

    ```tsx
    import { DragIcon } from '@ultraviolet/icons/DragIcon'

    // Before
    <DragIcon size={16} />

    // After
    <DragIcon size="small" />
    ```

- [#5380](https://github.com/scaleway/ultraviolet/pull/5380) [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7) Thanks [@matthprost](https://github.com/matthprost)! - **BREAKING CHANGES**

  Deprecated props removed:

  - `CodeEditor`: prop "title" removed -> use "label" instead
  - `Icon`: prop "color" removed -> use "sentiment" instead
  - `Icon`: prop "size" can only be "xsmall", "small", "medium", "large", "xlarge" or "xxlarge"
  - `Bullet`: prop "text" removed -> use "children" instead

### Patch Changes

- [#5380](https://github.com/scaleway/ultraviolet/pull/5380) [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7) Thanks [@matthprost](https://github.com/matthprost)! - New logo icons

- [#5380](https://github.com/scaleway/ultraviolet/pull/5380) [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7) Thanks [@matthprost](https://github.com/matthprost)! - New product icons: `CustomModelProductIcon` and `CloudEssentialsProductIcon`
  New icon: `BoxEssentialIcon` (and outline version)

- [#5380](https://github.com/scaleway/ultraviolet/pull/5380) [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7) Thanks [@matthprost](https://github.com/matthprost)! - New `ProductIcon`: "interlinkDedicated"

- [#5380](https://github.com/scaleway/ultraviolet/pull/5380) [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7) Thanks [@matthprost](https://github.com/matthprost)! - New category icons: `BusinessDetails`, `InteractiveDemos`, `KeyManager`, `OrganizationNotifications`, `Organization`, `Privacy`, `Profile` and `ProfileNotifications`

- [#5380](https://github.com/scaleway/ultraviolet/pull/5380) [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7) Thanks [@matthprost](https://github.com/matthprost)! - Fix system icons to work with weak prominence

- [#5380](https://github.com/scaleway/ultraviolet/pull/5380) [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7) Thanks [@matthprost](https://github.com/matthprost)! - New icon `DedilinkProductIcon`

- Updated dependencies [[`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7), [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7), [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7), [`7dd79d2`](https://github.com/scaleway/ultraviolet/commit/7dd79d21854986780983094ef0deeabcc58b74b7)]:
  - @ultraviolet/themes@2.0.0

## 4.0.0-beta.9

### Patch Changes

- [#5355](https://github.com/scaleway/ultraviolet/pull/5355) [`f921df0`](https://github.com/scaleway/ultraviolet/commit/f921df0aea3ea46e014311f6008b3d44f95e16cf) Thanks [@lisalupi](https://github.com/lisalupi)! - New product icons: `CustomModelProductIcon` and `CloudEssentialsProductIcon`
  New icon: `BoxEssentialIcon` (and outline version)

## 4.0.0-beta.8

### Major Changes

- [#5335](https://github.com/scaleway/ultraviolet/pull/5335) [`40e189c`](https://github.com/scaleway/ultraviolet/commit/40e189cb6af270ea830b9d7faeee20d15817425a) Thanks [@lisalupi](https://github.com/lisalupi)! - **BREAKING CHANGES**

  Deprecated props removed:

  - `CodeEditor`: prop "title" removed -> use "label" instead
  - `Icon`: prop "color" removed -> use "sentiment" instead
  - `Icon`: prop "size" can only be "xsmall", "small", "medium", "large", "xlarge" or "xxlarge"
  - `Bullet`: prop "text" removed -> use "children" instead

### Patch Changes

- [#5325](https://github.com/scaleway/ultraviolet/pull/5325) [`faaccb7`](https://github.com/scaleway/ultraviolet/commit/faaccb764e48cc9d517c0da1212a9ba77eec3d7a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.27.7`.

- [#5315](https://github.com/scaleway/ultraviolet/pull/5315) [`029f2bc`](https://github.com/scaleway/ultraviolet/commit/029f2bcc6fb11d24ea2c46cd0a3f5546cffa30fb) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@emotion/styled` to `11.14.1`.

- Updated dependencies [[`f95c6d2`](https://github.com/scaleway/ultraviolet/commit/f95c6d2b5e1e4402822dc6c1362ca280d513e1dd)]:
  - @ultraviolet/themes@2.0.0-beta.3

## 4.0.0-beta.7

### Patch Changes

- [#5319](https://github.com/scaleway/ultraviolet/pull/5319) [`35780ff`](https://github.com/scaleway/ultraviolet/commit/35780fffd11eb7218dfd7d7134f1376758c871ed) Thanks [@lisalupi](https://github.com/lisalupi)! - New icon `DedilinkProductIcon`

## 4.0.0-beta.6

### Patch Changes

- [#5291](https://github.com/scaleway/ultraviolet/pull/5291) [`a2ac9c4`](https://github.com/scaleway/ultraviolet/commit/a2ac9c492f673c5395dabfd6d97fd3051e58d6ec) Thanks [@lisalupi](https://github.com/lisalupi)! - New category icons: `BusinessDetails`, `InteractiveDemos`, `KeyManager`, `OrganizationNotifications`, `Organization`, `Privacy`, `Profile` and `ProfileNotifications`

## 4.0.0-beta.5

### Patch Changes

- [#5243](https://github.com/scaleway/ultraviolet/pull/5243) [`f8df4dd`](https://github.com/scaleway/ultraviolet/commit/f8df4ddce45073537a4ae9a334030d472b9f0d96) Thanks [@matthprost](https://github.com/matthprost)! - Fix system icons to work with weak prominence

## 4.0.0-beta.4

### Patch Changes

- [`15fd34a`](https://github.com/scaleway/ultraviolet/commit/15fd34ad677dfaf551a4e6884ca9ecee18280654) Thanks [@lisalupi](https://github.com/lisalupi)! - New `ProductIcon`: "interlinkDedicated"

## 4.0.0-beta.3

### Patch Changes

- Updated dependencies [[`6b0565d`](https://github.com/scaleway/ultraviolet/commit/6b0565d2991db0510067d91b2140274dcde2ea21)]:
  - @ultraviolet/themes@2.0.0-beta.2

## 4.0.0-beta.2

### Major Changes

- [`da3e7f7`](https://github.com/scaleway/ultraviolet/commit/da3e7f7c41ce6bad2c0dcd9a05693cee587f2ef3) Thanks [@matthprost](https://github.com/matthprost)! - ⚠️ BREAKING CHANGES

  - `GoldSupportProductIcon` => Replaced by `BusinessSupportProductIcon`
  - `PlatinumSupportProductIcon` => Replace by `EnterpriseSupportProductIcon`
  - `SilverSupportProductIcon` => Replaced by `AdvancedSupportProductIcon`

  New product icons:

  - `VpnConnectionProductIcon`
  - `VpnCustomerGatewayProductIcon`

  New system icon:

  - `ClichouseIcon`

### Patch Changes

- Updated dependencies [[`421d104`](https://github.com/scaleway/ultraviolet/commit/421d104ae17d8c805d981ed214417916f73d561c)]:
  - @ultraviolet/themes@2.0.0-beta.1

## 4.0.0-beta.1

### Patch Changes

- [#5142](https://github.com/scaleway/ultraviolet/pull/5142) [`1464f54`](https://github.com/scaleway/ultraviolet/commit/1464f54cb9099b6daa51b254cc935f36147004d0) Thanks [@matthprost](https://github.com/matthprost)! - New logo icons

## 4.0.0-beta.0

### Major Changes

- [#5113](https://github.com/scaleway/ultraviolet/pull/5113) [`a928589`](https://github.com/scaleway/ultraviolet/commit/a9285896d638e34eba9bb25c55c38de2aef4e210) Thanks [@matthprost](https://github.com/matthprost)! - Name changing in Category icons:

  - `ToolsServicesCategoryIcon` → `ManagementAndGovernanceCategoryIcon`
  - `IotCategoryIcon` → `DomainsAndWebHostingCategoryIcon`
  - `ServerlessCategoryIcon` → `ServerlessComputeCategoryIcon`
  - `ConsoleCategoryIcon` → `OrganizationDashboardCategoryIcon`
  - `ObservabilityCategoryIcon` → `MonitoringCategoryIcon`
  - `ManagedServicesCategoryIcon` → `DataAndAnalyticsCategoryIcon`
  - `ApplicationIntegrationCategoryIcon` → `IntegrationServicesCategoryIcon`
  - `EnvironmentalFootprintCategoryIcon` → `CostAndImpactManagerCategoryIcon`

- [#5058](https://github.com/scaleway/ultraviolet/pull/5058) [`865c160`](https://github.com/scaleway/ultraviolet/commit/865c160aee2db5bd5e7b357e9693a45a17ef4284) Thanks [@matthprost](https://github.com/matthprost)! - **Beta 1 - Migration of Icons to @ultraviolet/icons with direct imports**

  - `Icon` component has been removed it was previously imported like `import { Icon } from '@ultraviolet/icons/legacy'`. Instead you should import the icon you need directly from `@ultraviolet/icons`.

    Before:

    ```tsx
    import { Icon } from "@ultraviolet/icons/legacy";
    <Icon name="drag" />;
    ```

    After:

    ```tsx
    import { DragIcon } from "@ultraviolet/icons";
    <DragIcon />;
    ```

  ### Icons removed

  - `DocumentDbProductIcon`: no replacement.
  - `AsteriskIcon`: use \* in ASCII instead.
  - `CrossCircleIcon` use `CloseCircleOutlineIcon` instead.
  - `CrossCircleOutlineIcon` use `CloseCircleOutlineIcon` instead.
  - `DragVariantIcon`: use `DragIcon` instead.

  ### System icons changes

  - prop `size` no longer support `string` and `number`. You shoud use the sizes supported by the component (`xmsall`, `small`, ect.). Example:

    ```tsx
    import { DragIcon } from '@ultraviolet/icons/DragIcon'

    // Before
    <DragIcon size={16} />

    // After
    <DragIcon size="small" />
    ```

### Patch Changes

- Updated dependencies [[`37a7d63`](https://github.com/scaleway/ultraviolet/commit/37a7d632cd1e61d7615e5356fc179ec08f3bec09)]:
  - @ultraviolet/themes@2.0.0-beta.0

## 3.15.8

### Patch Changes

- [#5325](https://github.com/scaleway/ultraviolet/pull/5325) [`faaccb7`](https://github.com/scaleway/ultraviolet/commit/faaccb764e48cc9d517c0da1212a9ba77eec3d7a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.27.7`.

- [#5315](https://github.com/scaleway/ultraviolet/pull/5315) [`029f2bc`](https://github.com/scaleway/ultraviolet/commit/029f2bcc6fb11d24ea2c46cd0a3f5546cffa30fb) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@emotion/styled` to `11.14.1`.

## 3.15.7

### Patch Changes

- [#5202](https://github.com/scaleway/ultraviolet/pull/5202) [`b3ca3ca`](https://github.com/scaleway/ultraviolet/commit/b3ca3ca957c2cec8c51f5717e597326fd17f9cb0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.27.4`.
  Updated dependency `@babel/runtime` to `7.27.6`.
  Updated dependency `@babel/eslint-parser` to `7.27.5`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.27.4`.

- [#5258](https://github.com/scaleway/ultraviolet/pull/5258) [`eec2dfa`](https://github.com/scaleway/ultraviolet/commit/eec2dfa2ea6b98c83ab154ae6b06ff3acc6bbc76) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.1.8`.

## 3.15.6

### Patch Changes

- [#5195](https://github.com/scaleway/ultraviolet/pull/5195) [`e9822bf`](https://github.com/scaleway/ultraviolet/commit/e9822bfad330bb6dc368e756bbc03265fc00f330) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.1.6`.
  Updated dependency `@types/react-dom` to `19.1.6`.

## 3.15.5

### Patch Changes

- [#5173](https://github.com/scaleway/ultraviolet/pull/5173) [`bfaed8d`](https://github.com/scaleway/ultraviolet/commit/bfaed8dfeb9358780a96520f1ecbb82b4397e2c0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.1.5`.

## 3.15.4

### Patch Changes

- [#5159](https://github.com/scaleway/ultraviolet/pull/5159) [`530f7b4`](https://github.com/scaleway/ultraviolet/commit/530f7b47b46ffb2d3d472dda535972b8507a142e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.1.4`.
  Updated dependency `@types/react-dom` to `19.1.5`.

## 3.15.3

### Patch Changes

- [#5118](https://github.com/scaleway/ultraviolet/pull/5118) [`ae591aa`](https://github.com/scaleway/ultraviolet/commit/ae591aae37100cc944443a7eb0949f8762a1e82a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.27.1`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.27.1`.
  Updated dependency `@babel/preset-env` to `7.27.1`.
  Updated dependency `@babel/preset-react` to `7.27.1`.

- [#4971](https://github.com/scaleway/ultraviolet/pull/4971) [`89cbdcc`](https://github.com/scaleway/ultraviolet/commit/89cbdccf524e4248b74993389bc99f0b24df058c) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.1.2`.
  Updated dependency `@types/react-dom` to `19.1.3`.
  Updated dependency `react` to `19.1.0`.
  Updated dependency `react-dom` to `19.1.0`.

## 3.15.2

### Patch Changes

- [#5105](https://github.com/scaleway/ultraviolet/pull/5105) [`d8b7d1d`](https://github.com/scaleway/ultraviolet/commit/d8b7d1dcb14cf6601d9ab5dbbe9604c03e676358) Thanks [@lisalupi](https://github.com/lisalupi)! - New logo icons

## 3.15.1

### Patch Changes

- [#5127](https://github.com/scaleway/ultraviolet/pull/5127) [`06a1acd`](https://github.com/scaleway/ultraviolet/commit/06a1acd30dcacd10d84dd07d48c8f41b9098f098) Thanks [@matthprost](https://github.com/matthprost)! - Fix all icons to implement `"use client"` directive needed to work with NextJs

## 3.15.0

### Minor Changes

- [#5009](https://github.com/scaleway/ultraviolet/pull/5009) [`2eee369`](https://github.com/scaleway/ultraviolet/commit/2eee369ed7191ab5f82dac27b28e0e339b816464) Thanks [@matthprost](https://github.com/matthprost)! - New icon `PartnerSpace` among system icons

- [#5053](https://github.com/scaleway/ultraviolet/pull/5053) [`2a9c1b4`](https://github.com/scaleway/ultraviolet/commit/2a9c1b4c76d54da411f69126e86fa7ee2fe8c8a2) Thanks [@matthprost](https://github.com/matthprost)! - Export `ProductIconsNames`, `LogoIconsNames`, `SystemIconsNames` and `CategoryIconsNames` types

## 3.14.0

### Minor Changes

- [#5039](https://github.com/scaleway/ultraviolet/pull/5039) [`f989f99`](https://github.com/scaleway/ultraviolet/commit/f989f995442f9746892bb356ec7aa12166a2c6bf) Thanks [@matthprost](https://github.com/matthprost)! - Export `ProductIconsNames`, `LogoIconsNames`, `SystemIconsNames` and `CategoryIconsNames` types

## 3.13.0

### Minor Changes

- [#5011](https://github.com/scaleway/ultraviolet/pull/5011) [`93c306f`](https://github.com/scaleway/ultraviolet/commit/93c306f0c29b24fcd8ce27556af1d606bd14dbcd) Thanks [@matthprost](https://github.com/matthprost)! - Integration of `"use client"` on all components

## 3.12.5

### Patch Changes

- Updated dependencies [[`58657d8`](https://github.com/scaleway/ultraviolet/commit/58657d800433f7ae36dbd9cd44f19f63cd93cb75)]:
  - @ultraviolet/themes@1.17.0

## 3.12.4

### Patch Changes

- [#4969](https://github.com/scaleway/ultraviolet/pull/4969) [`f81674d`](https://github.com/scaleway/ultraviolet/commit/f81674ddb14403dadd208023cced359191519bdf) Thanks [@lisalupi](https://github.com/lisalupi)! - Add icon `star`

## 3.12.3

### Patch Changes

- [#4961](https://github.com/scaleway/ultraviolet/pull/4961) [`917948a`](https://github.com/scaleway/ultraviolet/commit/917948ab383fd3dd894be500eed3310c354252cc) Thanks [@matthprost](https://github.com/matthprost)! - Fix icons to work properly in all sizes

## 3.12.2

### Patch Changes

- [#4930](https://github.com/scaleway/ultraviolet/pull/4930) [`d0a2c76`](https://github.com/scaleway/ultraviolet/commit/d0a2c767f9600328b1113730f0ab12f2e4f17c1d) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.0.12`.

- [#4896](https://github.com/scaleway/ultraviolet/pull/4896) [`e3702b4`](https://github.com/scaleway/ultraviolet/commit/e3702b4186517a94f1900f516105fe9837b1ff34) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.26.10`.
  Updated dependency `@babel/eslint-parser` to `7.26.10`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.26.10`.

## 3.12.1

### Patch Changes

- [#4845](https://github.com/scaleway/ultraviolet/pull/4845) [`64ae35b`](https://github.com/scaleway/ultraviolet/commit/64ae35b678e3b2ddc67f9bd467d6f71c53e441c2) Thanks [@lisalupi](https://github.com/lisalupi)! - Re-introduce `small` variant for icons

## 3.12.0

### Minor Changes

- [#4823](https://github.com/scaleway/ultraviolet/pull/4823) [`b160d8f`](https://github.com/scaleway/ultraviolet/commit/b160d8ffb3ada5411c59d696eb63e736e1b47ed9) Thanks [@matthprost](https://github.com/matthprost)! - - New icons `<ListNumberIcon />`, `<ListBulletIcon />`, `<ItalicIcon />`, `<BoldIcon />`, `<UnderlineIcon />`, `<MongoDbProductIcon />`, `<VpnProductIcon />` and `<WafProductIcon />`.
  - `<DocumentDbProductIcon />` is now deprecated and should be replaced by `<MongoDbProductIcon />`.
  - `<AsteriskIcon />` is now deprecated and should be replaced by the letter `*` from fonts.
  - `<CrossCircleIcon />` is now deprecated and should be replaced by `<CloseCircleOutlineIcon />`.
  - `<CrossCircleOutlineIcon />` is now deprecated and should be replaced by `<CloseCircleOutlineIcon />`.
  - `<DragVariantIcon />` is now deprecated and should be replaced by `<DragIcon />`.

## 3.11.4

### Patch Changes

- [#4810](https://github.com/scaleway/ultraviolet/pull/4810) [`0ff30c2`](https://github.com/scaleway/ultraviolet/commit/0ff30c27283f16e02c2405869fb6c89ef0965e47) Thanks [@matthprost](https://github.com/matthprost)! - Refactor system icons to use a better default size that is not deprecated

## 3.11.3

### Patch Changes

- [#4792](https://github.com/scaleway/ultraviolet/pull/4792) [`e650ee6`](https://github.com/scaleway/ultraviolet/commit/e650ee613de68f28a6ba37d00cfb7c1c614699a6) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.0.10`.
  Updated dependency `@types/react-dom` to `19.0.4`.
  Updated dependency `eslint-plugin-react-hooks` to `5.1.0`.

- [#4775](https://github.com/scaleway/ultraviolet/pull/4775) [`f1902a6`](https://github.com/scaleway/ultraviolet/commit/f1902a694b02c22a9a6dba89fde98ca2771c5833) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.26.9`.
  Updated dependency `@babel/runtime` to `7.26.9`.
  Updated dependency `@babel/eslint-parser` to `7.26.8`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.26.9`.
  Updated dependency `@babel/preset-env` to `7.26.9`.

## 3.11.2

### Patch Changes

- [#4779](https://github.com/scaleway/ultraviolet/pull/4779) [`de2895a`](https://github.com/scaleway/ultraviolet/commit/de2895ac39d4348c56d65497808e373bab02c5c3) Thanks [@matthprost](https://github.com/matthprost)! - Fix icons to work with legacy one

## 3.11.1

### Patch Changes

- [#4767](https://github.com/scaleway/ultraviolet/pull/4767) [`9133763`](https://github.com/scaleway/ultraviolet/commit/9133763cd6c1dfeb24ca656ac68a5dfa7b5c20cd) Thanks [@lisalupi](https://github.com/lisalupi)! - New icon: `AddressPlay`

- [#4778](https://github.com/scaleway/ultraviolet/pull/4778) [`1c7ef50`](https://github.com/scaleway/ultraviolet/commit/1c7ef50ca4ac37b8d9a171e2a7ab14be0b4d953d) Thanks [@matthprost](https://github.com/matthprost)! - Fix small system icons

## 3.11.0

### Minor Changes

- [#4755](https://github.com/scaleway/ultraviolet/pull/4755) [`6108aff`](https://github.com/scaleway/ultraviolet/commit/6108affee43423302ee20c7e98410029a279c3a9) Thanks [@matthprost](https://github.com/matthprost)! - New category icon `<EnvironmentalFootprintCategoryIcon />`

### Patch Changes

- [#4761](https://github.com/scaleway/ultraviolet/pull/4761) [`c959773`](https://github.com/scaleway/ultraviolet/commit/c959773c06154ca253b2cc6ed68d01021a3de7f4) Thanks [@matthprost](https://github.com/matthprost)! - Fix icons that are broken

## 3.10.2

### Patch Changes

- [#4742](https://github.com/scaleway/ultraviolet/pull/4742) [`2a8b327`](https://github.com/scaleway/ultraviolet/commit/2a8b327cb41a72475d4dd91f55b55491ce2d78f6) Thanks [@matthprost](https://github.com/matthprost)! - - System Icons from `@ultraviolet/icons` have a change in their sizing. `large` became `medium` and a new `large` sizing has been created (around 24px)

  - `<Button />` the prop `icon`, `iconPosition` and `iconSentiment` has been marked as deprecated and will be removed in future major release. You should use the icon component directly in the children of the button:

  ```tsx
  // Before
  import { Button } from "@ultraviolet/ui";
  <Button icon="pencil" iconPosition="right" iconVariant="outline">
    Edit
  </Button>;
  ```

  ```tsx
  // After
  import { Button } from "@ultraviolet/ui";
  import { PencilOutlineIcon } from "@ultraviolet/icons";
  <Button>
    Edit <PencilOutlineIcon />
  </Button>;
  ```

  - Fix of other legacy usages of icons into the library

## 3.10.1

### Patch Changes

- [#4719](https://github.com/scaleway/ultraviolet/pull/4719) [`cb9e923`](https://github.com/scaleway/ultraviolet/commit/cb9e923a2364aa82ab3f33cbd1cb068a71035b4d) Thanks [@matthprost](https://github.com/matthprost)! - Fix multiple icons that were not displayed properly

## 3.10.0

### Minor Changes

- [#4718](https://github.com/scaleway/ultraviolet/pull/4718) [`19b2bed`](https://github.com/scaleway/ultraviolet/commit/19b2bed2284098aa227a22a3f1b71a8af29e19e5) Thanks [@matthprost](https://github.com/matthprost)! - New icon `LeftRightArrow`

### Patch Changes

- [#4725](https://github.com/scaleway/ultraviolet/pull/4725) [`4a4ed79`](https://github.com/scaleway/ultraviolet/commit/4a4ed79d68bb1d15ce11dde755d92e9de05cc844) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.26.7`.
  Updated dependency `@babel/runtime` to `7.26.7`.
  Updated dependency `@babel/preset-env` to `7.26.7`.

## 3.9.1

### Patch Changes

- [#4712](https://github.com/scaleway/ultraviolet/pull/4712) [`310e32e`](https://github.com/scaleway/ultraviolet/commit/310e32e35e51bc3c53d27cf374bc5bfeaac33768) Thanks [@lisalupi](https://github.com/lisalupi)! - Fix `CloseCircleOutlineIcon` sizing in viewport

- [#4713](https://github.com/scaleway/ultraviolet/pull/4713) [`9de3560`](https://github.com/scaleway/ultraviolet/commit/9de3560479d871bf31bc68b050ccba1e62665816) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.0.8`.

## 3.9.0

### Minor Changes

- [#4703](https://github.com/scaleway/ultraviolet/pull/4703) [`9a58499`](https://github.com/scaleway/ultraviolet/commit/9a58499f3ef519f7f29cab1441d56638d75bf827) Thanks [@matthprost](https://github.com/matthprost)! - Update product icon `EnvironmentalFootprintCalculatorProductIcon` with new design.
  Add new following system icons:
  - `CrossCircleIcon`
  - `CrossCircleOutlineIcon`

## 3.8.4

### Patch Changes

- [#4694](https://github.com/scaleway/ultraviolet/pull/4694) [`d41d0ff`](https://github.com/scaleway/ultraviolet/commit/d41d0ff7756acd0d69a3a63e62cdb49e09341729) Thanks [@lisalupi](https://github.com/lisalupi)! - icons: new size `xsmall`

- Updated dependencies [[`f8e9911`](https://github.com/scaleway/ultraviolet/commit/f8e99113b95758ce6c40aa4f3c7d4cebc3db91ca)]:
  - @ultraviolet/themes@1.16.0

## 3.8.3

### Patch Changes

- [#4670](https://github.com/scaleway/ultraviolet/pull/4670) [`4fe32b4`](https://github.com/scaleway/ultraviolet/commit/4fe32b4d4b30fb4cdeb1bdf85f9a6d72e12bb7f3) Thanks [@lisalupi](https://github.com/lisalupi)! - New icons `Notification` and `Sidebar`

## 3.8.2

### Patch Changes

- [#4663](https://github.com/scaleway/ultraviolet/pull/4663) [`d11059c`](https://github.com/scaleway/ultraviolet/commit/d11059c4b1e51f582d525245eb873fa1fd96dcee) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.0.6`.

- [#4679](https://github.com/scaleway/ultraviolet/pull/4679) [`acd9e4e`](https://github.com/scaleway/ultraviolet/commit/acd9e4e7cb782c13120b7e7613286f106f7b3692) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.0.7`.

## 3.8.1

### Patch Changes

- [#4644](https://github.com/scaleway/ultraviolet/pull/4644) [`8b7e989`](https://github.com/scaleway/ultraviolet/commit/8b7e98975598d5f24b006d29f83b59c807eeca58) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.0.3`.

## 3.8.0

### Minor Changes

- [#4602](https://github.com/scaleway/ultraviolet/pull/4602) [`9fd969e`](https://github.com/scaleway/ultraviolet/commit/9fd969e4ed3580d52d16d853c4b11dbb39312477) Thanks [@matthprost](https://github.com/matthprost)! - Migrate icons sizes from px to remu using new theme `sizing` prop

## 3.7.1

### Patch Changes

- [#4603](https://github.com/scaleway/ultraviolet/pull/4603) [`e94eaad`](https://github.com/scaleway/ultraviolet/commit/e94eaad0be3138679cee9743b13335c32f71d3a2) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.0.1`.
  Updated dependency `@types/react-dom` to `19.0.2`.

- [#4609](https://github.com/scaleway/ultraviolet/pull/4609) [`e14c76d`](https://github.com/scaleway/ultraviolet/commit/e14c76d530ba5be85602c07e8351ecddbc07ac39) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `19.0.2`.

## 3.7.0

### Minor Changes

- [#4558](https://github.com/scaleway/ultraviolet/pull/4558) [`293aa2c`](https://github.com/scaleway/ultraviolet/commit/293aa2c041a5753394f2b4ae9e6e2f74b9bd10f5) Thanks [@matthprost](https://github.com/matthprost)! - Upgrade from react 18 to react 19

- [#4576](https://github.com/scaleway/ultraviolet/pull/4576) [`535010a`](https://github.com/scaleway/ultraviolet/commit/535010a74c527cf69a08b0e4267290a61aae97f5) Thanks [@lisalupi](https://github.com/lisalupi)! - - New logos `Meta`, `Baai`, `HuggingFace`, `Kyutai` and fixed `Github`
  - New product icon `NetworkAcls`

### Patch Changes

- [#4588](https://github.com/scaleway/ultraviolet/pull/4588) [`3b3aaaa`](https://github.com/scaleway/ultraviolet/commit/3b3aaaa7c42af3c8df46ba4db57160007870484d) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.3.17`.

## 3.6.3

### Patch Changes

- [#4574](https://github.com/scaleway/ultraviolet/pull/4574) [`de622a2`](https://github.com/scaleway/ultraviolet/commit/de622a277da244ce265841f819d476cad9565ca9) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.3.15`.

- [#4583](https://github.com/scaleway/ultraviolet/pull/4583) [`54b5d89`](https://github.com/scaleway/ultraviolet/commit/54b5d897596dce5eaa2ad5357b3fda9879c53b80) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.3.16`.
  Updated dependency `@types/react-dom` to `18.3.5`.

## 3.6.2

### Patch Changes

- [#4562](https://github.com/scaleway/ultraviolet/pull/4562) [`e08da2d`](https://github.com/scaleway/ultraviolet/commit/e08da2d06812061f8fff3e6b51cc95fa86383668) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react-dom` to `18.3.3`.

- [#4568](https://github.com/scaleway/ultraviolet/pull/4568) [`3e42097`](https://github.com/scaleway/ultraviolet/commit/3e4209795e1915cc2069401115009128365a320b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@emotion/react` to `11.14.0`.
  Updated dependency `@emotion/styled` to `11.14.0`.
  Updated dependency `@emotion/cache` to `11.14.0`.

## 3.6.1

### Patch Changes

- [#4553](https://github.com/scaleway/ultraviolet/pull/4553) [`2241ec1`](https://github.com/scaleway/ultraviolet/commit/2241ec1fb89d3e2f6c679b9b4a9af6733344e643) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.3.14`.
  Updated dependency `@types/react-dom` to `18.3.2`.

## 3.6.0

### Minor Changes

- [#4532](https://github.com/scaleway/ultraviolet/pull/4532) [`19c1d19`](https://github.com/scaleway/ultraviolet/commit/19c1d194141c8f4b0714de17d8daf3e050533322) Thanks [@matthprost](https://github.com/matthprost)! - - New product icons `macMiniM4`, `InstanceScalingGroups`, `GpuServers`
  - New logo `github`

### Patch Changes

- [#4544](https://github.com/scaleway/ultraviolet/pull/4544) [`ab0d6ea`](https://github.com/scaleway/ultraviolet/commit/ab0d6ea3de0566b9b5aaba130c92830d122c2e0f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.3.13`.

## 3.5.0

### Minor Changes

- [#4487](https://github.com/scaleway/ultraviolet/pull/4487) [`84d8445`](https://github.com/scaleway/ultraviolet/commit/84d8445f79b109030ffeed92338e975ad51cbdd5) Thanks [@matthprost](https://github.com/matthprost)! - New icon `adjustments-horizontal`

## 3.4.3

### Patch Changes

- [#4483](https://github.com/scaleway/ultraviolet/pull/4483) [`2c4f9af`](https://github.com/scaleway/ultraviolet/commit/2c4f9afc66e6cd9df2a1bceab51212eac62692ef) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@emotion/react` to `11.13.5`.
  Updated dependency `@emotion/styled` to `11.13.5`.
  Updated dependency `@emotion/serialize` to `1.3.3`.
  Updated dependency `@emotion/cache` to `11.13.5`.

## 3.4.2

### Patch Changes

- [#4444](https://github.com/scaleway/ultraviolet/pull/4444) [`9e8f93d`](https://github.com/scaleway/ultraviolet/commit/9e8f93dbcc117923a3cb4d48f5fb6c5aa6d9f8b6) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.26.0`.
  Updated dependency `@babel/runtime` to `7.26.0`.
  Updated dependency `@babel/preset-env` to `7.26.0`.
  Updated dependency `@babel/preset-typescript` to `7.26.0`.
- Updated dependencies [[`5326acf`](https://github.com/scaleway/ultraviolet/commit/5326acf8fafba39bca49ad8faf56c6d75869d557)]:
  - @ultraviolet/themes@1.15.0

## 3.4.1

### Patch Changes

- [#4388](https://github.com/scaleway/ultraviolet/pull/4388) [`db86e50`](https://github.com/scaleway/ultraviolet/commit/db86e504e5e63fa5a498a6d8eff7c855bedee9f9) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.3.12`.

- [#4398](https://github.com/scaleway/ultraviolet/pull/4398) [`6fc92ce`](https://github.com/scaleway/ultraviolet/commit/6fc92cebfe1720df0e5e9e6c6205aba9cbfdc107) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.25.9`.
  Updated dependency `@babel/runtime` to `7.25.9`.
  Updated dependency `@babel/eslint-parser` to `7.25.9`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.25.9`.
  Updated dependency `@babel/preset-env` to `7.25.9`.
  Updated dependency `@babel/preset-react` to `7.25.9`.
  Updated dependency `@babel/preset-typescript` to `7.25.9`.

- [#4394](https://github.com/scaleway/ultraviolet/pull/4394) [`9248ce4`](https://github.com/scaleway/ultraviolet/commit/9248ce40410df52711b8f1721faeb234d1daa760) Thanks [@matthprost](https://github.com/matthprost)! - Optimise svg files

## 3.4.0

### Minor Changes

- [#4355](https://github.com/scaleway/ultraviolet/pull/4355) [`7376580`](https://github.com/scaleway/ultraviolet/commit/73765805d94a08b881fe8fc33edff8f54bec9101) Thanks [@matthprost](https://github.com/matthprost)! - - New product icon `<AuditTrailPorductIcon />`
  - New system icons `<ThumbsUpIcon />`, `<ThumbsDownIcon />`, `<ThumbsUpOutlineIcon />`, `<ThumbsDownOutlineIcon />`

## 3.3.0

### Minor Changes

- [#4340](https://github.com/scaleway/ultraviolet/pull/4340) [`9df8735`](https://github.com/scaleway/ultraviolet/commit/9df87355da947078dc607e411aafdd47c1fc82dc) Thanks [@matthprost](https://github.com/matthprost)! - New system icon `doc`

### Patch Changes

- [#4345](https://github.com/scaleway/ultraviolet/pull/4345) [`ac4ea15`](https://github.com/scaleway/ultraviolet/commit/ac4ea155936387e3a75b68c44f3cd6934ceaa8d0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react-dom` to `18.3.1`.

- [#4344](https://github.com/scaleway/ultraviolet/pull/4344) [`d8ed9af`](https://github.com/scaleway/ultraviolet/commit/d8ed9afe748371891745e619f1d91eb10cd23c8f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.25.8`.
  Updated dependency `@babel/eslint-parser` to `7.25.8`.
  Updated dependency `@babel/preset-env` to `7.25.8`.

## 3.2.0

### Minor Changes

- [#4325](https://github.com/scaleway/ultraviolet/pull/4325) [`b1739f1`](https://github.com/scaleway/ultraviolet/commit/b1739f1238d347060f5da85f71971009ba6478f0) Thanks [@matthprost](https://github.com/matthprost)! - Add `interlink` as product icon

## 3.1.4

### Patch Changes

- [#4310](https://github.com/scaleway/ultraviolet/pull/4310) [`b69aa0e`](https://github.com/scaleway/ultraviolet/commit/b69aa0e1031f6f813427ef690f6fffdf015ae5c3) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.3.11`.

- [#4308](https://github.com/scaleway/ultraviolet/pull/4308) [`b40d079`](https://github.com/scaleway/ultraviolet/commit/b40d0798711639d9cad2510aa32d34d6feb3a72f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.25.7`.
  Updated dependency `@babel/runtime` to `7.25.7`.
  Updated dependency `@babel/eslint-parser` to `7.25.7`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.25.7`.
  Updated dependency `@babel/preset-env` to `7.25.7`.

## 3.1.3

### Patch Changes

- [#4292](https://github.com/scaleway/ultraviolet/pull/4292) [`f093375`](https://github.com/scaleway/ultraviolet/commit/f093375341d13bbfda03272b6f1554eb133ed2fc) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.3.10`.

- [#4273](https://github.com/scaleway/ultraviolet/pull/4273) [`04e9273`](https://github.com/scaleway/ultraviolet/commit/04e9273a02fd00f8334e03bee97e5408d61f163b) Thanks [@matthprost](https://github.com/matthprost)! - Fix `sort` system icon to follow correct view box

## 3.1.2

### Patch Changes

- Updated dependencies [[`2ba5a34`](https://github.com/scaleway/ultraviolet/commit/2ba5a34a6c4eaf6237544d83d534dd1d8f629a85)]:
  - @ultraviolet/themes@1.14.2

## 3.1.1

### Patch Changes

- [#4250](https://github.com/scaleway/ultraviolet/pull/4250) [`84f639e`](https://github.com/scaleway/ultraviolet/commit/84f639e5de8822995b0f228943e21d981028265f) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.3.8`.

- [#4277](https://github.com/scaleway/ultraviolet/pull/4277) [`012095b`](https://github.com/scaleway/ultraviolet/commit/012095b790f99c9f98022370fb2468c4c74bface) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.3.9`.

- Updated dependencies [[`b55a6e6`](https://github.com/scaleway/ultraviolet/commit/b55a6e68626dc2891fbd9cfaca918e423a09978c)]:
  - @ultraviolet/themes@1.14.1

## 3.1.0

### Minor Changes

- [#4236](https://github.com/scaleway/ultraviolet/pull/4236) [`7ff9bfb`](https://github.com/scaleway/ultraviolet/commit/7ff9bfbb4eed93daab03c36bdd927994e3bab5b1) Thanks [@lisalupi](https://github.com/lisalupi)! - New kind of Icons : `Logo`, which can be imported and used the same way as `ProductIcon` and `CategoryIcon`.

## 3.0.2

### Patch Changes

- [#4231](https://github.com/scaleway/ultraviolet/pull/4231) [`6fae267`](https://github.com/scaleway/ultraviolet/commit/6fae2676176e2a7479e3a07b2e80d9ae126bc019) Thanks [@lisalupi](https://github.com/lisalupi)! - New components `<LeafIcon />` and `<LeafOutlineIcon />`

## 3.0.1

### Patch Changes

- Updated dependencies [[`ee3c0b5`](https://github.com/scaleway/ultraviolet/commit/ee3c0b5a35758d3920506cdfaca2bc06409a96c6)]:
  - @ultraviolet/themes@1.14.0

## 3.0.0

### Major Changes

- [#4177](https://github.com/scaleway/ultraviolet/pull/4177) [`5dcee9d`](https://github.com/scaleway/ultraviolet/commit/5dcee9def0850a6395bd2bcc69fe92143c8b53c4) Thanks [@matthprost](https://github.com/matthprost)! - ! BREAKING CHANGES !

  New big change in icons, we added a new way to import icons. You can now directly import the icon name through `@ultraviolet/icons`.

  ```tsx
  // Before
  import { Icon } from "@ultraviolet/icons";

  const MyComponent = () => (
    <Icon name="address" sentiment="danger" size="small" />
  );
  ```

  ```tsx
  // Now
  import { AddressIcon } from "@ultraviolet/icons";
  // OR
  import { AddressIcon } from "@ultraviolet/icons/AddressIcon";

  const MyComponent = () => <Address sentiment="danger" size="small" />;
  ```

  This change will make it easier to use icons in your project and reduce the bundle size.
  Exact same pattern is changed for `<CategoryIcon />` and `<ProductIcon />`:

  ```tsx
  // Before
  import { CategoryIcon } from "@ultraviolet/icons";

  // Now
  import { BaremetalCategoryIcon } from "@ultraviolet/icons/category";
  // OR
  import { BaremetalCategoryIcon } from "@ultraviolet/icons/category/BaremetalCategoryIcon";
  ```

  ```tsx
  // Before
  import { ProductIcon } from "@ultraviolet/icons";

  // Now
  import { InstanceProductIcon } from "@ultraviolet/icons/product";
  // OR
  import { InstanceProductIcon } from "@ultraviolet/icons/product/InstanceProductIcon";
  ```

## 2.17.0

### Minor Changes

- [#4160](https://github.com/scaleway/ultraviolet/pull/4160) [`a0a3ec9`](https://github.com/scaleway/ultraviolet/commit/a0a3ec9c5ead1b0ce2d5b70444e36bcca5a3d0b8) Thanks [@matthprost](https://github.com/matthprost)! - New icon `stop` in `<Icon />` component

- [#4162](https://github.com/scaleway/ultraviolet/pull/4162) [`0faa36e`](https://github.com/scaleway/ultraviolet/commit/0faa36e357a6c60fb1875114ef5a7ca5714e5297) Thanks [@matthprost](https://github.com/matthprost)! - New `<ProductIcon />` named `generativeApi` has been added

### Patch Changes

- [#4142](https://github.com/scaleway/ultraviolet/pull/4142) [`6642dec`](https://github.com/scaleway/ultraviolet/commit/6642dec9fb12bf1812ab4c0c3acfaa6efdc3fd65) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@emotion/react` to `11.13.3`.
  Updated dependency `@emotion/serialize` to `1.3.1`.

- [#4176](https://github.com/scaleway/ultraviolet/pull/4176) [`eab247e`](https://github.com/scaleway/ultraviolet/commit/eab247efca5e2412de7b5343e9f72f70fba27bf9) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.3.5`.

- Updated dependencies [[`49a5b17`](https://github.com/scaleway/ultraviolet/commit/49a5b179c1f934c6123689fa365c3f13fc30dcb8)]:
  - @ultraviolet/themes@1.13.0

## 2.16.2

### Patch Changes

- [#4106](https://github.com/scaleway/ultraviolet/pull/4106) [`18372bf`](https://github.com/scaleway/ultraviolet/commit/18372bfdd03691a14674507e1b6b83bf5970cc82) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.25.2`.
  Updated dependency `@babel/eslint-parser` to `7.25.1`.
  Updated dependency `@babel/preset-env` to `7.25.3`.

## 2.16.1

### Patch Changes

- [#4087](https://github.com/scaleway/ultraviolet/pull/4087) [`f19fe83`](https://github.com/scaleway/ultraviolet/commit/f19fe83f78235813532ec199808d0e52567dcfc5) Thanks [@matthprost](https://github.com/matthprost)! - Fix `<Icon />` with name `send`

## 2.16.0

### Minor Changes

- [#4084](https://github.com/scaleway/ultraviolet/pull/4084) [`1d751f1`](https://github.com/scaleway/ultraviolet/commit/1d751f1a81482561541df983f51b651bd2623e38) Thanks [@radhi-nasser-scaleway](https://github.com/radhi-nasser-scaleway)! - feat: add `aria-label` to `SVG` for accessibility purpose

## 2.15.1

### Patch Changes

- Updated dependencies [[`f2fd9ed`](https://github.com/scaleway/ultraviolet/commit/f2fd9ed168062e709ca68b6c456149a33eea3e22)]:
  - @ultraviolet/themes@1.12.4

## 2.15.0

### Minor Changes

- [#4052](https://github.com/scaleway/ultraviolet/pull/4052) [`2f211e3`](https://github.com/scaleway/ultraviolet/commit/2f211e31a4f455df94425f190c807b75eee33a29) Thanks [@matthprost](https://github.com/matthprost)! - New sizes for component `<Icon />`: `xlarge` and `xxlarge`

### Patch Changes

- [#4059](https://github.com/scaleway/ultraviolet/pull/4059) [`2f08079`](https://github.com/scaleway/ultraviolet/commit/2f08079fd4207eeffbafd1924ff1cd92af45cad5) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@emotion/react` to `11.13.0`.
  Updated dependency `@emotion/styled` to `11.13.0`.
  Updated dependency `@emotion/babel-plugin` to `11.12.0`.
  Updated dependency `@emotion/cache` to `11.13.0`.
  Updated dependency `@emotion/eslint-plugin` to `11.12.0`.
  Updated dependency `@emotion/jest` to `11.13.0`.
  Updated dependency `@emotion/serialize` to `1.3.0`.

- [#4051](https://github.com/scaleway/ultraviolet/pull/4051) [`7e201dd`](https://github.com/scaleway/ultraviolet/commit/7e201dd8eb2969839c2d4227a4795d4bc1afd994) Thanks [@matthprost](https://github.com/matthprost)! - Restore default name of `<Icon />` to `alert`

## 2.14.0

### Minor Changes

- [#4030](https://github.com/scaleway/ultraviolet/pull/4030) [`02c7d1e`](https://github.com/scaleway/ultraviolet/commit/02c7d1e6d106e2748d0acefdc72bab61adcd1396) Thanks [@matthprost](https://github.com/matthprost)! - - New system icon `light-bulb`
  - `<ProductIcon />` component can now have `xsmall` size

## 2.13.2

### Patch Changes

- [#4024](https://github.com/scaleway/ultraviolet/pull/4024) [`5d66ca7`](https://github.com/scaleway/ultraviolet/commit/5d66ca70bede877a080ba770fa532e4b6be9eb7a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.24.9`.
  Updated dependency `@babel/runtime` to `7.24.8`.
  Updated dependency `@babel/eslint-parser` to `7.24.8`.
  Updated dependency `@babel/preset-env` to `7.24.8`.

## 2.13.1

### Patch Changes

- [#4006](https://github.com/scaleway/ultraviolet/pull/4006) [`e011345`](https://github.com/scaleway/ultraviolet/commit/e0113459832a0c026164344fc7efd6a3ab490df7) Thanks [@philibea](https://github.com/philibea)! - Add turborepo

- Updated dependencies [[`e011345`](https://github.com/scaleway/ultraviolet/commit/e0113459832a0c026164344fc7efd6a3ab490df7)]:
  - @ultraviolet/themes@1.12.2

## 2.13.0

### Minor Changes

- [#3994](https://github.com/scaleway/ultraviolet/pull/3994) [`52a83f4`](https://github.com/scaleway/ultraviolet/commit/52a83f4da9c7025c3b04056e3209ee705aa92f53) Thanks [@matthprost](https://github.com/matthprost)! - New icon `sparkles` in `<Icon />` component

## 2.12.18

### Patch Changes

- [#3962](https://github.com/scaleway/ultraviolet/pull/3962) [`1ab8aca`](https://github.com/scaleway/ultraviolet/commit/1ab8acafb7edf5cd73373e22ad37359fb4da0ff4) Thanks [@lisalupi](https://github.com/lisalupi)! - - `<ProductIcon />` : update icon `edgeServices`
  - `<Illustrations />`: fix illustration `costManagerWire`

## 2.12.17

### Patch Changes

- [#3938](https://github.com/scaleway/ultraviolet/pull/3938) [`10da1f6`](https://github.com/scaleway/ultraviolet/commit/10da1f6cebdc09d2f902e606f27f9797903660a4) Thanks [@lisalupi](https://github.com/lisalupi)! - - New `<CategoryIcon />` : "partners"
  - Updated `<Icon />` : "send"
- Updated dependencies [[`bc58d97`](https://github.com/scaleway/ultraviolet/commit/bc58d97033e2028b69ca5d284bef88fff16e50ba)]:
  - @ultraviolet/themes@1.12.1

## 2.12.16

### Patch Changes

- [#3909](https://github.com/scaleway/ultraviolet/pull/3909) [`35292ba`](https://github.com/scaleway/ultraviolet/commit/35292baeffd460f35b03f23117dd7b741cd5f851) Thanks [@lisalupi](https://github.com/lisalupi)! - `<Icon />` : fix size of lock-solid

## 2.12.15

### Patch Changes

- [#3803](https://github.com/scaleway/ultraviolet/pull/3803) [`74973df`](https://github.com/scaleway/ultraviolet/commit/74973df8d260be3ac4bf0e5d29a2614336c4a233) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.3.3`.

## 2.12.14

### Patch Changes

- [#3850](https://github.com/scaleway/ultraviolet/pull/3850) [`8c4e45a`](https://github.com/scaleway/ultraviolet/commit/8c4e45aef4b181f344eaacdd2634e2ad9100e1b7) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.24.7`.
  Updated dependency `@babel/runtime` to `7.24.7`.
  Updated dependency `@babel/eslint-parser` to `7.24.7`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.24.7`.
  Updated dependency `@babel/preset-env` to `7.24.7`.
  Updated dependency `@babel/preset-react` to `7.24.7`.
  Updated dependency `@babel/preset-typescript` to `7.24.7`.

## 2.12.13

### Patch Changes

- Updated dependencies [[`39a5ee7`](https://github.com/scaleway/ultraviolet/commit/39a5ee76fcdc4e083b16fc8620bd666458bdda94)]:
  - @ultraviolet/themes@1.12.0

## 2.12.12

### Patch Changes

- [#3821](https://github.com/scaleway/ultraviolet/pull/3821) [`3500e6c`](https://github.com/scaleway/ultraviolet/commit/3500e6cd9d3724cd8cc50a9b8402aedcc92cbfdf) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.24.6`.
  Updated dependency `@babel/runtime` to `7.24.6`.
  Updated dependency `@babel/eslint-parser` to `7.24.6`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.24.6`.
  Updated dependency `@babel/preset-env` to `7.24.6`.
  Updated dependency `@babel/preset-react` to `7.24.6`.
  Updated dependency `@babel/preset-typescript` to `7.24.6`.

## 2.12.11

### Patch Changes

- [#3813](https://github.com/scaleway/ultraviolet/pull/3813) [`2be2c09`](https://github.com/scaleway/ultraviolet/commit/2be2c0947ce477b092f6494659f8d88c4e3873ac) Thanks [@lisalupi](https://github.com/lisalupi)! - - `<ProductIcon/>`: 2 new icons (`ipam` and `deleteMarker`)
  - `<Illustration />`: 2 new types of illustrations (`kms` and `dediboxVPS`)

## 2.12.10

### Patch Changes

- Updated dependencies [[`c458956`](https://github.com/scaleway/ultraviolet/commit/c4589564872bc9fd3ddf95e327ae768226934274)]:
  - @ultraviolet/themes@1.11.0

## 2.12.9

### Patch Changes

- [#3729](https://github.com/scaleway/ultraviolet/pull/3729) [`948b2eb`](https://github.com/scaleway/ultraviolet/commit/948b2ebbacfac4bad12dec6814876730ed7ee477) Thanks [@lisalupi](https://github.com/lisalupi)! - - Three new `<ProductIcons />`: `kms`, `privateIp`, `quantumApplication`
  - Four new `<Icon />`: `north-short`, `south-short`, `east-short`, `west-short`

## 2.12.8

### Patch Changes

- [#3744](https://github.com/scaleway/ultraviolet/pull/3744) [`3c1d30d`](https://github.com/scaleway/ultraviolet/commit/3c1d30d0b7926e1843b257c56b6c972449dbf0cd) Thanks [@philibea](https://github.com/philibea)! - add cjs export

- Updated dependencies [[`3c1d30d`](https://github.com/scaleway/ultraviolet/commit/3c1d30d0b7926e1843b257c56b6c972449dbf0cd)]:
  - @ultraviolet/themes@1.10.2

## 2.12.7

### Patch Changes

- [#3742](https://github.com/scaleway/ultraviolet/pull/3742) [`0b2e92f`](https://github.com/scaleway/ultraviolet/commit/0b2e92f655b966e7d780593a27d7a291eb526f70) Thanks [@philibea](https://github.com/philibea)! - udpate build with @emotion/babel

## 2.12.6

### Patch Changes

- [#3731](https://github.com/scaleway/ultraviolet/pull/3731) [`362a534`](https://github.com/scaleway/ultraviolet/commit/362a5348a67b986907b65eec2606fd36fd21f621) Thanks [@philibea](https://github.com/philibea)! - migrate from vite config to rollup

- Updated dependencies [[`362a534`](https://github.com/scaleway/ultraviolet/commit/362a5348a67b986907b65eec2606fd36fd21f621)]:
  - @ultraviolet/themes@1.10.1

## 2.12.5

### Patch Changes

- [#3690](https://github.com/scaleway/ultraviolet/pull/3690) [`d3740c1`](https://github.com/scaleway/ultraviolet/commit/d3740c1d6d0b4fc965c7ba158779f99e597e4774) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.79`.

- [#3688](https://github.com/scaleway/ultraviolet/pull/3688) [`2fd8d55`](https://github.com/scaleway/ultraviolet/commit/2fd8d551453d427f12bca8f4acbce0bfb5c65f81) Thanks [@lisalupi](https://github.com/lisalupi)! - - Two new `<ProductIcons />` : `savingPlan` and `accountExperience`
  - One new `<Icon />` : `pen`

## 2.12.4

### Patch Changes

- [#3658](https://github.com/scaleway/ultraviolet/pull/3658) [`53fb87d`](https://github.com/scaleway/ultraviolet/commit/53fb87d6899c892fb9b7ee5482fc2165cff76a0b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.78`.
  Updated dependency `@types/react-dom` to `18.2.25`.

- [#3655](https://github.com/scaleway/ultraviolet/pull/3655) [`9c47acf`](https://github.com/scaleway/ultraviolet/commit/9c47acfcea1606811a65772090c70587e1852fcb) Thanks [@lisalupi](https://github.com/lisalupi)! - New `ProductIcons` : "vpsServers", "vpsProServers", "vpsStartServers" and "environmentalFootprintCalculator"

## 2.12.3

### Patch Changes

- [#3628](https://github.com/scaleway/ultraviolet/pull/3628) [`ae54a12`](https://github.com/scaleway/ultraviolet/commit/ae54a12483b943ec8552500e23cd74786172320b) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.24.4`.
  Updated dependency `@babel/runtime` to `7.24.4`.
  Updated dependency `@babel/preset-env` to `7.24.4`.

## 2.12.2

### Patch Changes

- [#3645](https://github.com/scaleway/ultraviolet/pull/3645) [`f2f9002`](https://github.com/scaleway/ultraviolet/commit/f2f900288bfffd982869460d31647827bc383cd7) Thanks [@vincentaudebert](https://github.com/vincentaudebert)! - fix(icons): adds application integration category icon

## 2.12.1

### Patch Changes

- [#3636](https://github.com/scaleway/ultraviolet/pull/3636) [`3b850d3`](https://github.com/scaleway/ultraviolet/commit/3b850d3691acd1454d2986ea1ac9bd026dc42855) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react-dom` to `18.2.24`.

## 2.12.0

### Minor Changes

- [#3627](https://github.com/scaleway/ultraviolet/pull/3627) [`a71f616`](https://github.com/scaleway/ultraviolet/commit/a71f6169c53727a1bc0945c2c1d78f96949d4307) Thanks [@matthprost](https://github.com/matthprost)! - New `neutral` and `disabled` states on `<CategoryIcon />` component

### Patch Changes

- [#3615](https://github.com/scaleway/ultraviolet/pull/3615) [`6c1edef`](https://github.com/scaleway/ultraviolet/commit/6c1edef32591c78469be0da9e6b212898a5ff4c5) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.74`.
  Updated dependency `@types/react-dom` to `18.2.23`.
- Updated dependencies [[`a71f616`](https://github.com/scaleway/ultraviolet/commit/a71f6169c53727a1bc0945c2c1d78f96949d4307)]:
  - @ultraviolet/themes@1.10.0

## 2.11.2

### Patch Changes

- [#3616](https://github.com/scaleway/ultraviolet/pull/3616) [`8f285a6`](https://github.com/scaleway/ultraviolet/commit/8f285a6460db5c442abf10f074dda8f3f543a271) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@emotion/styled` to `11.11.5`.
  Updated dependency `@emotion/serialize` to `1.1.4`.

- [#3612](https://github.com/scaleway/ultraviolet/pull/3612) [`2278fb1`](https://github.com/scaleway/ultraviolet/commit/2278fb1f3b59ef5989e4fbbbf098948cefa222b5) Thanks [@lisalupi](https://github.com/lisalupi)! - New product icons: `costManager` and `managedSearchDatabase`

## 2.11.1

### Patch Changes

- [#3540](https://github.com/scaleway/ultraviolet/pull/3540) [`ad00080`](https://github.com/scaleway/ultraviolet/commit/ad0008075e57d73fda7e25d288d27420fe395ccf) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.64`.
  Updated dependency `@types/react-dom` to `18.2.21`.

- [#3600](https://github.com/scaleway/ultraviolet/pull/3600) [`6a7ec72`](https://github.com/scaleway/ultraviolet/commit/6a7ec7286ae10880695d2a9a7fc2a0fbaaf7cf68) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.24.3`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.24.3`.
  Updated dependency `@babel/preset-env` to `7.24.3`.

## 2.11.0

### Minor Changes

- [#3586](https://github.com/scaleway/ultraviolet/pull/3586) [`183850a`](https://github.com/scaleway/ultraviolet/commit/183850a36412b0017c17b6a18abd20c8f2b00d3f) Thanks [@matthprost](https://github.com/matthprost)! - Add new system icon `unpin` on `<Icon />` component

- [#3580](https://github.com/scaleway/ultraviolet/pull/3580) [`7fcdff0`](https://github.com/scaleway/ultraviolet/commit/7fcdff0b010643aa0c1b432cc032e9410898d959) Thanks [@matthprost](https://github.com/matthprost)! - New system icon `pin` available in `<Icon />` component and in `<CategoryIcon />`

### Patch Changes

- [#3576](https://github.com/scaleway/ultraviolet/pull/3576) [`e695eee`](https://github.com/scaleway/ultraviolet/commit/e695eee730766105ee238e4a85c1cc6f51b6f116) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.24.1`.
  Updated dependency `@babel/runtime` to `7.24.1`.
  Updated dependency `@babel/eslint-parser` to `7.24.1`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.24.1`.
  Updated dependency `@babel/preset-env` to `7.24.1`.
  Updated dependency `@babel/preset-react` to `7.24.1`.
  Updated dependency `@babel/preset-typescript` to `7.24.1`.

## 2.10.1

### Patch Changes

- [#3557](https://github.com/scaleway/ultraviolet/pull/3557) [`d17262c`](https://github.com/scaleway/ultraviolet/commit/d17262c919f16420cbdb439de0e23b72a3c0877b) Thanks [@lisalupi](https://github.com/lisalupi)! - New product icon inference

## 2.10.0

### Minor Changes

- [#3532](https://github.com/scaleway/ultraviolet/pull/3532) [`c3ed184`](https://github.com/scaleway/ultraviolet/commit/c3ed184233eee36d4f5717f8a14bd14eb5955d3d) Thanks [@lisalupi](https://github.com/lisalupi)! - Refactor of `Icon` with new icons and variant and update of every component accordingly

## 2.9.3

### Patch Changes

- [#3517](https://github.com/scaleway/ultraviolet/pull/3517) [`0012b7d`](https://github.com/scaleway/ultraviolet/commit/0012b7d2c46d2a3fdad0afd308ea4e5e96e71875) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.61`.

- [#3522](https://github.com/scaleway/ultraviolet/pull/3522) [`2914ba9`](https://github.com/scaleway/ultraviolet/commit/2914ba9db8eb3058b17a3105dae31a0312dbfde5) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.24.0`.
  Updated dependency `@babel/runtime` to `7.24.0`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.24.0`.
  Updated dependency `@babel/preset-env` to `7.24.0`.

## 2.9.2

### Patch Changes

- [#3507](https://github.com/scaleway/ultraviolet/pull/3507) [`085ed55`](https://github.com/scaleway/ultraviolet/commit/085ed550df75506b658fa52240e9e3fa4f951a91) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@emotion/react` to `11.11.4`.

## 2.9.1

### Patch Changes

- [#3434](https://github.com/scaleway/ultraviolet/pull/3434) [`3400941`](https://github.com/scaleway/ultraviolet/commit/3400941dceaf45bdf477a4010da0c2c3cc70a06a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.55`.
  Updated dependency `@types/react-dom` to `18.2.19`.

- [#3488](https://github.com/scaleway/ultraviolet/pull/3488) [`7c2b62e`](https://github.com/scaleway/ultraviolet/commit/7c2b62e51000893792db78602d0e72c7d500f413) Thanks [@lisalupi](https://github.com/lisalupi)! - 37 new icons in `ProductIcon`

## 2.9.0

### Minor Changes

- [#3480](https://github.com/scaleway/ultraviolet/pull/3480) [`5615de4`](https://github.com/scaleway/ultraviolet/commit/5615de48ef162b32c3a43836bbad11c942afe55a) Thanks [@matthprost](https://github.com/matthprost)! - New `<ProductIcon />` variant available: `original`

### Patch Changes

- Updated dependencies [[`5615de4`](https://github.com/scaleway/ultraviolet/commit/5615de48ef162b32c3a43836bbad11c942afe55a)]:
  - @ultraviolet/themes@1.9.0

## 2.8.4

### Patch Changes

- [#3402](https://github.com/scaleway/ultraviolet/pull/3402) [`6d6e5e4`](https://github.com/scaleway/ultraviolet/commit/6d6e5e4629b15a2e1a0d547541ba3ef17aa5b0d3) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.52`.

## 2.8.3

### Patch Changes

- [#3378](https://github.com/scaleway/ultraviolet/pull/3378) [`a5eff2a`](https://github.com/scaleway/ultraviolet/commit/a5eff2ad4264dcf56c3b44b28d3f84acd0f849b6) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.23.9`.
  Updated dependency `@babel/runtime` to `7.23.9`.
  Updated dependency `@babel/eslint-parser` to `7.23.9`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.23.9`.
  Updated dependency `@babel/preset-env` to `7.23.9`.
- Updated dependencies [[`b492e36`](https://github.com/scaleway/ultraviolet/commit/b492e36ae2f540bed61458993b6baa8db2444a24)]:
  - @ultraviolet/themes@1.8.0

## 2.8.2

### Patch Changes

- [#3372](https://github.com/scaleway/ultraviolet/pull/3372) [`2ab58ef`](https://github.com/scaleway/ultraviolet/commit/2ab58efd55530673da91d50042c5eb014ebad446) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.48`.

## 2.8.1

### Patch Changes

- [#3301](https://github.com/scaleway/ultraviolet/pull/3301) [`a13c6a7`](https://github.com/scaleway/ultraviolet/commit/a13c6a7ce3e712ef7788ac7219434b723a7983e0) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.47`.

## 2.8.0

### Minor Changes

- [#3349](https://github.com/scaleway/ultraviolet/pull/3349) [`55a302c`](https://github.com/scaleway/ultraviolet/commit/55a302c5690f656b36763a22659ea8da1f6c7b93) Thanks [@matthprost](https://github.com/matthprost)! - New names in `<ProductIcon />`:
  - `nabu`
  - `dedicaredControlPlane`
  - `distributedDataLab`
  - `jero`
  - `nabu`
  - `qaas`
  - `router`

## 2.7.7

### Patch Changes

- [#3315](https://github.com/scaleway/ultraviolet/pull/3315) [`718fc59`](https://github.com/scaleway/ultraviolet/commit/718fc5990087e262912af121c46c39a6b11fa6a2) Thanks [@matthprost](https://github.com/matthprost)! - Fix `<ProductIcon />` and `<CategoryIcon />` to have better svg import

## 2.7.6

### Patch Changes

- Updated dependencies [[`f65dccd`](https://github.com/scaleway/ultraviolet/commit/f65dccdce849c7a07d5cc1baced0fdbc51495fad)]:
  - @ultraviolet/themes@1.7.0

## 2.7.5

### Patch Changes

- [#3297](https://github.com/scaleway/ultraviolet/pull/3297) [`ebcf407`](https://github.com/scaleway/ultraviolet/commit/ebcf4072752e27ea57fcabed9ec592c5a061aeba) Thanks [@matthprost](https://github.com/matthprost)! - Fix some `<ProductIcon />` having the wrong color

## 2.7.4

### Patch Changes

- [#3290](https://github.com/scaleway/ultraviolet/pull/3290) [`9b57f52`](https://github.com/scaleway/ultraviolet/commit/9b57f523a5153448ea2dd0a6c227e1aead9a3365) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.23.7`.
  Updated dependency `@babel/runtime` to `7.23.7`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.23.7`.
  Updated dependency `@babel/preset-env` to `7.23.7`.

## 2.7.3

### Patch Changes

- Updated dependencies [[`35e84a0`](https://github.com/scaleway/ultraviolet/commit/35e84a0467d44acdef0c951c502ed2c2ef9c413a)]:
  - @ultraviolet/themes@1.6.0

## 2.7.2

### Patch Changes

- [#3250](https://github.com/scaleway/ultraviolet/pull/3250) [`df48b95`](https://github.com/scaleway/ultraviolet/commit/df48b95184de08f799eb8c9bad76ee0ab11e7de4) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.45`.
  Updated dependency `@types/react-dom` to `18.2.18`.

## 2.7.1

### Patch Changes

- [#3242](https://github.com/scaleway/ultraviolet/pull/3242) [`c9c9881`](https://github.com/scaleway/ultraviolet/commit/c9c98818f4bf94b0bf7019f8cbfd0f541c580f47) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.23.6`.
  Updated dependency `@babel/runtime` to `7.23.6`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.23.6`.
  Updated dependency `@babel/preset-env` to `7.23.6`.

## 2.7.0

### Minor Changes

- [#3234](https://github.com/scaleway/ultraviolet/pull/3234) [`de30e18`](https://github.com/scaleway/ultraviolet/commit/de30e18584897ff02f43473d1dd41ee1a9d40d44) Thanks [@matthprost](https://github.com/matthprost)! - New icon `address` in `<Icon />` component

### Patch Changes

- [#3210](https://github.com/scaleway/ultraviolet/pull/3210) [`f077a9c`](https://github.com/scaleway/ultraviolet/commit/f077a9cdf14baf623e868e938185862472ad21b3) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.43`.
  Updated dependency `@types/react-dom` to `18.2.17`.

- [#3227](https://github.com/scaleway/ultraviolet/pull/3227) [`d497ba6`](https://github.com/scaleway/ultraviolet/commit/d497ba6088496c64eaccd3e55644390f1e4b921d) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.23.5`.
  Updated dependency `@babel/runtime` to `7.23.5`.
  Updated dependency `@babel/preset-env` to `7.23.5`.

## 2.6.0

### Minor Changes

- [#3219](https://github.com/scaleway/ultraviolet/pull/3219) [`99eda1d1`](https://github.com/scaleway/ultraviolet/commit/99eda1d14c3feababd1c7898e3dc55f17446ed6e) Thanks [@JulienSaguez](https://github.com/JulienSaguez)! - New ProductIcon `apiKey`

## 2.5.5

### Patch Changes

- [#3147](https://github.com/scaleway/ultraviolet/pull/3147) [`73fd455d`](https://github.com/scaleway/ultraviolet/commit/73fd455d685f8104f6e48943bd2edc412c8f4774) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.23.3`.
  Updated dependency `@babel/eslint-parser` to `7.23.3`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.23.3`.
  Updated dependency `@babel/preset-env` to `7.23.3`.
  Updated dependency `@babel/preset-react` to `7.23.3`.
  Updated dependency `@babel/preset-typescript` to `7.23.3`.

## 2.5.4

### Patch Changes

- Updated dependencies [[`753555d5`](https://github.com/scaleway/ultraviolet/commit/753555d543976046b324d63e53b6567f4e8c0d5a)]:
  - @ultraviolet/themes@1.5.0

## 2.5.3

### Patch Changes

- [#3125](https://github.com/scaleway/ultraviolet/pull/3125) [`3e7de2b2`](https://github.com/scaleway/ultraviolet/commit/3e7de2b2dd33577afd087af89379a3e214242721) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.37`.
  Updated dependency `@types/react-dom` to `18.2.15`.

## 2.5.2

### Patch Changes

- [#3108](https://github.com/scaleway/ultraviolet/pull/3108) [`a6a3eb0f`](https://github.com/scaleway/ultraviolet/commit/a6a3eb0fe587dea72def3ad465de0929c3d1ab70) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.34`.

- Updated dependencies [[`499d65f6`](https://github.com/scaleway/ultraviolet/commit/499d65f6c0510bd37c34f8cc24476a601cfaa6f3)]:
  - @ultraviolet/themes@1.4.0

## 2.5.1

### Patch Changes

- [#3095](https://github.com/scaleway/ultraviolet/pull/3095) [`747fb898`](https://github.com/scaleway/ultraviolet/commit/747fb8981cffbd3eea341c4220d45b6b44a35f92) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.33`.

## 2.5.0

### Minor Changes

- [#3079](https://github.com/scaleway/ultraviolet/pull/3079) [`e04315b0`](https://github.com/scaleway/ultraviolet/commit/e04315b000d414ca16c615805a059e3eb9487969) Thanks [@fabienhebert](https://github.com/fabienhebert)! - Icons: add database icon

## 2.4.2

### Patch Changes

- [#3062](https://github.com/scaleway/ultraviolet/pull/3062) [`7d00e109`](https://github.com/scaleway/ultraviolet/commit/7d00e1095709ce2f4374a355b58a6edfea0fbac6) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.31`.
  Updated dependency `@types/react-dom` to `18.2.14`.
- Updated dependencies [[`064d44f3`](https://github.com/scaleway/ultraviolet/commit/064d44f39f73d825a3300001b12afe26188c3fa8), [`5d7da681`](https://github.com/scaleway/ultraviolet/commit/5d7da681ea352a80b821fcf1be9d029e8c23869c)]:
  - @ultraviolet/themes@1.3.0

## 2.4.1

### Patch Changes

- [#3031](https://github.com/scaleway/ultraviolet/pull/3031) [`25617eca`](https://github.com/scaleway/ultraviolet/commit/25617ecaabd2eee8c93a2b18e5091b05ff1df669) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.28`.
  Updated dependency `@types/react-dom` to `18.2.13`.

- [#3026](https://github.com/scaleway/ultraviolet/pull/3026) [`49a72ac9`](https://github.com/scaleway/ultraviolet/commit/49a72ac9c0ea61ee552e5b74251c8eeb8239126d) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.23.2`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.23.2`.
  Updated dependency `@babel/preset-env` to `7.23.2`.

## 2.4.0

### Minor Changes

- [#3013](https://github.com/scaleway/ultraviolet/pull/3013) [`baef7307`](https://github.com/scaleway/ultraviolet/commit/baef73076888d2ddcc7092e0adffbc1642b42a83) Thanks [@matthprost](https://github.com/matthprost)! - New ProductIcon `file` and `folder`

### Patch Changes

- [#3023](https://github.com/scaleway/ultraviolet/pull/3023) [`3814970a`](https://github.com/scaleway/ultraviolet/commit/3814970abeab4fcf3b4b5176733a93f3f7ed39fd) Thanks [@matthprost](https://github.com/matthprost)! - Fix component `<ProductIcon />` on color applied

## 2.3.0

### Minor Changes

- [#3006](https://github.com/scaleway/ultraviolet/pull/3006) [`9010643b`](https://github.com/scaleway/ultraviolet/commit/9010643bd4f2c6b99df03717192829f5108c33fb) Thanks [@matthprost](https://github.com/matthprost)! - New ProductIcon `ipfsNaming`

## 2.2.0

### Minor Changes

- [#2982](https://github.com/scaleway/ultraviolet/pull/2982) [`d21064ed`](https://github.com/scaleway/ultraviolet/commit/d21064ed415f85b8f3c2f1b452b386359279d2f5) Thanks [@matthprost](https://github.com/matthprost)! - Added new prop `maxWidth` to `<ProductIcon />` component to avoid icon to shrink

### Patch Changes

- [#2977](https://github.com/scaleway/ultraviolet/pull/2977) [`5e857dc7`](https://github.com/scaleway/ultraviolet/commit/5e857dc70a89b7317df183e44c89dbae38dd7637) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.23`.
  Updated dependency `@types/react-dom` to `18.2.8`.

- [#3000](https://github.com/scaleway/ultraviolet/pull/3000) [`a79bf17a`](https://github.com/scaleway/ultraviolet/commit/a79bf17a09da901e7735e354a6d386721103098c) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.25`.
  Updated dependency `@types/react-dom` to `18.2.10`.

- [#2980](https://github.com/scaleway/ultraviolet/pull/2980) [`0ea3aadf`](https://github.com/scaleway/ultraviolet/commit/0ea3aadf0e9f3176026f6e0c649b076a58eb66d2) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.23.0`.
  Updated dependency `@babel/runtime` to `7.23.1`.
  Updated dependency `@babel/preset-typescript` to `7.23.0`.

## 2.1.0

### Minor Changes

- [#2967](https://github.com/scaleway/ultraviolet/pull/2967) [`6cc71378`](https://github.com/scaleway/ultraviolet/commit/6cc713786357754e5a3b75ffcc8af13141dad4ab) Thanks [@matthprost](https://github.com/matthprost)! - Type `SCWUITheme` is now deprecated and should be replaced by `UltravioletUITheme`

### Patch Changes

- [#2951](https://github.com/scaleway/ultraviolet/pull/2951) [`80ff1ef9`](https://github.com/scaleway/ultraviolet/commit/80ff1ef9bc3179c0ddc68458bb235194a93eb511) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.22`.

- [#2948](https://github.com/scaleway/ultraviolet/pull/2948) [`24415945`](https://github.com/scaleway/ultraviolet/commit/24415945a1c15c33912a5d9c12b394b9b00ef21a) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.22.20`.
  Updated dependency `@babel/preset-env` to `7.22.20`.

## 2.0.3

### Patch Changes

- [#2927](https://github.com/scaleway/ultraviolet/pull/2927) [`d393f2a8`](https://github.com/scaleway/ultraviolet/commit/d393f2a834a45123ee306e4ca76abcf19ae417c4) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.22.19`.

## 2.0.2

### Patch Changes

- [#2901](https://github.com/scaleway/ultraviolet/pull/2901) [`e2a8e447`](https://github.com/scaleway/ultraviolet/commit/e2a8e447566716fdeaf4b45dcc527e4d19cf4841) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.22.17`.

## 2.0.1

### Patch Changes

- [#2877](https://github.com/scaleway/ultraviolet/pull/2877) [`6e017a8c`](https://github.com/scaleway/ultraviolet/commit/6e017a8c10fc4081ed9d71086033b1f263001ee2) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@types/react` to `18.2.21`.
  Updated dependency `@types/react-dom` to `18.2.7`.

## 2.0.0

### Major Changes

- [#2884](https://github.com/scaleway/ultraviolet/pull/2884) [`ac9aa7a7`](https://github.com/scaleway/ultraviolet/commit/ac9aa7a7b96d51bce1e3f721d43ce3df3cdfab17) Thanks [@matthprost](https://github.com/matthprost)! - ⚠️ THIS IS BREAKING CHANGES ⚠️

  - ProductIcon `messaging` has been renamed to `nats`
  - ProductIcon `SqsSns` has been renamed to `sqs`

  ***

  - New ProductIcon `sns`, `video` and `rocket`

### Patch Changes

- [#2881](https://github.com/scaleway/ultraviolet/pull/2881) [`84c45a68`](https://github.com/scaleway/ultraviolet/commit/84c45a6827863c5144233d92b3d9a4f83d26a5ac) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.22.15`.
  Updated dependency `@babel/runtime` to `7.22.15`.
  Updated dependency `@babel/eslint-parser` to `7.22.15`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.22.15`.
  Updated dependency `@babel/preset-env` to `7.22.15`.
  Updated dependency `@babel/preset-react` to `7.22.15`.
  Updated dependency `@babel/preset-typescript` to `7.22.15`.

## 1.3.1

### Patch Changes

- [#2845](https://github.com/scaleway/ultraviolet/pull/2845) [`f3081bf6`](https://github.com/scaleway/ultraviolet/commit/f3081bf63131c294206a8f6c9ef56ccf2bae6c1e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.22.11`.
  Updated dependency `@babel/runtime` to `7.22.11`.
  Updated dependency `@babel/eslint-parser` to `7.22.11`.
  Updated dependency `@babel/preset-typescript` to `7.22.11`.

## 1.3.0

### Minor Changes

- [#2848](https://github.com/scaleway/ultraviolet/pull/2848) [`c2f452f7`](https://github.com/scaleway/ultraviolet/commit/c2f452f71223f537d4266f4af1ac2b5d35e5cd5b) Thanks [@fabienhebert](https://github.com/fabienhebert)! - Icon: add new social network icons

## 1.2.3

### Patch Changes

- [#2835](https://github.com/scaleway/ultraviolet/pull/2835) [`85c7e461`](https://github.com/scaleway/ultraviolet/commit/85c7e461d2888197607e577e1089a64f49178725) Thanks [@QuiiBz](https://github.com/QuiiBz)! - Add new `console`, `expand-more`, and `equal` icons

## 1.2.2

### Patch Changes

- [#2809](https://github.com/scaleway/ultraviolet/pull/2809) [`0e61c78b`](https://github.com/scaleway/ultraviolet/commit/0e61c78b5da5829e1cc09b012319672d456accf1) Thanks [@philibea](https://github.com/philibea)! - Refactoring usage of Icon inside ui with the new ultraviolet/icons. Also remove depencies of ui inside ultraviolet/icons and use only ultraviolet/themes

- [#2801](https://github.com/scaleway/ultraviolet/pull/2801) [`1ecd9502`](https://github.com/scaleway/ultraviolet/commit/1ecd95020595d14207d63a2671ea204575097c88) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.22.10`.
  Updated dependency `@babel/runtime` to `7.22.10`.
  Updated dependency `@babel/eslint-parser` to `7.22.10`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.22.10`.
  Updated dependency `@babel/preset-env` to `7.22.10`.

## 1.2.1

### Patch Changes

- [#2800](https://github.com/scaleway/ultraviolet/pull/2800) [`ab4a9d21`](https://github.com/scaleway/ultraviolet/commit/ab4a9d2149ea019f65620bc93fd6421af818922d) Thanks [@chambo-e](https://github.com/chambo-e)! - Correct documentDB icon name

- Updated dependencies [[`32e92118`](https://github.com/scaleway/ultraviolet/commit/32e9211805a87278f002d56fecfc150907b23a3a)]:
  - @ultraviolet/ui@1.8.1

## 1.2.0

### Minor Changes

- [#2784](https://github.com/scaleway/ultraviolet/pull/2784) [`4fb6e24f`](https://github.com/scaleway/ultraviolet/commit/4fb6e24fd0e5745ef7cf868795665940f52cbefd) Thanks [@chambo-e](https://github.com/chambo-e)! - Add RabbitMQ and DocumentDB icons

## 1.1.3

### Patch Changes

- [#2755](https://github.com/scaleway/ultraviolet/pull/2755) [`809a7ea3`](https://github.com/scaleway/ultraviolet/commit/809a7ea3bdc0122a11b8e2779b389ed03583361e) Thanks [@renovate](https://github.com/apps/renovate)! - Updated dependency `@babel/core` to `7.22.9`.
  Updated dependency `@babel/eslint-parser` to `7.22.9`.
  Updated dependency `@babel/plugin-transform-runtime` to `7.22.9`.
  Updated dependency `@babel/preset-env` to `7.22.9`.
- Updated dependencies [[`6e258a6e`](https://github.com/scaleway/ultraviolet/commit/6e258a6e7e9f5c9b74192f89b32646fe823a1b1b), [`809a7ea3`](https://github.com/scaleway/ultraviolet/commit/809a7ea3bdc0122a11b8e2779b389ed03583361e), [`b0d21ffc`](https://github.com/scaleway/ultraviolet/commit/b0d21ffcabd050b423f4d13b3273f9cb0c64e9c7), [`0e8a90e7`](https://github.com/scaleway/ultraviolet/commit/0e8a90e7c12e0442508f4e73cc34202d6d7ec1c9)]:
  - @ultraviolet/ui@1.8.0

## 1.1.2

### Patch Changes

- [#2752](https://github.com/scaleway/ultraviolet/pull/2752) [`f4f9dfc1`](https://github.com/scaleway/ultraviolet/commit/f4f9dfc1473ce60b9a397708a2be737ff737fc4d) Thanks [@matthprost](https://github.com/matthprost)! - Update ProductIcon tokens color for warning sentiment

- Updated dependencies [[`cd6522ff`](https://github.com/scaleway/ultraviolet/commit/cd6522ff50c1669308a95574d87dc4fc282830ce)]:
  - @ultraviolet/ui@1.7.0

## 1.1.1

### Patch Changes

- Updated dependencies [[`3e8e8db0`](https://github.com/scaleway/ultraviolet/commit/3e8e8db080220ccd005a2c92026404fa49f37eda)]:
  - @ultraviolet/ui@1.6.1

## 1.1.0

### Minor Changes

- [#2741](https://github.com/scaleway/ultraviolet/pull/2741) [`445726b6`](https://github.com/scaleway/ultraviolet/commit/445726b6839bed8b2144f3cd613fe58817a53a83) Thanks [@matthprost](https://github.com/matthprost)! - Theme colors update

### Patch Changes

- Updated dependencies [[`445726b6`](https://github.com/scaleway/ultraviolet/commit/445726b6839bed8b2144f3cd613fe58817a53a83)]:
  - @ultraviolet/ui@1.6.0

## 1.0.2

### Patch Changes

- [#2739](https://github.com/scaleway/ultraviolet/pull/2739) [`10baabd9`](https://github.com/scaleway/ultraviolet/commit/10baabd9187d63d2ab0940f045836382acf376fd) Thanks [@matthprost](https://github.com/matthprost)! - Fix serverless db product icon name

## 1.0.1

### Patch Changes

- [#2736](https://github.com/scaleway/ultraviolet/pull/2736) [`dd9a9fa5`](https://github.com/scaleway/ultraviolet/commit/dd9a9fa55ed2d340ae10682ea5c297e00418fec4) Thanks [@matthprost](https://github.com/matthprost)! - Fixed missing export for ProductIcon and CategoryIcon

## 1.0.0

### Major Changes

- [#2722](https://github.com/scaleway/ultraviolet/pull/2722) [`e9ab303c`](https://github.com/scaleway/ultraviolet/commit/e9ab303cb4dc8b9dd34757895258471e253daec1) Thanks [@matthprost](https://github.com/matthprost)! - First release of the package with Icon, ProductIcon and CategoryIcon components

### Patch Changes

- Updated dependencies [[`e9ab303c`](https://github.com/scaleway/ultraviolet/commit/e9ab303cb4dc8b9dd34757895258471e253daec1), [`c4288c1d`](https://github.com/scaleway/ultraviolet/commit/c4288c1d9c0f49e5475e142f8231aa738dbb77f4), [`028ca2ba`](https://github.com/scaleway/ultraviolet/commit/028ca2ba8c58301e6f03454dc665b83302db5b55), [`93945bbe`](https://github.com/scaleway/ultraviolet/commit/93945bbe366aba0a1cb6ee831d424138dc61c833)]:
  - @ultraviolet/ui@1.5.0
