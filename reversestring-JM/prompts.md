# Prompts used

**Chatbot:** Claude (claude.ai)

---

## Prompt 1

> Create a web page using HTML and JavaScript that reverses a string entered by the user.
> Use the following base template:
>
> - `index.html` with a `<script src="script.js">` tag
> - `script.js` for all the logic
>
> Requirements:
> - Input field for the user to type any text
> - A button to trigger the reversal
> - Display the reversed result on the same page
> - Support triggering with the Enter key
> - Clean, minimal UI using only vanilla CSS (no external libraries)
>
> Example: input `AI4Devs` → output `sveD4IA`

---

## Result

The solution splits the string into individual characters, reverses the array, and joins them back — a classic and reliable approach with O(n) time complexity.

```js
function reverseString(str) {
    return str.split('').reverse().join('');
}
```
