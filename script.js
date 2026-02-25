function toggleMenu(){
    document.getElementById("navMenu").classList.toggle("active");
}

const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".fade, .animate").forEach(el=>{
    observer.observe(el);
});

const counters = document.querySelectorAll(".counter");

counters.forEach(counter=>{
    counter.innerText="0";
    const update=()=>{
        const target=+counter.getAttribute("data-target");
        const current=+counter.innerText;
        const increment=target/100;
        if(current<target){
            counter.innerText=Math.ceil(current+increment);
            setTimeout(update,20);
        }else{
            counter.innerText=target;
        }
    };
    update();
});

function validateForm(e){
    e.preventDefault();
    const form = e.target;
    const nameInput = form.querySelector('input[name="name"]');
    const emailInput = form.querySelector('input[name="email"]');
    const messageInput = form.querySelector('textarea[name="message"]');
    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';
    const subject = `Quote request from ${name || email || 'website visitor'}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nDelivery Details:\n${message}`;
    const mailto = `mailto:info@ecostreamlogistics.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
}

document.addEventListener('DOMContentLoaded', ()=>{
    const form = document.getElementById('quoteForm');
    if(form) form.addEventListener('submit', validateForm);
});

window.onscroll=function(){
    let winScroll=document.documentElement.scrollTop;
    let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;
    let scrolled=(winScroll/height)*100;
    document.getElementById("progressBar").style.width=scrolled+"%";
};
