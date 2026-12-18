> **MELLOWKAT-UI patch notes (Nov-Dec 2026)**: fork of KAT-UI v0.0.2, updated for the latest Steam client. AI assisted with this update, in addition to the borrowed code of the credited authors below. I don't like AI either, but the notification bell was driving me nuts.
>
> **Fixes**
> - Notification bell: now uses Steam's native animated bell with theme colors.
> - Size on Disk plugin: shows a hard-drive icon instead of a clock.
> - Game page: Play Time and Size on Disk icons are vertically centered.
> - 100% achievements badge on library tiles updated for Steam's renamed class.
> - Account Menu: extra buttons load reliably; fixed Chinese and Danish translations; no duplicate buttons after a language change; Change Status submenu options show again (was empty apart from "Back").
> - Settings section headers no longer sometimes show raw "DRIVER = 1" text.
> - Avatar Decoration option no longer breaks other scripts in the main window.
> - Menu Style now applies to the store menu window; SVG fix patch now actually loads.
> - Window buttons (minimize / maximize / close) are clickable again when Steam isn't maximized. Moving the bottom buttons to the top bar also moved Steam's hidden bottom-right resize grip, which then covered the right side of the window.
> - Game page: the cloud sync icon in the info panel no longer scrolls sideways on some games.
> - Game page: favorited games now show a red heart (the favorite color was never applied before).
> - Game page: the "Featured" label no longer overlaps the large news card below it.
> - Top bar: in narrow windows the moved Downloads / Add Game / Friends buttons no longer cover the Library / Store / Community tabs. Downloads shrinks to its icon first, then the buttons hide if there still isn't room.
> - Top bar: the moved buttons stay centered when the Downloads text changes length, and the script does far less work in the background.
> - Library: the "recent" and "ready to play" filter icons light up in your accent color again when they're on.
> - Icons: several icons (dynamic collections, friends, news, scroll to top, favorite hover) used colors that were never defined; they now have proper colors.
> - Achievement progress bars get their rounded corners and accent color back.
> - Library: removed a stray line under the search box that made the filter button look slightly taller.
> - "Library Side: Right Side" moves the game list to the right again.
> - Menu Style: fixed a typo that skipped some context menus.
>
> **Changes**
> - Store / Community / Market pages now use Steam's default styling (theme styles kept in `Webkit/` if I decide to improve them later).
> - Top bar: with "Move Bottom Buttons to Top Bar" on, Downloads / Add Game / Friends now sit in the center of the top bar instead of next to the notification bell.
> - Game page: the info (i) button turns solid in your accent color while game details are open, so it's clear that clicking it closes them.
>
> **Cleanup & privacy**
> - Removed debug/click-logging code and unused dev files.
> - No more requests to outside servers for fonts or images; icon fonts are bundled.
> - Removed broken or no-op options (Fonts, Refresh Settings) and empty scripts.
>
> **Credits for code touched in this update**
> - Base theme: [KAT-UI](https://github.com/Beto1807/KAT-UI) by Beto1807, based on [NEVKO-UI](https://github.com/dotFelixan/NEVKO-UI) by dotFelixan.
> - Top-bar Compact Buttons (CSS & JS): from "Simply Dark" / CompactHeader by [ShadowMonster99 (shdwmtr)](https://github.com/shdwmtr); the resize-grip fix was added in this update and is not part of Simply Dark.
> - Account Menu extra buttons (JS): by [motionarium](https://github.com/motionarium).
> - Icons, including the new Size on Disk hard-drive icon: [Fluent UI System Icons](https://github.com/microsoft/fluentui-system-icons) by Microsoft (MIT License, see `Icons/Fluent/_font/LICENSE-3rdParty.md`).
> - Full credits for the original theme are in the Credits section below.

<div align="center">

<img src="github\logo\newnevkologo.png?raw=true" alt="nevkouilogo" width="200">

# KAT-UI

## Theme made for Millennium for Steam

Based on dotFelixan's NEVKO-UI, meant to be a more deeply implemented theme, with more features, while still keeping the same *fresh* design as NEVKO-UI, now across the ~~whole store and~~ client interface.

[WebPage](https://t.me/dotSProjects) | [Discord](https://dsc.gg/dotProjects)

### Screenshots

![Refresh Design](https://github.com/dotFelixan/NEVKO-UI/blob/main/github/screenshots/stillaliveupdate.png?raw=true)

</div>

## Current Features

* Contributor Badges
* "Custom" Rounding Avatars
* Hide Avatar Decoration

* Alternative Online Indicator

* Refresh Header Design
* Refresh Library [WIP] Design

* Custom Accents
* Custom Background Color

* Main:
  * [Header] - Remove Window Buttons
  * [Library] - Hiding Library Items
  * [Library] - Library Side
  * [Library] - Gamepage Side
  * [Library] - Game Page Content Location
  * [Misc] - Style Menu

* Privacy:
  * [Account Menu] - Blur Account Name
  * [Account Menu] - Blur Balance
  * [Account Button] - Hide Balance

## TODO LIST

### Low Priority

Edit Later

## CREDITS

### Authors from Who I Borrowed the Code

* [ShadowMonster99](https://github.com/shdwmtr) - [JS & CSS] Code from CompactHeader

* [tkashkin](https://github.com/tkashkin) - [CSS] Fonts Code from Adwaita

* [kuska1](https://github.com/kuska1) - [CSS] Some code from Material Design

* [SpaceTheme](https://github.com/SpaceTheme) - [CSS] Code for Right Side GamePage from SpaceTheme

### People Who Helped Me With the Code

* [motionarium](https://github.com/motionarium) - Extra Buttons & Driver [JS]

### Inspiration and Where Did I Get the Ideas From

* [Juxtopposed](https://youtu.be/cDY2p1CTkPo) - Future Store Ideas & etc.

* [УЧ Дизайн](https://youtu.be/k0YCMI2ntjE) - Header Design & etc.
