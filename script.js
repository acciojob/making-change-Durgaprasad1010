const makeChange = (c) => {
  // your name here
	const amount = parseInt(c)
  const q = Math.floor(amount / 25);
  amount %= 25;

  const d = Math.floor(amount / 10);
  amount %= 10;

  const n = Math.floor(amount / 5);
  const p = amount % 5;

  return { q, d, n, p };
}

};

// Do not the change the code below
const c = prompt("Enter c: ");
alert(JSON.stringify(makeChange(c)));
