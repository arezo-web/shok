

    document.addEventListener('alpine:init', () => {
        Alpine.data('toggleSidebar', () => ({
            open: window.innerWidth <= 992 ? false : true,
 
            toggle() {
                this.open = ! this.open
            }
        })),
        
          Alpine.data('dropdown', () => ({
            open: false,
 
            toggle() {
                this.open = ! this.open
            }
        }))
    })



    
        // Counter Animation
        function counterUp(id, target) {
        let count = 0;
        let speed = target / 100; 
        let interval = setInterval(() => {
            count += speed;
            if (count >= target) {
            count = target;
            clearInterval(interval);
            }
            document.getElementById(id).innerText = Math.floor(count);
        }, 20);
        }

        counterUp("first", 81);
        counterUp("second", 12);
        counterUp("third", 82);
        counterUp("forth", 44);

        
