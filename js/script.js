/* Mobile-version */
const toogleBtn = document.querySelector('.toogle_btn')
const dropDownMenu = document.querySelector('.dropdown_menu')

toogleBtn.onclick = function(){
    dropDownMenu.classList.toggle('open')
}

// counter
let counts = {
    countA: 1,
    countB: 1,
    countC: 1,
    countE: 1,
    countD: 1,
    countF: 1,
    countG: 1,
    countH: 1,
};

function updateCount(buttonId, action) {
    const target = document.getElementById(buttonId.dataset.target);
    const countKey = buttonId.dataset.target;
    if (action === 'minus') {
        counts[countKey] = Math.max(1, counts[countKey] - 1);
    } else if (action === 'plus') {
        counts[countKey] += 1;
    }
    target.innerHTML = counts[countKey];
}

document.getElementById("minusA").onclick = function () {
    updateCount(this, 'minus');
};
document.getElementById("plusA").onclick = function () {
    updateCount(this, 'plus');
};

document.getElementById("minusB").onclick = function () {
    updateCount(this, 'minus');
};
document.getElementById("plusB").onclick = function () {
    updateCount(this, 'plus');
};

document.getElementById("minusC").onclick = function () {
    updateCount(this, 'minus');
};
document.getElementById("plusC").onclick = function () {
    updateCount(this, 'plus');
};

document.getElementById("minusD").onclick = function () {
    updateCount(this, 'minus');
};
document.getElementById("plusD").onclick = function () {
    updateCount(this, 'plus');
};

document.getElementById("minusE").onclick = function () {
    updateCount(this, 'minus');
};
document.getElementById("plusE").onclick = function () {
    updateCount(this, 'plus');
};

document.getElementById("minusF").onclick = function () {
    updateCount(this, 'minus');
};
document.getElementById("plusF").onclick = function () {
    updateCount(this, 'plus');
};

document.getElementById("minusG").onclick = function () {
    updateCount(this, 'minus');
};
document.getElementById("plusG").onclick = function () {
    updateCount(this, 'plus');
};

document.getElementById("minusH").onclick = function () {
    updateCount(this, 'minus');
};
document.getElementById("plusH").onclick = function () {
    updateCount(this, 'plus');
};

// Hidden
$(document).ready(function () {
    let hiddenRow = $(".expandable");
    $(".expand-btn").click(function () {
        hiddenRow.toggleClass("hidden");
        if (hiddenRow.is(":visible")) {
            $(".expand-btn").html("Скрыть");
        }
        else {
            $(".expand-btn").html("Показать еще");
        }
    });
});

// Video
$(document).ready(function () {
    $("#play-button").click(function(){
        $(".modal-canvas").toggleClass("hidden");
    });
    $(".modal-close").click(function(){
        $(".modal-canvas").toggleClass("hidden");
    });
});

// Reviews
let currentReview = 0;
const reviews = document.querySelectorAll('.review');

function showReview(direction) {
    currentReview = (currentReview + direction + reviews.length) % reviews.length;
    reviews.forEach((review, index) => {
        review.style.transform = `translateX(${(index - currentReview) * 100}%)`;
    });
}

// Faqs
const faqs = document.querySelectorAll('.faq')

faqs.forEach((faq) => {
    faq.addEventListener('click', () => {
        faq.classList.toggle('active')
    })
})
