const calculator = document.getElementById("calci")

function daysInMonth(month, year) {
    return new Date(year, month, 0).getDate();
}

function calDay(bd, bm, by, cd, cm, cy) {
    if (cd > bd) {
        return cd - bd
    }
    else if (cd < bd) {
        return daysInMonth(cm - 1, cy) - bd + cd
    }
    else {
        return 0
    }



}


function calMonth(bd, bm, by, cd, cm, cy) {
    if (cm > bm) {
        if (cd < bd) {
            return cm - bm - 1
        }
        return cm - bm
    }
    else if (cm <= bm) {
        if (cd < bd) {
            return 12 - bm + cm - 1
        }
        else if (cd==bd && cm==bm){
            return 0
        }
        return 12 - bm + cm
    }
    else {
        return 0
    }
}

function calYear(bd, bm, by, cd, cm, cy) {
    if (cy > by) {
        if (bm > cm || (cm == bm && cd < bd)) {
            return cy - by - 1
        }
        return cy - by
    }
    else {
        return 0
    }
}


function calAge(dobb) {
    let today = new Date();

    let day = today.getDate();        // 1–31
    let month = today.getMonth() + 1; // 0–11 so +1
    let year = today.getFullYear();

    let date = new Date(dobb);
    let birthDay = date.getDate();        // 1–31
    let birthMonth = date.getMonth() + 1; // 0–11 so +1
    let birthyear = date.getFullYear();
    console.log(day, month, year, birthDay, birthMonth, birthyear)
    if (year == birthyear && month < birthMonth) {
        alert("invalid D.O.B.")
    }
    else if (year == birthyear && month == birthMonth && day < birthDay) {
        alert("invalid D.O.B.")
    }
    else if (year < birthyear) {
        alert("invalid D.O.B.")
    }

    const DOD = calDay(birthDay, birthMonth, birthyear, day, month, year)
    const DOM = calMonth(birthDay, birthMonth, birthyear, day, month, year)
    const DOY = calYear(birthDay, birthMonth, birthyear, day, month, year)

    return (DOY) + " years " + (DOM) + " month " + (DOD) + " days "


}
calculator.addEventListener("click", function () {
    const dob = document.getElementById("date").value

    const age = document.getElementById("age")
    age.innerHTML = calAge(dob)
})


