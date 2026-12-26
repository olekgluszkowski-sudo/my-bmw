# My BMW

Responsywna, statyczna aplikacja demonstracyjna inspirowana układem lokalnego panelu Smart Home. Zawiera dwa auta:

- BMW X4 M — 386 KM, 3.0 benzyna, 2015.
- BMW M8 Competition — 2021.

## Uruchomienie lokalne

Otwórz `index.html` w przeglądarce. Aplikacja nie wymaga instalowania pakietów ani połączenia z backendem. Aby sprawdzić instalację PWA i tryb offline, uruchom ją przez lokalny serwer HTTP albo opublikuj na GitHub Pages (źródło publikacji: gałąź `main`, katalog główny).

## GitHub Pages i QR

Gotowy kod QR znajduje się w `qr-my-bmw-github-pages.png` i prowadzi pod adres:
<https://olekgluszkowski-sudo.github.io/my-bmw/>.

![Kod QR aplikacji My BMW](qr-my-bmw-github-pages.png)

Adres stanie się aktywny po utworzeniu publicznego repozytorium `my-bmw` na koncie `olekgluszkowski-sudo`, wysłaniu do niego zawartości tego folderu razem z `.github/workflows/deploy-pages.yml` i wybraniu w **Settings → Pages → Build and deployment → Source** opcji **GitHub Actions**. Workflow opublikuje stronę automatycznie po wysłaniu zmian do gałęzi `main`.

Po pierwszym otwarciu strony z dostępem do sieci PWA zapisze aplikację, zdjęcia oraz ikonę w pamięci urządzenia. Potem można dodać ją do ekranu początkowego i korzystać z ostatnio zapisanej wersji bez komputera. To aplikacja statyczna — telefon i komputer nie muszą pozostawać w tej samej sieci.

## Funkcje

- Przegląd garażu, karty obu samochodów i centrum wybranego auta.
- Demonstracyjne przełączniki zamków, silnika, klimatyzacji, świateł i bagażnika.
- Lokalny dziennik podróży z dodawaniem i usuwaniem tras.
- Zapisywanie ustawień w pamięci przeglądarki oraz możliwość ich resetu.
- Responsywny układ na komputer i telefon; manifest PWA oraz cache aplikacji.
- Zdjęcia obu aut i logo My BMW przekazane w projekcie oraz ikony instalacji PWA i iOS.

Sterowanie i statusy są wyłącznie symulacją — aplikacja nie łączy się z samochodami ani usługami BMW. „My BMW” jest niezależnym projektem demonstracyjnym, niepowiązanym z BMW AG. Znak aplikacji jest autorskim logotypem tekstowym, a BMW i nazwy modeli są użyte wyłącznie do identyfikacji samochodów.
