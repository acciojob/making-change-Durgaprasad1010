const makeChange = (c) => {
  // your name here
  const q = Math.floor(c / 25);
  c %= 25;

  const d = Math.floor(c / 10);
  c %= 10;

  const n = Math.floor(c / 5);
  const p = c % 5;

  return { q, d, n, p };
}

};

// Do not the change the code below
const c = prompt("Enter c: ");
alert(JSON.stringify(makeChange(c)));
