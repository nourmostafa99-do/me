
document.getElementById("toTop").onclick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
};


document.getElementById("contactForm").onsubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
};
