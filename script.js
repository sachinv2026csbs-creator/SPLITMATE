function splitBill() {
  const bill = Number(document.getElementById("bill").value);
  const tipPercent = Number(document.getElementById("tip").value);
  const people = Number(document.getElementById("people").value);

  if (bill <= 0 || people <= 0) {
    document.getElementById("output").textContent = "Enter valid bill & people!";
    return;
  }

  const tipAmount = (bill * tipPercent) / 100;
  const perPerson = (bill + tipAmount) / people;

  document.getElementById("output").textContent = `Each person pays: ₹${perPerson.toFixed(2)}`;
}