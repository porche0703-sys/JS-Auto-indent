<h1>JS-Auto-indent</h1>
An auto-indenter written in JavaScript that can handle around ten thousand lines of text.
It's nothing special, just made for fun. Feel free to use it for whatever you want.

### How to Use
To use it, you need to call the `Auto_indent()` function. The 1st parameter is for the text, which can be from an HTML tag
or from a variable, while the 2nd parameter is for the mode.

If it's a C Family programming language where curly braces are used as boundaries, put
"{}" in the 2nd parameter.
```JavaScript
Auto_indent(`if (Str[i] !== data[i]) { console.log("None") }`, "{}");
```
If it's an ALGOL Family programming language where keywords are used as boundaries, put
"then-end" in the 2nd parameter.
```JavaScript
Auto_indent(`if Str[i] ~= data[i] then print("None") end`, "then-end");
```
