# Changelog

All notable changes to `ngx-tabler-icons` are documented in this file. The major version follows the supported Angular major version.

## 22.1.0 - 2026-12-26

Icons synchronized with the `main` branch of [tabler/tabler-icons](https://github.com/tabler/tabler-icons). The library now includes 7056 icons.

### Breaking changes

Tabler renamed 16 icons, and the previous names are no longer available. If you use any of them, update both the imported constant and the `name` value:

| Previous name | New name | Previous constant | New constant |
| --- | --- | --- | --- |
| `align-justified` | `align-left-justified` | `IconAlignJustified` | `IconAlignLeftJustified` |
| `backspace` | `keyboard-backspace` | `IconBackspace` | `IconKeyboardBackspace` |
| `backspace-filled` | `keyboard-backspace-filled` | `IconBackspaceFilled` | `IconKeyboardBackspaceFilled` |
| `brand-adobe-after-effect` | `brand-adobe-after-effects` | `IconBrandAdobeAfterEffect` | `IconBrandAdobeAfterEffects` |
| `brand-kako-talk` | `brand-kakao-talk` | `IconBrandKakoTalk` | `IconBrandKakaoTalk` |
| `command` | `keyboard-command` | `IconCommand` | `IconKeyboardCommand` |
| `command-off` | `keyboard-command-off` | `IconCommandOff` | `IconKeyboardCommandOff` |
| `currency-rubel` | `currency-ruble` | `IconCurrencyRubel` | `IconCurrencyRuble` |
| `foodsteps` | `footsteps` | `IconFoodsteps` | `IconFootsteps` |
| `gender-trasvesti` | `gender-travesti` | `IconGenderTrasvesti` | `IconGenderTravesti` |
| `ikosaedr` | `icosahedron` | `IconIkosaedr` | `IconIcosahedron` |
| `mood-confuzed` | `mood-confused` | `IconMoodConfuzed` | `IconMoodConfused` |
| `mood-confuzed-filled` | `mood-confused-filled` | `IconMoodConfuzedFilled` | `IconMoodConfusedFilled` |
| `option` | `keyboard-option` | `IconOption` | `IconKeyboardOption` |
| `physotherapist` | `physiotherapist` | `IconPhysotherapist` | `IconPhysiotherapist` |
| `sport-billard` | `sport-billiard` | `IconSportBillard` | `IconSportBilliard` |

`align-left-justified` and `physiotherapist` also have slightly different artwork. The other renamed icons are visually identical.

### Added

- 910 new icons.

### Changed

- Updated the SVG content of 50 existing icons.
