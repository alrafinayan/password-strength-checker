# password-strength-checker

Check how strong a password is and get plain-language feedback on how to improve it. It runs fully offline — the password is never sent anywhere.

```js
const { checkPassword } = require("password-strength-checker");

checkPassword("abc123");
// { score: 0, label: "Very weak", feedback: [...] }

checkPassword("Tr7!kQ9#mZ2x");
// { score: 4, label: "Strong", feedback: [] }
```

## Tests

```bash
npm test
```

## License

MIT © Al Rafi Nayan
