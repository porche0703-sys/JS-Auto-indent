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
    
    if (FlagBlockStyle === 1) {
      if (InStringNumberFlag === 0 && WordBuffer === "else") {
        currentIndent = currentIndent.slice(0, -2);
        WordBuffer = "";
        isNewLine = true
      } else if (InStringNumberFlag === 0 && LuauLua_Block_Openers[WordBuffer]) {
        isNewLine = true
      } else if (WordBuffer === "else" && char === "\n") {
        isNewLine = true
      }
      if (char !== " ") {
        WordBuffer += char;
      } else if (char === " " && WordBuffer !== "else") {
        WordBuffer = "";
      }
      if (InStringNumberFlag === 0 && WordBuffer === "end") {
        currentIndent = currentIndent.slice(0, -2);
      }
    } else if (FlagBlockStyle === 0) {
      if (InStringNumberFlag === 0 && char === "}") {
        currentIndent = currentIndent.slice(0, -2);
        WordBuffer = "";
      } else if (InStringNumberFlag === 0 && char === "{") {
        isNewLine = true;
        pastLeadingSpace = false;
      }
    }
    if (char === "\n") {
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

console.log(Auto_indent(`\nif (isNotANumber && C !== "\\{'") {\nisNotANumber = false\n} else if (!isNotANumber) {\ncon\n} else {\nh\n}`, "{}"));
console.log(Auto_indent(`\nif isNotANumber and C ~= "\\{'" then\nisNotANumber = false\nelseif h then\ncon\nelse\nh\nend`, "then-end"));
