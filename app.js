const app = Vue.createApp({
    data() {
        return {
            showBooks: true,
            books: [
                { img: './assets/1.jpg', title: 'name of the wind', author: 'patrick rothfuss', isFav: true, colorGroup:0},
                { img: './assets/2.jpg', title: 'Never Let Me Go', author: 'Marty McFly', isFav: false, colorGroup:0},
                { img: './assets/3.jpg', title: 'Sammy Best Day', author: 'Sammy', isFav: false, colorGroup:0}
            ],
            colorGroups: [['#eee','#000'],['#ff9ed2', '#eee']]
        }
    },
    methods: {
        toggleShowBooks() {
            this.showBooks = !this.showBooks
        },
        toggleColorGroup(book) {
            if (book.colorVal == 0) {
                book.colorVal == 1
            } else {
                book.colorVal == 0
            }
        }
    }
})

app.mount('#app')