# iusfully_e2e

Projekt testów automatycznych End-to-End (E2E) dla aplikacji webowej **iusfully.pl**, napisany w **Playwright** z użyciem **TypeScript** oraz `dotenv` do zarządzania danymi logowania.

---

## Opis projektu i struktura

- **`playwright.config.ts`** — główna konfiguracja Playwright:
  - katalog testów: `./tests`
  - równoległe uruchamianie testów (`fullyParallel: true`)
  - raportowanie HTML (`reporter: 'html'`)
  - nagrywanie śladu wykonania przy pierwszym ponowieniu błędu (`trace: 'on-first-retry'`)
  - domyślna przeglądarka: `chromium` (`Desktop Chrome`)
  - automatyczne wczytywanie zmiennych środowiskowych z pliku `.env` (`dotenv`)
- **`tests/login.spec.ts`** — testy logowania na `https://iusfully.pl/login` zorganizowane według wzorca **AAA (Arrange–Act–Assert)** (poprawne logowanie, błędne hasło, puste pola, nieprawidłowy format e-maila).
- **`tests/example.spec.ts`** — przykładowe testy startowe wygenerowane przez Playwright.
- **`.env` / `.env.example`** — zmienne środowiskowe z danymi testowymi (`.env` jest ignorowany przez Git w `.gitignore`).
- **`tsconfig.json`** — konfiguracja TypeScript (m.in. typy `@types/node` dla `process.env`).

---

## Pierwsza konfiguracja

1. Zainstaluj zależności projektu:
   ```bash
   npm install
   ```
2. Zainstaluj przeglądarki używane przez Playwright:
   ```bash
   npx playwright install
   ```
3. Utwórz plik `.env` na podstawie `.env.example` i uzupełnij dane:
   ```env
   TEST_EMAIL_GMAIL=twoj-email-gmail@example.com
   TEST_EMAIL_SPOKO=twoj-email-spoko@example.com
   TEST_EMAIL_INVALID=nieistniejacy@example.com
   TEST_PASSWORD=twoje-haslo
   ```

---

## Najważniejsze komendy Playwright

### Uruchamianie testów

| Komenda | Opis |
| --- | --- |
| `npx playwright test` | Uruchamia wszystkie testy w trybie bezokienkowym (headless). |
| `npx playwright test --repeat-each=20` | Uruchamia wszystkie testy w trybie bezokienkowym (headless) powtórzone 20 razy. |
| `npx playwright test tests/login.spec.ts` | Uruchamia testy tylko z wybranego pliku. |
| `npx playwright test -g "valid credentials"` | Uruchamia tylko testy pasujące do podanej nazwy. |
| `npx playwright test --headed` | Uruchamia testy z **widocznym oknem przeglądarki**. |
| `npx playwright test --ui` | Otwiera interaktywny **UI Mode** (podgląd kroków na żywo, filtrowanie, ponowne uruchamianie). |
| `npx playwright test --debug` | Uruchamia testy w **Playwright Inspector** (wykonywanie krok po kroku). |
| `npx playwright test --project=chromium` | Uruchamia testy na konkretnym projekcie/przeglądarce z konfiguracji. |
| `npx playwright test --list` | Wyświetla listę wszystkich wykrytych testów bez ich uruchamiania. |
| `npx playwright test --retries=1` | Nadpisuje liczbę ponowień nieudanych testów (przydatne lokalnie przy `trace: 'on-first-retry'`). |

### Raporty i Trace (ślad wykonania)

| Komenda | Opis |
| --- | --- |
| `npx playwright show-report` | Otwiera wygenerowany raport HTML z ostatniego uruchomienia (`playwright-report/`). |
| `npx playwright test --trace on` | Wymusza nagrywanie pełnego śladu (trace) dla **każdego** testu, nawet jeśli przejdzie. |
| `npx playwright test --trace retain-on-failure` | Zapisuje trace tylko wtedy, gdy test zakończy się błędem (bez konieczności retry). |
| `npx playwright show-trace sciezka/do/trace.zip` | Otwiera **Trace Viewer** dla konkretnego pliku `trace.zip` (zwykle w `test-results/<nazwa-testu>/trace.zip`). |

> **Wskazówka:** W raporcie HTML (`npx playwright show-report`) przy każdym teście z nagranym trace znajduje się ikona śladu — kliknięcie jej otwiera Trace Viewer bezpośrednio z raportu. W Trace Viewerze zobaczysz zrzuty ekranu przed/po każdej akcji, drzewo DOM, logi konsoli oraz ruch sieciowy.

### Generowanie testów (Codegen) i sprawdzenie typów

| Komenda | Opis |
| --- | --- |
| `npx playwright codegen https://iusfully.pl/login` | Otwiera przeglądarkę i nagrywa kliknięcia/wpisywanie tekstu jako gotowy kod testu Playwright. |
| `npx tsc --noEmit` | Sprawdza poprawność typów TypeScript w całym projekcie bez generowania plików wyjściowych. |

---

## Najważniejsze funkcje Playwright używane w testach

### 1. Struktura pliku testowego (AAA)

```ts
import { test, expect } from '@playwright/test';

test.describe('Nazwa modułu', () => {
  test('opis scenariusza testowego', async ({ page }) => {
    // Arrange — przygotowanie danych i przejście na stronę
    await page.goto('https://iusfully.pl/login');

    // Act — wykonanie akcji użytkownika
    await page.getByRole('textbox', { name: 'E-mail' }).fill('user@example.com');
    await page.getByRole('button', { name: 'Zaloguj się' }).click();

    // Assert — weryfikacja oczekiwanego rezultatu
    await expect(page.locator('h1')).toContainText('Pulpit');
  });
});
```

### 2. Lokatory (wyszukiwanie elementów)

- `page.getByRole('button', { name: 'Zaloguj się' })` — wyszukiwanie po roli ARIA i dostępnej nazwie (zalecane przez Playwright).
- `page.getByRole('textbox', { name: 'E-mail' })` — pole formularza po etykiecie/nazwie.
- `page.getByText('Tekst na stronie')` — element zawierający określony tekst.
- `page.getByLabel('E-mail')` — pole powiązane z `<label>`.
- `page.locator('#email-error')` — selektor CSS/XPath (używany, gdy element nie ma jednoznacznej roli lub etykiety).

### 3. Akcje na stronie

- `await page.goto(url)` — otwiera wskazany adres URL.
- `await locator.fill('wartość')` — czyści pole i wpisuje tekst.
- `await locator.click()` — klika element (automatycznie czeka, aż element będzie widoczny i klikalny).
- `await locator.press('Enter')` — wciska klawisz klawiatury.

### 4. Asercje (z automatycznym oczekiwaniem / auto-waiting)

Playwright automatycznie ponawia sprawdzanie asercji do momentu spełnienia warunku lub upłynięcia timeoutu:

- `await expect(locator).toBeVisible()` — sprawdza, czy element jest widoczny na stronie.
- `await expect(locator).toContainText('fragment')` — sprawdza, czy tekst elementu zawiera podany ciąg znaków.
- `await expect(locator).toHaveText('dokładny tekst')` — sprawdza dokładną treść elementu.
- `await expect(page).toHaveURL(/pulpit/)` — sprawdza aktualny adres URL strony.
- `await expect(page).toHaveTitle(/iusfully/)` — sprawdza tytuł strony (`<title>`).
