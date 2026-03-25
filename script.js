const ageForm = document.getElementById("ageForm");
const birthdateInput = document.getElementById("birthdate");
const result = document.getElementById("result");

ageForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const birthdateValue = birthdateInput.value;

  if (!birthdateValue) {
    result.innerHTML = `
      <p>請先選擇小狗的生日。</p>
    `;
    return;
  }

  const birthDate = new Date(birthdateValue);
  const today = new Date();

  if (birthDate > today) {
    result.innerHTML = `
      <p>生日不可晚於今天，請重新選擇。</p>
    `;
    return;
  }

  const dogAge = calculateDogAge(birthDate, today);

  if (dogAge <= 0) {
    result.innerHTML = `
      <p>小狗的實際年齡需大於 0，才能進行換算。</p>
    `;
    return;
  }

  const humanAge = 16 * Math.log(dogAge) + 31;

  result.innerHTML = `
    <p>小狗的實際年齡：${dogAge.toFixed(2)} 歲</p>
    <p>換算成人類年齡：${humanAge.toFixed(2)} 歲</p>
  `;
});

function calculateDogAge(birthDate, today) {
  const diffTime = today - birthDate;
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  const dogAgeYears = diffDays / 365.25;
  return dogAgeYears;
}