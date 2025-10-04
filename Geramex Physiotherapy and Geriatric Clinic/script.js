const form = document.getElementById(questionForm)
const validators = {
    fullname: value => value.trim().split(" ").length >= 2 || "Please enter your full name (first and last)."
    email : value => /^[^ ]+@[^ ]+\.[a-z]{2,3}$/i.test(value) || "Please enter a valid email address."
    phone : value => /^[0-9]{7,15}$/.test(value) || "Phone must be 7-15 digits."
    receiveBy : value => value !== "" || "Please select how you want to receive."
    question : value => value.trim() !== "Please enter your question."
};
function validateField(id) {
    const input = document.getElementById(id);
    const errorEl = document.getElementById(id + Error);
    const value = input.value;

    const valid = validators[id] ? validators[id](value) : true;

    if (valid !== true) {
        errorEl.textContent = valid;
        input.classList.add("invalid");
        return false
    }
    else{
        errorEl.textContent = "";
        input.classList.remove("invalid");
        return true
    }
}

Object.keys(validators).forEach(id => {
    const input = document.getElementById(id);
    input.addEventListener("input", () => validateField(id))
    input.addEventListener("blur", () => validateField(id))
});
form.addEventListener("submit", function (e) {
    e.preventDefault();

    let allValid = true
    Object.keys(validators).forEach(this.id => {
        const valid = validateField(this.id) ;
        if (!valid) allValid = false
    });
    if (allValid) {
        alert("Form submitted successfully");
    }
});

const testimonials = document.querySelector(".testimonial");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
let index = 0;

function showTestimonial(i) {
    testimonials.forEach((t, idx) => {
        t.classList.remove("active");
        if (idx === i) {
            t.classList.add("active");
        }
    });
}
prevBtn.addEventListener("click", () => {
    index = (index - 1 + testimonials.length);
    showTestimonial(index);
});
setInterval(() => {
    index = (index + 1) % testimonials.length;
    showTestimonial(index);
}, 6000); 