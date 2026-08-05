# Biryani Buddy — Rasa Chat Widget (GKVSS Restaurant)

A light, warm chat widget that connects the restaurant website to a **Rasa** assistant.

## Files

| File | Purpose |
| --- | --- |
| `src/components/ChatWidget.tsx` | React chat widget (floating button + chat window, quick replies, typing indicator) |
| `src/components/chat-widget.css` | Standalone styles, scoped under `.bb-*` so they never clash with the site |
| `src/routes/index.tsx` | Mounts `<ChatWidget />` at the end of the page |

## 1. Run the Rasa server

```bash
pip install rasa
rasa train
rasa run --enable-api --cors "*"     # REST webhook on http://localhost:5005
rasa run actions                     # only if you use custom actions
```

The widget posts to the REST channel:

```
POST http://localhost:5005/webhooks/rest/webhook
{ "sender": "web-user-ab12cd", "message": "show me the menu" }
```

Make sure `credentials.yml` has:

```yaml
rest:
```

## 2. Point the website at your bot

Default URL is `http://localhost:5005/webhooks/rest/webhook`. To change it, add an env var:

```
VITE_RASA_URL=https://your-rasa-host.com/webhooks/rest/webhook
```

(Set it in your `.env` / hosting env — never hardcode secrets.)

> Note: a browser page served over **https** cannot call an **http://localhost** bot. For the published site, host Rasa behind HTTPS.

## 3. Buttons / intents used by the widget

The widget shows quick replies whenever the bot's last message has no buttons of its own.
They match the dishes currently on the website menu:

| Chip | Payload |
| --- | --- |
| 🍽️ See Menu | `/ask_menu` |
| 🍚 Biryani Specials | `/ask_dish{"category":"Main Course"}` |
| 🥘 Starters | `/ask_dish{"category":"Starters"}` |
| 🍨 Desserts | `/ask_dish{"category":"Desserts"}` |
| 🥤 Drinks | `/ask_dish{"category":"Drinks"}` |
| 📅 Book a Table | `/book_table` |
| 🕒 Timings | `/ask_timings` |
| 📍 Location | `/ask_location` |

On first open the widget silently sends `/greet` so Rasa greets the user.

### Add / remove buttons

Edit the `QUICK_REPLIES` array at the top of `src/components/ChatWidget.tsx`:

```ts
const QUICK_REPLIES = [
  { title: "🍽️ See Menu", payload: "/ask_menu" },
  // add:
  { title: "🎉 Party Orders", payload: "/ask_catering" },
  // delete: just remove the line
];
```

Buttons sent by Rasa itself (`buttons: [{title, payload}]` in `domain.yml` responses) are rendered automatically and take priority.

## 4. Current menu the bot should know

```
Starters      Chicken Tikka ₹399 · Paneer Tikka ₹299 · Crispy Corn ₹199
Main Course   Hyderabadi Chicken Biryani ₹399 · Butter Chicken ₹449 · Paneer Butter Masala ₹299
Desserts      Gulab Jamun ₹120 · Ice Cream ₹150
Drinks        Fresh Lime Soda ₹100 · Mango Lassi ₹180
```

Example `domain.yml` response with buttons:

```yaml
responses:
  utter_greet:
    - text: "Namaste! 🙏 I'm Biryani Buddy from GKVSS Restaurant. How can I help?"
      buttons:
        - title: "🍽️ See Menu"
          payload: "/ask_menu"
        - title: "📅 Book a Table"
          payload: "/book_table"

  utter_menu:
    - text: "Here's what's cooking today — which section would you like?"
      buttons:
        - title: "🥘 Starters"
          payload: '/ask_dish{"category":"Starters"}'
        - title: "🍚 Main Course"
          payload: '/ask_dish{"category":"Main Course"}'
        - title: "🍨 Desserts"
          payload: '/ask_dish{"category":"Desserts"}'
        - title: "🥤 Drinks"
          payload: '/ask_dish{"category":"Drinks"}'
```

## 5. Styling

Colours follow the website palette (maroon `#6b2119`, saffron `#e08a3c`, cream `#fdf8f0`).
Change them once in the `.bb-root` block of `chat-widget.css`.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| "I can't reach the kitchen" | Rasa not running, or started without `--enable-api --cors "*"` |
| CORS error in console | Restart Rasa with `--cors "*"` |
| Bot replies but no buttons | Add `buttons:` to the response in `domain.yml` |
| Mixed-content error on published site | Serve Rasa over HTTPS and set `VITE_RASA_URL` |
