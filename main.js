const input = prompt("Введите ваш возраст:");
 
if (input === null  input.trim() === ""  isNaN(input)) {
    alert("Введите число");
} else {
    const age = Number(input);

    if (age < 18) {
        alert("Вам доступ запрещён");
    } else if (age >= 18 && age <= 60) {
        alert("Добро пожаловать");
    } else {
        alert("Вы слишком взрослый для этого сайта");
    }
}