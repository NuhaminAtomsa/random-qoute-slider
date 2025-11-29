const testimonials = [
    {
        name: "Friedrich Nietzsche",

        text: "He who has a why to live for can bear almost any how.",
    },
    {
        name: " James E. Faust",
        text: "A grateful heart is a beginning of greatness. ",
    },
    {
        name: "Charles M. Sheldon",
        text: "What Would Jesus Do?",
    },
    {
        name: " Corrie ten Boom ",
        text: "Never be afraid to trust an unknown future to a known God.",
    },
    {
        name: "Ralph Waldo Emerson",
        text: "All I have seen teaches me to trust the Creator for all I have not seen.",
    },
    {
        name: "Mark Twain",
        text: " Kindness is the language which the deaf can hear and the blind can see.",
    },
];

const textEl = document.querySelector(".text");
const usernameEl = document.querySelector(".username");

let idx = 0;

updateTestimonial();

function updateTestimonial() {
    const { name, text } = testimonials[idx];
    textEl.innerText = text;
    usernameEl.innerText = name;
    idx++;
    if (idx === testimonials.length) {
        idx = 0;
    }
    setTimeout(() => {
        updateTestimonial();
    }, 3500);
}
