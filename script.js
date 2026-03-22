let users = [];

const form = document.getElementById("userform");
const tablebody = document.getElementById("tablebody");
const resultValue = document.getElementById("resultValue");
const resultCategory = document.getElementById("resultCategory");
const resultBox = document.querySelector(".result-box");
const needle = document.getElementById("needle");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const weight = Number(document.getElementById("weight").value);
    const height = Number(document.getElementById("height").value);

    if (!weight || !height || weight <= 0 || height <= 0) {
        alert("Please enter valid weight and height values.");
        return;
    }

    const bmi = calculateBMI(weight, height);
    const category = getCategory(bmi);

    users.push({ weight, height, bmi });

    updateResult(bmi, category);
    updateGauge(bmi);
    displayUsers();
    form.reset();
});

function calculateBMI(weight, height) {
    const h = height / 100;
    return Number((weight / (h * h)).toFixed(1));
}

function displayUsers() {
    tablebody.innerHTML = "";

    users.forEach((user, index) => {
        tablebody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${user.weight}</td>
            <td>${user.height}</td>
            <td>${user.bmi}</td>
        </tr>`;
    });
}

function updateResult(bmi, category) {
    const color = getCategoryColor(bmi);

    resultValue.textContent = bmi;
    resultCategory.textContent = category;
    resultValue.style.color = color;
    resultCategory.style.color = color;
    resultBox.style.borderColor = color;
    resultBox.style.boxShadow = `0 10px 24px ${color}22`;
}

function updateGauge(bmi) {
    const angle = (Math.min(bmi, 40) / 40) * 180 - 90;

    needle.style.transform = `translateX(-50%) rotate(${angle}deg)`;
}

function getCategory(bmi) {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Healthy";
    if (bmi < 30) return "Overweight";
    return "Obesity";
}

function getCategoryColor(bmi) {
    if (bmi < 18.5) return "#2d8cff";
    if (bmi < 25) return "#28a745";
    if (bmi < 30) return "#e68e0cc9";
    return "#e53935";
}
