# Work Order #1 — Feature Flow

The flow is a single step. A person opens the home page and sees "FACTORIO WORKS" in both the tab title and the page heading.

```mermaid
flowchart TD
    A[Person opens the app URL in a browser] --> B{Path is /?}
    B -- Yes --> C[Home page loads]
    C --> D[Tab title shows 'FACTORIO WORKS' — F2]
    C --> E[Page shows heading 'FACTORIO WORKS' — F1]
    B -- No --> F[Whatever the stack does by default for unknown paths — out of scope]
```

## Edge cases and error states

- **Unknown paths** (for example `/foo`): there are no other pages, and the Work Order adds no custom 404 page. Whatever the chosen stack does by default is fine.
- **JavaScript disabled:** recommended (not required) that the heading and title show up without JavaScript, for example by rendering them in the served HTML. This keeps the smoke test as robust as possible.
- **Exact text:** the heading must read exactly `FACTORIO WORKS`: upper case, one space, no trailing punctuation. Tests should match it exactly, not by substring.
- **App not running / build fails:** the e2e test fails. That is the signal that the Factory pipeline is broken, which is the purpose of this smoke test.
