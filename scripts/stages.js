const jsConfetti = new JSConfetti();

let alreadyCelebrated = false; // عشان الاحتفالية تحصل مرة واحدة بس

window.addEventListener("scroll", function () {
    let documentHeight = document.documentElement.scrollHeight;
    let currentScroll = window.scrollY + window.innerHeight;

    if (currentScroll + 5 >= documentHeight && !alreadyCelebrated) {
        alreadyCelebrated = true;

        jsConfetti.addConfetti({
            emojis: ['🎉', '✨', '🌷', '🌺', '💗'],
            emojiSize: 25,
            confettiNumber: 100,
        });
    }
});


        // msg 1
        const btn=document.getElementById("msg1");
        btn.addEventListener("click", function(){
            Swal.fire({
            title: "Some seeds can still grow even after sleeping for more than 2,000 years, like old date palm seeds found in the Middle East!",
            showClass: {
                popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
            });
        })

        // msg 2
        const btn2=document.getElementById("msg2");
        btn2.addEventListener("click", function(){
            Swal.fire({
            title: "Some plant seeds can still germinate even after being trapped in frozen soil for thousands of years!",
            showClass: {
                popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
            });
        })

        // msg 3
        const btn3=document.getElementById("msg3");
        btn3.addEventListener("click", function(){
            Swal.fire({
            title: "In some seedlings, if light comes only from one side, the stems bend so much toward it that the plant can die before it straightens!",
            showClass: {
                popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
            });
        })

        // msg 4
        const btn4=document.getElementById("msg4");
        btn4.addEventListener("click", function(){
            Swal.fire({
            title: "In some plants like bamboo, the vegetative growth stage can last for over 100 years before the plant flowers for the first time!",
            showClass: {
                popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
            });
        })

        // msg 5
        const btn5=document.getElementById("msg5");
        btn5.addEventListener("click", function(){
            Swal.fire({
            title: "In some plants, buds can stay hidden inside the plant and only burst out after the mother plant dies, creating new life without seeds!",
            showClass: {
                popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
            });
        })

        // msg 6
        const btn6=document.getElementById("msg6");
        btn6.addEventListener("click", function(){
            Swal.fire({
            title: "Some buds swell but never open at all, becoming “mummified” buds that stay alive yet dormant for many years!",
            showClass: {
                popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
            });
        })

        // msg 7
        const btn7=document.getElementById("msg7");
        btn7.addEventListener("click", function(){
            Swal.fire({
            title: "In some plants, if a bud starts to open partially and then faces strong winds or insect attacks, it can become deformed and never develop into a flower!",
            showClass: {
                popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
            });
        })

        // msg 8
        const btn8=document.getElementById("msg8");
        btn8.addEventListener("click", function(){
            Swal.fire({
            title: "In some plants, the first green parts that emerge aren’t always normal leaves or petals—they can be modified leaves that form sterile flowers unable to produce seeds!",
            showClass: {
                popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
            });
        })

        // msg 9
        const btn9=document.getElementById("msg9");
        btn9.addEventListener("click", function(){
            Swal.fire({
            title: "In some carnivorous plants, tightly closed buds can release sticky or toxic substances to keep insects away—fighting for survival even before they open!",
            showClass: {
                popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
            });
        })

        // msg 10
        const btn10=document.getElementById("msg10");
        btn10.addEventListener("click", function(){
            Swal.fire({
            title: "In some flowers like the Corpse Flower, when the petals first start opening, they release a powerful smell like rotting flesh to attract insects—and the odor can be detected from miles away!",
            showClass: {
                popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
            });
        })

        // msg 11
        const btn11=document.getElementById("msg11");
        btn11.addEventListener("click", function(){
            Swal.fire({
            title: "In some orchids, during full bloom the flower tricks insects by mimicking the smell and shape of females—so the insects try to mate with it and end up pollinating it without receiving any nectar!",
            showClass: {
                popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
            });
        })

        // msg 12
        const btn12=document.getElementById("msg12");
        btn12.addEventListener("click", function(){
            Swal.fire({
            title: "In some plants, after the flower wilts, the inner part can suddenly release a deadly foul odor to attract predatory insects—or insects that help disperse seeds—as if it’s a “living trap” for reproduction!",
            showClass: {
                popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
                `
            },
            hideClass: {
                popup: `
                animate__animated
                animate__fadeOutDown
                animate__faster
                `
            }
            });
        })
