function Auto_indent(Data, Mode) {
  let len = Data.length;
  let WordBuffer = "";
  let Result = "";
  let Register = "";
  let QuoteStatus = "";
  let currentIndent = "";
  let LineCounter = 0;
  let InStringNumberFlag = 0;
  let FlagBlockStyle = 0;
  let pastLeadingSpace = false;
  let isNewLine = false;
  const String_State = {
    "\"": true,
    "'": true,
  }
  const LuauLua_Block_Openers = {
    "then": true,
    "do": true,
  }
  const LuauLua_Block_Closers = {
    "end": true,
  }
  
  if (Mode === "{}") {
    FlagBlockStyle = 0;
  } else if (Mode === "then-end") {
    FlagBlockStyle = 1;
  }
  for (let i = 0;i < len;i++) {
    let char = Data[i]
    if (InStringNumberFlag === 0 && String_State[char]) {
      InStringNumberFlag = 1;
      QuoteStatus = char;
    } else if (InStringNumberFlag === 1 && char === QuoteStatus) {
      InStringNumberFlag = 0;
      QuoteStatus = ""
    }

    if (char !== " " || pastLeadingSpace) {
      pastLeadingSpace = true;
      Register += char;
    }
    if (InStringNumberFlag === 0 && char === "}") {
      currentIndent = currentIndent.slice(0, -2);
      WordBuffer = "";
    } else if (InStringNumberFlag === 0 && char === "{") {
      isNewLine = true;
      pastLeadingSpace = false;
    } else if (char === "\n") {
      LineCounter++;
      InStringNumberFlag = 0;
      Result += currentIndent;
      Result += Register;
      if (isNewLine) {
        currentIndent += "  "
        isNewLine = false;
      }
      Register = "";
      WordBuffer = "";
      QuoteStatus = "";
      pastLeadingSpace = false;
    }

    if (InStringNumberFlag < 2 && char === "\\") {
      InStringNumberFlag = 2;
    } else if (InStringNumberFlag === 2) {
      InStringNumberFlag = 1;
    }
  }
  if (Result === "") {
    Result = Register;
  } else if (Register !== "") {
    Result += currentIndent + Register;
  }
  return Result;
};

console.log(Auto_indent(`\nif (isNotANumber && C !== "\\{'") {\nisNotANumber = false\n} else {\ncon\n}`, "{}"))